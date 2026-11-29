"""Regression coverage for report corrections, coverage, and read-only requests."""

import gzip
import hashlib
import runpy
import shutil
import tempfile
import unittest
from datetime import date
from pathlib import Path

import httpx
import jwt
from cryptography.hazmat.primitives.asymmetric import ec
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

SCRIPT = Path(__file__).with_name("app-store-analytics-mcp.py").resolve()
server = runpy.run_path(str(SCRIPT))
APP_ID = server["APP_ID"]
API = server["API"]
DISCOVERY = server["DISCOVERY"]
DOWNLOADS = server["DOWNLOADS"]


def entry(resource_id, **attributes):
    return {"id": resource_id, "attributes": attributes}


class ReportTest(unittest.TestCase):
    def test_aggregates_latest_daily_batches_and_all_segments(self):
        key = ec.generate_private_key(ec.SECP256R1())
        request_path = f"/v1/apps/{APP_ID}/analyticsReportRequests"
        discovery_columns = "Date\tApp Apple Identifier\tTerritory\tCounts\tEvent\tPage Type\tSource Type\n"
        download_columns = "Date\tApp Apple Identifier\tTerritory\tCounts\tDownload Type\n"
        start, end = date(2026, 11, 20), date(2026, 11, 21)
        tables = {
            "new-a": discovery_columns + f"2026-11-20\t{APP_ID}\tKOR\t8\tImpression\tNo page\tApp Store search\n"
            f"2026-11-21\t{APP_ID}\tUSA\t21\tImpression\tNo page\tApp Store browse\n",
            "new-b": discovery_columns + f"2026-11-20\t{APP_ID}\tKR\t2\tImpression\tNo page\tApp Store browse\n"
            f"2026-11-20\t{APP_ID}\tKR\t3\tPage view\tProduct page\tApp Store search\n"
            "2026-11-20\t888\tKR\t30\tImpression\tNo page\tApp Store search\n",
            "old": discovery_columns + f"2026-11-20\t{APP_ID}\tKOR\t80\tImpression\tNo page\tApp Store search\n"
            f"2026-11-21\t{APP_ID}\tKOR\t50\tImpression\tNo page\tApp Store search\n",
            "downloads": download_columns + f"2026-11-20\t{APP_ID}\tKOR\t0\tFirst-time Download\n"
            f"2026-11-20\t{APP_ID}\tKR\t20\tRedownload\n"
            f"2026-11-21\t{APP_ID}\tKR\t4\tFirst-time Download\n",
        }
        archives = {name: gzip.compress(table.encode()) for name, table in tables.items()}

        def segments(*names):
            return [entry(name, url=f"https://downloads.example/{name}", sizeInBytes=len(archives[name]),
                          checksum=hashlib.md5(archives[name], usedforsecurity=False).hexdigest())
                    for name in names]

        routes = {
            request_path: [entry("r1", accessType="ONGOING")],
            "/v1/analyticsReportRequests/r1/reports": [entry("a", name=f"{DISCOVERY} Standard"),
                                                       entry("b", name=f"{DOWNLOADS} Standard")],
            "/v1/analyticsReports/a/instances": [entry("old", processingDate="2026-11-22")],
            "/v1/analyticsReports/b/instances": [entry("first", processingDate="2026-11-24")],
            "/v1/analyticsReportInstances/new/segments": segments("new-a", "new-b"),
            "/v1/analyticsReportInstances/first/segments": segments("downloads"),
        }

        def respond(request):
            self.assertEqual(request.method, "GET")
            path = request.url.path
            if request.url.host == "downloads.example":
                self.assertNotIn("authorization", request.headers)
                return httpx.Response(200, stream=httpx.ByteStream(archives[path[1:]]))
            token = request.headers["Authorization"].removeprefix("Bearer ")
            claims = jwt.decode(token, key.public_key(), algorithms=["ES256"], audience="appstoreconnect-v1")
            if path.endswith("/instances"):
                self.assertEqual(request.url.params.get("filter[granularity]"), "DAILY")
                self.assertEqual(claims["scope"], [f"GET {path}?filter[granularity]=DAILY"])
            else:
                self.assertEqual(claims["scope"], [f"GET {path}"])
            if path == "/v1/analyticsReports/a/instances":
                if request.url.params.get("cursor"):
                    return httpx.Response(200, json={"data": [entry("new", processingDate="2026-11-24")]})
                return httpx.Response(200, json={"data": routes[path], "links": {
                    "next": f"{API}{path}?cursor=p2&filter[granularity]=DAILY",
                }})
            return httpx.Response(200, json={"data": routes[path]})

        with httpx.Client(transport=httpx.MockTransport(respond)) as http:
            api = server["AppleReports"](http, {"key": key, "key_id": "test", "issuer_id": "test"})
            has_requests, reports = server["load_reports"](api, start, end)
        self.assertTrue(has_requests)
        self.assertEqual(reports[DISCOVERY][end], {})
        self.assertEqual(reports[DOWNLOADS][start]["first_time_downloads"], 0)
        result = server["summarize"](reports, start, end, date(2026, 11, 29))
        self.assertEqual(result["impressions"]["reported_sum"], 10)
        self.assertEqual(result["search_impressions"]["reported_sum"], 8)
        self.assertEqual(result["product_page_views"]["reported_sum"], 3)
        self.assertEqual(result["impressions"]["status"], "partial")
        self.assertEqual(result["impressions"]["missing_dates"], [end.isoformat()])
        self.assertEqual(result["first_time_downloads"]["reported_sum"], 4)
        self.assertEqual(result["first_time_downloads"]["status"], "reported")

    def test_missing_rows_and_explicit_zero(self):
        day = date(2026, 11, 20)
        reports = {DISCOVERY: {}, DOWNLOADS: {day: {"first_time_downloads": 0}}}
        result = server["summarize"](reports, day, day, day)
        self.assertIsNone(result["impressions"]["reported_sum"])
        self.assertEqual(result["impressions"]["status"], "no_rows")
        self.assertEqual(result["first_time_downloads"]["reported_sum"], 0)
        self.assertEqual(result["first_time_downloads"]["status"], "partial")
        self.assertEqual(result["first_time_downloads"]["provisional_dates"], [day.isoformat()])


class MCPTest(unittest.IsolatedAsyncioTestCase):
    async def test_stdio_exposes_structured_read_only_tool(self):
        with tempfile.TemporaryDirectory() as directory:
            process = StdioServerParameters(
                command=shutil.which("uv"),
                args=["run", str(SCRIPT)],
                env={"DDIRORI_ASC_API_KEY_JSON": str(Path(directory) / "missing.json")},
            )
            async with stdio_client(process) as (read, write):
                async with ClientSession(read, write) as client:
                    await client.initialize()
                    tools = (await client.list_tools()).tools
                    self.assertEqual([tool.name for tool in tools], ["get_score_acquisition"])
                    self.assertTrue(tools[0].annotations.readOnlyHint)
                    result = await client.call_tool("get_score_acquisition", {
                        "start_date": "2026-11-20", "end_date": "2026-11-26",
                    })
                    self.assertFalse(result.isError)
                    self.assertEqual(result.structuredContent["status"], "credentials_missing")


if __name__ == "__main__":
    unittest.main()
