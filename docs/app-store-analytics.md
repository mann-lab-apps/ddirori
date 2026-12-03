# 띠로리 스코어 App Store 분석

`get_score_acquisition`은 띠로리 스코어(Apple ID `6808164371`)의 대한민국 스토어 데이터를 Apple 보고서 날짜로 조회한다. 시작일과 종료일을 모두 포함한다. 서버는 기존 App Store Connect Analytics Reports를 GET으로 읽고 Standard 보고서의 압축 파일을 메모리에서 집계한다.

## 첫 연결

1. App Store Connect의 **사용자 및 액세스 → 통합**에서 Analytics Reports를 읽을 수 있는 팀 API 키를 확인한다. Apple은 `Admin`, `Sales and Reports`, `Finance` 역할의 보고서 조회를 허용한다. 이 앱의 보고서 접근이 확인된 키가 있으면 재사용하고, 조회용 키를 새로 발급할 때는 `Sales and Reports` 역할을 사용한다. [Apple Analytics API 역할](https://developer.apple.com/documentation/appstoreconnectapi/analytics)
2. 키 ID와 발급자 ID, 다운로드한 `.p8`의 전체 PEM 텍스트를 각각 `key_id`, `issuer_id`, `key`로 로컬 JSON에 저장한다. 기본 경로는 `~/.config/ddirori/app-store-connect.json`이다. 파일 권한은 `0600`으로 하고 이미 안전한 외부 경로가 있으면 `DDIRORI_ASC_API_KEY_JSON`에 파일 경로만 전달한다.
3. 새 환경에서는 체크아웃의 루트에서 아래 명령으로 서버를 등록한다. 등록된 환경에서는 새 Codex 세션에서 `get_score_acquisition`을 호출한다.

```sh
codex mcp add ddirori-app-store -- "$(command -v uv)" run "$PWD/scripts/app-store-analytics-mcp.py"
```

실험의 첫 비교는 종료일까지 집계가 끝난 7일을 사용한다. `report_request_missing`이면 App Store Connect 관리자가 앱에 대한 `ONGOING` Analytics Reports를 최초 생성해야 한다. Apple의 안내 기준으로 첫 보고서 생성에는 1~2일이 걸린다. 오래된 기간은 Apple의 보관 기간과 스냅샷 제공 범위에 영향을 받는다. [Apple 보고서 조회 및 권한](https://developer.apple.com/documentation/appstoreconnectapi/downloading-analytics-reports) · [보고서 보관 안내](https://developer.apple.com/documentation/analytics-reports)

## 수치 읽기

| 결과 필드 | 산출 기준 |
| --- | --- |
| `impressions` | Discovery and Engagement의 `Impression` 행 전체 |
| `search_impressions` | 위 값 중 `Source Type = App Store search` |
| `product_page_views` | 같은 보고서의 `Event = Page view`, `Page Type = Product page` |
| `first_time_downloads` | App Store Downloads의 `Download Type = First-time Download` |

위 노출은 Apple 보고서의 목록 노출 수다. 대시보드의 전체 노출에는 상품 페이지 조회도 포함되므로 기존 **32→100회** 목표와 비교할 때는 동일한 대시보드 지표를 쓰거나, 첫 실측에서 두 수치를 대조한 후 비교 기준을 정한다. 최초 다운로드 목표는 **3→5건**이다. [Apple 목록 노출과 검색 소스](https://developer.apple.com/documentation/analytics-reports/app-store-discovery-and-engagement) · [Apple 대시보드 지표](https://developer.apple.com/help/app-store-connect-analytics/reference/metrics-definitions/) · [Apple 다운로드 유형](https://developer.apple.com/documentation/analytics-reports/app-download)

`reported_sum`은 제공된 행만 더한 값이다. 행이 비면 `null`이고 명시적으로 0이 보고되면 0이다. `partial`이면 조회된 합계와 함께 `missing_dates`와 `provisional_dates`를 확인한다. 같은 날짜가 뒤늦게 수정되면 가장 최근에 처리된 배치로 그 날짜의 집계를 대체한다. [Apple 데이터 보정과 완결성](https://developer.apple.com/documentation/analytics-reports/data-completeness-corrections)

## 검증

```sh
uv run --with 'mcp>=1.26,<2' --with 'httpx>=0.28,<1' \
  --with 'PyJWT[crypto]>=2.10,<3' python -B scripts/test-app-store-analytics-mcp.py
```
