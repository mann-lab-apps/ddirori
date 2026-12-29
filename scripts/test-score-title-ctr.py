"""Offline checks for the fixed Score title experiment. All inputs are synthetic."""
import runpy
import unittest
from datetime import date
from pathlib import Path

ctr = runpy.run_path(str(Path(__file__).with_name("score-title-ctr.py")))
period = ctr["SEARCH"]["periodsPT"]["experiment"]
page = ctr["CONFIG"]["priorityQueries"][2]["page"]


def row(day, n=1, position=10, *, term="고향의 봄 계이름", url=page, device="MOBILE", clicks=0):
    return {"keys": [url, term, device, day], "impressions": n, "position": position, "clicks": clicks}


class TestScoreCTR(unittest.TestCase):
    def report(self, cutoff, totals, *, scan=True, today=date(2027, 1, 14)):
        def query(body):
            if body.get("dataState") == "all":
                return {"metadata": {"firstIncompleteDate": cutoff}}
            if body["startDate"] == period["startDate"]:
                self.assertLess(body["endDate"], min(cutoff, today.isoformat()))
                if "dimensions" not in body:
                    return {"rows": totals}
            return {}

        return ctr["compare"](query, today, scan=scan)["experiment"]

    def test_pending_and_partial_are_not_final(self):
        pending = {**period, "status": "pending"}
        self.assertEqual(self.report("2026-12-28", []), pending)
        self.assertEqual(self.report("2026-12-29", [], scan=False), pending)
        partial = self.report("2026-12-29", [row("2026-12-28", 60)])
        self.assertEqual(partial["status"], "pending")
        first = partial["confirmed"]
        self.assertEqual((first["startDate"], first["endDate"]), ("2026-12-28", "2026-12-28"))
        self.assertEqual(first["ctr"], 0)
        self.assertNotIn("meetsTarget", first)
        self.assertFalse(first["opportunities"]["secondWeekStarted"])
        self.assertEqual(self.report("2027-01-11", [], today=date(2027, 1, 10))["status"], "pending")

    def test_final_uses_unfiltered_totals_even_without_queries(self):
        for rows, status in [([], "no_rows"), ([row("2027-01-10", 0)], "no_impressions")]:
            result = self.report("2027-01-11", rows)
            self.assertEqual(result["status"], status)
            self.assertNotIn("meetsTarget", result)
        for clicks, passed in [(0, False), (1, True)]:
            result = self.report("2027-01-11", [row("2027-01-10", 200, clicks=clicks)])
            self.assertEqual(result["ctr"], clicks / 200)
            self.assertEqual(result["meetsTarget"], passed)
            self.assertEqual(result["opportunities"]["status"], "no_rows")

    def test_weighted_days_and_distinct_devices_pages_and_queries(self):
        a, b = "2027-01-03", "2027-01-04"
        rows = [row(a, 3, 9), row(a, 1, 13, term="고향의봄계이름"), row(b),
                row(a, device="DESKTOP"), row(a, url=page + "other/"),
                row(b, term="고향의 봄 악보 계이름"),
                row(a, term="다른 검색"), row(b, term="다른 검색", clicks=1)]
        result = ctr["opportunities"](lambda body: {"rows": rows}, period)
        self.assertEqual(result["combinations"], 5)
        candidate, = result["candidates"]
        self.assertTrue(candidate["priority"])
        self.assertEqual(candidate["top10DaysByWeek"], [1, 1])
        self.assertEqual(candidate["peakDayImpressions"], 4)
        self.assertEqual(candidate["position"], 10)
        rows[1]["position"] = 14
        self.assertEqual(ctr["opportunities"](lambda body: {"rows": rows}, period)["candidates"], [])


if __name__ == "__main__":
    unittest.main()
