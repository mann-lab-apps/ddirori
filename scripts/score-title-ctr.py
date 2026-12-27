# /// script
# requires-python = ">=3.11"
# dependencies = ["google-auth[requests]>=2,<3", "mcp>=1.26,<2"]
# ///
"""Read-only Korean web CTR comparison for Score's December title changes."""
import json
import os
import runpy
from datetime import datetime, timedelta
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


def compare(query, today):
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
    for key, dates in SEARCH["periodsPT"].items():
        if today.isoformat() <= dates["endDate"] or not boundary or dates["endDate"] >= boundary:
            result[key] = {**dates, "status": "pending"}
            continue
        rows = {name: query({**dates, **report}).get("rows", [])
                for name, report in SEARCH["reports"].items()}
        total = metrics(rows.pop("totals"))
        if key == "experiment" and total["status"] == "reported":
            total["meetsTarget"] = total["ctr"] >= CTR_TARGET
        result[key] = {**dates, **total, "priority": priority(rows.pop("byQueryDevice")), **rows}
    return result


def main():
    api = runpy.run_path(str(HERE / "search-console-mcp.py"))
    url = api["SITE_API"] + "/searchAnalytics/query"
    if CONFIG["siteUrl"] != api["SITE"] or SEARCH["url"] != url:
        raise ValueError("Unexpected Search Console property")
    default = Path.home() / ".config/ddirori/ga4/credentials.json"
    credentials = api["service_account"].Credentials.from_service_account_file(
        os.environ.get("GOOGLE_APPLICATION_CREDENTIALS") or default, scopes=[api["SCOPE"]]
    )
    with api["AuthorizedSession"](credentials, refresh_timeout=12) as session:
        def query(body):
            return api["read_json"](session, "POST", url, json={**SEARCH["common"], **body})

        print(json.dumps(compare(query, datetime.now(ZoneInfo("America/Los_Angeles")).date()),
                         ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
