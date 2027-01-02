"""Offline regression checks for the private report."""
import datetime as dt
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("report", Path(__file__).with_name("program-report.py"))
report = importlib.util.module_from_spec(spec)
spec.loader.exec_module(report)


class TestReport(unittest.TestCase):
    def test_program_scope(self):
        filters = report.ga_body({}, [], report.VIEWS)["dimensionFilter"]["andGroup"]["expressions"]
        self.assertEqual(filters[1]["filter"]["inListFilter"]["values"], report.PATHS)
        self.assertNotIn("program_demo_download", report.VIEWS)
        self.assertEqual([f["notExpression"]["filter"]["fieldName"] for f in filters[3:]],
                         ["sessionSource", "sessionMedium"])

    def test_no_rows_is_distinct_from_zero(self):
        self.assertEqual(report.ga_rows({})["rows"], {})
        zero = report.ga_rows({"metricHeaders":[{"name":"eventCount"}],
                               "rows":[{"metricValues":[{"value":"0"}]}]})
        self.assertEqual(zero["rows"]["all"]["eventCount"], 0)
        self.assertNotEqual(report.fmt(None), report.fmt(0))
        self.assertEqual(report.ga_rows({"error":"HTTP 403"}), {"error":"HTTP 403"})

    def test_aggregate_and_untrusted_query(self):
        data = {"at":"today","ga":{"visits":{"rows":{"all":{"totalUsers":7}}},
                "events":{"rows":{"program_download":{"totalUsers":3,"eventCount":6},
                                  "program_demo_download":{"totalUsers":13,"eventCount":30}}}},
                "search":{"pages":{"/program/":{"queries":[{"keys":["<script>"],"ctr":0,
                            "position":0,"impressions":0,"clicks":0}]}}}}
        page = report.render(data)
        self.assertIn("PDF 요청 사용자<b>3</b>", page)
        self.assertIn("&lt;script&gt;", page)
        self.assertNotIn("<script>", page)
        self.assertNotIn("0.0%", page)

    def test_realtime_metrics_and_dates(self):
        seen = []
        def record(session, url, body=None):
            seen.append((url,body))
            return {"reports":[{}]*5} if "batchRun" in url else {}
        original = report.read
        report.read = record
        try:
            clock = dt.datetime(2027,1,3,0,30,tzinfo=report.KST)
            ga = report.google_report(None, "1", clock, 1)
            search = report.search_report(None, clock, 1)
        finally:
            report.read = original
        self.assertEqual(ga["range"]["endDate"], "2027-01-03")
        self.assertEqual(search["range"]["endDate"], "2027-01-02")
        self.assertEqual(seen[1][1]["metrics"], [{"name":"eventCount"}])
        self.assertEqual(set(search["pages"]), set(report.PATHS[:2]))


if __name__ == "__main__":
    unittest.main()
