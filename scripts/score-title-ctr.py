# /// script
# requires-python = ">=3.11"
# dependencies = ["google-auth[requests]>=2,<3", "mcp>=1.26,<2"]
# ///
"""Read-only Korean web CTR comparison for Score's December title changes."""
import argparse
import json
import os
import runpy
from collections import defaultdict
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

HERE = Path(__file__).resolve().parent
CONFIG = json.loads((HERE.parent / "docs/score-title-ctr-requests.json").read_text())
SEARCH = CONFIG["searchAnalytics"]
CTR_TARGET = 0.005


def metrics(rows):
    if not rows:
        return {"status": "no_rows"}
    views = sum(row["impressions"] for row in rows)
    clicks = sum(row["clicks"] for row in rows)
    return {
        "status": "reported" if views else "no_impressions",
        "impressions": views, "clicks": clicks,
        "ctr": clicks / views if views else None,
        "position": sum(row["position"] * row["impressions"] for row in rows) / views if views else None,
    }


def priority(rows):
    groups = {}
    for item in CONFIG["priorityQueries"]:
        matched = [row for row in rows if row["keys"][0] == item["page"]
                   and "".join(row["keys"][1].split()) in item["queryWithoutSpaces"]]
        groups[item["page"]] = {"total": metrics(matched), **{
            device: metrics([r for r in matched if r["keys"][2] == device])
            for device in ("MOBILE", "DESKTOP", "TABLET")
        }}
    return groups


def opportunities(query, dates):
    """Find zero-click terms whose daily average position reached 10 in both weeks."""
    report = SEARCH["reports"]["byQueryDevice"]
    request = {**dates, **report, "dimensions": [*report["dimensions"], "date"]}
    rows = query(request).get("rows", [])
    if len(rows) >= report["rowLimit"]:
        # A truncated result could omit days with clicks.
        return {"status": "row_limit"}

    groups = defaultdict(lambda: defaultdict(list))
    for row in rows:
        page, term, device, day = row["keys"]
        groups[page, "".join(term.split()), device][day].append(row)

    week_two = (date.fromisoformat(dates["startDate"]) + timedelta(days=7)).isoformat()
    priority_terms = {(item["page"], term) for item in CONFIG["priorityQueries"]
                      for term in item["queryWithoutSpaces"]}
    candidates = []
    for (page, term, device), days in groups.items():
        total = metrics([r for group in days.values() for r in group])
        if total["clicks"] or not total["impressions"]:
            continue
        # Combine spelling variants before deciding whether a day qualifies.
        daily = {day: metrics(group) for day, group in days.items()}
        top = [0, 0]
        for day, stats in daily.items():
            if stats["impressions"] and stats["position"] <= 10:
                top[int(day >= week_two)] += 1
        if all(top):
            candidates.append({
                "page": page, "queryWithoutSpaces": term, "device": device,
                "priority": (page, term) in priority_terms, "top10DaysByWeek": top,
                "daysWithImpressions": sum(v["impressions"] > 0 for v in daily.values()),
                "peakDayImpressions": max(v["impressions"] for v in daily.values()),
                "impressions": total["impressions"], "clicks": total["clicks"], "position": total["position"],
            })
    candidates.sort(key=lambda r: (-sum(r["top10DaysByWeek"]), -r["impressions"],
                                   r["page"], r["queryWithoutSpaces"], r["device"]))
    detail = metrics(rows)
    return {"status": detail["status"], "secondWeekStarted": dates["endDate"] >= week_two,
            "queryImpressions": detail.get("impressions"), "queryClicks": detail.get("clicks"),
            "pagesWithRows": len({page for page, _, _ in groups}), "combinations": len(groups),
            "candidates": candidates}


def first_day_comparison(query, cutoff):
    """Compare the frozen provisional snapshot only once that PT day is final."""
    snapshot = CONFIG["firstDaySnapshot"]
    day = snapshot["datePT"]
    if day != SEARCH["periodsPT"]["experiment"]["startDate"]:
        raise ValueError("First-day snapshot is for a different experiment")
    result = {"datePT": day, "snapshotAsOf": snapshot["asOf"]}
    if not cutoff or day >= cutoff:
        return {**result, "status": "pending"}

    reports = {}
    for name in ("totals", "byPage", "byQueryDevice"):
        spec = SEARCH["reports"][name]
        rows = query({"startDate": day, "endDate": day, **spec}).get("rows", [])
        if name != "totals" and len(rows) >= spec["rowLimit"]:
            return {**result, "status": "row_limit", "report": name}
        reports[name] = rows

    def change(before, rows):
        final = metrics(rows)
        delta = None if not rows else {k: final[k] - before[k] for k in ("impressions", "clicks")}
        return {"provisional": before, "final": final, "delta": delta}

    target = snapshot["query"].copy()
    provisional = target.pop("metrics")
    terms = reports["byQueryDevice"]
    matched = [r for r in terms if r["keys"][0] == target["page"]
               and "".join(r["keys"][1].split()) == target["queryWithoutSpaces"]
               and r["keys"][2] == target["device"]]
    totals = change(snapshot["totals"], reports["totals"])
    return {
        **result, "status": totals["final"]["status"], "totals": totals,
        "byPage": {page: change(before, [r for r in reports["byPage"] if r["keys"] == [page]])
                   for page, before in snapshot["byPage"].items()},
        "query": {**target, **change(provisional, matched)},
        "priority": priority(terms),
    }


def compare(query, today, *, scan=False, first_day=False):
    recent = {"startDate": (today - timedelta(days=13)).isoformat(), "endDate": today.isoformat()}
    fresh = query({**recent, **SEARCH["freshness"]})
    metadata = fresh.get("metadata", {})
    boundary = metadata.get("firstIncompleteDate") or metadata.get("first_incomplete_date")
    if not boundary:
        # A missing freshness marker alone does not establish completeness.
        final = query({**recent, **SEARCH["reports"]["byDate"]})
        last = max((row["keys"][0] for row in final.get("rows", [])), default=None)
        if last:
            boundary = (datetime.fromisoformat(last).date() + timedelta(days=1)).isoformat()

    result = {"todayPT": today.isoformat(), "unconfirmedFromPT": boundary, "targetCTR": CTR_TARGET}
    cutoff = min(today.isoformat(), boundary) if boundary else None
    if first_day:
        result["firstDay"] = first_day_comparison(query, cutoff)
    for key, dates in SEARCH["periodsPT"].items():
        pending = not cutoff or dates["endDate"] >= cutoff
        if pending:
            result[key] = {**dates, "status": "pending"}
            if not scan or not cutoff or dates["startDate"] >= cutoff:
                continue
            dates = {**dates, "endDate": (date.fromisoformat(cutoff) - timedelta(days=1)).isoformat()}
        rows = {name: query({**dates, **report}).get("rows", [])
                for name, report in SEARCH["reports"].items()
                if not scan or name in ("totals", "byQueryDevice")}
        total = metrics(rows.pop("totals"))
        if not pending and key == "experiment" and total["status"] == "reported":
            total["meetsTarget"] = total["ctr"] >= CTR_TARGET
        report = {**dates, **total, "priority": priority(rows.pop("byQueryDevice")), **rows}
        if scan:
            report["opportunities"] = opportunities(query, dates)
        if pending:
            result[key]["confirmed"] = report
        else:
            result[key] = report
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--opportunities", action="store_true",
                        help="Show confirmed progress and recurring zero-click queries by page and device")
    parser.add_argument("--first-day", action="store_true",
                        help="Compare final opening-day results with the Dec 30 provisional snapshot")
    args = parser.parse_args()
    api = runpy.run_path(str(HERE / "search-console-mcp.py"))
    url = api["SITE_API"] + "/searchAnalytics/query"
    if CONFIG["siteUrl"] != api["SITE"] or SEARCH["url"] != url:
        raise ValueError("Unexpected Search Console property")
    default = Path.home() / ".config/ddirori/ga4/credentials.json"
    credentials = api["service_account"].Credentials.from_service_account_file(
        os.environ.get("GOOGLE_APPLICATION_CREDENTIALS") or default, scopes=[api["SCOPE"]]
    )
    with api["AuthorizedSession"](credentials, refresh_timeout=12) as session:
        # When only day one is final, the progress report asks for the same rows.
        responses = {}

        def query(body):
            request = {**SEARCH["common"], **body}
            key = json.dumps(request, sort_keys=True)
            if key not in responses:
                responses[key] = api["read_json"](session, "POST", url, json=request)
            return responses[key]

        today = datetime.now(ZoneInfo("America/Los_Angeles")).date()
        report = compare(query, today, scan=args.opportunities, first_day=args.first_day)
        print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
