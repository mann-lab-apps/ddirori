# /// script
# requires-python = ">=3.11"
# dependencies = ["google-auth[requests]>=2,<3", "mcp>=1.26,<2"]
# ///
"""Replay saved URL inspections or explicitly inspect the December Score title cohort."""
import argparse
import csv
import json
import os
import re
import runpy
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

KST = ZoneInfo("Asia/Seoul")
PT = ZoneInfo("America/Los_Angeles")
ORIGIN = "https://ddirori.com/score/"
FOCUS = tuple(ORIGIN + path for path in (
    "sheet-music/happy-birthday/", "sheet-music/chopsticks/", "guides/jump-signs/",
    "sheet-music/", "sheet-music/gohyangui-bom/", "sheet-music/fur-elise/",
))
FIELDS = ("status", "http_status", "lastCrawlTime", "verdict", "googleCanonical",
          "robotsTxtState", "indexingState", "pageFetchState")


def instant(value):
    dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if dt.tzinfo is None:
        raise ValueError("Expected a timestamp with a time zone")
    return dt


def baseline(path):
    # The frozen CSV contains old inspection data too. Do not reuse it as a new result.
    cohort = {}
    with path.open(encoding="utf-8-sig", newline="") as file:
        for row in csv.DictReader(file):
            url = row["url"]
            if not re.fullmatch(re.escape(ORIGIN) + r"(?:[a-z0-9-]+/)*", url) or url in cohort:
                raise ValueError(f"Unexpected or duplicate URL: {url}")
            release = "22:31:47" if url == FOCUS[0] else "22:45:00"
            if row["deployedKST"] != f"2026-12-27T{release}+09:00":
                raise ValueError(f"Unexpected deployment for {url}")
            cohort[url] = (instant(row["deployedKST"]), int(row["baseline"]) if row["baseline"] else None)
    weights = [n for _, n in cohort.values() if n is not None]
    if (len(cohort), len(weights), sum(weights)) != (55, 43, 668) or not set(FOCUS) <= cohort.keys():
        raise ValueError("Expected the Dec 29 title-crawl.csv (55 pages, 43 rows, 668 impressions)")
    return cohort


def page_result(url, released, weight, current, previous):
    raw = current.get("inspection", {})
    inspection = {key: raw[key] for key in FIELDS if key in raw}
    reported = raw.get("status") == "reported"
    stamp = raw.get("lastCrawlTime") if reported else None
    if not reported:
        state = "failed" if current and current.get("crawl") != "unchecked" else "unchecked"
    elif not stamp:
        state = "missing_time"
    else:
        at = instant(stamp)
        state = "after" if at > released else "before" if at < released else "same_time"
    canonical = raw.get("googleCanonical") if reported else None
    eligible = (state == "after" and raw.get("verdict") == "PASS" and canonical == url
                and raw.get("pageFetchState") == "SUCCESSFUL" and raw.get("robotsTxtState") == "ALLOWED"
                and raw.get("indexingState") == "INDEXING_ALLOWED")

    # Keep observations across retries. The API does not provide a first crawl or a displayed title.
    def earliest(key, latest):
        return min(filter(None, (previous.get(key), current.get(key), latest)), key=instant, default=None)

    first_check = earliest("firstObservedAt", current.get("checked") if state == "after" else None)
    first_crawl = earliest("earliestEligibleCrawl", stamp if eligible else None)
    start = instant(first_crawl).astimezone(PT).date() + timedelta(days=1) if eligible else None
    return {"checked": current.get("checked"), "inspection": inspection, "baseline": weight,
            "crawl": state, "canonical": "unknown" if not canonical else "match" if canonical == url else "other",
            "eligible": eligible, "firstObservedAt": first_check, "earliestEligibleCrawl": first_crawl,
            "observeFromPT": start.isoformat() if start else None}


def report(cohort, current, previous):
    if (current.keys() | previous.keys()) - cohort.keys():
        raise ValueError("Inspection URL outside the title experiment")
    pages = {url: page_result(url, *values, current.get(url, {}), previous.get(url, {}))
             for url, values in cohort.items()}

    def count(urls):
        values = [pages[u]["baseline"] for u in urls]
        return {"pages": len(values), "baselineImpressions": sum(n for n in values if n is not None),
                "noBaselineRow": values.count(None)}

    reported = [u for u, p in pages.items() if p["inspection"].get("status") == "reported"]
    return {"focus": count(FOCUS), "remaining": count(cohort.keys() - set(FOCUS)),
            "crawl": {state: count(u for u, p in pages.items() if p["crawl"] == state)
                      for state in ("unchecked", "failed", "missing_time", "before", "same_time", "after")},
            "indexed": count(u for u in reported if pages[u]["inspection"].get("verdict") == "PASS"),
            "canonical": {state: count(u for u in reported if pages[u]["canonical"] == state)
                          for state in ("match", "other", "unknown")},
            "eligible": count(u for u, p in pages.items() if p["eligible"]), "pages": pages}


def collect(urls, previous, inspect, now):
    current = {}
    today = now().astimezone(KST).date()
    for url in urls:
        old = previous.get(url, {})
        checked = old.get("checked")
        if (checked and instant(checked).astimezone(KST).date() == today
                and old["inspection"].get("status") == "reported"):
            current[url] = old
    for url in urls:
        if url in current:
            continue
        result = inspect(url)
        current[url] = {"checked": now().isoformat(), "inspection": result}
        if result.get("status") == "auth_error" or result.get("http_status") in (401, 403, 429):
            break
    return current


def live(urls, previous):
    api = runpy.run_path(str(Path(__file__).with_name("search-console-mcp.py")))
    key = os.environ.get("GOOGLE_APPLICATION_CREDENTIALS") or Path.home() / ".config/ddirori/ga4/credentials.json"
    credentials = api["service_account"].Credentials.from_service_account_file(key, scopes=[api["SCOPE"]])
    with api["AuthorizedSession"](credentials, refresh_timeout=12) as session:
        def inspect(url):
            return api["capture"](lambda: api["inspect_page"](session, url))
        return collect(urls, previous, inspect, lambda: datetime.now(KST))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--baseline", type=Path, required=True, help="Frozen Dec 29 title-crawl.csv")
    parser.add_argument("--previous", type=Path, help="Prior report for history and same-day live reuse")
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--replay", nargs="+", type=Path, help="Saved URL-keyed inspections or a report (offline)")
    mode.add_argument("--live", choices=["focus", "all"], help="Inspect six priority URLs or all 55")
    args = parser.parse_args()
    cohort = baseline(args.baseline)
    previous = json.loads(args.previous.read_text())["pages"] if args.previous else {}
    if args.replay:
        current = {}
        for path in args.replay:
            data = json.loads(path.read_text())
            for url, item in data.get("pages", data).items():
                if current.setdefault(url, item) != item:
                    parser.error(f"Conflicting saved results for {url}. Use --previous for earlier reports.")
    else:
        urls = FOCUS if args.live == "focus" else dict.fromkeys([*FOCUS, *cohort])
        current = live(urls, previous)
    print(json.dumps(report(cohort, current, previous), indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
