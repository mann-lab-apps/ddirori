"""Offline tests for Score title inspection snapshots. No Google credentials required."""
import runpy
import unittest
from datetime import datetime, timedelta
from pathlib import Path

tool = runpy.run_path(str(Path(__file__).with_name("score-title-crawl.py")))
focus, collect, report = (tool[name] for name in ("FOCUS", "collect", "report"))
now = datetime.fromisoformat("2026-12-30T18:00:00+09:00")
release = datetime.fromisoformat("2026-12-27T22:45:00+09:00")
cohort = {url: (release, 1) for url in focus}
cohort[focus[0]] = (release.replace(minute=31, second=47), 65)
extra = tool["ORIGIN"] + "guides/extra/"
cohort[extra] = (release, None)


def saved(url, stamp="2026-12-30T07:59:59Z"):
    return {"checked": now.isoformat(),
            "inspection": dict(status="reported", lastCrawlTime=stamp, googleCanonical=url,
                               verdict="PASS", pageFetchState="SUCCESSFUL", robotsTxtState="ALLOWED",
                               indexingState="INDEXING_ALLOWED")}


class TitleCrawl(unittest.TestCase):
    def test_release_boundaries_missing_rows_and_failures(self):
        a, b, c, d, e, f = focus
        current = {a: saved(a, "2026-12-27T13:40:00Z"), b: saved(b, "2026-12-27T13:40:00Z"),
                   c: saved(c, release.isoformat()), d: saved(d, None),
                   e: {"inspection": {"status": "api_error", "http_status": 500}}}
        result = report(cohort, current, {})
        for url, state in zip(focus, ("after", "before", "same_time", "missing_time", "failed", "unchecked")):
            self.assertEqual(result["pages"][url]["crawl"], state)
        self.assertEqual(result["crawl"]["unchecked"], {"pages": 2, "baselineImpressions": 1, "noBaselineRow": 1})
        self.assertEqual(result["eligible"]["baselineImpressions"], 65)
        self.assertEqual(result["pages"][a]["observeFromPT"], "2026-12-28")
        self.assertEqual(report(cohort, result["pages"], {}), result)

    def test_crawl_alone_does_not_establish_eligibility(self):
        current = {u: saved(u) for u in focus}
        for url, (field, value) in zip(focus, [
            ("verdict", "NEUTRAL"), ("pageFetchState", "NOT_FOUND"), ("googleCanonical", extra),
            ("googleCanonical", None), ("robotsTxtState", "DISALLOWED"), ("indexingState", "BLOCKED_BY_META_TAG")]):
            current[url]["inspection"][field] = value
        result = report(cohort, current, {})
        self.assertEqual(result["crawl"]["after"]["pages"], 6)
        self.assertEqual(result["indexed"]["pages"], 5)
        self.assertEqual(result["canonical"]["other"]["pages"], 1)
        self.assertEqual(result["canonical"]["unknown"]["pages"], 1)
        self.assertEqual(result["eligible"]["pages"], 0)
        self.assertTrue(all(p["observeFromPT"] is None for p in result["pages"].values()))

    def test_later_checks_preserve_the_first_observation_and_pt_day(self):
        a, b = focus[:2]
        first = report(cohort, {a: saved(a), b: saved(b, "2026-12-30T08:00:00Z")}, {})["pages"]
        self.assertEqual(first[a]["observeFromPT"], "2026-12-30")
        self.assertEqual(first[b]["observeFromPT"], "2026-12-31")
        partial = report(cohort, {}, first)["pages"]
        self.assertIsNone(partial[a]["observeFromPT"])
        later = saved(a, "2027-01-02T08:00:00Z")
        later["checked"] = "2027-01-02T18:00:00+09:00"
        new = report(cohort, {a: later}, partial)["pages"][a]
        self.assertEqual(new["firstObservedAt"], now.isoformat())
        self.assertEqual(new["earliestEligibleCrawl"], "2026-12-30T07:59:59Z")
        self.assertEqual(new["observeFromPT"], first[a]["observeFromPT"])
        self.assertEqual(report(cohort, {a: new}, {})["pages"][a], new)

    def test_resume_retries_failures_and_refreshes_next_day(self):
        seen = []

        def inspect(url):
            seen.append(url)
            return saved(url)["inspection"]

        prior = collect(focus, {}, inspect, lambda: now)
        prior[focus[1]]["inspection"] = {"status": "unavailable"}
        previous = report(cohort, prior, {})["pages"]
        seen.clear()
        full = collect(cohort, previous, inspect, lambda: now)
        self.assertEqual(seen, [focus[1], extra])
        self.assertEqual(report(cohort, full, previous)["eligible"]["pages"], 7)
        seen.clear()
        collect(focus, previous, inspect, lambda: now + timedelta(hours=6))
        self.assertEqual(seen, list(focus))
        limited = collect(focus, {}, lambda _: {"status": "api_error", "http_status": 429}, lambda: now)
        self.assertEqual(list(limited), [focus[0]])
        limited = collect(cohort, previous, lambda _: {"status": "api_error", "http_status": 429}, lambda: now)
        self.assertEqual(set(limited), set(focus))
        self.assertEqual(limited[focus[1]]["inspection"]["http_status"], 429)


if __name__ == "__main__":
    unittest.main()
