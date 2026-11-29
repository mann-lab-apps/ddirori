# /// script
# requires-python = ">=3.11"
# dependencies = ["httpx>=0.28,<1", "mcp>=1.26,<2", "PyJWT[crypto]>=2.10,<3"]
# ///
"""Read South Korean acquisition metrics for Ddirori Score from Apple reports."""

import csv
import gzip
import hashlib
import io
import json
import logging
import os
import time
from datetime import UTC, date, datetime, timedelta
from pathlib import Path
from typing import Any
from urllib.parse import quote, urlencode, urlsplit

import httpx
import jwt
from mcp import types
from mcp.server.fastmcp import FastMCP

APP_ID = "6808164371"
API = "https://api.appstoreconnect.apple.com"
KEY_PATH = Path.home() / ".config" / "ddirori" / "app-store-connect.json"
KOREA = {"kor", "kr", "korea", "south korea", "korea, republic of", "republic of korea"}
DISCOVERY = "App Store Discovery and Engagement"
DOWNLOADS = "App Store Downloads"
METRICS = {
    DISCOVERY: ("impressions", "search_impressions", "product_page_views"),
    DOWNLOADS: ("first_time_downloads",),
}


class ReportError(Exception):
    pass


class AppleReports:
    def __init__(self, http, credentials):
        self.http = http
        self.credentials = credentials

    def api_rows(self, path, params=None):
        url = httpx.URL(API + path, params=params)
        seen = set()
        while url is not None:
            if (url.scheme, url.host, url.port, url.path) != (
                "https", "api.appstoreconnect.apple.com", None, path
            ) or url.userinfo or url in seen:
                raise ReportError("Unexpected Apple report pagination link.")
            seen.add(url)
            query = urlencode([
                (name, value) for name, value in url.params.multi_items()
                if name not in {"limit", "cursor", "sort"}
            ], safe="[]")
            scope = f"GET {path}" + (f"?{query}" if query else "")
            now = int(time.time())
            token = jwt.encode(
                {"iss": self.credentials["issuer_id"], "iat": now, "exp": now + 300,
                 "aud": "appstoreconnect-v1", "scope": [scope]},
                self.credentials["key"], algorithm="ES256",
                headers={"kid": self.credentials["key_id"]},
            )
            try:
                response = self.http.get(url, headers={"Authorization": f"Bearer {token}"})
                response.raise_for_status()
            except httpx.HTTPStatusError as error:
                status = error.response.status_code
                hint = " Check the Sales and Reports key and app access." if status in (401, 403) else ""
                raise ReportError(f"Apple Analytics Reports returned HTTP {status}.{hint}") from None
            except httpx.RequestError:
                raise ReportError("Could not reach Apple Analytics Reports.") from None
            document = response.json()
            yield from document["data"]
            next_url = document.get("links", {}).get("next")
            url = httpx.URL(next_url) if next_url else None

    def segment_text(self, attributes):
        url = attributes["url"]
        parsed = urlsplit(url)
        if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password:
            raise ReportError("Apple returned an invalid report download URL.")
        try:
            with self.http.stream("GET", url, headers={"Accept-Encoding": "identity"}) as response:
                response.raise_for_status()
                payload = b"".join(response.iter_raw())
        except httpx.HTTPError:
            raise ReportError("Apple report download failed.") from None
        if "sizeInBytes" in attributes and len(payload) != attributes["sizeInBytes"]:
            raise ReportError("Apple report segment size did not match.")
        checksum = attributes.get("checksum")
        if checksum and hashlib.md5(payload, usedforsecurity=False).hexdigest() != checksum.lower():
            raise ReportError("Apple report segment checksum did not match.")
        if payload.startswith(b"\x1f\x8b"):
            payload = gzip.decompress(payload)
        return payload.decode("utf-8-sig")


def add_segment(days, text, report_name, start, end):
    reader = csv.DictReader(io.StringIO(text), delimiter="\t")
    fields = {"Date", "App Apple Identifier", "Territory", "Counts"}
    if report_name == DISCOVERY:
        fields.update(("Event", "Page Type", "Source Type"))
    else:
        fields.add("Download Type")
    if not fields.issubset(reader.fieldnames or ()):
        raise ReportError(f"Unexpected table columns in {report_name}.")
    for row in reader:
        if row["App Apple Identifier"] != APP_ID:
            continue
        day = date.fromisoformat(row["Date"])
        if not start <= day <= end:
            continue
        counts = days.setdefault(day, {})
        if row["Territory"].strip().lower() not in KOREA:
            continue
        if report_name == DISCOVERY:
            event = row["Event"].strip().lower()
            if event == "impression":
                keys = ["impressions"]
                if row["Source Type"].strip().lower() == "app store search":
                    keys.append("search_impressions")
            elif event == "page view" and row["Page Type"].strip().lower() == "product page":
                keys = ["product_page_views"]
            else:
                continue
        elif row["Download Type"].strip().lower() == "first-time download":
            keys = ["first_time_downloads"]
        else:
            continue
        count = int(row["Counts"])
        if count < 0:
            raise ReportError("Apple report contained a negative event count.")
        for key in keys:
            counts[key] = counts.get(key, 0) + count


def load_reports(api, start, end):
    requests = list(api.api_rows(f"/v1/apps/{APP_ID}/analyticsReportRequests", {"limit": 100}))
    instances = {name: {} for name in METRICS}
    for request in requests:
        priority = int(request["attributes"]["accessType"] == "ONGOING")
        report_path = f"/v1/analyticsReportRequests/{quote(request['id'], safe='')}/reports"
        for report in api.api_rows(report_path, {"limit": 100}):
            name = report["attributes"]["name"].removesuffix(" Standard")
            if name not in METRICS:
                continue
            instance_path = f"/v1/analyticsReports/{quote(report['id'], safe='')}/instances"
            params = {"limit": 200, "filter[granularity]": "DAILY"}
            for instance in api.api_rows(instance_path, params):
                processed = date.fromisoformat(instance["attributes"]["processingDate"])
                if processed >= start:
                    instances[name][instance["id"]] = (processed, priority)

    reports = {}
    for name, entries in instances.items():
        latest = {}
        for instance_id in sorted(entries, key=lambda key: (entries[key], key), reverse=True):
            if len(latest) == (end - start).days + 1:
                break
            path = f"/v1/analyticsReportInstances/{quote(instance_id, safe='')}/segments"
            days = {}
            for segment in api.api_rows(path, {"limit": 100}):
                add_segment(days, api.segment_text(segment["attributes"]), name, start, end)
            # Later processing replaces an entire date, including any now-missing Korean rows.
            for day, counts in days.items():
                latest.setdefault(day, counts)
        reports[name] = latest
    return bool(requests), reports


def summarize(reports, start, end, today):
    dates = [start + timedelta(days=offset) for offset in range((end - start).days + 1)]
    result = {}
    for name, metrics in METRICS.items():
        days = reports[name]
        ready_after = timedelta(days=3 if name == DISCOVERY else 2)
        for metric in metrics:
            reported = [day for day in dates if metric in days.get(day, {})]
            missing = [day.isoformat() for day in dates if day not in reported]
            provisional = [day.isoformat() for day in dates if today - day < ready_after]
            result[metric] = {
                "reported_sum": sum(days[day][metric] for day in reported) if reported else None,
                "missing_dates": missing,
                "provisional_dates": provisional,
                "status": "no_rows" if not reported else "partial" if missing or provisional else "reported",
            }
    return result


mcp = FastMCP("Ddirori App Store Analytics")
# HTTP request logging includes Apple's temporary signed download URLs.
logging.getLogger("httpx").setLevel(logging.WARNING)
logging.getLogger("httpcore").setLevel(logging.WARNING)


@mcp.tool(annotations=types.ToolAnnotations(readOnlyHint=True), structured_output=True)
def get_score_acquisition(start_date: date, end_date: date) -> dict[str, Any]:
    """Read KR acquisition for Score over inclusive Apple report dates (YYYY-MM-DD).

    Reports App Store list impressions (all and search source), product page views
    and first-time downloads. Missing report rows are distinguished from zero.
    """
    if end_date < start_date:
        return {"status": "invalid_period", "message": "End date must be on or after start date."}
    file = Path(os.environ.get("DDIRORI_ASC_API_KEY_JSON") or KEY_PATH).expanduser()
    if not file.is_file():
        return {
            "status": "credentials_missing",
            "message": "Configure the local Sales and Reports key. See docs/app-store-analytics.md.",
        }
    try:
        credentials = json.loads(file.read_text(encoding="utf-8"))
        if not all(isinstance(credentials.get(field), str) and credentials[field].strip()
                   for field in ("issuer_id", "key_id", "key")):
            raise ValueError
    except (AttributeError, OSError, ValueError):
        return {"status": "invalid_credentials", "message": "Check the local key file format."}
    try:
        with httpx.Client(timeout=30, follow_redirects=False) as http:
            has_requests, reports = load_reports(AppleReports(http, credentials), start_date, end_date)
    except jwt.PyJWTError:
        return {"status": "invalid_credentials", "message": "Check the private key PEM format."}
    except ReportError as error:
        return {"status": "report_error", "message": str(error)}
    except (KeyError, TypeError, ValueError, AttributeError, OSError):
        return {"status": "report_error", "message": "Apple returned unreadable report data."}
    return {
        "status": "ok" if has_requests else "report_request_missing",
        "app_id": APP_ID,
        "territory": "KOR",
        "start_date": start_date.isoformat(),
        "end_date": end_date.isoformat(),
        "metrics": summarize(reports, start_date, end_date, datetime.now(UTC).date()),
    }


if __name__ == "__main__":
    mcp.run(transport="stdio")
