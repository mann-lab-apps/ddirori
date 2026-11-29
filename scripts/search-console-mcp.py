# /// script
# requires-python = ">=3.11"
# dependencies = ["google-auth[requests]>=2,<3", "mcp>=1.26,<2"]
# ///
"""Read Google Search Console for Ddirori Score."""

import os
import re
from datetime import date
from typing import Any
from urllib.parse import quote

from google.auth.exceptions import GoogleAuthError
from google.auth.transport.requests import AuthorizedSession
from google.oauth2 import service_account
from mcp import types
from mcp.server.fastmcp import FastMCP
from requests import RequestException

SITE = "sc-domain:ddirori.com"
ORIGIN = "https://ddirori.com"
SCOPE = "https://www.googleapis.com/auth/webmasters.readonly"
SITE_API = "https://www.googleapis.com/webmasters/v3/sites/" + quote(SITE, safe="")
SITEMAP_API = SITE_API + "/sitemaps/" + quote(ORIGIN + "/sitemap.xml", safe="")
INSPECT_API = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect"

mcp = FastMCP("Ddirori Search Console")


class SearchConsoleError(Exception):
    def __init__(self, status_code):
        self.status_code = status_code


def read_json(session, method, url, **kwargs):
    response = session.request(method, url, timeout=12, allow_redirects=False, **kwargs)
    if response.status_code != 200:
        raise SearchConsoleError(response.status_code)
    data = response.json()
    if not isinstance(data, dict):
        raise ValueError("Expected a Search Console response object.")
    return data


def capture(read):
    try:
        return read()
    except SearchConsoleError as error:
        return {"status": "api_error", "http_status": error.status_code}
    except GoogleAuthError:
        return {"status": "auth_error"}
    except (KeyError, TypeError, ValueError):
        return {"status": "invalid_response"}
    except RequestException:
        return {"status": "unavailable"}


def inspect_page(session, url):
    body = {"inspectionUrl": url, "siteUrl": SITE, "languageCode": "ko-KR"}
    result = read_json(session, "POST", INSPECT_API, json=body)
    return {"status": "reported", **result["inspectionResult"]["indexStatusResult"]}


def get_sitemap(session):
    return {"status": "reported", **read_json(session, "GET", SITEMAP_API)}


def search_rows(session, body):
    rows = read_json(session, "POST", SITE_API + "/searchAnalytics/query", json=body).get("rows", [])
    if not isinstance(rows, list):
        raise ValueError("Expected a list of Search Console rows.")
    return {"status": "reported" if rows else "no_rows", "rows": rows}


def get_report(session, url, start_date, end_date):
    filters = [
        {"dimension": "country", "operator": "equals", "expression": "kor"},
        {"dimension": "page", "operator": "equals", "expression": url},
    ]
    query = {
        "startDate": start_date.isoformat(),
        "endDate": end_date.isoformat(),
        "dataState": "final",
        "dimensionFilterGroups": [{"filters": filters}],
    }
    performance = {}
    inspection = capture(lambda: inspect_page(session, url))
    sitemap = capture(lambda: get_sitemap(session))
    for search_type in ("web", "image"):
        body = {**query, "type": search_type}
        performance[search_type] = {
            "totals": capture(lambda: search_rows(session, {**body, "rowLimit": 1})),
            "queries": capture(lambda: search_rows(session, {**body, "dimensions": ["query"], "rowLimit": 25})),
        }
    return {"page": url, "country": "KR", "period_pt": [query["startDate"], query["endDate"]],
            "inspection": inspection, "sitemap": sitemap, "performance": performance}


@mcp.tool(annotations=types.ToolAnnotations(readOnlyHint=True), structured_output=True)
def get_score_search_status(page_path: str, start_date: date, end_date: date) -> dict[str, Any]:
    """Read indexed URL status, sitemap status, and finalized KR Google search performance.

    Use a canonical /score/ path with a trailing slash. Search dates are inclusive
    and in US Pacific time. Web and image results each include totals and up to
    25 queries. No rows and explicit zero totals are distinct.
    """
    if not re.fullmatch(r"/score/(?:[a-z0-9-]+/)*", page_path):
        return {"status": "invalid_page", "message": "Use a canonical /score/ path ending in /."}
    if end_date < start_date:
        return {"status": "invalid_period", "message": "End date must be on or after start date."}

    credential_file = os.environ.get("GOOGLE_APPLICATION_CREDENTIALS")
    if not credential_file:
        return {"status": "credentials_missing", "message": "Set GOOGLE_APPLICATION_CREDENTIALS."}
    try:
        credentials = service_account.Credentials.from_service_account_file(credential_file, scopes=[SCOPE])
    except (OSError, ValueError, GoogleAuthError):
        return {"status": "invalid_credentials", "message": "Check the local service account file."}

    with AuthorizedSession(credentials, refresh_timeout=12) as session:
        return get_report(session, ORIGIN + page_path, start_date, end_date)


if __name__ == "__main__":
    mcp.run()
