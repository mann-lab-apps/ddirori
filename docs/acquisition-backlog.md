# 띠로리 스코어 유입 개선 백로그

최종 갱신: 2026-12-28. 악보앱의 다운로드를 늘리기 위해 가장 쉬운 유입 개선부터 한 가지씩 시도한다.

## 목표와 운영 방식

- **현재 웹 실험은 [기존 콘텐츠의 대한민국 Google 웹 검색 CTR](#score-titles-ctr) 개선을 우선한다.** 생일 악보에 이어 나머지 54개 페이지로 제목 실험을 확대했다. 신규 발행과 악보 재편집은 보류한다. [12/28 색인·기준선 점검과 후속 프롬프트](#score-title-ctr-check) · [고향의 봄 설명 후보](#hometown-ctr-description)
- 핵심 지표: App Store Connect 최초 다운로드 **3 → 5건**.
- 보조 마일스톤: App Store Connect 노출 **32 → 100회**. 기존 화면의 기간 길이와 국가 필터를 확인하고 같은 조건으로 비교한다.
- 웹 방문과 검색 노출은 원인을 파악하는 참고 지표다. App Store 노출과 합산하지 않는다.
- 한 번에 개선 하나만 실행한다. 변경일과 비교 기간을 기록하고 결과를 본 뒤 다음 항목을 고른다.
- 스토어 노출 100회 미만이면 노출 확대가 충분히 실행됐는지부터 본다. 100회 이상에서 다운로드 5건 이상이면 같은 방법을 한 번 더 시도하고, 미달이면 유입 경로와 스토어 소개를 점검해 다음 개선 하나를 고른다. 작은 표본이므로 한 번의 달성으로 효과를 확정하지 않는다.
- 수집되지 않은 데이터는 0으로 처리하지 않는다. 본인·설정 테스트 접속은 구분해서 본다.

### 12/3 관찰할 지표와 다음 판단

이미 공개한 웹 실험의 데이터가 쌓이는 동안 새 변경은 보류한다. 건수와 세션 수를 먼저 보고, 반복 신호가 생기면 한 단계만 개선한다.

| 지표 | 읽는 곳 | 현재 확인한 값 |
| --- | --- | --- |
| 스토어 전체 노출·최초 다운로드 | App Store Connect. 비교할 때 같은 기간 길이·국가·정의를 사용 | 11/26~30 API 조회 인증 미설정. 기존 화면의 32회·3건은 목표 기준점이다. |
| 웹 검색 노출·클릭 | Search Console의 대한민국 웹·이미지 확정분. 네이버 노출은 서치어드바이저에서 확인 | 11/26~12/1 PT, 고향의 봄 웹 노출 1회·클릭 0회. 해당 URL의 이미지 노출 0회. |
| 악보 PDF 버튼·App Store 이동 이벤트 | GA4 운영 호스트·대한민국·QA 제외. 이벤트 수와 발생 세션을 기간·페이지별로 기록 | 11/26~30 KST의 반환 행은 11/29 징글벨과 바흐 PDF 클릭 각 1회, 지원 페이지의 스토어 이동 1회다. 12/1~3은 행 없음·집계 대기다. |

단계별 수치는 각 출처에서 읽는다. PDF 버튼 이벤트는 버튼 클릭을 세고, 스토어 이동 이벤트는 웹에서 스토어 링크를 누른 횟수를 센다. 11/29 스토어 이동은 `/support/`에서 발생했다. 악보를 거쳐 설치까지 이어졌다는 근거는 아직 없다. 검색 실적은 PT 확정분, 웹 이벤트는 KST에서 일반 처리 시간 48시간이 지난 구간, 스토어 수치는 Apple 보고서의 집계 날짜를 사용한다. [Search Console 확정분](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) · [GA4 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko) · [Apple 지표 정의](https://developer.apple.com/help/app-store-connect-analytics/reference/metrics-definitions/)

- 검색 노출이 적으면 색인 상태와 유입 채널을 먼저 확인한다. 검색 방문이 반복되고 곡 이동이나 PDF 클릭이 약하면 그 동선 한 곳을 점검한다.
- 스토어 전체 노출이 목표에 도달했는데 최초 다운로드가 미달하면 상품 페이지의 첫 문구나 첫 화면 중 하나를 검토한다. 현재 스토어 수치는 인증상 미조회로 표시하고, 비교에는 먼저 기존 App Store Connect 화면의 동일한 지표를 사용한다. [스토어 조회 기준](app-store-analytics.md)
- 12/9 KST에 캐럴·가이드·네이버의 기존 조회를 모아 검색 노출, 악보 방문과 버튼 이벤트를 한 번 읽는다. 12/14 KST에는 이미지와 고향의 봄 본문 변경을 후속 점검한다. 같은 주에 여러 변화가 있었다면 관찰한 증감을 각 변경의 효과로 단정하지 않는다.

## 현재 진행 상황

| 작업 | 상태와 근거 |
|---|---|
| 공식 웹·GA 연결 | 완료. `ddirori.com` 배포 및 GA 콘솔 수집 확인 |
| Google 검색 등록 | 사용자 등록 완료 확인. `/score/` 실제 URL 테스트 통과, 실제 색인·검색 유입은 관찰 |
| Naver 검색 등록 | 사이트 목록 추가와 홈페이지 소유확인 태그 배포 확인. 소유확인·사이트맵·수집 요청의 최종 처리 결과는 콘솔에서 확인 |

등록 대상은 `https://ddirori.com`, 사이트맵은 `https://ddirori.com/sitemap.xml`, 우선 관찰할 페이지는 `https://ddirori.com/score/`다.

## 다음 작업

우선순위는 실행 순서의 후보이며 전체를 한꺼번에 적용하지 않는다. 소요 시간은 작업 예상치다.

| ID | 우선순위 | 작업 | 시작 조건과 최소 실행 | 완료 기준 |
|---|---|---|---|---|
| O1 | 먼저 관찰 | 검색 등록 결과 확인 | Google URL 검사와 Naver 요청 결과를 확인. 수집 오류가 있으면 그 오류 하나부터 해결 | 색인·수집 상태와 확인일 기록. 정상 요청은 매일 반복 제출하지 않음 |
| G1 | 다음 후보 | 기존 SNS·블로그 프로필에 소개 링크 추가 | 이미 운영 중인 채널 하나가 있으면 실행. 약 5분. 없으면 보류 | `/score/` 링크 하나 게시, 게시일과 채널 기록. `utm_source`, `utm_medium`, `utm_campaign`으로 구분 |
| G2 | 구현 완료·관찰 대기 | 웹 검색 제목·설명 개선 | 2026-11-12 사용자 요청으로 적용 | 제목 `PDF 악보 뷰어·필기 앱 \| 띠로리 스코어`, 설명은 기능·지원 기기 중심으로 정리. 배포 후 검색어·노출·클릭 관찰 |
| G3 | 대기 | PDF 악보 사용자 채널 한 곳에 사용 장면 소개 | 기존 링크만으로 유입이 약할 때. 스크린샷 2장과 짧은 설명부터, 약 30분. 영상은 필요할 때 추가 | 실제 악보 열기·필기·연습 흐름을 보여주는 글 1건과 추적 링크. 허용된 채널에서 직접 게시하고 게시일 기록 |
| S1 | 대기 | 짧은 질문과 답변 보완 | 검색어·사용자 질문에서 정보 부족이 보일 때. 일반 SEO와 AI 검색 공통 | 무료 여부·지원 기기·PDF 가져오기 등 실제 질문 하나에 답하는 본문 추가. 기존 설명과 공개 기능을 먼저 확인 |
| S2 | 구현 완료·관찰 대기 | 앱 구조화 데이터 적용 | 2026-11-12 App Store 공개 1.0.2, 무료, 최소 iOS 15.0 확인 | `SoftwareApplication`에 현재 이름 Clef & Staff·새 이름 띠로리 스코어·지원 OS·무료 가격·설치 링크 반영. JSON과 본문 일치 확인. 검색 특수 표시를 보장하지 않음 |
| S3 | 공개·관찰 대기 | iPad PDF 악보 사용 가이드 | 11/26 최초 공개. 11/27 파일 찾기·필기한 사본 공유 안내와 목차 보강 | Search Console에서 해당 URL의 색인 상태와 국내 웹 검색 노출·클릭 확인 |
| A1 | 후순위 | AI 검색 접근성과 유입 확인 | 기본 색인·본문 정리 이후 | 대상 AI 검색 서비스의 공식 크롤러 정책을 확인해 의도치 않은 차단만 점검. 식별 가능한 추천 유입이 있으면 GA에서 관찰. AI 답변 노출을 위한 별도 도구 구매는 보류 |

G1·G2·G3가 2026-11-11에 나열했던 나머지 세 작업이다. G2는 SEO 항목과 중복되므로 별도 작업으로 늘리지 않는다. 기존 개발 블로그에 제작기를 올리는 방법을 검토 중이며, 다음은 이번 SEO 변경 배포 후 검색 유입을 관찰한다.

## SEO와 AI 검색 적용 원칙

Google의 AI Overviews·AI Mode는 일반 SEO 기본 원칙을 공유하며, 별도의 특수 최적화나 전용 스키마가 필수는 아니다. 우선 색인 가능 여부, 본문에 드러나는 정확한 기능 설명, 내부 링크를 정리한다. 이 원칙을 모든 AI 서비스의 정책으로 일반화하지 않고 다른 서비스는 실행 시 공식 문서를 확인한다. [Google AI 검색 안내](https://developers.google.com/search/docs/appearance/ai-features)

검색 제목은 페이지 내용을 구체적이고 간결하게 설명한다. 구조화 데이터는 본문과 일치하게 작성하며 특수 검색 표시를 보장하지 않는다. [검색 제목 안내](https://developers.google.com/search/docs/appearance/title-link), [앱 구조화 데이터 안내](https://developers.google.com/search/docs/appearance/structured-data/software-app)

## 2026년 11월 12일 적용 묶음

사용자 요청으로 G2·S2와 웹 글꼴 경량화를 함께 적용했다. 현재 페이지 문자를 포함한 작은 글꼴을 우선 로드하고, 새 문자는 원본 글꼴로 표시한다. 여섯 페이지의 저작권 표기도 MannLab으로 통일했다. 이번에는 묶음 적용 전후를 관찰하며 각 변경의 효과를 따로 추정하지 않는다.

## 실행 기록

각 실행 뒤 한 줄씩 추가한다. 아직 실행하지 않은 작업의 결과는 만들지 않는다.

| 변경일 | 작업 ID와 실제 변경 | 비교 기간과 국가 | 스토어 노출·최초 다운로드 전후 | 웹·검색에서 관찰한 신호 | 다음 결정 |
|---|---|---|---|---|---|
| 2026-11-22 | G4 · 홈페이지 첫 화면에 “PDF 악보 앱 살펴보기” 버튼과 “악보 필기·튜너·메트로놈을 한곳에서” 설명 추가. [08:22 KST 배포 완료](https://github.com/mann-lab-apps/ddirori/actions/runs/44961408442) | 비교 후보는 배포 전 11/16~21, 배포 후 11/23~28. 양쪽 모두 월~토 6일 | App Store Connect 전후 값 미확인 | 10/25~11/21 기존 화면에서 활성 사용자 35명, 홈 활성 사용자 34명. 스코어는 제목별 각 1명이며 중복 가능. 비교 기간의 경로별 수치와 클릭 수는 미확인 | 판단 보류. 배포 후 기간이 집계되면 동일 조건으로 GA4 비교 |

G4는 홈페이지 방문자가 첫 화면에서 스코어를 발견하면 소개 페이지와 App Store로 더 많이 이동한다는 가설을 확인한다. 공개 iOS 앱에서 필기·튜너·메트로놈을 제공하는 것을 확인했다. 빌드와 기존 브라우저 검사 177개를 통과했고, 320~1440px 화면 네 가지에서 첫 화면 표시, 가로 넘침 여부, `/score/` 이동을 확인했다.

11월 22일 확인 시점에 배포 이후 온전한 하루가 지나지 않았고 GA4 보고서에 직접 접근할 수 없어 판단을 보류했다. 위 비교 기간은 배포일을 제외하고 요일을 맞춘 후보이며, 배포 전 수집이 정상적이었던 기간인지 먼저 확인한다. 12월 1일경 일일 집계가 반영된 뒤 아래 조건으로 비교한다. [GA4 데이터 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko)

- Ddirori 속성의 날짜·호스트·국가·트래픽 필터를 두 기간에 동일하게 적용한다. 식별 가능한 설정 테스트는 양쪽에서 제외한다. 과거 28일 개요 수치는 참고로 두고 6일 비교 수치는 별도로 조회한다.
- **페이지 및 화면**에서 기준을 **페이지 경로 및 화면 클래스**로 바꾸고 `/`와 `/score/`의 조회수와 활성 사용자를 본다. **이벤트**에서 `score_store_click`의 이벤트 수를 확인하며, 탐색에서 페이지 경로를 함께 볼 수 있으면 `/score/`에서 발생한 클릭으로 좁힌다. 집계 상태와 수집 여부를 확인한 뒤 0건 여부를 판단한다. [페이지 및 화면](https://support.google.com/analytics/answer/12926732?hl=ko) · [이벤트 보고서](https://support.google.com/analytics/answer/12926615?hl=ko)
- 가능하면 **경로 탐색**에서 홈 다음에 스코어로 이동한 흐름을 보고, **방문 페이지**에서 스코어로 시작한 세션 수를 확인한다. [경로 탐색](https://support.google.com/analytics/answer/9317498?hl=ko) · [방문 페이지](https://support.google.com/analytics/answer/12931766?hl=ko)

### 2026년 11월 27일 G4 중간 관찰

Ddirori GA4 MCP에서 속성 ID를 지정해 Data API 보고서를 읽었다. 한국 시간 기준 11/16~17과 11/23~24의 월·화 이틀씩 비교했다. 배포일과 종료 후 48시간이 지나지 않은 날짜를 제외했다. 호스트는 `ddirori.com`과 `www.ddirori.com`, 국가는 전체다. 양쪽에서 세션 소스 `codex_setup`·`release_check`, 매체 `qa`·`internal_validation`, 캠페인 접두어 `studio_release_validation_`을 제외했다. 태그 없는 운영자 방문은 구별하기 어렵다.

| GA4 지표 | 배포 전 11/16~17 | 배포 후 11/23~24 |
|---|---|---|
| 홈 활성 사용자 / 조회수 | 3명 / 3회 | 3명 / 3회 |
| 홈에서 시작한 세션 | 3 | 3 |
| 스코어 경로 활성 사용자 / 조회수 | 행 없음 | 행 없음 |
| `score_store_click` | 행 없음 | 행 없음 |
| 홈을 직전 페이지로 하는 스코어 조회 / 스코어에서 시작한 세션 | 행 없음 | 행 없음 |

스코어 경로는 `/score/`와 빌드에서 제공하는 주소 변형을 조회했다. 11/23은 호스트와 QA 조건을 풀어도 속성 전체의 이벤트 행이 반환되지 않았다. 빈 행은 집계 응답 상태로 기록했다. 스토어 노출·최초 다운로드는 이 조회에서 확인하지 못했다.

11/22에는 무료 음악수업 버튼도 홈 첫 화면에 추가됐다. 11/26의 [스코어 1.1.0 소개 반영](https://github.com/mann-lab-apps/ddirori/pull/6)과 [iPad PDF 사용 가이드](https://github.com/mann-lab-apps/ddirori/pull/7)는 이틀 중간 비교 이후이며, 예정된 6일 비교에는 포함된다. 버튼 하나의 효과를 분리하기에는 표본과 비교 조건이 부족하다.

다음 유입 실험 후보로 기존 Velog의 **띠로리 제작기 한 편**을 선택했다. 음악가 친구의 연습 불편을 다루고, 필기와 메트로놈 화면을 보여준다. 게시할 때는 [Velog 유입용 스코어 링크](https://ddirori.com/score/?utm_source=velog&utm_medium=referral&utm_campaign=score_build_log_01)를 사용한다. 6일 비교를 다시 조회한 뒤 게시 여부를 정한다.

### G4 6일 비교용 배포 전 기준값

2026-11-27 GA4 MCP 조회 기준으로 11/16~21 여섯 날짜 모두 운영 호스트에서 조회 행이 확인됐다. 같은 기간의 사이트 전체 조회수는 10회였고, 홈은 활성 사용자 9명·조회수 10회였다. 스코어 방문, App Store 이동 클릭, 홈을 직전 페이지로 하는 스코어 조회, 스코어로 시작한 세션은 모두 행이 없었다. 빈 행은 그대로 기록한다. 홈과 스코어의 경로 변형은 필터 안에서 한 번에 집계하므로 경로별 활성 사용자를 합산할 필요가 없다.

배포 후 11/23~28 기간은 집계 대기다. 12월 1일경 [저장한 GA4 MCP 요청](g4-ga4-requests.json)으로 양쪽 기간을 재조회한다. 각 요청의 `dimensions`와 `metrics`를 `common`과 함께 `run_report`에 전달한다. `dimension_filter`에는 `base_dimension_filter`를 쓰고, `extra_dimension_filters`가 있으면 공통 필터와 함께 `and_group.expressions`에 넣는다. 과거 이틀씩 두 구간을 넣어 날짜 범위별 조회가 작동하는 것을 확인했다.

날짜별 응답은 날짜가 해당 `dateRange`에 속하는 행만 사용한다. 두 날짜 범위를 요청하면 API가 상대 범위의 날짜에 0을 채운 행도 반환한다. 기간별 최종 비교에는 각 범위에 해당하는 집계 행만 사용하고, 표본 추출·잘림 여부와 실제 조회일을 함께 남긴다.

11/27에 [iPad PDF 악보 가이드](https://ddirori.com/score/guides/ipad-pdf/)에 받은 파일을 찾고 필기를 담은 PDF 사본을 공유하는 방법을 추가했다. 가이드의 검색 설명과 사이트맵 수정일도 맞췄다. 이 날짜는 G4 배포 후 비교 범위에 포함된다. 가이드의 검색 노출과 클릭은 Search Console에서 이 주소로 좁혀 관찰한다.

### 2026년 11월 29일 iPad 가이드 검색 점검

공개 가이드는 HTTP 200으로 열리며, 자신의 주소를 대표 URL로 선언하고 `index,follow`를 제공한다. HTTP 응답에 `X-Robots-Tag`가 없고 `robots.txt`가 크롤링을 허용한다. 사이트맵에는 11/27 수정일이 있고 스코어 소개에서 내부 링크가 연결된다. 이 점검은 운영 서버가 제공하는 설정을 확인한 결과다.

GA4 MCP에서 한국 시간 11/26~28의 운영 호스트를 대상으로 기존 G4의 QA 제외 조건과 가이드 경로 변형을 적용했다. 가이드 조회·활성 사용자와 가이드에서 발생한 `score_store_click`은 모두 행이 없었다. 같은 조건의 사이트 전체에는 11/26 3회, 11/27 1회 조회 행이 있었으며 11/28은 행이 없고 집계 대기다. App Store 노출·최초 다운로드는 App Store Connect 미조회 상태다.

현재 Search Console에 직접 접근할 수 없어 색인 상태, 마지막 크롤링, Google이 선택한 대표 URL, 국내 웹 검색 노출·클릭·검색어는 미확인이다. 가이드의 URL 검사와 **대한민국·웹 검색·가이드 주소 일치** 조건의 실적 보고서를 확인한 다음 SEO 변경을 결정한다. 운영 응답에서 차단 증거가 없어 이번에는 사이트 변경과 색인 요청을 보류했다. [URL 검사 안내](https://support.google.com/webmasters/answer/9012289?hl=ko) · [실적 보고서 안내](https://support.google.com/webmasters/answer/7576553?hl=ko)

같은 날 기존 Google 서비스 계정에 읽기 범위 `webmasters.readonly`를 사용해 [Search Console 조회 요청](ipad-guide-search-console-requests.json)을 시도했다. URL 검사, 검색 실적 합계, 검색어별 조회 모두 HTTP 403 `SERVICE_DISABLED`를 반환했다. Google Cloud 프로젝트에서 Search Console API가 꺼진 상태로, Search Console 속성의 접근 권한과 실제 수치는 아직 확인하지 못했다.

API 활성화 뒤 세 요청을 다시 실행한다. 검색 실적은 Search Console의 태평양 시간 기준으로 가이드 최초 공개일인 11/25부터, 대한민국·웹 검색·가이드 URL 정확히 일치 조건으로 조회한다. `common`을 `totals` 또는 `queries`와 합쳐 각각 요청하고, 재조회 시 집계가 반영된 종료일로 조정한다. 노출·클릭 합계는 검색어별 행을 더해 계산하지 않는다. URL 검사 API는 Google이 저장한 상태를 읽는다. 실시간 URL 검사와 색인 요청은 Search Console 화면에서 진행한다. [검색 실적 API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) · [URL 검사 API](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect)

2026-11-29 API 활성화 후 같은 계정으로 재조회했다. 속성 목록은 HTTP 200을 반환했지만 `ddirori.com` 속성이 없었다. URL 검사와 국내 웹 검색 실적은 속성 접근 권한 부족으로 HTTP 403을 반환했다. 도메인 속성 소유자가 서비스 계정을 제한된 사용자로 추가하면 기존 읽기 전용 요청을 재실행한다. 색인 상태와 실적 수치는 미확인이다.

2026-11-29 제한된 사용자 추가 후 URL 검사와 검색 실적 조회가 모두 HTTP 200으로 성공했다. 가이드는 **제출 및 색인 완료** 상태다. 마지막 크롤링은 한국 시간 11/28 14:10이며, Google이 선택한 대표 URL은 `https://ddirori.com/score/guides/ipad-pdf/`이다.

Search Console에서 태평양 시간 11/25~27의 확정 데이터에 대한민국·웹 검색·가이드 URL 일치 조건을 적용했다. 합계 행은 **노출 0회·클릭 0회**를 반환했고 검색어별 행은 없었다. 마지막 크롤링이 조회 기간 끝 무렵이므로 가이드를 유지하고, 태평양 시간 11/28~12/4의 확정 데이터가 반영되면 같은 조건으로 한 번 더 본다. 다음 유입 실험 후보는 Velog 제작기 한 편이다.

### 2026년 11월 29일 곡별 악보 페이지 실험

가설은 곡명으로 악보를 찾은 방문자가 PDF를 받은 뒤 띠로리 스코어로 그 곡을 연습해 볼 수 있다는 것이다. [바흐 평균율 1권 1번 전주곡](https://ddirori.com/score/sheet-music/bach-bwv-846/) 한 페이지에 1~6마디 미리보기, 무료 PDF, 첫 네 마디 연습 팁, 기존 iPad 가이드와 App Store 링크를 담는다. [Mutopia Project의 퍼블릭 도메인 판본](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=5)을 원본 그대로 제공하고 출처를 표시한다. 스코어 소개에서 페이지로 연결하고 사이트맵에 등록한다.

색인 확인 뒤 7일의 확정 데이터가 모이면 Search Console에서 해당 URL의 대한민국 웹 검색 노출·클릭을 읽는다. GA4에서는 같은 페이지의 조회와 `score_pdf_download_click`, `score_store_click`을 확인한다. PDF 버튼 클릭은 파일을 저장하거나 앱에 가져온 결과와 별개다. 검색 유입이 적으면 곡이나 유입 채널 중 하나를 조정하고, PDF 클릭이 생기지만 스토어 이동이 없으면 설치 안내를 한 번 개선한다. 기존 App Store 노출 100회와 최초 다운로드 5건 목표를 유지한다. 사용자 반응은 관찰 전이다.

11/29 [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/46209961283) 성공 후 운영 페이지, PDF·미리보기, 연결 링크와 사이트맵을 확인했다. 브라우저 QA 257개 검사를 통과했다. 배포 직후 URL 검사에서는 Google에 아직 알려지지 않은 URL로 나왔다.

### 한국 곡 악보를 웹에서 바로 보는 실험

대표 실험을 [고향의 봄 쉬운 피아노 악보](https://ddirori.com/score/sheet-music/gohyangui-bom/)로 바꾼다. 스코어 소개에서 연결하며, 제목과 작곡가 아래 첫 화면부터 다장조 오른손 선율 16마디 전체와 한글 계이름이 보인다. PDF와 설치 링크는 악보 아래에 둔다. 작곡은 홍난파이며 원곡 선율의 권리 상태는 한국저작권위원회 공유마당에서 확인했다. 한 손 연습용으로 새로 조판했으며 노랫말은 판본에 포함하지 않았다. [원곡 정보](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?menuNo=200030&wrtSn=9021794) · [편집 원본](scores/gohyangui-bom.musicxml)

색인 뒤 첫 7일의 국내 웹 검색 노출·클릭과 이 페이지의 PDF 버튼 및 스토어 클릭을 본다. 곡과 열람 방식이 함께 바뀌므로 바흐와의 차이를 어느 한쪽의 효과로 해석하지 않는다. 스튜디오에서 편집 가능한 MusicXML 원본을 보관하고, 작곡가가 악보를 내보내면 같은 형식의 웹 페이지로 공유하는 흐름은 다음 후보로 둔다. 사용자 반응은 관찰 전이다.

11/29 [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/46211664391)가 완료됐다. 운영 페이지와 전체 악보, PDF, 사이트맵을 확인했다. 브라우저 QA 282개 검사와 MusicXML 4.0 스키마 검증을 통과했다. 배포 직후 URL 검사에서는 Google에 아직 알려지지 않은 주소였다.

### 〈고향의 봄〉 다운로드 수집

GA4에서 곡 페이지 방문 세션, PDF 버튼을 누른 세션(`score_pdf_download_click`), App Store로 이동한 세션(`score_store_click`)을 유입 출처·캠페인별로 조회한다. [GA4 MCP 요청](hometown-spring-ga4-request.json)의 기간을 관찰 기간에 맞춰 `run_report`에 전달한다. 보고서에는 세션 수와 반복 클릭을 포함하는 이벤트 수를 함께 남긴다. 같은 클릭으로 들어올 수 있는 GA4 향상된 측정의 `file_download`는 PDF 수치에 합산하지 않는다.

PDF 링크 활성화 시점에 곡 식별자와 파일명을 보내며, 분석 코드가 늦게 로드되면 같은 페이지 안에서 전송을 대기한다. 클릭은 저장 성공 여부를 알려주지 않는다. 앱의 최초 다운로드는 App Store Connect에서 읽으며, 페이지별 귀속은 Apple의 발급된 캠페인 링크를 연결한 뒤 확인한다. [GA4 자동 이벤트](https://support.google.com/analytics/answer/9234069) · [App Store Connect 캠페인 링크](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/)

2026-11-29 첫 조회에서 운영 호스트와 곡 페이지 경로를 지정한 결과는 행 없음이었다. 같은 날 수집·집계 상태가 반영되는지 다음 조회에서 확인한다.

11/29 [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/46212175206) 후 운영 페이지에서 PDF 저장이 완료됐으며 Google 태그가 `page_view`, `score_pdf_download_click`, `score_store_click` 요청을 각각 1회 만들었다. 검증 브라우저에서 수집 요청을 가로채 운영 GA로 보내지 않았고, `?qa=1`에서는 태그가 로드되지 않는 것도 확인했다. 배포 직후 GA4 MCP 재조회에도 보고서 행이 없었다.

### 2026년 11월 29일 네이버 검색 수요로 고른 악보 3곡

네이버 데이터랩 통합검색에서 다섯 개의 곡명과 ‘악보’를 같은 조건으로 비교했다. 기기·성별·연령은 전체다. 아래 수치는 10/28~11/28 일간 조회의 **11/22~28 평균 상대지수**와, 별도 주간 조회에서 확보한 **11/16~22 상대지수**다. 같은 열에서만 비교하며 두 조회 모두 선택 기간의 최대값이 100이다. [일간 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_ce35639eca86af4c6e67054c4c85e9a7) · [주간 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_35d55a064f971075627a5da7b89ce949)

| 검색어 | 최근 7일 평균 | 주간 지수 | 이번 공개 |
| --- | ---: | ---: | --- |
| 징글벨 악보 | 88.85 | 100.00 | [징글벨](https://ddirori.com/score/sheet-music/jingle-bells/) |
| 나비야 악보 | 33.03 | 48.85 | [나비야](https://ddirori.com/score/sheet-music/nabiya/) |
| 고요한 밤 거룩한 밤 악보 | 30.55 | 34.10 | [고요한 밤 거룩한 밤](https://ddirori.com/score/sheet-music/silent-night/) |
| 아리랑 악보 | 17.09 | 27.45 | 다음 후보 |
| 퐁당퐁당 악보 | 1.57 | 5.56 | 다음 후보 |

같은 세 곡이 두 조회에서 상위권이었다. 캐럴 2곡과 동요 1곡을 다장조 오른손 선율로 조판했다. 곡마다 한글 계이름 전체 악보, PDF, 한글 연습 팁, 기존 iPad 가이드와 스토어 링크를 둔다. 캐럴 두 곡은 CC0로 공개된 선율 판본을 참고했고, 나비야는 한국에서 알려진 독일 전래 선율을 쓰고 한국어 가사는 싣지 않았다. [징글벨 판본](https://www.kinder-wollen-singen.de/lieder/jingle-bells/) · [고요한 밤 판본](https://www.kinder-wollen-singen.de/lieder/stille-nacht-heilige-nacht/) · [나비야 선율](https://www.liederprojekt.org/lied30300-Haenschen_klein_ging_allein.html)

스코어 소개와 각 곡에서 서로 이동할 수 있다. 색인된 시점부터 첫 7일의 곡별 검색 노출·클릭과 PDF·스토어 클릭을 본다. [악보 페이지 GA4 MCP 요청](sheet-music-ga4-request.json)에서 `pagePath`, 세션 유입, 이벤트를 확인한다. PDF 클릭은 기존 `score_pdf_download_click` 하나로 보고, 최초 앱 다운로드는 App Store Connect에서 본다. 사용자 반응은 관찰 전이다.

11/29 [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/46213336919)가 성공했다. 운영 주소 세 곳의 악보 이미지, PDF와 사이트맵 항목을 확인했다. 브라우저 48개 화면 조합과 360개 검사, 편집용 MusicXML 4.0 검증을 통과했다. 배포 직후 URL 검사에서는 Google이 아직 세 주소 모두 발견하지 않은 상태였다.

### 11/29 새 악보 초기 조회와 징글벨 공유 실험

한국 시간 11/29 오전 10시 57분에 세 주소를 다시 조회했다. URL 검사 API는 징글벨·나비야·고요한 밤 거룩한 밤 모두 Google에 알려지지 않은 주소로 반환했고 마지막 크롤링과 Google 대표 주소는 없었다. 국내·웹 검색·곡 URL 일치 조건의 확정 데이터 요청(11/28 태평양 시간)은 세 곡 모두 실적 행이 없었다. GA4 MCP에서 11/29 한국 시간의 새 악보 경로와 방문·PDF 버튼·스토어 클릭 이벤트를 조회한 결과도 행이 없었다. 초기 상태이며 실제 건수가 0이라는 판단은 보류한다.

**다음 실험은 〈징글벨〉 한 곡을 무료 자료 게시가 허용되는 국내 피아노 취미 네이버 카페 한 곳에 공유하는 것이다.** 다섯 후보 중 최근 검색지수가 가장 높았고 연말 연습에 맞는 소재다. [공유용 링크](https://ddirori.com/score/sheet-music/jingle-bells/?utm_source=naver_cafe&utm_medium=referral&utm_campaign=jingle_bells_sheet_trial)가 운영 페이지와 PDF 버튼을 정상적으로 여는 것을 확인했다. 게시 상태는 초안이다.

**게시 제목**

징글벨 쉬운 피아노 악보 · 한글 계이름과 무료 PDF

**게시 본문**

띠로리에서 징글벨을 한 손으로 연습할 수 있게 다장조 악보를 정리했습니다. 링크를 열면 한글 계이름과 악보 전체가 바로 보여요. 익숙한 멜로디부터 치고 싶다면 17마디 후렴의 ‘미·미·미’부터 시작해 보세요. 인쇄해서 보고 싶으면 페이지 아래에서 무료 PDF를 받을 수 있어요.

[징글벨 악보 보기](https://ddirori.com/score/sheet-music/jingle-bells/?utm_source=naver_cafe&utm_medium=referral&utm_campaign=jingle_bells_sheet_trial)

게시 시각을 기록하고 72시간이 지난 뒤 [GA4 MCP 요청](sheet-music-ga4-request.json)에 `sessionCampaignName = jingle_bells_sheet_trial` 조건을 추가해 방문·PDF 클릭·스토어 이동 세션을 읽는다. 방문 행이 없으면 공유 위치를 점검하고, 방문이 생기는데 PDF 클릭이 없으면 게시 문구와 첫 화면이 같은 내용을 약속하는지 확인한다.

### 11/29 징글벨 공유 우선 후보

**당근 카페 ‘피아노 스터디’의 ‘악보 & 레퍼토리’ 게시판**을 우선 후보로 골랐다. 입문·독학 독자를 받는 카페이며, 해당 게시판에서 곡별 연습 안내가 실제로 공유되고 있다. 운영 공지에는 게시판 주제에 맞춰 작성하고 상업적 게시글은 운영자 승인을 받도록 안내한다. 무료 악보와 제작사 웹사이트 링크를 함께 올릴 수 있는지는 공지에 별도 설명이 없어 운영자 답변을 확인한 뒤 게시 여부를 판단한다. [악보 & 레퍼토리](https://cafe.daangn.com/pianosalang/boards/%F0%9F%8E%B5-%EC%95%85%EB%B3%B4-%EB%A0%88%ED%8D%BC%ED%86%A0%EB%A6%AC-6P11Mq6P) · [이용 안내](https://cafe.daangn.com/pianosalang/posts/%ED%95%84%EB%8F%85-%EC%B9%B4%ED%8E%98-%EC%86%8C%EA%B0%9C-%EB%B0%8F-%EC%9D%B4%EC%9A%A9-%EC%95%88%EB%82%B4-Pm09b33A)

**운영자 문의 초안**

안녕하세요. 피아노 연습 자료를 만드는 띠로리입니다. 한글 계이름을 넣은 징글벨 한 손 악보를 무료로 공개했습니다. 악보 & 레퍼토리 게시판에 연습 팁과 악보 링크를 한 번 올려도 될까요? 링크는 저희 사이트의 악보 페이지이며, 바로 열람하고 PDF를 받을 수 있습니다. 페이지 아래에는 띠로리 스코어 앱 소개 링크도 있습니다. 검토용 주소는 https://ddirori.com/score/sheet-music/jingle-bells/ 입니다.

**게시 제목 · 징글벨 후렴부터 연습하는 한 손 피아노 악보**

피아노 연습 자료를 만드는 띠로리입니다. 징글벨을 오른손으로 칠 수 있게 다장조로 정리했습니다. 익숙한 후렴부터 치고 싶다면 17마디를 펴고 ‘미·미·미’의 처음 두 음을 짧게, 세 번째를 두 배 길이로 쳐 보세요. 한글 계이름이 붙은 악보 전체를 바로 볼 수 있고, 페이지 아래에서 무료 PDF로 받을 수 있어요.

[징글벨 악보 보기](https://ddirori.com/score/sheet-music/jingle-bells/?utm_source=daangn_cafe&utm_medium=referral&utm_campaign=jingle_bells_sheet_trial)

공유 링크의 도착 주소, PDF 버튼과 측정값을 확인했다. 게시 후 72시간 기준 [GA4 MCP 요청](sheet-music-ga4-request.json)에 `sessionCampaignName = jingle_bells_sheet_trial`, `sessionSourceMedium = daangn_cafe / referral` 조건을 적용한다. 게시 전 이 조건의 GA4 조회는 행이 없었다. 문의와 글은 초안 상태다.

**운영자 연락 경로 확인 · 11/29**

카페 이용 안내 작성자 `PianistJ`가 운영자 문의를 쪽지로 받는다고 안내한다. [해당 공지](https://cafe.daangn.com/pianosalang/posts/%ED%95%84%EB%8F%85-%EC%B9%B4%ED%8E%98-%EC%86%8C%EA%B0%9C-%EB%B0%8F-%EC%9D%B4%EC%9A%A9-%EC%95%88%EB%82%B4-Pm09b33A)는 공개 웹에서 열렸고, 비로그인 화면의 작성자 이름에 프로필·쪽지 조작 요소가 없었다. 이 세션에는 인증된 당근 계정 연결이 없다. 당근 앱에서 개인 계정으로 카페 공지를 열어 운영자 쪽지에서 위 문의 초안과 검토용 주소를 사용한다. 당근비즈니스 업무용 계정은 일반 카페 기능이 조회로 제한된다. 문의 발송과 게시 상태는 초안이다. [당근 계정별 이용 조건](https://business.daangn.com/notice/detail/405)

### 11/29 검색 노출을 우선하는 방향으로 전환

커뮤니티 게시와 운영자 문의는 보류한다. 곡별 악보의 국내 웹 검색 노출과 띠로리 스코어의 App Store 노출을 관찰한다. GA4의 방문·PDF 버튼 클릭·스토어 이동은 웹 방문 뒤의 행동을 파악하는 데 쓴다.

- **웹 검색**은 검색지수가 가장 높았던 징글벨 페이지부터 확인한다. Google은 11/27 18:14 KST에 사이트맵을 읽었고 오류와 경고가 없었다. 최신 운영 사이트맵에는 네 곡이 들어 있지만 11/29 URL 검사에서는 네 곡 모두 Google에 알려지지 않은 상태였다. 스코어 소개와 iPad 가이드는 색인됐다. 11/12~28 태평양 시간의 대한민국 웹 검색, `/score/` 하위 경로 실적에는 행이 없었다. 다음 실행은 징글벨 주소를 Search Console에서 한 번 색인 요청하고, 네이버 서치어드바이저에서 사이트맵 제출 상태와 해당 URL의 수집 상태를 확인하는 것이다. 국내 웹 검색 노출은 각 검색 도구에서 URL별로 읽는다. [Google URL 재크롤링](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) · [네이버 웹페이지 수집](https://searchadvisor.naver.com/guide/request-crawl)
- **스토어 검색**은 한국 App Store에 공개된 1.1.2의 부제 **악보 필기·튜너·메트로놈**을 기준으로 한다. 다음 버전의 첫 변경 후보는 부제를 **PDF 악보 뷰어·필기**로 바꾸는 것이다. 이 후보는 iPad 가이드와 악보 앱의 기능을 설명하는 문구다. App Store Connect에서 먼저 동일 길이·국가의 전체 노출과 `App Store 검색` 소스 노출을 확인하고, 부제 적용 뒤 같은 조건으로 비교한다. 기존 목표인 전체 App Store 노출 32→100회와 최초 다운로드 3→5건을 유지한다. 실제 현재 노출은 아직 미조회 상태다. [한국 App Store 상품 페이지](https://apps.apple.com/kr/app/id6808164371) · [Apple 검색 가이드](https://developer.apple.com/app-store/search/)

### 11/29 iPad 가이드에 징글벨 예제 악보 연결

- **변경 전 확인**은 [징글벨 악보](https://ddirori.com/score/sheet-music/jingle-bells/)의 Google URL 검사와 국내 웹 검색 실적이다. URL 검사는 아직 Google에 알려지지 않았다는 결과를 반환했다. 최종 크롤링과 Google 선택 대표 URL은 반환되지 않았다. 대한민국·웹 검색·정확한 URL·11/28 태평양 시간 조건으로 확정 실적 합계와 검색어를 조회했으나 둘 다 행이 없었다. 노출과 클릭 건수는 아직 확인할 수 없다. 운영 URL은 HTTP 200이며 자기 자신을 대표 URL로 지정하고 `index,follow`를 허용했다. 최신 운영 사이트맵과 `/score/`에도 이미 징글벨 주소가 있었다.
- **실행**은 11/28 14:10 KST에 마지막으로 크롤링된 [iPad PDF 가이드](https://ddirori.com/score/guides/ipad-pdf/)의 가져오기 단계에 징글벨 무료 PDF 안내와 정적 링크를 추가한 것이다. Search Console 연결은 `siteRestrictedUser` 조회 권한이며 네이버 웹마스터도구는 로그인 화면으로 연결됐다. 개별 색인·수집 요청은 제출 전이다. [Google 색인 요청 권한](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) · [Google 내부 링크 안내](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)
- **검증**은 기존 빌드와 검증 스크립트 및 [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/46215439679) 성공으로 확인했다. 운영 가이드에서 새 링크와 링크 대상의 HTTP 200, 동일 대표 URL, 내려받을 PDF, 사이트맵의 가이드 수정일을 확인했다.
- **다음 관찰**은 징글벨의 Google 색인 상태와 마지막 크롤링을 다시 읽는 것이다. 색인 확인 후 집계가 끝난 7일의 대한민국 웹 검색 노출·클릭·검색어를 해당 URL 기준으로 조회한다. 현 시점의 사용자 반응은 관찰 전이다.

### 11/29 재확인 · 웹 관찰 대기 및 App Store 기준선

- **웹 검색**은 11/29 11:22 KST 배포 뒤 다시 조회했다. iPad 가이드의 마지막 크롤링은 11/28 14:10 KST이고, 징글벨은 여전히 Google에 알려지지 않은 URL이었다. 징글벨의 국내 웹 검색 확정 실적(11/28 태평양 시간, 정확한 URL)은 합계와 검색어 모두 행이 없었다. 조회 기간은 배포 전이고 검색로봇의 재방문도 확인되지 않아 효과 판정을 보류한다. 징글벨 색인 후 확정된 7일의 노출·클릭·검색어를 읽는다. [배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/46215439679)
- **App Store**는 한국 공개 버전 1.1.2(앱 ID `6808164371`)를 확인했다. 이 세션에서는 App Store Connect 분석 화면이 로그인으로 연결됐고, 전용 플러그인이나 보고서 조회용으로 설정된 인증도 확인되지 않았다. 한국 전체 노출·검색 노출·최초 다운로드는 모두 미조회다. 기존 목표는 전체 노출 32→100회와 최초 다운로드 3→5건이다. [한국 상품 페이지](https://apps.apple.com/kr/app/id6808164371) · [Apple 유입 소스 안내](https://developer.apple.com/help/app-store-connect-analytics/acquisition/acquisition/)
- **다음 실행**은 App Store Connect Analytics Reports 읽기 연결로 한국 스토어 기준선을 확보하는 것이다. `SALES_AND_REPORTS` 권한으로 기존 보고서 요청을 조회할 수 있고, 요청이 없다면 관리자가 최초로 생성해야 한다. 같은 7일과 대한민국 조건에서 Discovery and Engagement의 전체 노출과 `App Store search` 소스 노출, App Store Downloads의 최초 다운로드를 비교한다. 부제 실험 전 기존 부제로 집계가 완료된 기간을 확보한다. [Apple 보고서 권한 및 조회 절차](https://developer.apple.com/documentation/appstoreconnectapi/downloading-analytics-reports)

### 11/29 App Store 기준선용 MCP 준비

- `ddirori-app-store` MCP를 구현해 로컬 Codex에 등록했다. 띠로리 스코어의 대한민국 목록 노출·검색 소스 목록 노출·상품 페이지 조회·최초 다운로드를 같은 기간으로 읽는다. 빈 행과 명시적 0, 집계 대기 날짜를 구분하고 동일 날짜의 뒤늦은 보정을 반영한다. [조회와 인증 설정](app-store-analytics.md)
- 합성 Apple 응답으로 페이지네이션, 압축 세그먼트 합산, 보정, 지역·소스 필터, 조회 전용 호출을 검증했다. MCP 표준 입출력 연결과 인증 없음 응답도 확인했다. 실제 기준선은 조회 전이다. 다음에는 로컬에 조회용 팀 API 키를 연결하고, 보고서가 준비되면 동일한 7일에 기존 대시보드 집계와 처음으로 대조한다. 대시보드 노출에는 상품 페이지 조회가 포함되므로 API의 목록 노출을 기존 **32→100회** 목표에 바로 대입하지 않는다. 최초 다운로드 **3→5건** 목표는 유지한다. [Apple 노출 지표 정의](https://developer.apple.com/help/app-store-connect-analytics/reference/metrics-definitions/)
- **한국 스토어 기준선 조회 대기** · 등록된 도구에 Apple 보고서 날짜 11/20~26을 넣어 호출했으며, 로컬 키가 없어 `credentials_missing`을 반환했다. Apple 보고서 존재 여부와 해당 기간 수치는 아직 확인하지 못했다. 키가 연결되면 같은 기간을 재조회해 보고된 합계와 누락·미확정 날짜를 확인한다.
- **우선순위 판단** · 현재 한 번의 기준선 조회를 위해 API 키를 발급할 필요성은 낮다. 먼저 징글벨 색인과 색인 후 국내 웹 검색 노출을 관찰한다. 스토어 부제 실험에 착수할 때 현재 부제의 비교 기준을 한 번 확보하고, 같은 지표를 반복 조회할 때 MCP 인증 연결을 다시 검토한다.

### 11/29 Google 웹 검색 도메인 기준선 확인

- **확정 실적** · Search Console의 11/12~26 태평양 시간 웹 검색에서 ddirori.com 전체는 노출 29회·클릭 1건, 대한민국은 노출 28회·클릭 1건이었다. 국내 검색어 행에 공개된 값은 ‘띠로리 악보’ 노출 2회와 ‘띠로리 클래식’ 노출 1회다. 검색어 행은 속성 전체 실적의 일부다. 11/27부터는 최신 데이터 조회에서 미확정으로 표시됐다. [Search Console 데이터 기준](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- **스코어 관련 URL** · 같은 확정 기간에 대한민국과 정확한 URL로 집계했을 때, iPad 가이드와 징글벨은 각각 노출 0회·클릭 0건 행을 반환했다. 이 기간은 11/29 링크 배포 전이다. URL 검사에서 가이드는 색인됐지만 마지막 크롤링이 11/28 14:10 KST였고, 징글벨은 아직 Google에 알려지지 않은 URL이었다.
- **다음 실행** · 배포 후 iPad 가이드의 크롤링 시각과 징글벨 색인 여부를 먼저 확인한다. 징글벨 색인이 확인되면 이후 확정된 7일의 대한민국 웹 검색 노출과 클릭을 정확한 URL로 읽는다. 노출이 생기면 확인 가능한 검색어로 다음 개선점을 고른다.

### 11/29 ‘띠로리 악보’ 검색 결과 확인

- 11/12~26 태평양 시간 확정 데이터의 대한민국 웹 검색에서 ‘띠로리 악보’는 홈페이지와 스튜디오가 각각 1회 노출됐고 클릭은 없었다. 같은 기간 스코어 소개·iPad 가이드·징글벨의 전체 검색어 합산 실적은 각각 노출 0회·클릭 0건이었다. 검색어 노출 표본은 2회다.
- URL 검사에서 iPad 가이드의 마지막 크롤링은 배포 전인 11/28 14:10 KST였고, 징글벨은 아직 Google에 알려지지 않았다. **다음 한 가지는 12/2 전후에 가이드 재크롤링과 징글벨 색인을 확인하는 것이다.** 색인이 확인된 뒤 확정된 7일 동안의 징글벨 국내 노출·클릭을 조회한다. 현 시점에서 제목이나 링크 수정의 효과를 판단할 근거는 부족하다.

### 11/29 무료 피아노 악보 목록 공개

- **가설** · 곡명을 모르는 방문자도 ‘무료 피아노 악보’로 목록을 발견하고, 한 손 피아노와 클래식 중 연습할 곡을 고를 수 있다. 기존에 404였던 [악보 목록](https://ddirori.com/score/sheet-music/)에서 기존 다섯 곡을 연결하고 [스코어 소개](https://ddirori.com/score/)의 연습 안내에 목록 링크를 추가했다.
- **검증** · 11/29 11:43 KST [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/46217094366)가 완료됐다. 로컬 브라우저 검사 386개가 통과했고, 운영에서 모바일·데스크톱 화면과 스코어 소개 → 목록 → 곡 이동, 다섯 링크의 HTTP 200과 PDF 버튼, 목록의 제목·canonical·사이트맵을 확인했다. 운영 동선은 JavaScript를 끈 상태에서도 열렸다. 빌드 비교에서 징글벨과 iPad 가이드의 HTML은 동일했다.
- **관찰 기준** · 배포 시점의 URL 검사는 목록이 아직 Google에 알려지지 않았다고 반환했다. 배포 전 11/12~26 태평양 시간의 대한민국 웹 검색에서 해당 목록 URL은 노출·클릭 0의 합계 행을 반환했다. 다음 색인 확인 때 목록 URL도 검사하고, 색인 뒤 첫 확정 7일의 대한민국 검색 노출·클릭·검색어를 목록과 개별 곡의 정확한 URL별로 읽는다. GA4는 목록의 방문과 기존 곡 페이지의 PDF·스토어 클릭을 참고한다. 사용자 반응은 관찰 전이다.

### 11/29 띠로리 스튜디오 악보와 웹 열람 교체

- **변경** · 12:24 KST에 [악보 다섯 곡](https://ddirori.com/score/sheet-music/)의 기존 URL에 스튜디오 alpha.47로 출력한 PDF를 배포했다. 웹에서는 같은 버전의 악보 렌더러로 전체 악보를 읽기 전용으로 열고, 렌더링을 기다리는 동안 스튜디오 PDF의 첫 페이지를 보여준다. [배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/46220202992) · [파일 출처](../src/assets/sources.json)
- **검증** · 스튜디오에서 가져온 다섯 곡의 마디 수, 음높이와 계이름 개수를 원본과 대조했다. 바흐 변환 원본의 음높이와 시작 시점 549개는 Mutopia MIDI와 일치했다. 로컬 브라우저 검사 390개를 통과했다. 운영에서 다섯 곡의 모바일·데스크톱 웹 표시와 확대, PDF 파일 SHA-256, 대표 URL, 사이트맵, PDF·스토어 이벤트 연결을 확인했다. 브라우저 확인은 QA로 진행했다.
- **조판 차이** · 징글벨 PDF는 2쪽, 바흐는 7쪽, 나머지는 1쪽이다. 스튜디오 가져오기에서 일부 끝 마디선과 바흐의 기호 모양이 원본과 달라졌다. 바흐 마지막 화음의 아르페지오 표시는 곡 페이지의 연주 안내에 남겼다.
- **관찰** · 곡별 URL 기준으로 색인과 국내 검색 노출을 계속 읽고, 배포일을 기준으로 이후 PDF 클릭과 스토어 이동을 확인한다. 11/29에 링크와 악보 표시를 함께 개선했으므로 이후 수치를 앞선 링크 변경의 단독 효과로 해석하기 어렵다.

### 11/29 스튜디오 웹 열람의 WebKit 검증

- 운영 사이트를 Playwright WebKit 26.5의 iPhone 15·iPad Pro 11 화면으로 에뮬레이션했다. 다섯 곡을 두 화면으로 각각 열어 음표와 한글 계이름 수, 원본 크기와 폭 맞춤 전환, PDF 내려받기를 확인했다. iPhone 원본 크기에서 악보 내부 가로 스크롤이 동작했고, 다운로드한 10개 파일의 SHA-256은 저장소의 스튜디오 출력본과 일치했다.
- 두 화면에서 징글벨 뷰어 스크립트 요청을 실패시켜 PDF 첫 페이지 미리보기와 다운로드가 정상 작동하는 것을 확인했다. QA 세션의 Google Analytics 요청은 0건이었다. 검증 범위는 WebKit 엔진의 화면·터치 에뮬레이션이다.

### 11/29 홈페이지에서 무료 피아노 악보 목록으로 연결

- [홈페이지](https://ddirori.com/) 첫 화면의 스코어 앱 소개 아래에 ‘무료 피아노 악보 모아보기’를 추가했다. 앱 설명을 먼저 열지 않고도 홈에서 [악보 목록](https://ddirori.com/score/sheet-music/)과 곡으로 이동할 수 있다. 새 링크는 기존 페이지 조회로 관찰한다. 11/29 16:02 KST에 운영 배포가 완료됐다. [배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/46236144358)
- 로컬 브라우저 검사 391개를 통과했다. 운영 사이트의 모바일·데스크톱에서 홈 → 목록 → 징글벨로 이동해 PDF 버튼을 확인했다. 홈 메타데이터와 GA 설정을 배포 전과 대조했고, 기존 스코어 소개와 Studio 다운로드 주소도 확인했다.
- 이후 GA4에서 홈페이지를 거쳐 목록에 도달한 경로가 관찰되는지 확인한다. 웹 검색은 Search Console에서 목록과 징글벨의 정확한 URL로 색인을 확인하고, 색인 후 확정된 7일의 대한민국 검색 노출·클릭을 읽는다. 사용자 반응은 관찰 전이다.

### 11/29 홈에서 악보 목록으로 이동한 GA4 조회 기준

- 운영 사이트의 모바일·데스크톱 QA에서 홈 링크를 누르자 목록의 브라우저 referrer가 `https://ddirori.com/`으로 확인됐다. 내부 링크는 UTM 없이 열렸고 두 QA 이동에서 GA 요청은 0건이었다.
- [재사용할 GA4 조회 요청](home-sheet-catalog-ga4-request.json)은 대한민국, 운영 호스트 및 기존 QA 제외 조건으로 `page_view`의 분·페이지 경로·referrer를 읽는다. 악보 목록 경로들의 `eventCount`가 전체 조회이며, 그중 `pageReferrer`가 ddirori.com 또는 www.ddirori.com의 홈 경로인 조회를 합산한다. 홈 경로는 `/`와 `/index.html`이며 쿼리 문자열은 허용한다. 집계 단위는 목록 조회 건수다. [GA4 측정기준](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema)
- GA4 보고서의 시간대는 `Asia/Seoul`이다. 목록이 운영에 올라간 뒤의 11:44~16:01 KST에는 현재 집계에서 목록 조회 1회가 있었고, 그 행의 referrer는 비어 있었다. 16:03 이후에는 아직 목록 조회 행이 없어서 배포 후 수치는 집계 대기로 둔다. 12/2에 같은 요청으로 11:44~16:01과 16:03~20:20의 258분씩을 비교한다. 두 구간의 목록 전체 조회와 홈을 referrer로 받은 조회를 함께 읽는다.

### 11/29 한국 App Store 공개 검색에서 띠로리 스코어 확인

Apple 공개 iTunes Search API에 `country=KR`, `media=software`, `entity=software`, `limit=25` 조건으로 검색어를 하나씩 보내고 앱 ID `6808164371`을 대조했다. 한국 공개 상품은 1.1.2, 앱 이름 **띠로리 스코어**, 부제 **악보 필기·튜너·메트로놈**이다. [Apple 공개 검색 API](https://performance-partners.apple.com/search-api) · [한국 App Store 상품 페이지](https://apps.apple.com/kr/app/id6808164371)

| 검색어 | 반환된 앱 수 | 띠로리 스코어의 응답 내 위치 |
| --- | ---: | --- |
| 띠로리 스코어 | 1 | 첫 번째 |
| 띠로리 | 2 | 첫 번째 |
| PDF 악보 | 25 | 미포함 |
| 악보 뷰어 | 25 | 미포함 |
| 아이패드 악보 | 6 | 미포함 |

공개 API 응답은 이 검색 조건으로 반환된 목록의 한 시점 기록이다. App Store Connect 읽기 전용 도구는 인증 대기를 반환했으며, 한국 스토어 노출과 최초 다운로드는 미조회다.

**다음 후보는 한국어 부제를 ‘PDF 악보 뷰어·필기’로 바꾸는 것이다.** 11/29 공개 검색에서 브랜드명으로는 앱이 발견됐고 기능 검색어 응답에는 포함되지 않았다. 부제에서 악보 뷰어의 용도를 먼저 설명하는 가설을 다음 상품 페이지 변경 때 한 가지로 검증한다. 적용 전후 같은 검색 조건을 다시 확인하고, App Store Connect에 접근할 시점에는 동일 길이·국가의 검색 소스 노출을 본다. [Apple의 검색 관련성 안내](https://developer.apple.com/app-store/search/)

### 11/29 한국어 App Store 부제 후보 검증

- 다음 출시용 iOS 메타데이터의 한국어 부제를 ‘악보 필기·튜너·메트로놈’에서 ‘PDF 악보 뷰어·필기’로 바꾼 후보를 로컬 `in-c` 커밋 `54d6dc821`에 준비했다. 공개 상품에서 PDF 보기와 필기 기능을 확인했고, 부제 12자는 Apple의 30자 제한을 충족한다. 저장소의 Fastlane 메타데이터 검사와 YAML에서 부제 한 항목만 바뀌었는지 대조하는 검사를 통과했다. 다음 출시 소스와 버전 확정, 스토어 반영, 사용자 반응은 이후 단계다. [Apple 상품 페이지 안내](https://developer.apple.com/app-store/product-page/)
- 새 부제가 한국 스토어에 공개된 날짜를 기록하고, 공개일을 뺀 전후 7일씩의 확정된 대한민국 데이터를 비교한다. 검색 소스 노출이 가설의 관찰값이고, 전체 App Store 노출 **32→100회**, 최초 다운로드 **3→5건**은 기존 목표다. 기능 검색어 3개의 공개 API 응답도 11/29와 같은 조건으로 확인한다. 기준선을 읽을 수 없으면 노출 효과는 판단을 보류하고, 같은 출시의 제품 변경이 있다면 함께 기록한다.

### 11/29 무료 악보 사이트맵에 실제 수정일 반영

- [운영 사이트맵](https://ddirori.com/sitemap.xml)의 무료 피아노 악보 목록과 징글벨·나비야·고요한 밤 거룩한 밤·고향의 봄·바흐 전주곡에 `lastmod=2026-11-29`를 추가했다. 날짜는 목록 공개와 다섯 곡의 스튜디오 악보 교체 기록을 따른다. 검색엔진이 갱신된 페이지를 파악할 수 있게 하는 변경이며, 날짜는 각 페이지의 주요 내용이 바뀔 때 갱신한다. [Google 사이트맵 안내](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [네이버 사이트맵 안내](https://searchadvisor.naver.com/guide/request-feed)
- 운영·스테이징 빌드 검사를 통과했고, 배포 전후 사이트맵의 대표 URL 15개와 추가된 날짜 6개를 대조했다. 16:30 KST에 GitHub Pages 배포 성공과 운영 XML이 빌드본과 일치함을 확인했다. [배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/46238241197)
- 12/2 검색 점검 때 Search Console의 사이트맵 마지막 읽은 시각과 목록·징글벨의 색인 상태를 확인한다. 검색 노출과 클릭은 해당 URL에서 집계가 시작된 뒤 확인한다. 배포 시점의 색인·노출 증가는 미확인이다.

### 11/29 징글벨 검색 미리보기용 이미지

- [징글벨 페이지](https://ddirori.com/score/sheet-music/jingle-bells/)가 대표 이미지(`og:image`)로 공통 로고 대신 실제 스튜디오 악보의 첫 페이지를 제공하도록 바꿨다. 운영·스테이징 검사를 통과했고 16:33 KST GitHub Pages 배포 후 운영 HTML과 이미지가 빌드본과 일치하는 것을 확인했다. 징글벨의 배포 전 HTML과 대조했을 때 대표 이미지 주소 한 곳만 바뀌었다. [배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/46238538044) · [Google 대표 이미지 안내](https://developers.google.com/search/docs/appearance/google-images#specify-a-preferred-image-with-metadata)
- 변경 전 Search Console에서 태평양 시간 11/26~28 확정 데이터에 대한민국과 징글벨 대표 URL을 적용했다. 이미지 검색과 웹 검색의 합계는 각각 노출 0회·클릭 0회였다. 색인 및 배포 후 크롤링이 확인되면 첫 7일의 확정 노출·클릭을 같은 URL과 국가에서 검색 유형별로 본다. 색인 이전 기준값과 바로 비교해 대표 이미지의 효과를 판단하기는 어렵다. 검색 결과의 이미지 표시 여부는 관찰 전이다. [Search Console 검색 유형](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)

### 11/29 무료 악보 목록과 다섯 곡의 GA4 조회

- [기존 MCP 조회 요청](sheet-music-ga4-request.json)에 악보 목록과 바흐를 추가해 현재 공개된 페이지 6곳의 대표 경로와 기존 별칭을 포함했다. 대한민국(`countryId=KR`), 운영 호스트, 기존 홈→악보 목록 조회와 동일한 QA 제외 조건을 사용한다. 유입 소스·캠페인별 페이지 조회, PDF 버튼 클릭, App Store 이동에 해당하는 세션 수와 이벤트 수를 읽는다. 같은 세션이 여러 경로와 이벤트에 잡힐 수 있어 행별 세션 수를 합산하지 않는다. [GA4 측정기준과 지표](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema)
- MCP에서 11/29 KST 당일을 조회한 결과는 악보 목록 조회 1회, 바흐 조회 2회·PDF 버튼 클릭 1회, 징글벨 조회 1회·PDF 버튼 클릭 1회였다. 다섯 행 모두 `(direct) / (none)`으로 분류됐다. 나비야·고요한 밤·고향의 봄의 행과 App Store 이동 행은 아직 없었다. 11/21~27 KST 기본 기간도 반환 행이 없었다. 알려진 QA 조건을 걸렀지만 출처가 없는 세션의 실제 경로는 확인할 수 없다.
- 12/2에 11/29 KST를 동일 조건으로 다시 조회한다. 당일 값과 빈 행은 집계 대기로 두며, PDF 버튼 클릭은 파일 저장 완료나 앱의 최초 다운로드로 집계하지 않는다. [GA4 데이터 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko)

### 11/29 Search Console을 MCP로 조회

- [조회 도구](../scripts/search-console-mcp.py)를 로컬 Codex에 `ddirori-search-console`로 등록했다. 새 Codex 세션에서 `get_score_search_status`에 대표 경로(예: `/score/sheet-music/jingle-bells/`)와 시작일·종료일을 전달한다. 기존 서비스 계정과 `webmasters.readonly`를 사용한다. 색인 상태·마지막 크롤링·Google 대표 URL, 사이트맵 마지막 수집 시각, 대한민국 웹·이미지 검색의 합계와 검색어를 읽는다. 검색 기간은 미국 태평양 시간 기준이며 양 끝 날짜를 포함한다. [URL 검사](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect) · [검색 실적](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- 실제 MCP 호출로 징글벨의 색인 상태가 ‘Google에 아직 알려지지 않은 URL’, 사이트맵 마지막 수집 시각이 11/27 18:14 KST로 반환되는 것을 확인했다. 11/26~28 태평양 시간의 국내 웹·이미지 검색 합계는 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 등록된 설정으로 다시 시작한 MCP는 iPad 가이드의 색인 통과와 Google 대표 URL도 반환했다. 모의 응답에서 권한 오류와 빈 행, 명시적 0을 구분하는 것도 확인했다.
- 12/2에는 목록과 징글벨 경로를 이 도구로 읽어 사이트맵 재수집·색인 상태를 확인한다. 새 환경에 등록할 때는 기존 Search Console 읽기 권한이 있는 서비스 계정 파일 경로를 `GOOGLE_APPLICATION_CREDENTIALS`로 전달한다.

```sh
codex mcp add ddirori-search-console \
  --env "GOOGLE_APPLICATION_CREDENTIALS=$GOOGLE_APPLICATION_CREDENTIALS" \
  -- "$(command -v uv)" run "$PWD/scripts/search-console-mcp.py"
```

### 11/29 다음 악보 후보 아리랑 조판

- 11/22~28 네이버 데이터랩의 ‘아리랑 악보’ 평균 상대지수 17.09를 근거로 다음 후보를 골랐다. 1926년 영화 주제곡으로 널리 알려진 본조아리랑의 전승 선율을 오른손·다장조·3/4박자 16마디로 새로 정리했다. 국립민속박물관의 유래와 이소영 논문의 1930년 전승 자료를 참고했다. 1926년 영화 판본의 편곡자는 김영환(1898~1936)으로 추정된다. 이 판본은 전승 선율을 이용한 별도 조판이며 현대의 편곡·가사·음원·악보 이미지를 포함하지 않는다. [국립민속박물관 아리랑 항목](https://folkency.nfm.go.kr/topic/detail/6290) · [이소영 논문 악보 10](https://journal.kci.go.kr/musicology/archive/articlePdf?artiId=ART001778638) · [저작권법 제39조](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1029475235)
- 로컬 브랜치 `experiment/score-arirang-20261129`의 `429441d`에 스튜디오 alpha.47로 출력한 한 쪽 PDF, 첫 페이지 미리보기, 읽기 전용 웹 모델과 곡 페이지를 준비했다. MusicXML과 스튜디오 모델의 음높이·박자·계이름 68개를 대조하고 PDF의 네 악구를 렌더링해 확인했다. 스튜디오 가져오기에서 명시한 끝 마디선 모양은 출력에 반영되지 않았다. 기존 브라우저 검사 417개와 iPhone·iPad WebKit 다운로드·확대·로딩 실패 시 대체 화면 검사를 통과했다.
- 현재는 초안이며 운영에서 아리랑 주소는 HTTP 404다. 12/2에 기존 목록·징글벨 색인과 홈 유입을 확인한 뒤 공개 시점을 정한다. 공개할 때는 그 날짜에 맞춰 목록과 아리랑의 사이트맵 수정일을 확인하고, 색인 뒤 국내 검색 노출·클릭과 GA4의 PDF 버튼·스토어 클릭을 새 URL로 조회한다.

### 11/29 G4 홈 스코어 버튼 월~목 비교

[기존 GA4 MCP 요청](g4-ga4-requests.json)으로 11/16~19와 11/23~26의 월~목을 비교했다. 두 기간 모두 KST이며 종료 후 48시간 이상이 지났다. 두 운영 호스트, 전체 국가, 기존 QA 제외 조건을 적용했다. 보고서에서 표본 추출과 잘림은 확인되지 않았다. [GA4 데이터 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko)

| 지표 | 배포 전 11/16~19 | 배포 후 11/23~26 |
| --- | ---: | ---: |
| 전체 웹 조회 | 7회 | 8회 |
| 홈 활성 사용자 / 조회 | 7명 / 7회 | 7명 / 7회 |
| 스코어 소개 활성 사용자 / 조회 | 행 없음 | 행 없음 |
| 홈을 직전 페이지로 하는 스코어 조회 | 행 없음 | 행 없음 |
| 스코어 소개에서 시작한 세션 | 행 없음 | 행 없음 |
| 스코어 소개에서 App Store 이동 클릭 | 행 없음 | 행 없음 |

배포 후 11/23은 조건을 모두 풀어도 속성 전체에서 이벤트 행이 없었다. 미방문과 수집 누락은 이 응답으로 구분할 수 없다. 해당 날짜 쌍을 빼고 화~목만 보면 홈 조회는 6→7회다. 표본이 작고 같은 배포에서 무료 음악수업 버튼도 추가됐으므로 스코어 버튼의 효과는 판단 보류다.

**다음 결정**은 홈 버튼을 유지하고 12/1경 월~토 6일 비교를 마치는 것이다. GA4의 스토어 링크 클릭과 별개로 App Store 노출·최초 다운로드는 이번에 조회하지 않았다.

### 11/29 홈 첫 화면의 두 악보 링크를 클릭별로 측정

- 홈 첫 화면에서 ‘PDF 악보 앱 살펴보기’를 누르면 `score_home_intro_click`, ‘무료 피아노 악보 모아보기’를 누르면 `score_home_catalog_click`을 보낸다. 기존 GA4 링크 측정을 사용하며 화면 문구·배치, 목적지 `/score/`·`/score/sheet-music/`, 내부 링크의 UTM 없는 이동은 그대로다. 이벤트명으로 바로 구분하므로 추가 맞춤 측정기준은 필요하지 않다. [GA4 맞춤 이벤트](https://developers.google.com/analytics/devguides/collection/ga4/events)
- 운영·스테이징 빌드와 브라우저 검사 392개를 통과했다. 17:34 KST에 GitHub Pages 배포 성공을 확인했다. 운영 모바일·데스크톱에서 클릭별 올바른 목적지와 기본 GA 수집 요청을 한 건씩 확인했다. 해당 전송은 테스트 브라우저에서 차단했고, `?qa=1`을 사용한 이동에서는 GA 요청이 없었다. [배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/46243240301)
- [기존 홈→목록 GA4 요청](home-sheet-catalog-ga4-request.json)의 운영 호스트·대한민국·QA 제외 조건을 재사용한다. 페이지 경로를 `/`·`/index.html`, 이벤트를 위 두 이름으로 한정하고 `eventName`별 `eventCount`와 `sessions`를 읽는다. 11/29 배포 전 이 조건을 MCP로 검증했으며 반환 행은 없었다. 12/2에는 배포일의 새 이벤트를 확인한다. 기존 홈 이동 비교는 원래의 페이지 조회·referrer 기준으로 계속 읽으며 App Store 클릭과 다운로드는 별도 지표다.

### 11/29 네이버에서 악보 목록과 징글벨 발견 여부 확인

- 네이버 공개 검색의 `site:ddirori.com`과 ‘띠로리 스코어’에서 홈·스코어 소개 등 띠로리 링크를 확인했다. 악보 목록과 징글벨 주소를 각각 `site:`로 검색하자 검색 결과 없음이 표시됐고 ‘징글벨 쉬운 피아노 악보’에서도 띠로리 링크를 찾지 못했다. 검색 테스트에서 확인한 결과이며 실제 색인 상태는 웹마스터도구 조회가 필요하다. [네이버 검색 미노출 안내](https://searchadvisor.naver.com/guide/faq-serpmissing)
- 운영 홈·스코어 소개·악보 목록·징글벨에 Yeti 사용자 에이전트로 요청했을 때 모두 HTTP 200과 각자의 대표 URL, `index,follow`를 반환했다. `X-Robots-Tag` 차단이 없었고 운영 robots.txt에서 Yeti 접근을 허용한다. 네 주소 모두 사이트맵에 있으며 홈에서 네이버 소유확인 태그를 확인했다. 이 검사는 운영 응답 기준이며 네이버의 실제 크롤링 이력은 아니다. [네이버 검색로봇 안내](https://searchadvisor.naver.com/guide/seo-basic-firewall) · [운영 사이트맵](https://ddirori.com/sitemap.xml)
- GA4 MCP에서 운영 호스트·대한민국·기존 QA 제외 조건, 소스가 `naver` 또는 `naver.com` 계열, 매체가 `organic`인 세션을 조회했다. 11/12~26 KST와 아직 집계 중인 11/29 KST에 모두 반환 행이 없었다. 이는 GA에서 식별한 네이버 자연 검색 방문의 조회 결과다.
- **다음 조치는 네이버 서치어드바이저에서 `https://ddirori.com/sitemap.xml`의 제출·처리 상태를 확인하는 것이다.** 공식 웹마스터도구가 네이버 로그인으로 연결돼 현재 세션에서는 처리 상태가 미확인이다. 공개 점검에서 수정할 크롤링 차단은 확인되지 않았다. [네이버 사이트맵 제출 안내](https://searchadvisor.naver.com/guide/request-feed)

### 11/29 새 무료 악보용 네이버 IndexNow 준비

- GitHub Pages 운영 빌드가 `SCORE_INDEXNOW_KEY`를 읽어 `/score/sheet-music/<key>.txt`를 만든다. 이 위치의 확인 파일은 무료 악보 경로 아래 URL에만 사용할 수 있다. 값은 GitHub Actions 시크릿과 로컬 `~/.config/ddirori/score-indexnow-key`에 보관한다. [네이버 확인 파일 가이드](https://searchadvisor.naver.com/guide/indexnow-api-key)
- 17:42 KST 배포 후 확인 파일이 HTTPS 200·`text/plain`으로 열렸고 본문이 생성한 값과 일치했다. 운영 사이트맵과 악보 목록을 배포 전과 대조했다. 기존 곡은 이번에 통지하지 않았다. [배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/46243827742) · [네이버 IndexNow FAQ](https://searchadvisor.naver.com/guide/indexnow-faq)
- 첫 통지는 아리랑 등 새 곡의 대표 주소가 운영에서 HTTP 200으로 공개된 뒤 아래 방식으로 한 번 보낸다. `200`은 통지 접수, `202`는 확인 파일 검증 대기다. 응답 코드를 기록하고 색인·검색 노출은 별도로 관찰한다. [네이버 통지 규격](https://searchadvisor.naver.com/guide/indexnow-request)

```sh
score_url='https://ddirori.com/score/sheet-music/arirang/'
score_indexnow_key=$(cat "$HOME/.config/ddirori/score-indexnow-key")
score_indexnow_key_url="https://ddirori.com/score/sheet-music/$score_indexnow_key.txt"

test -n "$score_indexnow_key" &&
test "$(curl -sS --max-time 15 -o /dev/null -w '%{http_code}' "$score_url")" = 200 &&
curl -sS --max-time 20 --get -o /dev/null -w 'IndexNow HTTP %{http_code}\n' \
  --data-urlencode "url=$score_url" \
  --data-urlencode "key=$score_indexnow_key" \
  --data-urlencode "keyLocation=$score_indexnow_key_url" \
  https://searchadvisor.naver.com/indexnow
```

### 11/29 징글벨 PDF에서 App Store까지의 이동 거리

- [운영 징글벨](https://ddirori.com/score/sheet-music/jingle-bells/)에서 PDF 버튼이 화면에 모두 보이는 위치를 기준으로 App Store 버튼 전체가 보이기까지의 추가 스크롤을 측정했다. iPhone 15 WebKit은 599px, iPad Pro 11 WebKit은 433px, 1440px 데스크톱 Chromium은 569px였다. 브라우저 화면 에뮬레이션 기준의 CSS 픽셀이며 실제 사용자의 스크롤은 아직 관찰 전이다.
- 로컬 브랜치 `experiment/jingle-store-cta-20261129`의 `5a5055d`에서 징글벨의 기존 App Store 버튼 한 개를 PDF 바로 뒤로 옮겼다. 같은 조건에서 추가 스크롤은 iPhone 42px, iPad와 데스크톱 0px였다. PDF 다운로드, 기존 App Store 주소, 이벤트 이름 `score_store_click`, 다른 네 곡과 목록의 HTML 구조, 기존 브라우저 검사 392개를 확인했다. 사용자 반응을 비교하기 위해 운영 배포는 보류했다.
- 12/2에 GA4에서 징글벨의 PDF 버튼 클릭과 App Store 이동을 같은 경로로 조회한다. PDF 클릭이 확인되고 스토어 이동 신호가 계속 약한 경우, 징글벨의 버튼 위치 한 곳만 바꾸는 실험으로 진행한다.

### 11/29 징글벨 PDF 이후 같은 방문의 App Store 클릭 조회

- [저장한 요청](jingle-pdf-store-ga4-request.json)을 GA4 MCP `run_funnel_report`로 실행한다. 대한민국·운영 호스트·기존 QA 제외 조건에서 징글벨 PDF 버튼을 누른 활성 사용자와, 같은 세션에서 그 뒤 **징글벨 페이지의** App Store 버튼을 누른 활성 사용자를 비교한다. 둘 사이에 다른 이벤트가 있어도 되고, 다른 곡이나 가이드의 스토어 클릭은 이 집계 범위 밖이다. 두 수치는 활성 사용자 수이며 세션 수, 파일 저장 완료, 최초 다운로드와 구분한다. [GA4 사용자 순서 세그먼트](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1alpha/properties/runFunnelReport#usersegmentsequencegroup)
- 두 구간 모두 필터를 적용해 MCP 실제 응답을 확인했다. 11/29 KST 잠정값은 PDF 버튼 활성 사용자 1명이고, 같은 세션의 후속 스토어 클릭은 행이 없었다. 11/21~27 KST에는 두 그룹 모두 행이 없었다. 빈 행은 그대로 기록하며 전환율은 판단을 보류한다.
- 12/2에는 저장한 11/29 요청을 재실행한다. `funnel_table`의 `Jingle Bells PDF click` 단계에서 `PDF click users`와 `PDF then store in same session`의 `activeUsers`를 읽고 [기존 곡별 이벤트 조회](sheet-music-ga4-request.json)의 PDF·스토어 클릭 건수와 대조한다. 버튼 위치 후보는 성숙한 수치를 본 뒤 판단한다.

### 11/29 징글벨 미리보기에서 웹 뷰어로 바뀔 때의 PDF 버튼 위치

- [운영 징글벨](https://ddirori.com/score/sheet-music/jingle-bells/)에서 스튜디오 뷰어 스크립트 요청을 지연시켰다. 첫 페이지 이미지가 표시됐고 뷰어를 기다리기 전에도 PDF 다운로드가 됐다. 뷰어로 전환되면서 PDF 버튼의 문서 기준 세로 위치는 iPhone 15 화면에서 26px 아래로, iPad Pro 11 화면에서 약 279px 위로, 1440px 데스크톱 화면에서 약 567px 위로 이동했다. Chromium 브라우저 화면 에뮬레이션 결과다.
- 로컬 브랜치 `fix/score-viewer-layout-shift-20261129`의 `9414660`에서 첫 페이지 이미지와 뷰어에 같은 높이를 적용했다. 이미지는 비율을 유지하며 넓은 화면에서는 지정 높이에 맞춰 축소된다. 재검사한 세 화면의 버튼 이동은 0px였고 스크립트 지연 중 미리보기와 PDF 다운로드가 작동했다. iPhone·iPad WebKit에서도 전환 전후 위치가 일치했다. 운영·스테이징 빌드와 기존 브라우저 검사 392개를 통과했다.
- 후보는 별도 작업본에 보관했다. 12/2의 기존 유입 관찰 뒤 이 CSS 변경의 운영 반영을 판단하고, 반영 시점을 기록한다.

### 11/30 Google의 무료 악보 목록과 징글벨 색인 상태 재확인

- Search Console MCP에서 무료 악보 목록과 징글벨은 모두 ‘Google에 아직 알려지지 않은 URL’이었다. 마지막 크롤링과 Google 대표 URL은 반환되지 않았다. Google이 사이트맵을 마지막으로 읽은 시각은 11/27 18:14 KST로, 11/29에 목록을 추가하고 수정일을 배포하기 전이다. 비교한 iPad 가이드는 색인됐고 마지막 크롤링은 11/28 14:10 KST였다.
- 태평양 시간 11/26~28의 확정 데이터를 대한민국·대표 URL 일치로 조회했다. 두 대상 모두 웹·이미지 검색의 합계가 각각 노출 0회·클릭 0회였고 검색어 행은 없었다.
- 운영에서 두 URL은 HTTP 200, 자체 대표 URL, `index,follow`를 반환했다. Googlebot 사용자 에이전트에 대한 robots.txt 허용과 `X-Robots-Tag` 차단 없음도 확인했다. [운영 사이트맵](https://ddirori.com/sitemap.xml)의 15개 URL에는 두 대상과 11/29 수정일이 포함됐다. 홈→목록→징글벨과 iPad 가이드→징글벨의 정적 링크도 확인했다.
- 이번 확인에서 사이트 쪽 차단을 발견하지 못해 현재 설정을 유지한다. **12/2에 Google의 사이트맵 마지막 읽은 시각과 두 대상의 색인 상태를 같은 MCP로 확인한다.** [Google 재크롤링 안내](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

### 11/30 홈→악보 목록 258분씩 잠정 비교

[기존 GA4 MCP 요청](home-sheet-catalog-ga4-request.json)으로 11/29 KST 배포 전 11:44~16:01과 배포 후 16:03~20:20을 조회했다. 배포 시각인 16:02를 제외하고 길이 258분을 맞췄다. 대한민국·운영 호스트·기존 QA 제외 조건을 유지했다. 구간은 끝났고 GA4 데이터 처리는 진행 중이다. [GA4 데이터 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko)

| 페이지 조회 | 배포 전 | 배포 후 |
| --- | ---: | ---: |
| 운영 사이트 전체 | 2회 | 행 없음 |
| 홈 | 행 없음 | 행 없음 |
| 무료 악보 목록 | 1회 | 행 없음 |
| 홈을 직전 페이지로 하는 목록 조회 | 행 없음 | 행 없음 |

배포 전 11:51 목록 조회의 referrer는 비어 있었다. 홈은 비교 구간 밖인 11:05에 한 행이 있었다. 배포 후 구간은 국가 조건을 풀어도 운영 사이트의 페이지 조회 행이 없었다. 17:34에 활성화한 두 홈 링크 클릭 이벤트도 11/29 조회에서 아직 행이 없었다. 방문 없음과 집계 지연은 여기서 구분할 수 없어 링크 효과는 판단 보류다.

**다음 조치는 12/2에 같은 구간과 필터로 재조회하는 것이다.** 그때 전체·홈·목록·홈 경유 목록 조회를 대조하고, 링크별 클릭은 이벤트가 활성화된 이후의 수치로 확인한다.

### 11/30 아리랑 공개 전 통합 검증

- 최신 운영 기준 `06dd40d`에 아리랑 초안을 합친 로컬 브랜치 `candidate/score-arirang-release-20261130`의 후보는 `81442a1`이다. 운영·스테이징 빌드와 브라우저 검사 418개를 통과했다. 홈 HTML과 기존 다섯 곡 PDF가 일치했고, 후보 사이트맵의 신규 URL은 아리랑 한 곳이다. 아리랑의 대표 URL, 목록 링크, GA4 조회 경로와 PDF·App Store 이벤트를 확인했다.
- iPhone·iPad WebKit에서 음표와 계이름 각 68개, 확대, PDF 다운로드를 확인했다. 뷰어 실패 시 첫 페이지와 PDF도 동작했고 QA 분석 요청은 없었다. 운영 IndexNow 확인 파일은 HTTP 200으로 열렸고 아리랑은 아직 HTTP 404다. 모의 통신에서 404일 때 요청을 건너뛰고 200일 때 올바른 대표 URL과 확인 파일로 한 번 통지하는 것을 확인했다.
- 다음 조치는 12/2 점검 결과를 본 뒤 공개 시점을 결정하는 것이다. 공개가 결정되면 실제 공개일로 목록·아리랑 사이트맵 날짜를 맞추고, 운영 아리랑 URL이 200인지 확인한 뒤 첫 IndexNow 통지를 보낸다.

### 11/30 G4 홈 스코어 버튼 월~금 비교

[기존 GA4 MCP 요청](g4-ga4-requests.json)의 날짜만 바꿔 11/16~20과 11/23~27의 월~금을 비교했다. 두 기간 모두 KST이며 종료 후 48시간 이상 지났다. 두 운영 호스트, 전체 국가, 기존 QA 제외 조건을 적용했다. 스코어 소개는 페이지 경로로 조회했다. 응답에 표본 추출과 잘림은 보고되지 않았다.

| 지표 | 배포 전 11/16~20 | 배포 후 11/23~27 |
| --- | ---: | ---: |
| 전체 웹 조회 | 8회 | 9회 |
| 홈 활성 사용자 / 조회 | 8명 / 8회 | 8명 / 8회 |
| 스코어 소개 활성 사용자 / 조회 | 행 없음 | 행 없음 |
| 홈을 직전 페이지로 하는 스코어 소개 조회 | 행 없음 | 행 없음 |
| 스코어 소개에서 시작한 세션 | 행 없음 | 행 없음 |
| 스코어 소개에서 App Store 이동 클릭 | 행 없음 | 행 없음 |

추가한 금요일의 전체 웹 조회는 양쪽 1회였다. 배포 후 11/23은 조건 없이 속성 전체를 다시 조회해도 이벤트 행이 없어 미방문과 수집 누락을 구분할 수 없다. 해당 날짜 쌍을 제외한 화~금의 홈 활성 사용자·조회는 모두 7→8이었다. 스코어 유입 증가를 판단하기엔 표본이 적고 같은 홈 배포에 무료 음악수업 버튼도 추가됐다.

**다음 결정**은 현재 홈 배치로 12/1에 월~토 6일 비교를 마치는 것이다. App Store Connect는 이번에 조회하지 않았으며 App Store 노출 32→100회와 최초 다운로드 3→5건이 목표다.

### 11/30 스코어 자연 유입 통합 점검

**1. 홈 스코어 버튼.** [기존 GA4 MCP 요청](g4-ga4-requests.json)의 운영 호스트·전체 국가·QA 제외 조건으로 11/16~21과 11/23~28 KST를 비교했다. 11/28 데이터는 조회 시점에 종료 후 48시간 이내여서 배포 후 수치는 잠정값이다. [GA4 데이터 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko)

| 지표 | 배포 전 11/16~21 | 배포 후 11/23~28 |
| --- | ---: | ---: |
| 전체 웹 조회 | 10회 | 9회 |
| 홈 활성 사용자 / 조회 | 9명 / 10회 | 8명 / 8회 |
| 스코어 소개 방문, 홈 경유 소개 조회, 소개에서 시작한 세션, 소개의 App Store 이동 클릭 | 행 없음 | 행 없음 |

11/23은 필터 없이 조회해도 속성 전체에서 이벤트 행이 없어 미방문과 수집 누락을 구분할 수 없다. 양쪽 월요일을 뺀 화~토는 홈 활성 사용자 8→8명, 홈 조회 9→8회였고 스코어 소개 지표는 모두 행이 없었다. 배포 후 토요일인 11/28에도 필터 없는 속성 전체에서 이벤트 행이 없었다. 홈 버튼 효과는 판단 보류다.

**2. Google 검색 노출.** 무료 악보 목록은 11/30 01:26 KST에 Google 모바일 크롤러가 가져갔고 색인이 생성됐다. Google 대표 URL은 `https://ddirori.com/score/sheet-music/`이며 발견 경로로 홈이 반환됐다. 징글벨과 나비야·고요한 밤·고향의 봄·바흐 전주곡은 모두 아직 Google에 알려지지 않았고 마지막 크롤링과 Google 대표 URL은 반환되지 않았다. 사이트맵의 보고된 마지막 읽기 시각은 11/27 18:14 KST로 이전 점검과 같다.

11/26~29 PT를 요청해 반환된 대한민국 웹 검색 확정분에서 목록과 징글벨은 각각 **노출 0회·클릭 0회**였으며 검색어 행은 없었다. 운영의 두 URL에서 HTTP 200, 자체 대표 URL, `index,follow`, Googlebot 접근 허용, 사이트맵 포함을 확인했다. 목록에 징글벨로 가는 링크도 있다. 수정할 색인 차단이나 대표 URL 오류는 확인되지 않았다. [Search Console 확정 데이터 기준](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)

**3. 무료 악보와 스토어 이동.** [기존 홈→목록 요청](home-sheet-catalog-ga4-request.json)으로 11/29 KST 11:44~16:01과 16:03~20:20을 비교했다. 전체 웹 조회는 배포 전 2회·배포 후 행 없음, 목록 조회는 배포 전 1회·배포 후 행 없음이었다. 목록 조회의 직전 페이지 값은 비어 있었다. 홈 조회와 홈 경유 목록 조회는 두 구간 모두 행이 없었고, 17:34 활성화 이후 두 홈 링크 클릭도 행이 없었다.

같은 날짜 징글벨의 국내 조회 1회와 PDF 버튼 클릭 1회(1세션)를 확인했다. [같은 세션 분석](jingle-pdf-store-ga4-request.json)은 PDF 버튼 클릭 활성 사용자 1명과 후속 App Store 클릭 행 없음을 반환했다. 징글벨의 App Store 클릭 자체도 행이 없었다. 11/29 값은 집계 중이며 PDF 클릭은 파일 저장 완료를 의미하지 않는다.

**4. 결정.** 목록까지는 색인됐으나 개별 곡의 색인이나 반복 PDF 클릭 증거가 아직 부족해 현재 운영 배치를 유지한다. 이번에는 백로그만 갱신했다. **12/2 KST에 징글벨의 첫 색인 여부를 우선 재확인**하고, 같은 점검에서 처리 시간이 지난 11/28~29 GA4를 다시 읽는다. 이때 해당 날짜의 행 유무와 저장된 클릭 비교를 갱신한다. App Store Connect MCP는 Sales and Reports 키 미설정으로 미조회다. App Store 노출 32→100회와 최초 다운로드 3→5건은 기존 목표다.

### 11/30 한국 App Store 발견성과 부제 후보 재검증

한국 공개 상품 1.1.2의 이름은 **띠로리 스코어**, 부제는 **악보 필기·튜너·메트로놈**이다. iPhone과 iPad의 첫 스크린샷에는 악보 보관함과 검색이, 두 번째에는 악보 페이지 위의 형광펜·손글씨와 필기 도구가 보인다. 공개 설명에도 PDF 가져오기·보기·필기가 명시돼 있다. [한국 App Store 상품 페이지](https://apps.apple.com/kr/app/id6808164371)

11/29 기준선과 동일하게 Apple 공개 iTunes Search API에서 `country=KR`, `media=software`, `entity=software`, `limit=25`를 사용했다. 앱 ID `6808164371` 기준의 응답 목록이며 기기의 App Store 검색 순위와 노출 수는 각각 별도 측정값이다. [Apple 공개 검색 API](https://performance-partners.apple.com/search-api)

| 검색어 | 반환된 앱 수 | 띠로리 스코어의 응답 내 위치 |
| --- | ---: | --- |
| 띠로리 스코어 | 1 | 첫 번째 |
| PDF 악보 | 25 | 미포함 |
| 악보 뷰어 | 24 | 미포함 |
| 아이패드 악보 | 6 | 미포함 |

같은 응답에서 OpenScore는 이름에 PDF 열람·필기를, SheetCue는 PDF 악보 연습을, CueFlip은 자동 페이지 넘김과 악보 열람을 드러냈다. OpenScore의 앱 이름에는 우리 후보와 같은 ‘PDF 악보 뷰어·필기’라는 기능 문구가 포함돼 있다. [OpenScore](https://apps.apple.com/kr/app/id6806447089) · [SheetCue](https://apps.apple.com/kr/app/id6773944737) · [CueFlip](https://apps.apple.com/kr/app/id6797384070)

**선택한 변경은 한국어 부제 ‘PDF 악보 뷰어·필기’ 한 가지다.** 현재 첫 화면에 드러나지 않는 PDF 열람 용도를 앱 이름 바로 아래 전달한다. Apple은 검색 요소로 부제를 포함한다. 로컬 `in-c`의 `experiment/score-ko-subtitle-20261129` 커밋 `54d6dc821`을 다시 검증했다. 부제만 바뀐 커밋이며 Fastlane `prepare_ios_metadata`의 `mode:check`를 통과했다. 출시 소스는 `pending`이며 운영 상품에는 제출 전이다. [Apple의 검색 관련성 안내](https://developer.apple.com/app-store/search/)

App Store Connect MCP로 11/16~28을 요청했으나 Sales and Reports 키 미설정으로 노출·최초 다운로드는 미조회다. 적용 시 한국 스토어에서 새 부제가 처음 표시된 날을 기록하고, 같은 국가·소스 조건으로 표시일을 뺀 전후 7일씩의 확정 데이터를 비교한다. 첫 판정 지표는 대한민국의 **App Store 검색 소스 노출**이다. 네 공개 검색어도 같은 API 조건으로 재조회한다. 전체 App Store 노출 32→100회와 최초 다운로드 3→5건은 기존 목표로 유지한다. [Apple의 발견 및 참여 보고서](https://developer.apple.com/documentation/analytics-reports/app-store-discovery-and-engagement)

### 11/30 한국 App Store 부제 출시 검토본

- 다음 iOS 출시 기준이 미정이어서 배포 매니페스트가 포함된 최신 로컬 커밋 `48d8a7abe`를 검토 기준으로 선택했다. 더 최근의 스코어 안정화 브랜치 커밋 `bfdaae7d1`에는 해당 매니페스트가 없었다. `54d6dc821`의 부제 한 줄만 별도 작업 트리 `score-ko-subtitle-release-review-20261130`에 적용했다. 로컬 브랜치는 `candidate/score-ko-subtitle-release-review-20261130`, 후보 커밋은 `6c4c5a2b70b3bb97a7b45167f5563bfe59e834be`다.
- `deployment/apps/clef/ios-metadata.yaml`에서 한국어 부제만 ‘PDF 악보 뷰어·필기’로 바뀐 것을 바이트 단위로 확인했다. Fastlane `prepare_ios_metadata`의 `mode:check`를 통과했다. 한국 공개 상품의 설명에서 PDF 열람과 필기 기능을 재확인했다. 매니페스트는 기존 `1.1.2` 빌드 `36`, `source.state: pending`, `content.reviewed: false` 상태다. 실제 적용 전 다음 출시의 제품 소스 커밋·버전·빌드를 확정하고 메타데이터 검토를 마쳐야 한다. [한국 App Store 상품 페이지](https://apps.apple.com/kr/app/id6808164371)
- 부제 표시일을 제외한 앞뒤 7일의 대한민국 App Store 검색 소스 노출을 우선 비교한다. `띠로리 스코어`·`PDF 악보`·`악보 뷰어`·`아이패드 악보`의 공개 API 응답은 보조 자료로 남긴다. 11/16~28 App Store Connect 조회는 Sales and Reports 키 미설정으로 미조회다. 전체 노출 32→100회와 최초 다운로드 3→5건은 기존 목표다.

### 11/30 iOS 부제 후보의 PDF 사용 흐름 검증

- 공개 1.1.2 빌드 36의 소스 `9712d7cbf` 이후 PDF 가져오기와 복구, 라이브러리 검색, 세트리스트 진행에 변경이 있었다. 출시 기준이 미정이어서 스코어 제품 `bfdaae7d1`을 임시 기준으로 삼고, 부제 매니페스트 `6c4c5a2b7`와 합친 독립 로컬 검토 커밋 `8b8d10941`을 준비했다. 제품 및 공유 UI 소스 트리는 테스트한 바이너리의 소스와 동일하다.
- iPad Air 11형(M4)·iPadOS 26.5 시뮬레이터에서 파일 앱의 기존 3쪽 테스트 악보 가져오기, 열기, 필기, 닫았다 다시 열기, 앱 재실행 후 필기 유지까지 확인했다. 필기 포함 PDF 사본을 시스템 공유에서 미리보기로 여는 검사도 통과했으며 첫 쪽의 획을 확인했다. 사본의 2~3쪽은 원본과 렌더링 픽셀이 일치했고 원본 PDF의 체크섬도 유지됐다. 물리 기기와 파일 앱으로의 사본 저장 완료는 미확인이다.
- 한국어 부제 ‘PDF 악보 뷰어·필기’가 포함된 검토본에서 Fastlane `prepare_ios_metadata`의 `mode:check`를 통과했다. 확인한 흐름에서는 출시 차단 이슈를 발견하지 않았다. 버전·빌드를 유지하고 매니페스트를 `pending` 상태로 뒀다. **다음 결정은 제품 소스 커밋·버전·빌드를 다음 출시 기준으로 확정하는 것이다.**
- 검증 뒤 스코어 브랜치에 PDF 세트리스트 시작 쪽을 곡 행에 보여주는 `22b3b48d7`가 추가됐다. 이 기록의 PDF 필기·공유 검증 범위는 `bfdaae7d1`이며, 새 버전·빌드는 아직 매니페스트에 지정되지 않았다.
- 부제가 한국 스토어에 처음 표시된 날을 제외하고, 전후 7일씩 대한민국 App Store 검색 소스 노출을 비교한다. 전체 App Store 노출 32→100회와 최초 다운로드 3→5건은 기존 목표다.

### 11/30 다음 iOS 출시 소스 기준안

- 세트리스트 PDF 시작 쪽 표시 수정 `22b3b48d7`을 다음 출시 소스 기준안으로 선택했다. 이 커밋의 iPhone 17 Pro·iOS 26.5 검사 1개에서 손상 TXT에서 세트리스트로 돌아온 뒤 ‘2쪽부터 열기’ 안내와 실제 PDF 2쪽을 확인했다. 같은 커밋의 일반·리허설 시작 쪽 Flutter 검사 2개도 통과했다.
- 시작 쪽 변경 설명이 포함된 매니페스트 `a04dfb535`에 한국어 부제 ‘PDF 악보 뷰어·필기’ 한 줄을 합친 로컬 검토본은 `1c396d3d29c48daf89d551ff6cc99259f7e3ae4d`다. 제품은 `22b3b48d7`과 동일하며 Fastlane `prepare_ios_metadata`의 `mode:check`를 통과했다.
- 업데이트한 iPad 설치본의 바이너리 일치를 확인했다. 새 시뮬레이터 초기 마이그레이션과 기존 전용 기기의 문서 제공 앱 실행이 응답하지 않아 필기·공유 재검사는 시작되지 않았다. 기존 iPad 필기·공유 합격 범위는 `bfdaae7d1`이다. 다음 결정은 `22b3b48d7`의 포함 여부와 출시 버전·빌드 확정이며 매니페스트는 `pending`이다. 부제 표시일 전후의 대한민국 App Store 검색 노출 비교 조건은 앞의 기록을 따른다.

### 11/30 최신 출시 기준안의 iPad 필기·공유 재검증

- `22b3b48d7`로 빌드한 기존 iPad 설치본의 바이너리 체크섬을 대조했다. iPad Air 11형(M4)·iPadOS 26.5에서 등록된 파일 제공 위치의 PDF를 가져왔다. 가져오기·필기·닫았다 다시 열기·앱 재실행 후 필기 유지, 필기 포함 PDF 사본을 시스템 미리보기로 여는 XCTest 2개가 통과했다. 사본 첫 쪽의 획과 2~3쪽의 원본 대비 동일한 렌더링을 확인했다. 물리 기기와 파일 앱으로의 사본 저장 완료는 미확인이다.
- 같은 제품 커밋으로 실행한 전체 Flutter RC 검사 7,906개가 통과했다. ‘PDF 악보 뷰어·필기’가 포함된 로컬 검토본은 `1c396d3d2`이며 Fastlane 검사 기록을 대조했다. **출시 버전·빌드 확정이 다음 결정**이고, 매니페스트는 `pending`이다. 부제 공개일을 제외한 전후 7일의 대한민국 App Store 검색 소스 노출을 비교한다.

### 11/30 App Store Connect 버전·빌드 대조

- 17:29 KST에 띠로리 스코어의 iOS 버전과 빌드를 읽었다. 최신 공개 버전은 `1.1.2`(`READY_FOR_DISTRIBUTION`)이며 연결된 빌드는 `36`(`VALID`)이다. 후속 iOS 버전 초안은 없었고 등록된 iOS 빌드 7개 중 가장 큰 번호는 `36`이었다. [Apple의 App Store 버전 조회](https://developer.apple.com/documentation/appstoreconnectapi/get-v1-apps-_id_-appstoreversions) · [Apple의 빌드 조회](https://developer.apple.com/documentation/appstoreconnectapi/get-v1-builds)
- 이전 버전 증가 방식과 현재 수정 범위를 기준으로 **iOS 1.1.3 빌드 37**을 다음 후보로 제안한다. 제품 소스 기준안 `22b3b48d7`, 한국어 부제 검토본 `1c396d3d2`, 매니페스트 `pending`을 현재 상태로 기록한다. 버전·빌드가 결정되면 선택한 제품 소스에 맞춰 출시 입력을 준비한다.

### 11/30 iOS 1.1.3 빌드 37 로컬 출시 입력

- `22b3b48d7`에 패키지·앱 표시 버전만 적용한 제품 커밋 `601d5b09c`를 만들었다. 매니페스트 커밋 `ea0075cdf`는 그 제품 커밋을 `pinned`로 고정했고, 한국어 부제 ‘PDF 악보 뷰어·필기’와 실제 출시 변경 문구를 담았다.
- Fastlane으로 메타데이터를 검사하고 App Store 입력·계획을 생성했다. iOS 빌드 계획과 소스·서명 설정 사전 검사도 통과했다. 별도 공통 점검의 실패 코드 5개는 공개본 `1.1.2(36)`과 같았다. App Store 문구·신고·연락처·스크린샷 등의 검수는 대기이며, 37번 서명 IPA는 생성 전이다.
- 다음 단계는 고정한 소스에서 iOS를 로컬 아카이브하고 공개본 IPA와 대조하는 것이다. 부제 적용 후에는 표시일을 제외한 전후 7일의 대한민국 App Store 검색 소스 노출을 비교한다.

### 11/30 iOS 1.1.3 빌드 37 서명 산출물 검증

- 고정 제품 커밋 `601d5b09c`에서 App Store 배포용 xcarchive와 IPA를 만들고 21:57 KST에 Fastlane의 아카이브·내보내기·대조를 통과했다. 아카이브와 IPA 모두 `1.1.3 (37)`을 표시했다. IPA SHA-256은 `f8ec3d5a69ce2dee81018f2a9778117171c589dcbd9ede146b3ce637f1f0142c`이다.
- 공개 `1.1.2 (36)` 업로드에 사용한 IPA와 비교해 번들 ID와 앱 이름, 배포 팀·프로필·서명 권한, 디버깅 비활성 상태, iPhone·iPad 지원과 최소 iOS 15.0이 일치했다. 패키지의 아이콘 PNG 2개와 개인정보 매니페스트 7개도 일치했다.
- 서명 IPA의 실기기 동작과 Apple 업로드·처리는 미확인이다. 한국어 부제 ‘PDF 악보 뷰어·필기’의 App Store 적용은 검수 대기다. 다음 결정은 검증한 IPA의 비공개 TestFlight 업로드 여부다. 부제가 공개되면 표시일을 제외한 전후 7일의 대한민국 App Store 검색 소스 노출을 비교한다.

### 11/30 iOS 1.1.3 빌드 37 TestFlight 사전 점검

- 21:59 KST 기준 App Store Connect의 최신 공개본은 `1.1.2 (36)`이고 빌드 36은 `VALID`다. iOS 빌드 7개 중 가장 큰 번호는 36이며 37번 빌드와 1.1.3 초안은 없었다. 모든 빌드에 접근하는 내부 그룹이 한 곳이므로 처리된 빌드는 기존 내부 그룹에 자동으로 보일 수 있다. [Apple 내부 테스트 도움말](https://developer.apple.com/help/app-store-connect/test-a-beta-version/add-internal-testers)
- 제품 `601d5b09c`와 서명 IPA의 소스 확인, 공개본 대조, 로컬 메타데이터 생성은 통과했다. PDF 인쇄와 음원 파형이 파일 수정 시각을 읽지만 IPA의 앱 자체 개인정보 매니페스트에는 해당 사용 사유가 없다. Flutter SDK의 매니페스트에는 별도 선언이 있다. 같은 상태가 공개본에도 있었으며 이번 37번의 Apple 처리는 미확인이다. [Apple 필수 사용 사유 안내](https://developer.apple.com/documentation/BundleResources/describing-use-of-required-reason-api)
- 업로드는 보류다. 다음 작업은 파일 접근 범위를 확인해 앱 자체 매니페스트에 필요한 사용 사유를 확정하는 것이다. 한국어 부제의 공개 시점과 검색 노출 비교 조건은 앞의 기록을 따른다.

### 12/1 iOS 1.1.3 빌드 37 개인정보 선언과 서명 재검증

- PDF 인쇄·쪽 맞춤과 연결 음원 파형이 앱 컨테이너 사본의 크기와 수정 시각을 확인하는 것을 추적했다. iOS 파일 선택기 역시 사본을 읽는다. 앱 개인정보 매니페스트에 `FileTimestamp / C617.1`을 추가한 제품은 `d56ce8ff1`이고, 배포 메타데이터는 `bbdf2197e`에서 제품을 고정했다. 한국어 부제 ‘PDF 악보 뷰어·필기’와 버전 `1.1.3 (37)`은 유지했다. [Apple 파일 타임스탬프 사유](https://developer.apple.com/documentation/bundleresources/app-privacy-configuration/nsprivacyaccessedapitypes/nsprivacyaccessedapitypereasons)
- Fastlane 메타데이터 검사와 아카이브·내보내기·대조를 통과했다. 이전 37번과 공개 36번 대비 번들 ID, 배포 서명 설정·권한, 지원 기기와 최소 OS가 일치했다. 개인정보 매니페스트는 앱 자체 선언에만 `C617.1`이 추가됐고 SDK 6개는 같았다. 새 IPA SHA-256은 `e2a550a7f38a85730b51b143b34d3820b78a23f4c7b75fe9ad065a48af15bd88`이다. 공통 출시 점검은 이전과 동일한 5개 실패를 반환했다.
- 16:25 KST에 App Store Connect를 다시 읽었다. 최신 공개본은 `1.1.2 (36)`이며 37번은 미등록이다. 다음 결정은 새 IPA 체크섬을 대상으로 내부 TestFlight 업로드를 승인할지다. 한국어 부제의 공개 후 검색 노출 비교 조건은 앞의 기록을 따른다.

### 12/1 빌드 37 공통 출시 점검 대조와 개인정보 안내 검토본

- 고정 제품 `d56ce8ff1`과 서명 아카이브에서 공통 실패 5개를 재현했다. 스코어의 기본 악보함은 저장된 자료를 읽고 서명 앱의 표시 버전은 `1.1.3+37`이다. IPA는 `C617.1`을 포함했고 마이크·음성 인식·로컬 네트워크 권한은 실제 기능에 사용된다. Android 마이크 항목도 같은 검사에 포함됐다. 빈 악보함 테스트 3개와 음성 검색 테스트 19개가 통과했다. 실기기의 권한 허용과 음성 인식은 별도 검토다.
- 현재 공개 개인정보 정책은 마이크를 튜너에만 사용한다고 안내한다. 기기 내 악보 음성 검색도 안내하도록 운영 소스 `e4f961ea7`에서 정책 문단 한 곳을 수정했다. 로컬 후보 커밋은 `ae9c2ab91`이다. 사이트 빌드, SEO 검사 20페이지와 빌드 결과 문구·대표 URL 확인을 통과했다. [현재 공개 개인정보 정책](https://in-c.mannlab.app/clef-and-staff/privacy.html)
- 16:28 KST App Store Connect에서 공개본 `1.1.2 (36)`과 37번 미등록을 재확인했다. 검토 IPA 체크섬은 바로 앞 기록과 일치했다. 다음 결정은 정책 수정안을 운영에 반영할지이며, TestFlight 업로드는 대기다. 한국어 부제의 공개 후 검색 노출 비교 조건은 앞의 기록을 따른다.

### 12/1 스코어 개인정보 처리방침 운영 반영

- 공개 빌드 `1.1.2 (36)`과 후보 `1.1.3 (37)`의 IPA 목적 문구가 둘 다 튜너와 기기 내 음성 검색을 안내하는 것을 확인했다. 두 용도를 공개 정책에도 안내하도록 마이크 문단을 수정했다. 기준과 후보의 빌드 산출물 105개를 대조해 정책 HTML 한 파일의 차이를 확인했고 SEO 검사 20페이지를 통과했다.
- 사용자 승인 후 `in-c`의 `ae9c2ab91`을 원격 `main`에 반영했다. GitHub Pages 빌드와 배포가 성공했다. 16:34 KST에 운영 URL HTTP 200, 새 마이크 문구와 대표 URL을 확인했다. 운영 본문의 SHA-256은 로컬에서 검증한 정책 HTML과 일치했다. [GitHub Actions](https://github.com/mann-lab-apps/in-c/actions/runs/46599305929) · [운영 정책](https://in-c.mannlab.app/clef-and-staff/privacy.html)
- 다음 결정은 서명된 빌드 37의 내부 TestFlight 업로드 승인 여부다. 한국어 부제의 공개 후 검색 노출 비교 조건은 앞의 기록을 따른다.

### 12/1 빌드 37 내부 TestFlight 업로드 전 재확인

- 22:41 KST에 App Store Connect에서 공개 `1.1.2 (36)`, 빌드 37 미등록과 모든 빌드에 접근하는 내부 그룹 한 곳을 확인했다. 제품 `d56ce8ff1`의 IPA SHA-256 `e2a550a7f38a85730b51b143b34d3820b78a23f4c7b75fe9ad065a48af15bd88`을 기존 내보내기 기록과 대조했고 Fastlane 사전 검사·공개본 대조·메타데이터 생성을 통과했다. [운영 개인정보 처리방침](https://in-c.mannlab.app/clef-and-staff/privacy.html)의 수정 문구도 확인했다.
- 확인한 IPA의 내부 TestFlight 업로드 승인 대기다. 승인 뒤 빌드 가용성을 다시 읽고, 업로드한 빌드의 Apple 처리와 내부 베타 상태를 확인한다.

### 12/1 빌드 37 수출 규정과 내부 기기 확인 준비

- 22:51 KST에 공개 빌드 36의 수출 규정 응답을 다시 읽었다. 빌드 37은 여전히 미등록이며, 두 IPA의 암호화 신고 관련 plist 필드, 포함 프레임워크 및 Runner 링크 목록이 일치했다. 빌드 37 자체의 수출 규정 응답은 처리 상태 조회 시 확인한다. [Apple의 암호화 속성 안내](https://developer.apple.com/documentation/bundleresources/information-property-list/itsappusesnonexemptencryption)
- 물리 iOS 기기는 로컬 장치 조회에서 발견되지 않았다. 기존 QA 악보로 36→37 업데이트 후 필기·저장 쪽·세트리스트 유지, 필기 사본 공유, 음성 검색 권한을 확인하는 절차를 준비했다. 내부 TestFlight 업로드는 승인 대기다.

### 12/1 한국 App Store 부제 실험의 공개 기준선 갱신

- 22:55 KST 기준 공개 상품은 `1.1.2`, ‘띠로리 스코어’, ‘악보 필기·튜너·메트로놈’이다. 준비된 새 부제는 ‘PDF 악보 뷰어·필기’다. [한국 App Store 상품](https://apps.apple.com/kr/app/id6808164371)
- Apple 공개 검색 API의 이전 조건을 재사용했다. ‘띠로리 스코어’는 1개 중 첫 번째였고 ‘PDF 악보’, ‘악보 뷰어’, ‘아이패드 악보’는 각각 25·24·6개 응답에 미포함으로 11/30과 같았다. `entity=iPadSoftware` 응답은 같은 순서로 1·24·23·3개였으며 ‘띠로리 스코어’에서만 등장했다. [Apple 공개 검색 API](https://performance-partners.apple.com/search-api)
- 11/22~28 한국 App Store 노출 및 최초 다운로드는 Sales and Reports 키 미설정으로 미조회다. 다음 판정은 새 부제 표시일을 뺀 앞뒤 7일의 한국 App Store 검색 소스 노출로 한다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.

### 12/1 G4 홈 스코어 버튼 6일 비교 재조회

[기존 GA4 MCP 요청](g4-ga4-requests.json)의 두 운영 호스트·전체 국가·QA 제외 조건으로 11/16~21과 11/23~28 KST를 다시 읽었다. 마지막 날 종료 후 일반 처리 시간인 48시간이 지났다. [GA4 데이터 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko)

| 지표 | 배포 전 11/16~21 | 배포 후 11/23~28 |
| --- | ---: | ---: |
| 전체 웹 조회 | 10회 | 9회 |
| 홈 활성 사용자 / 조회 | 9명 / 10회 | 8명 / 8회 |
| 스코어 소개 활동, 홈 경유 조회, 소개에서 시작한 세션, 스토어 이동 클릭 | 행 없음 | 행 없음 |

필터를 제거한 속성 전체에서도 11/23과 11/28에는 이벤트 행이 없어 미방문과 수집 누락을 구분할 수 없다. 양쪽 월요일을 뺀 화~토는 전체 웹 조회 9→9회, 홈 활성 사용자 8→8명, 홈 조회 9→8회였고 스코어 소개 지표에 행이 없었다. 운영 홈의 스코어 링크, `/score/` HTTP 200 응답과 상품 링크를 다시 확인했다.

**홈 버튼 효과는 판단 보류다.** 다음 조치는 예정된 12/2 개별 무료 악보 색인·검색 실적 확인이다. App Store Connect는 이번에 미조회이며 노출 32→100회와 최초 다운로드 3→5건을 목표로 유지한다.

### 12/2 오전 9시 예약 실행 전 스코어 자연 유입 점검

- Search Console에서 개별 곡 5개 중 **징글벨·나비야·고향의 봄**의 색인이 생성됐다. Google 대표 URL은 각각 운영 주소이고 발견 경로는 무료 악보 목록이다. 마지막 크롤링은 11/30 KST 징글벨 16:44, 나비야 16:16, 고향의 봄 15:49다. 고요한 밤·바흐 전주곡은 Google에 아직 알려지지 않았다. 11/27 18:14 KST 이후 사이트맵을 다시 읽은 기록은 반환되지 않았다. 운영 5곡의 HTTP 200, 자체 대표 URL, 사이트맵 포함과 색인 허용을 확인했다.
- 11/26~30 PT 요청에서 반환된 대한민국 웹 검색 확정분의 목록과 개별 곡 5개는 각각 노출 0회·클릭 0회이며 검색어 행은 없었다. [Search Console 확정 데이터 안내](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- [기존 GA4 요청](home-sheet-catalog-ga4-request.json)의 11/29 KST 258분씩 비교에서 전체 웹 조회는 배포 전 2회·배포 후 행 없음, 목록은 배포 전 1회·배포 후 행 없음이었다. 홈과 홈 경유 목록, 17:34 이후 두 홈 링크 클릭은 행이 없었다. 징글벨은 당일 PDF 클릭 1회·1세션, 활성 사용자 1명이었고 같은 세션의 후속 App Store 클릭은 행이 없었다. 바흐 전주곡에서도 PDF 버튼 클릭 1회·1세션이 확인됐다. 11/30 곡별 행은 없었고 일반 처리 시간 48시간 이내였다. [동일 세션 조회](jingle-pdf-store-ga4-request.json)
- 새 적정 조치는 **아리랑 공개 후보**다. 색인 차단이나 검색 의도 수정 근거를 발견하지 못했고 징글벨 클릭은 아직 한 세션이다. `c1a2250`을 기준으로 로컬 `candidate/score-arirang-stage-20261202`의 `9a7687e`를 만들었다. 운영·스테이징 빌드, 정적 검증과 브라우저 검사 418개를 통과했고 기존 PDF 5개와 홈 HTML은 기준 빌드와 바이트 단위로 일치했다. 후보 사이트맵에는 아리랑 URL 한 곳과 목록·아리랑의 12/2 수정일을 준비했다.
- 아리랑 운영 주소는 사전 조회 때 HTTP 404다. **09:00 KST 예약 점검에서 신호를 다시 읽고 공개 조건을 확인한다.** 같은 날 공개가 결정되면 해당 후보를 최신 main과 대조한 뒤 반영하고, 운영 HTTP 200 뒤 IndexNow에 한 번 통지한다. App Store Connect 지표는 미조회이며 기존 목표는 노출 32→100회와 최초 다운로드 3→5건이다.

### 12/2 무료 악보 PDF 클릭의 유입 경로

- 11/29 KST 대한민국·운영 호스트·QA 제외 조건에서 징글벨과 바흐 전주곡은 각각 PDF 버튼 클릭 1회·1세션이었다. 징글벨 세션은 무료 악보 목록, 바흐 세션은 곡 페이지에서 시작했다. 두 세션 소스/매체는 `(direct) / (none)`이었다. 11/30~12/1의 PDF·App Store 클릭은 행이 없고 일반 처리 시간 48시간 이내였다. [GA4 직접 유입 설명](https://support.google.com/analytics/answer/15258820)
- 운영 두 곡에서 PDF 버튼에 `score_pdf_download_click`이 연결돼 있었다. PDF 주소로 직접 보낸 범위 요청도 HTTP 206으로 응답했다. GA 버튼 이벤트의 관찰 범위는 해당 웹 페이지의 링크 클릭이다.
- 현 CTA 배치를 유지한다. 오전 9시 예약 점검 이후 곡 URL에서 Google의 첫 클릭이 관찰되면 Search Console 한국 웹 클릭과 GA4 검색 유입 시작 페이지·PDF 클릭을 각각 확인한다.

### 12/2 오전 9시 스코어 자연 유입 통합 점검 및 아리랑 공개

작업 시작은 09:00 KST다. 미커밋 파일이 없는 독립 worktree에서 원격 `main`의 `1a07033`을 기준으로 시작했다. 적용되는 `AGENTS.md`는 없었고, `main` push 뒤 GitHub Pages로 배포하는 저장소 지침을 따랐다.

**Search Console.** 11/26~30 PT의 대한민국 웹 검색 확정 데이터를 조회했다. 무료 악보 목록과 징글벨·나비야·고향의 봄은 색인됐고 Google 대표 URL과 사용자가 선언한 대표 URL이 각각 같은 운영 주소였다. 마지막 크롤링은 KST 기준 목록 11/30 01:26, 징글벨 16:44, 나비야 16:16, 고향의 봄 15:49다. 고요한 밤과 바흐 전주곡은 Google에 아직 알려지지 않았다. 여섯 URL 모두 **노출 0회·클릭 0회가 명시적으로 반환**됐고 검색어 행은 없었다. 사이트맵의 마지막 읽기는 11/27 18:14 KST로 그대로이며 오류·경고는 0건이다. 색인된 URL에는 차단이나 대표 URL 오류가 없고, 검색어에 맞춰 문구를 바꿀 근거도 없다.

**GA4.** [저장한 G4 요청](g4-ga4-requests.json)의 운영 호스트·전체 국가·QA 제외 조건으로 11/16~21과 11/23~28 KST를 다시 비교했다.

| 지표 | 11/16~21 | 11/23~28 |
| --- | ---: | ---: |
| 전체 웹 조회 | 10회 | 9회 |
| 홈 활성 사용자 / 조회 | 9명 / 10회 | 8명 / 8회 |
| 스코어 소개 방문·홈 경유·소개 시작 세션·스토어 이동 | 행 없음 | 행 없음 |

11/28 행은 추가되지 않았다. 필터를 제거한 속성 전체에서도 11/23과 11/28은 행이 없어 미방문과 수집 누락을 구분할 수 없다. 양쪽 월요일을 뺀 11/17~21과 11/24~28은 전체 웹 조회 9→9회, 홈 활성 사용자 8→8명, 홈 조회 9→8회였고 스코어 소개 관련 지표는 모두 행이 없었다.

[홈→목록 요청](home-sheet-catalog-ga4-request.json)의 11/29 배포 전 11:44~16:01과 후 16:03~20:20 비교는 전체 웹 조회 2회→행 없음, 목록 조회 1회→행 없음이었다. 홈 조회와 홈을 직전 페이지로 받은 목록 조회는 두 구간 모두 행이 없었다. 17:34 KST에 이벤트가 활성화된 뒤의 `score_home_intro_click`·`score_home_catalog_click`도 행이 없다. [곡별 요청](sheet-music-ga4-request.json)과 [동일 세션 요청](jingle-pdf-store-ga4-request.json)에서 11/29 징글벨 PDF 버튼은 1회·1세션·활성 사용자 1명, 같은 세션의 후속 App Store 클릭은 행 없음이다. 바흐도 PDF 버튼 1회·1세션이다. 11/30~12/1의 곡별 PDF·스토어 행은 없지만 아직 일반 처리 시간 48시간 안이므로 확인된 0건으로 해석하지 않는다. PDF 버튼 클릭은 실제 파일 저장 완료와 별개다.

**App Store Connect.** 11/16~21, 11/23~28, 11/29~30의 대한민국 노출·검색 소스 노출·상품 페이지 조회·최초 다운로드를 각각 요청했으나 모두 `credentials_missing`이었다. 빈 행이나 0건이 아니라 권한상 미조회다. `docs/app-store-analytics.md`에 적힌 로컬 Sales and Reports 키가 설정되면 같은 기간을 다시 조회할 수 있다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표는 유지한다.

**선택과 배포.** 조건 1의 색인 차단·대표 URL 오류, 조건 2의 관련 검색어, 조건 3의 여러 징글벨 PDF 세션은 없었다. 반면 공개 5곡 중 3곡의 첫 색인이 확인돼 조건 4에 따라 검증된 아리랑 후보 `81442a1`을 최신 `main`에 적용했다. 목록과 아리랑의 사이트맵 수정일은 실제 공개일인 12/2로 맞췄다. 로컬 빌드와 정적 검증은 16페이지·450개 로컬 참조를 통과했고 MusicXML 문서, 1쪽 A4 PDF와 PNG를 확인했다. 같은 12/2 후보는 앞선 브라우저 검사 418개를 통과했다. 이번 worktree의 브라우저 재실행은 테스트 전 Chromium의 macOS Mach 포트 권한에서 막혔으며, Pages의 Node 22 빌드·정적 검증은 통과했다. 로컬 빌드는 GA 측정 ID 없이 수행했고 운영 확인은 스크립트를 실행하지 않는 HTTP 조회라 GA 집계에 들어가지 않는다.

웹 커밋은 `b90b3d2`다. 09:08 KST [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/46776221537)의 빌드와 배포가 성공했다. 운영 아리랑 대표 URL과 사이트맵은 HTTP 200, PDF 범위 요청은 206을 반환했다. 자체 대표 URL, PDF·App Store 이벤트, 목록 링크와 목록·아리랑의 `2026-12-02` 사이트맵 날짜를 확인했다. 운영 IndexNow 확인 파일은 HTTP 200이고 저장된 값과 일치했다. 09:10 KST에 아리랑 대표 URL을 IndexNow로 **한 번** 통지했고 응답은 HTTP 200이었다. 인증 값은 기록하지 않는다.

**다음 판정은 12/9 KST**다. Search Console에서 11/30~12/6 PT의 목록과 색인된 개별 곡의 첫 7일 확정 노출·클릭·검색어, 아리랑의 발견·색인 상태를 읽는다. 개별 곡에 노출 또는 검색어가 한 건이라도 생기면 질문 적합성을 보고 제목이나 본문 한 곳을 개선하고, 계속 0이면 현재 여섯 곡 운영을 유지한다. 같은 날 처리 시간이 지난 11/30~12/1 GA4도 다시 읽어 반복 PDF 세션과 후속 스토어 이동 여부를 분리한다.

### 12/2 아리랑 공개 직후 운영·브라우저 확인

- 14:22 KST에 아리랑 페이지·목록·사이트맵·PDF·Studio 악보 데이터가 모두 HTTP 200인 것을 확인했다. 아리랑의 자체 대표 URL, Studio 뷰어, 두 버튼 이벤트와 목록 링크, 목록·아리랑의 12/2 사이트맵 수정일을 대조했다. 운영 PDF와 Studio JSON은 배포 커밋의 파일과 바이트 단위로 일치했다. 09:10 KST의 IndexNow 접수 기록을 재사용했다. [운영 아리랑](https://ddirori.com/score/sheet-music/arirang/) · [Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/46776221537)
- 오전 실행의 브라우저 공백을 확인하기 위해 실제 배포 커밋 `b90b3d2`로 로컬 검증을 다시 실행했다. 정적 검증, Chromium 56개 레이아웃의 418개 검사와 Studio 분석 이벤트 브라우저 검사가 통과했다.
- Search Console에서 아리랑은 Google에 아직 알려지지 않았고 마지막 크롤링과 Google 대표 URL이 없었다. 12/1 PT 확정 실적은 그 날짜가 끝나기 전 조회로 합계·검색어 행이 없었다. GA4의 12/2 KST 한국 조회·PDF 클릭·스토어 이동도 모두 행이 없었고 공개 당일 집계 대기다. [Search Console 확정 데이터 기준](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- 다음 판단은 예정된 후속 점검에서 확정 기간을 확인한 뒤 아리랑의 첫 색인과 한국 웹 검색 노출·클릭을 다시 읽는 것이다. 12/8 오전 9시는 후속 예약의 가장 이른 실행 시각이다. 오전 기록의 12/9 판정은 확정 데이터 가용성에 맞춘다.

### 12/2 징글벨 PDF 반복 클릭 확인

- 14:25 KST 전후에 대한민국·운영 호스트·QA 제외 조건으로 11/27~30의 곡별 행을 읽었다. 각 날짜 종료 후 48시간이 지난 11/27~29에서 PDF 버튼은 11/29 징글벨·바흐 전주곡 각각 1회·1세션이었다. 11/27~29 동일 세션 분석의 징글벨 PDF 클릭 활성 사용자는 1명이고 그 뒤의 스토어 이동 행은 없었다. [곡별 요청](sheet-music-ga4-request.json) · [동일 세션 요청](jingle-pdf-store-ga4-request.json)
- 11/30은 종료 후 약 38시간인 잠정 날짜다. 같은 조건의 사이트 전체 조회와 홈 조회는 각각 1회였고, 두 홈 링크 클릭과 곡별 조회·클릭은 행이 없었다. 필터 없는 속성 전체에서는 조회 2회가 있었다. [GA4 집계 안내](https://support.google.com/analytics/answer/11198161?hl=ko)
- 징글벨 PDF 클릭의 반복 신호가 확인되면 버튼 위치 후보를 다시 판단한다. 지금은 현재 배치를 유지한다. 예정된 후속 점검에서 집계 시간이 지난 11/30~12/1의 PDF 버튼과 같은 세션의 스토어 이동을 재조회한다.

### 12/3 사이트맵 재수집과 11/30 GA4 재확인

- Google의 사이트맵 마지막 읽기가 11/27 18:14에서 **12/3 02:03 KST**로 바뀌었다. Search Console 제출 수와 운영 XML의 URL 수는 각각 16개다. XML에 아리랑과 12/2 수정일이 있고, 운영 아리랑은 HTTP 200·자체 대표 URL·`index,follow`를 반환했다.
- 징글벨·나비야·고향의 봄, 무료 악보 목록과 iPad 가이드는 색인 상태다. 아리랑·고요한 밤·바흐 전주곡은 Google에 아직 알려지지 않았다. 12/1 PT 대한민국 웹 검색 확정 조회에서 8개 URL의 합계·검색어 행은 없었다. [Search Console 확정분 안내](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- 11/30 KST 종료 후 약 60시간이 지난 재조회에서 국내 운영 사이트와 홈 조회는 각각 1회였고 두 홈 링크와 곡별 조회·PDF·App Store 이동에는 행이 없었다. 일반 처리 시간이 지난 11/27~30의 징글벨 PDF 클릭은 11/29의 1회·1세션이며 같은 세션의 후속 스토어 이동은 행이 없었다. 아리랑 공개 당일 12/2의 조회·클릭은 행이 없고 집계 대기다. [GA4 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko)
- 운영 배치를 유지한다. 후속 점검은 사이트맵을 다시 읽은 뒤 아리랑의 첫 크롤링·색인·Google 대표 URL을 확인하는 데서 이어간다. App Store 노출 32→100회와 최초 다운로드 3→5건을 기존 목표로 유지한다.

### 12/3 무료 악보의 Google 이미지 검색 유입 실험

- 텍스트 검색과 별도로 계이름이 표시된 악보를 이미지로 찾는 사람에게 도달한다는 가설이다. 운영 사이트맵에서 징글벨·고요한 밤·나비야·고향의 봄·바흐 전주곡·아리랑의 대표 페이지를 각각 그 페이지에 표시하는 PNG와 연결했다. 16개 페이지 주소와 기존 수정일, 화면과 다운로드 동선은 유지했다. [Google 이미지 사이트맵 안내](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps)
- 배포 전 Search Console의 11/26~12/1 PT 대한민국 확정 데이터에서 여섯 곡 모두 이미지 검색 노출 0회·클릭 0회를 반환했고 검색어별 행은 없었다. 독립적인 웹 검색에서는 고향의 봄이 ‘고향의봄 계이름’으로 노출 1회·클릭 0회였다. 현재 페이지 제목과 본문에 한글 계이름이 이미 안내돼 있다.
- 커밋 `dd269ae`의 로컬 운영·스테이징 빌드와 기존 정적 검증을 통과했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47029313704)는 12:39 KST에 성공했다. 운영 사이트맵은 빌드본과 일치했고 대표 페이지·PNG 각각 6개가 HTTP 200을 반환했다. 각 페이지의 대표 URL과 HTML 미리보기를 사이트맵의 연결과 대조했다. [운영 사이트맵](https://ddirori.com/sitemap.xml)
- 12/14 KST에 Google이 배포 뒤 사이트맵을 다시 읽었는지 확인하고, 동일한 여섯 URL·국가에서 12/3~8 PT의 확정 이미지 검색 노출·클릭을 읽는다. 사이트맵 재수집이 늦으면 그 이후의 첫 6일로 관찰 기간을 옮긴다. 이미지 검색에서 첫 클릭이 생기면 해당 곡의 GA4 방문과 PDF 클릭을 함께 확인한다. 현재는 배포 직후 관찰 전이다.

### 12/3 고향의 봄 첫 네 마디 계이름

- 배포 전 11/26~12/1 PT 대한민국 Google 웹 검색에서 [고향의 봄](https://ddirori.com/score/sheet-music/gohyangui-bom/)은 ‘고향의봄 계이름’으로 노출 1회·클릭 0회였다. 제목과 악보에 있던 계이름을 HTML 연습 안내에서도 읽을 수 있게 첫 네 마디와 마지막 마디의 박자를 적었다. 검색어 한 건을 방문자가 찾는 내용의 단서로 사용했다. [Google 콘텐츠 안내](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Studio JSON과 MusicXML에서 계이름 및 넷째 마디의 세 박 지속·한 박 쉼을 대조했다. 운영·스테이징 빌드와 정적 검증, 320~1440px 브라우저 검증 56개 레이아웃·418개 검사를 통과했다. PDF와 App Store 클릭의 기존 이벤트도 브라우저 검증에 포함했다. 새 문구의 글자는 기존 웹 글꼴에 모두 있었다.
- 커밋 `866af4a`의 GitHub Pages 배포가 13:03 KST에 성공했다. 공개 HTML·PDF·사이트맵이 각각 HTTP 200이며 빌드본과 일치했다. 사이트맵의 해당 곡 수정일을 12/3으로 갱신했다. [배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/47032236007)
- 12/14 KST 점검에서 배포 후 재크롤링을 확인하고, 같은 곡의 대한민국 웹 검색 확정분에서 계이름 관련 노출·클릭을 읽는다. 재크롤링이 늦으면 이후 첫 6일을 본다. 이 페이지에도 같은 날 이미지 실험을 적용했으므로 Search Console의 웹·이미지 유형별 실적을 각각 읽고, GA4 조회만으로 각 변경의 효과를 추정하기는 어렵다.

### 12/3 크리스마스 캐럴 검색 진입점

- 쉬운 캐럴을 함께 찾는 방문자가 두 곡을 비교하고 무료 악보를 바로 열 수 있다는 가설을 시험한다. 기존 네이버 데이터랩 11/22~28 상대지수에서 ‘징글벨 악보’ 88.85와 ‘고요한 밤 거룩한 밤 악보’ 30.55는 다섯 후보 중 1위와 3위였다. 이 값은 당시 개별 곡 검색어 비교다. 공개 전 새 URL은 HTTP 404였고 Search Console 11/26~12/1 PT 대한민국 웹 검색 합계는 노출 0회·클릭 0회, URL 검사에는 크롤링 이력이 없었다.
- [쉬운 크리스마스 캐럴 피아노 악보](https://ddirori.com/score/sheet-music/christmas-carols/)에 스튜디오에서 조판한 두 곡의 미리보기와 연습 시작점을 담았다. 무료 악보 목록에서 연결했고, 각 곡의 기존 Studio 뷰어와 PDF를 재사용했다. 사이트맵에 새 주소와 12/3 공개일을 반영했다.
- 운영·스테이징 빌드와 정적 검증, 320~1440px 브라우저 60개 레이아웃·445개 검사를 통과했다. `f6414dd`의 GitHub Pages 배포는 13:06 KST에 성공했다. 운영 캐럴 페이지, 목록, 곡 페이지 두 곳, PDF·미리보기 두 쌍과 사이트맵이 빌드본과 일치했다. 13:06 KST에 새 URL 한 건을 IndexNow에 알렸으며 HTTP 200을 받았다. [Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47032624340) · [IndexNow 응답 규격](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/9 KST에 새 URL의 색인과 대한민국 웹 검색 확정 노출·클릭을 우선 확인한다. GA4에서는 운영 호스트·대한민국·QA 제외 조건에서 새 주소로 시작한 세션과 이 주소를 직전 페이지로 한 두 곡의 조회를 본다. 검색 노출이 아직 없거나 집계가 남았다면 그 상태를 기록한다.

### 12/3 캐럴 진입 이후 곡 열람과 PDF 클릭 조회 검증

[GA4 조회 요청](carol-journey-ga4-requests.json)의 최상위 항목 세 개를 각각 GA4 MCP의 `run_report` 인수로 사용한다. 날짜만 바꿔 재조회할 수 있다. 운영 호스트·대한민국·기존 QA 제외 조건과 대표 경로 및 별칭을 포함한다. GA4 응답 시간대는 KST다. [GA4 측정기준](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema)

| 조회 | 11/29 기존 무료 악보 목록 대조 | 12/3 캐럴 공개일 |
| --- | --- | --- |
| 시작 페이지가 목록인 세션 | `(direct) / (none)` 1세션 | 행 없음, 집계 대기 |
| 목록이 직전 페이지인 곡 조회 | 징글벨 1회 | 행 없음, 집계 대기 |
| 목록에서 시작한 세션에서 곡별 버튼 클릭 | 징글벨 PDF 1회·1세션, App Store 이동 행 없음 | 행 없음, 집계 대기 |

11/29 바흐는 곡에서 시작한 별도 대조 조회에서 2개 조회 세션·PDF 클릭 1회(1세션)였다. 위 표의 시작 페이지 필터를 적용하면 바흐 행은 빠진다. 직전 페이지는 연속 이동을 보여 주고, 시작 페이지 조건은 해당 페이지에서 시작한 세션의 이벤트를 보여 준다. 두 결과를 합쳐 사용자의 개별 이동 순서를 복원하거나 행별 세션을 합산하지 않는다. PDF 이벤트의 집계 단위는 다운로드 버튼 클릭이다. [GA4 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko)

12/9 KST에 첫 점검한다. Search Console에서 새 페이지의 색인과 12/3~6 PT의 대한민국 웹 검색 확정분을 확인하고, GA4에서는 저장된 12/3~6 KST의 세 요청을 실행한다. 검색으로 분류된 시작 세션은 `sessionSourceMedium`의 자연 검색 행을 읽는다. 검색 유입이 잡히고 곡 이동이 여러 세션에서 비어 있으면 카드 동선을 먼저 살핀다. 곡 이동이 반복되고 PDF 클릭이 비어 있으면 곡 페이지의 PDF 버튼 위치를 살핀다. 집계가 끝난 검색 유입이 부족하면 첫 색인·노출을 계속 확인한다. 이번 작업은 조회를 검증하고 문서로 저장했다.

### 12/3 iPad PDF 악보 가이드 검색 재점검

- Search Console에서 [iPad PDF 가이드](https://ddirori.com/score/guides/ipad-pdf/)는 색인 상태다. Google 대표 URL은 운영 주소와 일치했고 마지막 크롤링은 11/28 14:10 KST였다. 11/29 징글벨 예제 링크를 추가한 뒤의 재크롤링은 아직 보이지 않는다. Google의 사이트맵 마지막 읽기는 12/3 02:03 KST다.
- 대한민국 웹 검색 확정 합계는 11/25~27 PT, 11/28~30 PT 각각 **노출 0회·클릭 0회**이고 검색어별 행은 없다. 별도로 조회한 12/1 PT는 합계·검색어 행이 모두 없었다. [Search Console 확정 데이터](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- GA4에서 11/26~12/2 KST 운영 호스트·기존 QA 제외 조건을 적용했다. 대표 경로와 별칭으로 조회한 가이드 `page_view`·`score_store_click`은 전체 국가에서 행이 없었다. 사이트 전체에는 처리 시간이 지난 11/26~30에 11회(한국 9회), 잠정인 12/2에 2회(한국 1회) 조회가 있었다. 12/1의 사이트 전체 조회는 행이 없고 12/1~2는 일반 집계 시간 안이다. [GA4 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko)
- 운영 가이드의 HTTP 200, 대표 주소, `index,follow`, 사이트맵과 로봇 허용을 확인했다. 스코어 소개에서 가이드, 가이드에서 징글벨과 무료 PDF로 이어지는 주소 및 가이드의 App Store 버튼 세 곳도 확인했다. 가이드 본문은 유지하고 문서만 갱신했다.
- **12/9 KST**에 11/29 링크 배포 후 가이드 재크롤링이 있었는지 먼저 확인한다. 같은 URL·국가·웹 검색 조건으로 11/28~12/4 PT 확정분을 읽고 노출과 검색어가 생겼는지 확인한다.

### 12/3 네이버 검색 주소를 거친 첫 홈페이지 조회 확인

- 네이버 통합검색에서 `site:ddirori.com`과 ‘띠로리 스코어’로 홈페이지와 스코어 소개를 포함한 운영 주소 다섯 곳을 확인했다. 무료 악보 목록, 징글벨, 아리랑, 캐럴의 URL별 `site:` 조회는 결과 없음이었고, ‘징글벨 쉬운 피아노 악보’와 ‘쉬운 크리스마스 캐럴 피아노 악보’의 확인 범위에도 운영 주소가 없었다. 서치어드바이저 웹마스터도구는 네이버 로그인으로 연결돼 URL별 실제 수집·색인과 노출 횟수는 미조회다. [네이버 검색 미노출 안내](https://searchadvisor.naver.com/guide/faq-serpmissing)
- GA4 MCP의 운영 호스트·대한민국·기존 QA 제외 조건으로 11/27~30 KST를 조회했다. 네이버 계열 자연 검색 시작 세션과 네이버 검색 호스트를 직전 주소로 받은 조회는 모두 행이 없었고 사이트 전체 국내 조회는 7회였다. 기존 기준 기간인 11/12~26을 검색 호스트 조건으로 다시 조회해도 행이 없었다. 12/1~3 잠정 조회에서도 자연 검색 행은 없었으나 검색 호스트 조회에는 **홈페이지 1회**가 있었다.
- 12/2 KST로 좁히자 해당 조회는 `m.search.naver.com / referral`이었다. 이 소스·매체의 첫 페이지와 조회 페이지 모두 홈이며 1세션·1조회였다. 같은 날짜·소스에서 홈의 스코어·악보 목록 버튼 클릭, 곡 조회, PDF 버튼·App Store 이동은 행이 없었다. 이 신호는 GA4에 검색 도메인에서 온 것으로 기록된 조회이며 집계 대기 상태다.
- Yeti 사용자 에이전트로 홈·스코어·무료 악보 목록·징글벨·아리랑·캐럴의 운영 응답이 HTTP 200이고 각각의 대표 URL과 `index,follow`를 제공하는 것을 확인했다. 홈의 네이버 소유확인 태그, 로봇 허용, 정적 링크, 17개 URL의 사이트맵을 대조했다. 아리랑과 캐럴의 IndexNow 접수 기록을 재사용하고 운영 페이지를 유지한다. [네이버 로봇 규칙](https://searchadvisor.naver.com/guide/seo-basic-robots)
- [GA4 요청](naver-score-ga4-requests.json)의 최상위 세 항목을 각각 GA4 MCP의 `run_report` 인수로 사용한다. `naver_organic_landing_sessions`는 네이버 계열·`organic` 시작 세션이다. `naver_search_referrer_views`는 `search.naver.com`·`m.search.naver.com` 계열을 직전 주소로 받은 조회다. 집계 단위가 다른 두 결과는 합산하지 않는다. 12/9 KST에 저장한 12/1~6 KST 기간을 실행해 12/2의 홈페이지 신호가 남아 있는지와 첫 악보 페이지 방문이 생겼는지 본다. 콘솔을 열 수 있으면 무료 악보 목록의 URL 검사에서 수집·색인 여부를 우선 확인한다. [네이버 URL 검사](https://searchadvisor.naver.com/guide/url-inspection)

### 12/3 노출·최초 다운로드·이벤트 주간 기준표

대한민국 11/23~29 월~일의 기준을 한 번 조회했다. GA4는 KST 운영 호스트·기존 QA 제외 조건, Search Console은 PT 확정 데이터, 스토어는 Apple 보고서 날짜를 사용한다.

| 확인 항목 | 11/23~29 조회 결과 |
| --- | --- |
| Google 웹·이미지 검색 노출 | 가이드·목록·징글벨·고향의 봄·아리랑·캐럴의 각 URL에서 웹과 이미지 모두 노출 0회·클릭 0회가 명시적으로 반환됐다. 아리랑·캐럴은 이 주에 공개 전이었다. |
| GA4 웹 이벤트 | 국내 사이트 조회 8회. PDF 버튼 2회는 징글벨·바흐에서 각각 1회·1세션이다. App Store 이동 1회는 지원 페이지에서 발생했다. 홈의 스코어·악보 목록 버튼 이벤트는 행이 없다. |
| 네이버 검색 유입 | GA4 자연 검색 시작 세션과 검색 도메인을 직전 주소로 받은 조회 모두 행이 없다. |
| App Store 노출·최초 다운로드 | 해당 주 API는 `credentials_missing`, 공개 접근은 App Store Connect 로그인으로 연결됐다. 기존 조회의 HTTP 403도 확인했다. 현재 두 지표는 미조회다. 기존 **32→100회**, **3→5건**을 유지한다. |

현재 [아리랑](https://ddirori.com/score/sheet-music/arirang/)은 Google에서 색인됐고 대표 URL이 일치한다. 마지막 크롤링은 12/3 13:57 KST다. 위 표의 노출 기간은 이 크롤링보다 앞선다.

[주간 MCP 요청](score-weekly-metrics-requests.json)에서 `ga4` 항목은 각각 `run_report`, `search_console` 항목은 각각 `get_score_search_status`, `app_store` 항목은 `get_score_acquisition`의 인수로 사용한다. 12/9 KST에는 같은 필터로 날짜를 **11/30~12/6**으로 바꾸고, 아리랑에 국내 검색 노출이 처음 나타났는지 우선 확인한다. 웹 이벤트는 건수를 보고 페이지별 세션을 합산하지 않는다. 스토어 화면을 사용할 수 있을 때 전체 노출과 최초 다운로드를 같은 기간·국가로 읽는다. API 목록 노출을 화면의 전체 노출과 비교할 때는 정의부터 대조한다. [스토어 조회 기준](app-store-analytics.md)

### 12/3 무료 악보 PDF 클릭 이후 같은 세션의 스토어 이동

- [GA4 순서 조회](free-score-pdf-store-ga4-request.json)를 `run_funnel_report`에 전달한다. PDF 단계는 출시된 여섯 곡의 대표 경로와 웹 별칭, 스토어 단계는 운영 사이트 전체의 `score_store_click`이다. 대한민국·운영 호스트·기존 QA 제외 조건을 두 단계에 적용한다. 이후 이벤트는 같은 세션에서 순서대로 발생해야 하며 사이에 다른 이벤트가 있어도 된다. [GA4 사용자 순서 세그먼트](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1alpha/properties/runFunnelReport#usersegmentsequencegroup)
- 양성 대조에서 11/29 KST 징글벨 페이지 조회 후 같은 세션에서 PDF 버튼을 누른 활성 사용자 **1명**이 확인됐다. 같은 기간의 독립 이벤트 보고서에서는 징글벨 PDF 클릭 1회였다.
- 11/23~29 KST 전체 곡의 PDF 클릭 **2회·2세션·활성 사용자 1명**을 확인했다. 같은 세션에서 PDF 클릭 뒤 스토어 버튼을 누른 사용자 세그먼트에는 행이 없었다. 주간 이벤트 집계의 지원 페이지 스토어 클릭 1회는 해당 순서 조회에서 연결이 확인되지 않았다. 12/1~3 조회는 두 세그먼트 모두 빈 행·집계 대기다.
- `funnel_table`의 `Published score PDF click` 단계에서 `PDF click users`와 `PDF then store in same session`의 활성 사용자 수를 읽는다. 클릭·세션·사용자 수를 따로 기록한다. 12/9 KST 주간 점검에서 기간을 11/30~12/6으로 바꾸어 재조회한다. 현재 배치를 유지하고, PDF 클릭이 여러 사용자에서 반복된 뒤 후속 스토어 이동이 계속 비어 있으면 버튼 동선을 다시 검토한다.

### 12/3 검색 수요로 고른 메트로놈과 쉬운 피아노 악보

- 네이버 데이터랩 통합검색에서 11/4~12/2 일간 추이를 기기·성별·연령 전체로 비교했다. 11/26~12/2 평균 상대지수는 같은 비교군의 ‘피아노 악보’ 67.79, ‘메트로놈’ 66.97로 다섯 주제 중 가장 높았다. 별도의 악보 비교군에서 ‘쉬운 피아노 악보·초보 피아노 악보’ 묶음은 53.56, ‘무료 피아노 악보·피아노 악보 무료’ 묶음은 15.30이었다. 상대지수는 각 비교군에서 기간 최대값을 100으로 놓은 값이다. [음악 주제 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_5f95fd8e47b8e72a7bb4c002266043e7) · [악보 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_36a98bab41f0f826b5e9ce80cc414f6b)
- [무료 온라인 메트로놈](https://ddirori.com/score/tools/metronome/)을 공개했다. 40~220 BPM·한 마디 박 수·탭 속도 설정과 나비야 예제를 제공한다. 데이터랩의 별도 리듬 비교에서는 온라인 메트로놈 묶음의 지수가 2.15였다. [리듬 검색 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_51e0d07e78eef646034a3b8394515b5e)
- [쉬운 피아노 악보](https://ddirori.com/score/sheet-music/)에는 나비야 첫 네 마디, 징글벨 17~20마디, 고향의 봄 첫 네 마디 순서와 연습 포인트를 추가했다. 악보 목록에서 각 곡의 조판 악보와 무료 PDF를 열 수 있다.
- `9fe6fa8`의 운영·스테이징 정적 검증과 Chromium 64개 레이아웃·474개 검사를 통과했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서도 터치 재생·정지를 확인했다. 14:15 KST GitHub Pages 배포 뒤 두 운영 페이지와 메트로놈 스크립트·사이트맵·세 곡 링크가 빌드본과 일치했다. [배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/47041195053)
- 검색 실적은 두 대표 URL의 대한민국 확정 노출·클릭을 각각 읽는다. 메트로놈 사용은 실제 재생을 시작했을 때의 `score_metronome_start`, 악보 사용은 기존 곡의 `score_pdf_download_click`을 확인한다. 새 메트로놈 주소는 공개 전 HTTP 404였고 공개 이후 실적은 관찰 전이다.

### 12/3 작은별 한 손 피아노 악보 공개

- ‘작은별 악보’와 ‘작은별 피아노 악보’로 검색한 사람이 한글 계이름을 읽고 악보를 바로 열 수 있다는 가설이다. 네이버 데이터랩의 동일 비교군에서 11/26~12/2의 7일 평균 상대지수는 작은별 15.42, 무료 피아노 악보 15.30, 쉬운 피아노 악보 53.56이었다. 비교군 내 기간 최댓값을 100으로 정규화한 지수다. [데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_36a98bab41f0f826b5e9ce80cc414f6b)
- 프랑스 전래 선율을 모차르트 K.265 주제와 대조했다. 다장조 오른손 선율 12마디를 정리해 첫 두 마디를 ‘도·도·솔·솔’, ‘라·라·솔’로 안내했다. 두 번째 마디 마지막 솔은 두 박이다. [원곡 자료](https://dme.mozarteum.at/DME/nma/nma_cont.php?gen=edition&l=1&p1=49&vsep=199) · [MusicXML 소스](scores/twinkle-twinkle.musicxml)
- Studio 0.1.0-alpha.47(`5609c90a9`)에서 MusicXML을 가져와 출력 설정을 조정하고 프로젝트 저장과 PDF 변환을 실행했다. 스튜디오 웹 뷰어와 A4 한 장 PDF의 42개 계이름을 대조했다. PDF는 네 마디씩 세 줄이다. [작은별 공개 페이지](https://ddirori.com/score/sheet-music/twinkle-twinkle/)를 쉬운 피아노 악보 목록과 이미지 사이트맵에 연결했다.
- 운영·스테이징 정적 검증과 320~1440px Chromium 68개 레이아웃·502개 검사를 통과했다. `content_slug=twinkle-twinkle`의 PDF 버튼과 App Store 이동 이벤트가 각각 한 번 발생함을 QA에서 확인했다.
- 제품 커밋 `8143f9e`의 GitHub Pages 배포는 15:51:21 KST에 성공했다. 운영 페이지·목록·뷰어·모델·PDF·PNG·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 목록 → 작은별 → 뷰어 확대 및 무료 PDF 다운로드를 확인했다. 15:51:43 KST에 새 대표 URL 한 건을 IndexNow에 알렸고 HTTP 200을 받았다. [배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/47053176006) · [IndexNow 응답 규격](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/9 KST에 대표 URL의 색인과 대한민국 Google 웹·이미지 검색의 확정 노출·클릭을 확인한다. GA4는 [곡별 조회 요청](sheet-music-ga4-request.json)으로 같은 대표 경로와 별칭의 `page_view`, `score_pdf_download_click`, `score_store_click`을 확인하고, 필요하면 [같은 세션 순서 조회](free-score-pdf-store-ga4-request.json)를 사용한다. 두 요청에 작은별을 포함했다. GA4는 운영 호스트·대한민국·기존 QA 제외 조건을 적용한다. PDF와 스토어 버튼 클릭은 각각 클릭 횟수로 읽는다. 공개 후 유입은 관찰 전이다.

### 12/3 다장조 피아노 코드표 공개

- 다장조 코드표를 찾는 초보자가 구성음과 소리를 확인한 뒤 실제 악보에서 반주를 시도한다는 가설이다. 네이버 데이터랩의 동일 비교군에서 11/26~12/2의 7일 평균 상대지수는 ‘피아노 코드표·피아노 화음표’ 70.48, ‘피아노 코드’ 50.63, ‘피아노 계이름·악보 계이름’ 16.83이었다. 지수는 11/4~12/2 비교군의 최댓값을 100으로 놓은 값이다. [데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_d315a4636dd874edc078ee01f2378d51)
- [피아노 코드표](https://ddirori.com/score/guides/piano-chords/)에 C·Dm·Em·F·G·Am·Bdim의 계이름, 건반 위치, 소리 듣기를 제공한다. 첫 두 마디에 만든 연습용 반주 예시 C → F·C에서 작은별 악보와 PDF로 이어진다. 스코어의 연습 도구와 쉬운 악보 목록에서 코드표로 연결했다. [다장조 3화음 참고](https://musictheory.pugetsound.edu/hw/MusicTheory.pdf#page=58)
- 공개 전 HTTP 404였고 Google에는 아직 알려지지 않은 주소였다. Search Console의 11/30~12/1 PT 대한민국 확정 웹 검색은 노출 0회·클릭 0회였고 검색어 행이 없었다. 12/2 KST GA4의 이 경로 이벤트 조회는 빈 행을 반환했다.
- 운영·스테이징 정적 검증과 320~1440px Chromium 72개 레이아웃·529개 검사를 통과했다. 자바스크립트 없이도 코드표 읽기와 작은별 이동이 가능하고, 소리 재생·작은별 이동·App Store 이동은 QA에서 각각 한 건의 이벤트를 확인했다.
- `10314c1`의 Pages 배포가 15:56:19 KST에 성공했다. 운영 코드표·악보 목록·스코어 소개·CSS·스크립트·사이트맵·작은별 페이지·PDF가 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 일곱 코드의 음높이와 작은별 PDF 다운로드를 검증했다. [콘텐츠 배포 기록](https://github.com/mann-lab-apps/ddirori/actions/runs/47053816670)
- 네이버 IndexNow가 코드표와 같은 디렉터리의 확인 파일로 보낸 요청에 HTTP 422를 반환했다. 확인 파일을 상위 `/score/guides/`에 배포한 `aee94fb`에서 대표 주소를 다시 확인한 뒤 새 URL 한 건을 통지했고 15:58 KST에 HTTP 200을 받았다. [확인 파일 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47053972765) · [IndexNow 경로 규격](https://www.indexnow.org/documentation)
- 12/9 KST에 [저장한 MCP 조회 조건](piano-chord-guide-requests.json)으로 첫 색인과 12/3~6 PT 대한민국 Google 웹 검색 노출·클릭을 확인한다. GA4는 같은 날짜를 KST 기준으로 조회하고 운영 호스트·대한민국·기존 QA 제외 조건을 적용해 방문, `score_chord_play`, `score_chord_sheet_click`, `score_store_click`을 읽는다. 이 코드표에서 작은별 이동이 발생하면 [곡별 요청](sheet-music-ga4-request.json)의 PDF 버튼 클릭도 대조한다. 공개 후 실제 유입은 관찰 전이다.

### 12/3 기타 튜닝 방법과 기준음 공개

- 기타 튜닝 방법을 검색한 사람이 기준음을 듣고 연습을 시작하며, 필요할 때 스코어 앱의 크로매틱 튜너를 연다는 가설이다. 네이버 데이터랩에서 11/4~12/2의 같은 비교군을 조사했다. 11/26~12/2의 7일 평균 상대지수는 ‘기타 튜닝·기타 조율’ 62.32, ‘기타 튜너·기타 튜닝기’ 27.22, ‘기타 튜닝 기준음’ 묶음 6.07이었다. 비교군에서 기간 최댓값을 100으로 놓은 지수다. ‘기타 튜닝 방법’ 묶음은 4일만, ‘기타 표준 튜닝’ 묶음은 행이 반환되지 않았다. [데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_2e30848272556d390adfc661c6e2fdd3)
- [기타 튜닝 가이드](https://ddirori.com/score/guides/guitar-tuning/)에 6번 줄 E2부터 1번 줄 E4까지 한글 음 이름, 주파수, 4초 기준음을 제공한다. 기준음을 한 줄씩 비교하는 절차와 앱에서 마이크로 음정을 확인하는 동선을 연결했다. 6현 표준 튜닝 E–A–D–G–B–E를 대조했고, A4 440Hz 평균율을 기준으로 WAV를 생성했다. [야마하 현 번호·표준 튜닝 안내](https://kr.yamaha.com/ko/musical-instruments/guitars-basses-amps/explore/musical-instrument-guide/acoustic-guitar/structure002.html) · [야마하 튜닝 방법](https://kr.yamaha.com/ko/musical-instruments/guitars-basses-amps/explore/musical-instrument-guide/acoustic-guitar/play002.html)
- 공개 전 운영 대표 주소는 HTTP 404였고 Google에는 알려지지 않은 URL이었다. 11/30~12/1 PT 국내 Google 웹 검색 확정 합계는 노출 0회·클릭 0회였고 검색어 행이 없었다. 12/2 KST GA4에서 대표 경로와 별칭의 이벤트 행은 없었다.
- 운영·스테이징 정적 검사에서 WAV 여섯 개의 주파수가 각각 표기값과 0.02Hz 이내로 일치했다. 레슨에서 쓰던 기존 오디오도 바이트 단위로 대조했다. Chromium 320~1440px에서 76개 레이아웃·556개 검사를 통과했고 기준음 재생과 스토어 이동의 GA4 이벤트를 모의 수집에서 확인했다.
- `16a93df`의 GitHub Pages 배포가 16:31:47 KST에 성공했다. 운영 페이지, 스코어 소개, 사이트맵, CSS·스크립트, WAV 여섯 개는 HTTP 200이며 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 기준음 여섯 개를 각각 눌러 재생하고 이전 소리가 멈추는 동작을 확인했다. 네이버 IndexNow는 16:31:59 KST에 새 주소 한 건을 접수했다(HTTP 200). [Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47058593086) · [IndexNow 응답 규격](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/9 KST에 [저장한 MCP 조회 조건](guitar-tuning-guide-requests.json)으로 대표 URL의 첫 색인, 12/3~6 PT의 대한민국 Google 검색 노출과 클릭을 확인한다. GA4에서는 같은 날짜를 KST로 읽고 운영 호스트·대한민국·기존 QA 제외 조건을 적용한다. `page_view`, `score_guitar_reference_play`, `score_store_click`을 구분한다. 기준음 재생은 플레이어가 실제 재생을 시작할 때 기록하며 App Store 버튼 클릭은 앱 설치와 별도로 읽는다. 공개 후 실제 유입은 관찰 전이다.

### 12/3 탭 BPM 측정기 공개

- BPM을 재려는 사람이 탭으로 측정한 속도를 기존 메트로놈에 적용해 연습한다는 가설이다. 네이버 데이터랩의 11/4~12/2 동일 비교군에서 ‘BPM 측정·BPM 측정기·BPM 카운터’는 11/26~12/2의 7일 평균 상대지수 64.29였다. ‘메트로놈 사용법·메트로놈 연습법’은 2일만 반환됐으며 반환 행 평균은 15.28이다. ‘노래 BPM’, ‘BPM 재는 법’, ‘박자 세는 법’ 묶음은 해당 7일에 행이 없었다. 지수는 비교군 기간 최댓값을 100으로 놓은 값이다. [데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_ca96aa61decd7831da23ab2d9edca26b)
- [BPM 측정기](https://ddirori.com/score/guides/bpm/)에서 40~220 BPM을 탭으로 잴 수 있게 했다. 두 번부터 표시하고 최근 최대 다섯 탭의 간격을 평균한다. 기존 메트로놈과 계산 모듈을 공유한다. 측정값을 메트로놈의 BPM 입력과 슬라이더에 그대로 전달하고, 작은별 첫 두 마디 연습에 연결했다. [박과 빠르기 참고](https://hub.yamaha.com/guitars/g-how-to/playing-with-tempo/) · [탭 템포 참고](https://www.ableton.com/en/note/manual/#tempo)
- 공개 전 대표 주소는 HTTP 404였고 Google에는 알려지지 않은 주소였다. Search Console의 11/30~12/1 PT 대한민국 확정 웹 검색은 노출 0회·클릭 0회였고 검색어 행이 없었다. 12/2 KST GA4의 경로·별칭 이벤트도 행이 없었다.
- 운영·스테이징 정적 검증과 Chromium 320~1440px의 레이아웃 80개·검사 589개를 통과했다. 0.5초 간격의 키보드 입력은 120 BPM으로 표시됐고 메트로놈에 같은 값이 들어갔다. 초기화, 긴 간격 뒤 재측정, 범위를 벗어난 값 처리, 측정 회차의 첫 성공과 유효 BPM 전달 링크 이벤트를 모의 수집에서 확인했다.
- `b5d0ce5`의 GitHub Pages 배포가 16:36:20 KST에 성공했다. 운영 가이드·메트로놈·공유 계산 모듈·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 실제 터치로 측정한 109 BPM을 전달하고 소리 재생과 정지를 확인했다. 네이버 IndexNow는 16:36:31 KST에 새 주소 한 건을 접수했다(HTTP 200). [Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47059235596) · [IndexNow 응답 규격](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/9 KST에 [저장한 MCP 조회 조건](bpm-guide-requests.json)으로 대표 URL의 첫 색인과 12/3~6 PT 대한민국 검색 노출·클릭을 확인한다. GA4는 같은 날짜를 KST로 읽고 운영 호스트·대한민국·QA 제외를 적용한다. `page_view`, 측정 회차의 첫 유효 결과인 `score_bpm_measure`, 유효 BPM을 담아 이동하는 `score_bpm_metronome_click`을 읽는다. 공개 후 실제 유입은 관찰 전이다.

### 12/3 피아노 건반 계이름과 첫 마디 연습

- 계이름을 검색한 초보자가 건반에서 음을 확인한 뒤 무료 악보를 열어 첫 마디를 연습한다는 가설이다. 네이버 데이터랩의 11/4~12/2 동일 비교군에서 11/26~12/2 7일 평균 상대지수는 ‘피아노 건반’ 77.44, ‘피아노 계이름·악보 계이름’ 12.02, ‘피아노 악보 읽는 법’ 8.39였다. ‘피아노 건반 계이름·건반 계이름’은 6일이 반환됐고 반환 행 평균은 5.69였다. 상대지수의 100은 비교군의 기간 최댓값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_dedaef9af18bf8ed1c3fd5cf4cb70bc8)
- [피아노 건반 계이름 안내](https://ddirori.com/score/guides/piano-notes/)에 가운데 도(C4)부터 높은 도(C5)까지 여덟 흰 건반의 한글 계이름과 재생을 제공했다. 검은 건반 묶음으로 도와 파를 찾는 법을 설명한다. 작은별 첫 마디 ‘도·도·솔·솔’과 나비야 첫 마디 ‘솔·미·미’는 두 곡의 MusicXML과 대조했다. 새 페이지는 무료 악보 목록에서 연결하고 두 곡의 기존 Studio 뷰어와 PDF로 이어진다. [야마하 건반과 음이름](https://kr.yamaha.com/ko/musical-instruments/pianos/explore/musical-instrument-guide/piano/play/index.html) · [Open University의 건반 안내](https://www.open.edu/openlearn/history-the-arts/introduction-music-theory-2-pitch-and-notation/content-section-1.1)
- 공개 전 HTTP 404였고 Google에는 아직 알려지지 않은 주소였다. 11/30~12/1 PT 대한민국 Google 웹 검색 확정 합계는 노출 0회·클릭 0회였고 검색어 행이 없었다. 12/2 KST의 GA4 사전 조회는 행을 반환하지 않았다.
- 운영·스테이징 정적 검사와 Chromium 320~1440px의 레이아웃 84개·검사 616개를 통과했다. 키보드와 클릭으로 여덟 음의 MIDI 음높이를 대조하고, 각 음과 두 악보 이동의 GA4 이벤트를 모의 수집에서 확인했다. 기존 코드표와 음 재생 모듈을 공유하며 코드표 HTML은 이전 빌드와 바이트가 일치했다.
- `a6362be`의 GitHub Pages 배포가 19:19:28 KST에 성공했다. 운영 페이지·목록·공유 재생 스크립트·사이트맵·두 곡의 페이지와 PDF는 HTTP 200이며 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 여덟 음 터치 재생, 작은별과 나비야의 Studio 뷰어 및 실제 PDF 다운로드, 기존 코드표의 C 화음을 확인했다. 네이버 IndexNow는 19:19:40 KST에 새 대표 URL을 접수했다(HTTP 200). [Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47084789027) · [IndexNow 응답 규격](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/9 KST에 [저장한 MCP 조회 조건](piano-notes-guide-requests.json)으로 대표 URL의 첫 색인과 12/3~6 PT 대한민국 검색 노출·클릭을 확인한다. GA4는 같은 날짜를 KST로 읽고 운영 호스트·대한민국·QA 제외 조건에서 `page_view`, `score_piano_note_play`, `score_piano_notes_sheet_click`을 구분한다. 실제로 열린 곡의 PDF 버튼 클릭은 [곡별 조회 조건](sheet-music-ga4-request.json)으로 확인한다. 공개 후 실제 유입은 관찰 전이다.

### 12/7 스코어 자연 유입 주간 집계 재점검

12/7 저녁 GA4에서 대한민국·운영 호스트·기존 QA 제외 조건으로 비교했다. 최신 주의 12/5~6은 일반 처리 시간이 남았다. 같은 월~금의 사이트 조회는 11/23~27의 2회에서 11/30~12/4의 3회로 바뀌었다. [주간 조회 조건](score-weekly-metrics-requests.json) · [GA4 집계 시간](https://support.google.com/analytics/answer/11198161?hl=ko)

| GA4 지표 | 11/23~29 KST | 11/30~12/6 KST |
| --- | ---: | ---: |
| 사이트 조회 | 8 | 5 |
| 활성 사용자 | 2 | 4 |
| 세션 | 4 | 4 |
| 악보 PDF 버튼 클릭 | 2 | 1 |
| App Store 이동 | 1 | 행 없음 |

- 12/6 KST Google 자연 검색 1세션에서 무료 악보 목록으로 들어와 바흐 전주곡을 열고 PDF 버튼을 눌렀다. 해당 날짜의 `landingPage`, `pagePath`, `pageReferrer`, `eventName`을 조회해 목록의 Google 진입과 바흐 페이지의 목록 경유를 확인했다. `score_pdf_download_click`과 `file_download`는 그 세션에서 각각 1회다. PDF 버튼 클릭 1회로 집계한다. 12/2의 네이버 모바일 검색 도메인 경유 홈 조회 1회도 유지됐다. [GA4 파일 클릭 이벤트](https://support.google.com/analytics/answer/9216061)
- Search Console에서 11/30~12/6 PT로 요청한 대한민국 웹 검색 확정 반환분은 고향의 봄 16노출·0클릭, 무료 악보 목록 3노출·1클릭, 기타 튜닝 3노출·0클릭, 나비야 2노출·0클릭, 스코어 소개와 메트로놈 각각 1노출·0클릭이다. 목록의 클릭 검색어는 ‘피아노악보 pdf’였다. 고향의 봄 노출 중 15회는 계이름 관련 검색어였고 이미지 검색에서 별도로 노출 1회·클릭 0회가 반환됐다. 확인한 다른 페이지의 웹·이미지 노출은 0회였다. [Search Console 확정 데이터 안내](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- 12/3에 공개한 기타 튜닝과 메트로놈은 색인 후 웹 검색 노출을 확인했다. 작은별·BPM 측정기는 색인됐고 웹 검색 노출은 0회였다. 피아노 코드표·건반 계이름은 Google에 아직 알려지지 않았다. 새 도구의 전용 GA4 사용 이벤트에는 행이 없었다. 고향의 봄의 최신 크롤링은 11/30 KST이고 사이트맵 마지막 읽기는 12/3 02:03 KST다. 고향의 봄 12/3 본문 변경 뒤 재크롤링은 아직 확인되지 않았다.
- App Store Connect MCP는 11/30~12/6의 대한민국 조회에서 `credentials_missing`을 반환했다. 최신 App Store 노출과 최초 다운로드는 미조회이며 기존 목표는 각각 32→100회, 3→5건이다. [App Store 조회 기준](app-store-analytics.md)
- 12/9 점검에서 같은 주와 필터로 12/6 Google 유입의 바흐 PDF 클릭이 집계 후에도 남는지 먼저 확인한다.

### 12/7 엘리제를 위하여 첫 구절과 PDF 유입 실험

- 검색에서 곡과 계이름을 찾은 사람이 악보를 보고 PDF 버튼을 누르는 흐름을 한 곡 더 시험한다. 11/30~12/6의 같은 네이버 데이터랩 비교군에서 곡명에 ‘악보’ 또는 ‘계이름’을 붙인 묶음의 평균 상대지수는 엘리제를 위하여 48.42, 작은별 51.33이었다. 두 묶음 모두 7일이 반환됐다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_bdd1b5b4e272a0a229ce61a8a6f4a903)
- [엘리제를 위하여 첫 구절](https://ddirori.com/score/sheet-music/fur-elise/)을 무료 악보 목록의 클래식 섹션에 연결했다. Ludwig Nohl의 1867년 초판 28쪽에서 첫 번째 반복 끝까지의 오른손을 대조했다. 가단조·3/8박자와 짧은 시작·끝 마디를 살려 스튜디오 0.1.0-alpha.47에서 직접 조판했다. 한글 계이름 35개, 쉼표 5개, 제자리표 두 곳을 MusicXML·프로젝트 저장 모델과 A4 한 장 출력에서 검증했다. [1867년 초판](https://commons.wikimedia.org/wiki/File:IMSLP103834-PMLP14377-F%C3%BCr_Elise,_Beethoven-WoO.059,_1867.pdf) · [편집 가능한 MusicXML](scores/fur-elise.musicxml)
- 배포 전 대표 주소는 HTTP 404였다. [GA4의 핵심 지표 조회 요청](score-organic-pdf-sessions-ga4-request.json)으로 11/30~12/6 KST를 재조회해 **PDF 버튼 클릭 1세션·이벤트 1회**를 확인했다. 12/5~6 집계는 잠정이다. 운영 호스트·대한민국·기존 QA 제외 조건으로 한정하고, Google 자연 검색 세션의 첫 페이지가 무료 악보 목록 또는 곡 페이지이며 `score_pdf_download_click`이 발생한 세션을 세었다. 한 세션 안의 여러 클릭은 핵심 지표에 한 번 포함된다.
- 운영·스테이징 정적 검사와 Chromium 88개 레이아웃·645개 검사를 통과했다. 제품 커밋 `2198d4d`의 GitHub Pages 배포가 20:18:16 KST에 성공했다. 운영 목록·곡 페이지·PDF·미리보기·저장 모델·뷰어·사이트맵·robots.txt의 HTTP 200 응답이 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 목록 → 악보 → 뷰어 확대 → PDF 다운로드를 확인했다. 운영 QA는 기존 `?qa=1` 조건을 사용했다. 네이버 IndexNow는 20:18:31 KST에 새 대표 주소 한 건을 접수했다(HTTP 200). [Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47808656741) · [IndexNow 응답 규격](https://searchadvisor.naver.com/guide/indexnow-request)
- 배포 직후 Search Console MCP에서 곡 대표 주소는 Google에 아직 알려지지 않은 상태였다. 11/30~12/6 PT 대한민국 확정 데이터는 웹·이미지 각각 노출 0회·클릭 0회였으며 검색어 행은 없었다. Google 사이트맵 마지막 읽기는 12/3 02:03 KST였다.
- 12/9에 기준 기간의 집계 후 값을 확인한다. 새 주소의 Google 색인이 확인되면 색인이 확인된 날을 뺀 다음 7일을 같은 GA4 조건으로 조회해 **1→3세션**을 임시 마일스톤으로 판단한다. Search Console에서 해당 악보의 한국 웹 검색 확정 노출·클릭과 곡별 PDF 클릭을 함께 확인해 세션이 적은 구간을 파악한다. 공개 후 사용자 반응은 관찰 전이다. PDF 버튼 클릭, App Store 이동, App Store 최초 다운로드는 각각의 이벤트와 보고서에서 읽는다.

### 12/7 무료 피아노 악보 목록에서 PDF 바로 받기

- 무료 악보 목록이 검색에서 받는 질문에 맞춰, 곡을 고르는 자리에서 파일까지 받을 수 있다는 가설이다. Search Console 11/30~12/6 PT 대한민국 웹 검색 확정분에서 목록은 **3노출·1클릭**이었다. ‘피아노악보 pdf’ 1노출·1클릭, ‘피아노 악보 pdf’와 ‘피아노 악보 다운로드’가 각각 1노출·0클릭을 기록했다. Google 대표 주소는 운영 목록이며 마지막 크롤링은 11/30 01:26 KST였다. [Google 검색 실적 조회](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)
- 11/8~12/6 네이버 데이터랩의 동일 비교군에서 11/30~12/6의 일간 평균 상대지수는 ‘쉬운 피아노 악보·초보 피아노 악보’ 61.15, ‘무료 피아노 악보’ 19.25, ‘피아노 계이름 악보’ 6.83이었다. 세 묶음은 모두 7일이 반환됐다. ‘피아노 악보 PDF’와 ‘피아노 악보 다운로드’ 묶음은 해당 주간의 반환 행이 없었다. 100은 비교군 전체 기간의 최댓값이다. [데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_556d6026cc8c4bda0468de1ba7caa74f)
- [무료 악보 목록](https://ddirori.com/score/sheet-music/)에서 여덟 곡의 제목은 악보와 연습 안내로 연결하고 각 곡에 기존 무료 PDF를 직접 받는 링크를 붙였다. 곡 선택을 연습 순서 안내보다 위에 배치했다. 목록의 PDF 클릭에는 기존 `score_pdf_download_click` 이벤트, 곡 식별자와 `location=catalog_download`를 담는다. 곡 상세의 기존 PDF와 설치 안내도 사용할 수 있다.
- [기존 핵심 GA4 조회](score-organic-pdf-sessions-ga4-request.json)의 11/30~12/6 KST 기준선은 **1세션·1클릭**이다. 같은 요청에 `landingPage`와 `pagePath`를 추가해 목록에서 시작해 바흐 전주곡 상세에서 PDF를 누른 행을 확인했다. 12/5~6은 잠정 집계다.
- 운영·스테이징 정적 검사와 Chromium 레이아웃 88개·검사 648개를 통과했다. `d142bd2`의 GitHub Pages 배포가 20:24:16 KST에 성공했다. 운영 목록·CSS·사이트맵·여덟 PDF의 HTTP 200 응답이 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 목록의 작은별 PDF를 저장하고 제목 링크로 스튜디오 악보를 열었다. QA 접속은 GA4에서 제외했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47809672120)
- 12/9 KST에 기준선 재조회와 Search Console 목록의 재크롤링을 확인한다. 12/11에는 [곡별 GA4 요청](sheet-music-ga4-request.json)에서 목록 경로에 기록된 PDF 클릭이 처음 발생했는지 확인한다. 12/17에 배포일을 뺀 12/8~14 KST의 **대한민국 Google 자연 검색 PDF 클릭 세션 1→3건**을 같은 주간 조회 조건으로 비교한다. 전체는 GA 세션을 한 번만 집계하고 목록·곡 상세의 클릭 건수는 경로별로 확인한다. 엘리제를 위하여의 같은 날 공개도 전체 수치에 영향을 줄 수 있다. 스토어 이동과 최초 다운로드는 기존 조회로 확인한다. 배포 이후 사용자 반응은 관찰 전이다.

### 12/7 생일 축하합니다 오른손 악보 공개

- ‘생일 축하합니다 악보’와 ‘생일 축하 노래 계이름’을 찾는 사람이 바로 연주해 보고 PDF를 받는다는 가설이다. 같은 네이버 데이터랩 비교군의 11/30~12/6 평균 상대지수는 생일 축하합니다 41.25, 작은별 22.07, 캐논 16.17, 환희의 송가 15.25였다. 네 묶음 모두 7일이 반환됐다. 월광 소나타는 반환 5일 평균 3.53이었다. 상대지수는 11/8~12/6 비교군의 최댓값을 100으로 놓은 값이다. 계절곡 후보는 별도 비교군으로 조사했다. [연습곡 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_b75ea39e2b55851529d249f81eaee2ec) · [계절곡 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_f7113785c4e57cd41a36a1a5f2838bfd)
- 밀드레드 J. 힐의 1893년 ‘Good-Morning to All’ 초판과 1922년 The Everyday Song Book 20쪽의 생일 선율을 대조했다. 1922년판의 3/4박자와 두 음으로 시작하는 각 구절을 포함한 전체 선율을 내림가장조에서 다장조로 옮겼다. 첫 못갖춘마디와 두 박으로 끝나는 마디를 유지했다. 한글 계이름을 붙인 25개 음을 띠로리 스튜디오 0.1.0-alpha.47에서 조판했다. [1893년 초판](https://commons.wikimedia.org/wiki/File:GoodMorningToAll_1893_song.jpg) · [1922년 생일 판본](https://commons.wikimedia.org/wiki/File:The_Everyday_Song_Book,_page_20.jpg) · [MusicXML](scores/happy-birthday.musicxml)
- [생일 축하합니다 악보](https://ddirori.com/score/sheet-music/happy-birthday/)를 무료 악보 목록의 한 손 피아노 섹션에 연결했다. 상세 스튜디오 뷰어와 무료 A4 한 장 PDF를 제공하며 목록에서도 직접 PDF를 받을 수 있다. 배포 전 이 주소는 HTTP 404였고 Google에 아직 알려지지 않았다. 대한민국 웹·이미지 검색의 11/30~12/6 PT 확정 노출과 클릭은 각각 0회이며 검색어 행은 없었다.
- 운영·스테이징 정적 검사와 Chromium 레이아웃 92개·검사 677개를 통과했다. `6e656bb`의 GitHub Pages 배포가 20:53:17 KST에 성공했다. 운영 목록, 곡 페이지, PDF, 이미지, 저장 모델, 스튜디오 뷰어와 사이트맵이 HTTP 200으로 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 목록 PDF 다운로드, 25개 계이름, 뷰어 확대를 확인했다. 네이버 IndexNow는 20:53:38 KST에 새 대표 주소 한 건을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47814428903) · [IndexNow 응답 규격](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/9에 신설 곡의 첫 색인과 사이트맵 마지막 읽기를 확인한다. 색인 이후 대한민국 Google 웹 검색의 확정 노출·클릭·검색어를 읽고, [곡별 GA4 조회](sheet-music-ga4-request.json)에 대표 경로와 별칭을 포함해 조회 및 PDF·App Store 이동 클릭을 확인한다. [핵심 세션 조회](score-organic-pdf-sessions-ga4-request.json)로 12/17에 12/8~14 KST의 기존 주간 1→3세션 목표를 비교한다. 같은 주에 공개한 악보와 목록 변경이 함께 영향을 줄 수 있어 곡별 흐름을 따로 확인한다. 사용자 반응은 관찰 전이다.

### 12/7 천사들의 노래가 오른손 악보와 캐럴 모음

- 크리스마스 전에 ‘천사들의 노래가 악보·계이름’을 찾는 사용자에게 연습할 한 손 악보를 제공한다. 동일 데이터랩 캐럴 비교군에서 이 곡의 7일 평균 상대지수는 11/23~29의 19.24에서 11/30~12/6의 43.44로 바뀌었다. 같은 두 기간의 징글벨은 54.98→77.67, 기쁘다 구주 오셨네는 24.24→39.66이었다. 세 묶음 모두 각 주 7일이 반환됐다. 비교군 전체 기간 최고값이 100이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_f7113785c4e57cd41a36a1a5f2838bfd)
- 1855년 람빌로트 편집본과 1891년 The Parish Choir 543호 2197쪽의 선율을 대조했다. 1891년판의 바장조 선율을 다장조로 옮겨 4/4박자 16마디의 첫 절과 글로리아 후렴 한 번을 정리했다. 마지막 도의 붙임줄과 쉼표를 살렸다. 스튜디오 0.1.0-alpha.47로 오른손 악보를 조판하고 음을 새로 치는 위치에 한글 계이름 53개를 넣었다. [1855년판](https://commons.wikimedia.org/wiki/File:Les_Anges_dans_nos_campagnes_1.jpg) · [1891년판 도판 10](https://hymnologyarchive.squarespace.com/angels-we-have-heard-on-high) · [MusicXML](scores/angels-we-have-heard-on-high.musicxml)
- [천사들의 노래가](https://ddirori.com/score/sheet-music/angels-we-have-heard-on-high/)를 [크리스마스 캐럴 모음](https://ddirori.com/score/sheet-music/christmas-carols/)과 무료 악보 목록에 연결했다. 스튜디오 뷰어와 무료 A4 PDF를 제공한다. 공개 전 새 곡은 HTTP 404였다. Search Console에서 캐럴 모음과 새 곡은 Google에 아직 알려지지 않았고 11/30~12/6 PT 대한민국 웹·이미지의 확정 응답은 각각 노출 0회·클릭 0회였다. 검색어 행은 없었다. 12/3~6 KST 캐럴 모음으로 시작한 세션은 기존 GA4 요청에서 반환 행이 없었으며 12/5~6은 잠정 집계 기간이다.
- 운영·스테이징 정적 검사와 Chromium 레이아웃 96개·검사 705개를 통과했다. `2e4bba6`의 GitHub Pages 배포가 21:01:31 KST에 성공했다. 운영 캐럴 모음과 무료 목록, 곡 페이지, PDF, 이미지, 스튜디오 모델·뷰어, 사이트맵·robots.txt가 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 목록의 PDF 다운로드, 캐럴 모음 경유, 악보 계이름과 확대·축소를 확인했다. 네이버 IndexNow는 21:01:48 KST에 새 곡의 대표 주소 한 건을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47815743799) · [IndexNow 응답 규격](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/9에 캐럴 모음과 새 곡의 첫 색인 및 대한민국 웹 검색 노출·클릭을 재확인한다. [경로별 요청](carol-journey-ga4-requests.json)에 새 곡을 추가했으며, 캐럴 모음에서 시작한 세션과 이 모음을 거친 곡 조회·PDF 버튼을 확인한다. [곡별 조회](sheet-music-ga4-request.json)로 모음 외 유입까지 읽는다. 12/17에 [핵심 세션 조회](score-organic-pdf-sessions-ga4-request.json)를 12/8~14 KST로 바꾸어 주간 **1→3세션**을 비교한다. 같은 주 공개한 다른 악보의 영향도 포함될 수 있다. 공개 후 반응은 관찰 전이다.

### 12/7 기쁘다 구주 오셨네 오른손 악보 공개

- 크리스마스 전에 ‘기쁘다 구주 오셨네 악보·계이름’을 찾는 사람에게 한 손 악보를 제공한다. 동일 데이터랩 캐럴 비교군에서 7일 평균 상대지수는 11/23~29 24.24에서 11/30~12/6 39.66으로 올랐다. 두 주 모두 7일이 반환됐다. 같은 최근 주의 천사들의 노래가는 43.44, 징글벨은 77.67이었다. 100은 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_f7113785c4e57cd41a36a1a5f2838bfd)
- 1839년 The Modern Psalmist 144쪽과 1897년 Songs for Young People 191쪽의 ANTIOCH 선율을 대조했다. 로웰 메이슨 편곡으로 실린 1897년판의 라장조 2/4박자 선율을 다장조로 옮겼다. 처음 높은 도부터 가운데 도로 내려오는 구절과 끝의 짧은 반복 음을 포함한 19마디를 스튜디오 0.1.0-alpha.47로 조판하고 계이름 57개를 붙였다. [1839년판](https://s9.imslp.org/files/imglnks/usimg/b/b3/IMSLP404767-PMLP655479-modernpsalmistco00maso.pdf#page=150) · [1897년판](https://static1.squarespace.com/static/5b11858da2772cf01402ee6e/t/5bdb62bd0e2e72d1672f8a87/1541104341031/Excell-SongsforYoungPeople-1897.pdf#page=195) · [MusicXML](scores/joy-to-the-world.musicxml)
- [기쁘다 구주 오셨네](https://ddirori.com/score/sheet-music/joy-to-the-world/)를 [크리스마스 캐럴 모음](https://ddirori.com/score/sheet-music/christmas-carols/)의 네 번째 곡으로 추가했다. 무료 악보 목록에도 연결해 곡 상세와 직접 PDF 받기를 제공한다. 공개 전 새 곡은 HTTP 404였고 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 웹·이미지 확정 응답은 각각 노출 0회·클릭 0회였으며 검색어 행은 없었다.
- 운영·스테이징 정적 검사와 Chromium 레이아웃 100개·검사 733개를 통과했다. `e2c722e`의 GitHub Pages 배포가 22:13:37 KST에 성공했다. 운영 캐럴 모음과 무료 목록, 곡 페이지, PDF, 이미지, 스튜디오 모델·뷰어, 사이트맵·robots.txt가 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 라우팅, PDF 다운로드, 계이름과 뷰어 확대를 확인했다. 네이버 IndexNow는 22:13:57 KST에 새 대표 주소 한 건을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47828138506) · [IndexNow 응답 규격](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/9에 캐럴 모음과 곡의 색인 및 확정 검색 실적을 확인한다. [모음 경유 조회](carol-journey-ga4-requests.json)와 [곡별 조회](sheet-music-ga4-request.json)에 새 경로를 포함해 모음에서 들어온 조회와 곡의 PDF 버튼 클릭을 확인한다. 12/17에 [핵심 세션 조회](score-organic-pdf-sessions-ga4-request.json)의 12/8~14 KST에서 국내 Google 자연 검색의 주간 **1→3세션** 목표를 비교한다. 사용자 반응은 관찰 전이다.

### 12/7 크리스마스 캐럴 4곡 A4 합본 공개

- 최근 캐럴 악보를 찾는 사용자가 네 곡을 한 번에 저장·인쇄할 수 있는지 검증한다. 같은 네이버 데이터랩 비교군의 11/23~29→11/30~12/6 7일 평균 상대지수는 캐럴 악보 38.46→46.66, 캐럴 피아노 악보 21.37→24.85, 징글벨 악보 59.24→83.70이었다. 세 묶음 모두 양쪽 기간에서 7일이 반환됐다. 캐럴 악보 모음은 양쪽 기간에 반환 행이 없었다. 캐럴 악보 PDF 묶음은 이전 주 1일의 상대지수 1.39, 최근 주는 반환 행 없음이다. 100은 이 비교군 전체 기간의 최고값이다. 합본의 수요는 공개 후 클릭으로 확인한다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_c03eecbad27feeeb6eaed44fd4bca969)
- [캐럴 모음](https://ddirori.com/score/sheet-music/christmas-carols/) 첫 화면에 ‘캐럴 4곡 PDF 한 번에 받기’를 추가했다. 기존 스튜디오 PDF를 징글벨 2쪽, 고요한 밤 거룩한 밤 1쪽, 천사들의 노래가 1쪽, 기쁘다 구주 오셨네 1쪽 순으로 묶었다. A4 5쪽의 렌더 결과를 각 원본과 비교해 픽셀 단위로 일치함을 확인하고 한글 곡별 책갈피를 네 개 붙였다. 곡 제목으로 개별 악보를 열어 연습할 수 있다. [합본 PDF](https://ddirori.com/assets/christmas-carols-piano-collection.pdf)
- 공개 전 캐럴 모음은 Search Console에서 아직 Google에 알려지지 않았다. 11/30~12/6 PT 대한민국 검색의 확정 웹·이미지 노출과 클릭은 각각 0회였으며 검색어 행은 없었다. 11/30~12/6 KST의 국내 Google 자연 검색 PDF 클릭 기준은 모음 별칭까지 포함해 GA4를 재조회한 결과 **1세션·1클릭**이다. 12/5~6은 잠정 집계 기간이다.
- 운영·스테이징 정적 검사와 Chromium 레이아웃 100개·검사 736개를 통과했다. 자바스크립트를 끈 브라우저에서 키보드로 합본을 저장했으며, GA4 모의 수집에서 합본 클릭 한 번에 기존 PDF 클릭 이벤트 한 건을 확인했다. `98fa5a7`의 GitHub Pages 배포가 22:23:12 KST에 성공했다. 운영 캐럴 모음·무료 악보 목록·합본 PDF·사이트맵이 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 합본을 내려받고 기존 징글벨 악보를 열었다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47829899939)
- 12/9에 모음의 색인 및 확정 검색 실적을 확인한다. 이후 [모음 조회 요청의 bundle_clicks](carol-journey-ga4-requests.json)로 모음 경로의 합본 PDF 클릭 건수와 세션을 구한다. 같은 이벤트의 `location=carol_collection` 값과 페이지 경로로 합본을 구분한다. 곡 상세 및 무료 악보 목록의 기존 클릭은 [곡별 조회](sheet-music-ga4-request.json)로 확인한다. 12/17에 [핵심 세션 조회](score-organic-pdf-sessions-ga4-request.json)의 12/8~14 KST 국내 Google 자연 검색에서 합본과 곡별 PDF 클릭을 포함해 기존 **1→3세션** 목표를 비교한다. 한 사용자가 같은 세션에서 두 경로를 이용해도 전체 세션은 한 번 집계한다. 공개 후 반응은 관찰 전이다.

### 12/7 높은음자리표로 건반 계이름과 나비야 첫 마디 읽기

- ‘악보 보는 법’과 ‘높은음자리표’를 검색하는 초보자가 건반과 오선에서 음을 확인한 뒤 한 곡을 연습하는 흐름을 시험한다. 데이터랩 11/8~12/6 동일 비교군의 11/30~12/6 7일 평균 상대지수는 높은음자리표 74.77, 악보 보는 법 34.72, 피아노 계이름 8.45였다. 악보 계이름은 반환 6일 평균 5.23, 피아노 건반 계이름은 반환 5일 평균 6.86이었다. 100은 비교군 전체 기간 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_4bd42248d1e871b2dd7d716a21d2a978)
- [피아노 건반 계이름 안내](https://ddirori.com/score/guides/piano-notes/)의 같은 주소에서 높은음자리표에 C4~C5 여덟 음을 표시했다. 가운데 도의 아래 덧줄과 솔의 둘째 줄을 기준으로 읽고, 건반을 누르면 오선의 같은 음이 강조되면서 기존 소리가 재생된다. 나비야 첫 마디의 솔·미·미를 오선에서 찾아 곡 악보와 PDF로 이어진다. 기존 `score_piano_note_play`와 `score_piano_notes_sheet_click` 이벤트를 사용한다. [Open University 오선 읽기](https://www.open.edu/openlearn/history-the-arts/introduction-music-theory-2-pitch-and-notation/content-section-1.2) · [Puget Sound 가운데 도의 덧줄](https://musictheory.pugetsound.edu/mt21c/OctaveRegisters.html)
- 변경 전 Search Console에서는 기존 안내가 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 확정 웹·이미지 검색은 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 기존 12/3~6 KST GA4 요청에서 이 안내의 조회·건반 재생·악보 이동 이벤트는 반환 행이 없었다. 12/5~6은 잠정 집계 기간이다.
- 운영·스테이징 정적 검사와 Chromium 레이아웃 100개·검사 738개를 통과했다. C4~C5 건반과 오선 여덟 음의 위치, 건반 재생 MIDI, 현재 누른 음 하나의 강조와 기존 GA4 이벤트를 검증했다. `bc70bbe`의 GitHub Pages 배포가 22:43:38 KST에 성공했다. 운영 안내·높은음자리표 이미지·스크립트·CSS·글꼴·사이트맵이 HTTP 200이며 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 도·솔·미의 강조와 소리, 나비야 스튜디오 악보와 실제 PDF 다운로드를 확인했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47833624439)
- 12/9에 이 주소의 첫 색인, 최신 크롤링 및 대한민국 Google 웹 검색 노출·클릭·검색어를 확인한다. [저장한 조회 조건](piano-notes-guide-requests.json)으로 기존 GA4 이벤트를 읽고, 이 안내에서 시작한 국내 Google 자연 검색 세션에서 두 연습곡의 PDF 클릭이 발생했는지 확인한다. 12/17 종합 점검에서는 12/8~14 KST의 기존 주간 PDF 클릭 세션 **1→3건** 목표를 같은 조건으로 비교한다. 안내로 시작한 세션의 반응은 안내용 요청에서 확인한다. 공개 후 사용자 반응은 관찰 전이다.

### 12/7 아이패드 PDF 악보 가이드의 연습용 예제

- 아이패드에서 PDF에 필기하는 방법을 찾은 사람이 직접 예제 악보를 받아 가져오기와 필기까지 따라 할 수 있는지 시험한다. 네이버 데이터랩 11/8~12/6 동일 비교군의 11/30~12/6 반환 일자 평균 상대지수는 아이패드 PDF 필기 49.24(6일), 아이패드 악보 앱 30.30(3일), 아이패드 PDF 저장 31.82(1일)였다. 아이패드 악보 및 아이패드 악보 필기는 반환 행이 없었다. 상대지수 100은 비교군 전체 기간 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_9916ec32c65a4a10f1d6aeec20461794)
- 변경 전 [아이패드 PDF 악보 가이드](https://ddirori.com/score/guides/ipad-pdf/)는 Google에 색인됐고 선택된 대표 URL이 일치했다. 최신 크롤링은 11/28 14:10:44 KST, 사이트맵 마지막 읽기는 12/3 02:03:32 KST다. 11/30~12/6 PT 대한민국 웹·이미지의 확정 반환 합계는 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 같은 날짜의 KST GA4는 가이드 조회·PDF 버튼 클릭·App Store 클릭에 반환 행이 없었으며 12/5~6은 잠정 집계 구간이다.
- 가이드 상단에 ‘연습용 나비야 PDF 받기’를 추가하고 기존 스튜디오 PDF 한 장을 재사용했다. 파일 앱에서 `nabiya.pdf`를 찾고 스코어로 가져와 첫 마디를 표시한 뒤 다시 열어보도록 안내했다. 기존 App Store 링크와 iPad 스크린샷을 사용한다. App Store 공개 버전 1.1.2의 PDF 가져오기·필기·공유 설명과 파일 앱의 다운로드 절차를 대조했다. [Apple 파일 앱 안내](https://support.apple.com/ko-kr/102440) · [띠로리 스코어 App Store](https://apps.apple.com/kr/app/id6808164371)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 100개·검사 741개를 통과했다. 자바스크립트를 끄고 키보드로 예제 PDF를 받았다. GA4 모의 수집은 클릭 한 번에 기존 `score_pdf_download_click` 1회(`location=guide_sample`, `content_slug=nabiya`)와 하단 App Store 링크의 기존 이벤트를 확인했다. `d6014ed`의 GitHub Pages 배포는 23:31:43 KST에 성공했다. 운영 가이드·PDF·사이트맵이 HTTP 200이며 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 버튼 위치, 실제 PDF 파일과 바이트 일치, 기존 링크 및 QA 접속의 GA4 제외를 확인했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47842877261)
- 12/9에 동일 대표 주소의 재크롤링과 확정 검색 실적을 확인한다. 12/17에 대한민국·운영 호스트·기존 QA 제외 조건으로 앞선 11/30~12/6과 12/8~14 KST의 가이드 조회·예제 PDF 버튼 클릭·App Store 이동을 [GA4 조회 요청](ipad-guide-ga4-request.json)으로 읽는다. Search Console은 같은 날짜 범위를 PT로 조회한다. 기존 [Google 자연 검색 PDF 클릭 세션](score-organic-pdf-sessions-ga4-request.json) **1→3세션**의 페이지 정의도 적용한다. 가이드 예제 클릭은 가이드 조회 요청에서 확인하며 App Store 설치는 App Store Connect로 확인한다. 공개 후 반응은 관찰 전이다.

### 12/8 고향의 봄 16마디 계이름 공개

- 곡을 검색한 사람이 계이름 전체를 읽고 무료 PDF로 연습하는 흐름을 시험한다. 변경 전 11/30~12/6 PT 대한민국 Google 웹 검색에서 [고향의 봄](https://ddirori.com/score/sheet-music/gohyangui-bom/)은 **16노출·0클릭**이었다. 그중 계이름 관련 세 검색어가 15노출이었다. 이미지 검색은 1노출·0클릭이다. URL은 색인됐고 Google 대표 주소가 일치하며, 마지막 크롤링은 11/30 15:49 KST였다. 12/3의 첫 네 마디 변경 이후 재크롤링은 확인되지 않았다.
- 네이버 데이터랩 11/8~12/6 비교에서 11/30~12/6의 반환 일자 평균 상대지수는 고향의 봄 악보 49.81(7일), 고향의 봄 계이름 10.53(2일), 나비야 계이름 62.22(7일), 작은별 계이름 29.14(7일)였다. 고향의 봄 PDF 묶음은 반환 행이 없었다. 100은 다섯 비교군 전체 기간의 최고값이다. 같은 날짜의 KST GA4에서 대상 곡 조회·PDF 버튼 클릭·App Store 이동은 반환 행이 없었다. 12/5~6은 잠정 집계 구간이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_64c06991aa67d1deb5abb867bc2c835f)
- 같은 대표 주소에 ‘계이름 16마디 보기’를 추가했다. 바로가기는 무료 PDF와 16마디 계이름 위로 이어진다. 웹 스튜디오 조판 모델의 한글 계이름을 마디별로 표시하고, 도′의 옥타브와 4·8·12·16마디의 세 박 지속·한 박 쉼을 설명했다. 한글 계이름 58개는 공개 스튜디오 모델·MusicXML·PDF에서 순서가 모두 일치했다. PDF는 한 장으로 실제 렌더해 음표·박자·쉼표와 배치를 확인했다. [기존 조판 MusicXML](scores/gohyangui-bom.musicxml) · [원곡 정보](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?menuNo=200030&wrtSn=9021794)
- 운영·스테이징의 정적 검증과 Chromium 레이아웃 100개·검사 743개를 통과했다. 자바스크립트를 끈 환경에서 키보드로 바로가기를 이용했고, GA4 모의 검사에서 `score_sheet_note_names_click`, 기존 `score_pdf_download_click` 및 `score_store_click`을 확인했다. `f025fc5`의 Pages 배포가 00:57:36 KST에 성공했다. 운영 페이지·PDF·스타일·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 계이름 16마디와 뷰어 일치, 실제 PDF 다운로드 및 운영 QA 제외를 확인했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47860333958)
- 12/14에 최신 크롤링을 확인한다. Google이 변경 뒤 페이지를 다시 가져왔다면 대한민국 웹 검색 확정분의 계이름 관련 노출·클릭을 살핀다. 재크롤링 전 집계는 배포 전후 효과 판단에 사용하지 않는다. 12/17에 [곡별 GA4 조회 요청](hometown-note-names-ga4-request.json)으로 12/9~15 KST의 곡 조회·계이름 바로가기·PDF 버튼 클릭·App Store 이동을 확인한다. 바로가기로 들어온 행동만 전용 이벤트로 잡힌다. [기존 주간 목표](score-organic-pdf-sessions-ga4-request.json)는 12/8~14 KST 국내 Google 자연 검색의 PDF 버튼 클릭 **1→3세션**이며, App Store 설치는 App Store Connect에서 확인한다. 실제 사용자 반응은 관찰 전이다.

### 12/8 낮은음자리표에서 왼손 악보 읽기

- ‘낮은음자리표’를 찾은 사용자가 줄과 칸의 계이름을 익힌 뒤 실제 악보와 PDF를 살펴보는 흐름을 시험한다. 네이버 데이터랩 11/8~12/6 동일 비교군에서 11/30~12/6의 7일 평균 상대지수는 낮은음자리표 63.82, 높은음자리표 74.77, 악보 보는 법 34.72, 오선지 PDF 22.11이다. 피아노 왼손 계이름 묶음은 반환 행이 없었다. 상대지수 100은 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_f44de89418eb531fa44f98a5dc9129c7)
- 새 대표 주소는 공개 전 HTTP 404이며 Google에 아직 알려지지 않았다. 11/30~12/6 PT 국내 확정 웹·이미지 검색은 각각 노출 0회·클릭 0회를 반환했고 검색어 행은 없었다. 같은 날짜의 KST GA4 조회·건반 재생·악보 이동은 반환 행이 없었다.
- [낮은음자리표 읽는 법](https://ddirori.com/score/guides/bass-clef/)에서 오선의 줄과 칸, 두 점 사이 넷째 줄의 파(F3), G2~A3 흰 건반 아홉 개의 소리를 안내한다. [기존 높은음자리표 안내](https://ddirori.com/score/guides/piano-notes/)에서 새 가이드로 연결한다. 바흐 BWV 846 첫 마디의 아래 오선은 스튜디오 모델과 MusicXML에서 가운데 도와 미가 첫 박과 셋째 박에 반복됨을 대조했다. 새 가이드에서 [기존 바흐 악보와 무료 PDF](https://ddirori.com/score/sheet-music/bach-bwv-846/)로 이동할 수 있다. 기호 그림은 Bravura의 F 음자리표를 기존 오선 크기에 맞춰 렌더했다. [Open University 음자리표 안내](https://www.open.edu/openlearn/mod/oucontent/view.php?id=140024&section=_glossary) · [Bravura](https://www.smufl.org/fonts/) · [파트별 음이 담긴 MusicXML](scores/bach-bwv-846.musicxml)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 104개·검사 769개를 통과했다. 넷째 줄 F3의 위치와 MIDI 53 재생, 기존 GA4 `score_piano_note_play` 및 `score_piano_notes_sheet_click`을 각각 확인했다. 이벤트의 위치는 `bass_clef_guide`다. `9776d55`의 Pages 배포가 01:03:00 KST에 성공했다. 가이드·기존 악보·PDF·공유 스크립트와 스타일·사이트맵이 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 음높이·오선 강조·바흐 뷰어와 실제 PDF 다운로드를 확인했다. 운영 QA 접속은 GA4에서 제외됐다. 네이버 IndexNow는 01:03:23 KST에 새 대표 주소를 한 번 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47861440504) · [네이버 IndexNow 안내](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/14에 Google 색인과 크롤링을 확인한다. 12/17에는 대한민국·운영 호스트·기존 QA 제외 조건으로 [저장한 MCP 조회 요청](bass-clef-guide-requests.json)을 사용한다. Search Console은 12/9~15 PT 확정 노출·클릭·검색어를 확인하고, GA4는 동일 날짜의 KST로 가이드 조회·건반 재생·바흐 악보 이동 및 가이드에서 시작한 Google 자연 검색 세션에서 바흐 PDF 버튼이 클릭됐는지 확인한다. 미집계 기간은 다음 조회로 넘긴다. [기존 주간 목표](score-organic-pdf-sessions-ga4-request.json)는 12/8~14 KST 국내 Google 자연 검색 PDF 버튼 클릭 **1→3세션**이다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/8 인쇄용 A4 빈 오선지 공개

- 인쇄 가능한 오선지를 검색한 사람이 페이지에서 용지를 확인하고 PDF를 바로 받는 흐름을 시험한다. 네이버 데이터랩 11/8~12/6 비교에서 11/30~12/6의 반환 일자 평균 상대지수는 오선지 86.35(7일), 오선지 PDF 26.80(7일), 오선지 인쇄 4.42(1일)였다. 피아노 오선지와 빈 악보는 반환 행이 없었다. 100은 동일 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_3ed5967874e86e22ec3d328fd379dd36)
- 새 대표 주소는 변경 전 HTTP 404이고 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 웹·이미지 검색 확정 반환 합계는 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 같은 날짜 범위의 KST GA4에서 새 페이지의 조회·PDF 버튼 클릭도 반환 행이 없었다.
- [A4 빈 오선지](https://ddirori.com/score/sheet-music/staff-paper/)에 한 장 전체 미리보기와 직접 받기를 제공한다. 스튜디오 웹이 그린 첫 보표의 다섯 선 위치만 추출해 A4 PDF에 10단으로 배치했다. 음자리표·마디선·음표 없이 선 50개와 좌우 15 mm·상하 23 mm 여백을 확인했다. 미리보기는 이 PDF를 렌더한 이미지이며 기존 무료 악보 목록·낮은음자리표 가이드에서 이동할 수 있다. [인쇄용 PDF](https://ddirori.com/assets/staff-paper-a4.pdf)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 108개·검사 795개를 통과했다. PDF의 A4 크기·벡터 선을 검사하고 웹 미리보기와 PDF 렌더 결과가 일치함을 확인했다. 자바스크립트를 꺼도 키보드로 받을 수 있고, 모의 GA4에서는 `score_pdf_download_click` 한 건(`location=staff_paper`, `content_slug=staff-paper`)을 확인했다. 한글 글꼴에는 ‘빈’을 추가했다. `674fd4f`의 Pages 배포는 01:18:21 KST에 성공했다. 운영 페이지·연결 페이지·PDF·미리보기·웹 글꼴·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 미리보기와 실제 PDF 다운로드를 확인했고 QA 접속은 GA4에서 제외됐다. 네이버 IndexNow는 01:18:49 KST에 새 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47864628264) · [네이버 IndexNow 안내](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/14에 Google 첫 크롤링·색인을 확인한다. 12/17에 Search Console의 대한민국 웹·이미지 12/9~15 PT 확정 노출·클릭·검색어와 [오선지 GA4 조회 조건](staff-paper-ga4-request.json)의 12/9~15 KST 조회·PDF 버튼 클릭을 확인한다. 오선지 클릭은 이 요청에서 읽는다. 기존 [악보 PDF 클릭 주간 목표](score-organic-pdf-sessions-ga4-request.json)는 같은 대상 페이지와 12/8~14 KST 국내 Google 자연 검색 **1→3세션**으로 비교한다. 공개 후 사용자 반응은 관찰 전이다.

### 12/8 4분음표와 8분음표 읽기

- 음표 길이를 검색한 사용자가 한 박을 나눠 세고 실제 악보로 연습하는 흐름을 시험한다. 네이버 데이터랩 11/8~12/6 비교에서 11/30~12/6의 반환 일자 평균 상대지수는 4분음표 45.83(7일), 8분음표 49.11(7일), 4분의 4박자 30.65(7일), 피아노 손가락 번호 11.98(4일), 조표 읽는 법 15.28(6일)이었다. 100은 동일 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_30067d1c4ac01f6e2f0f95f439f9bf00)
- [4분음표와 8분음표 읽는 법](https://ddirori.com/score/guides/note-length/)은 공개 전 HTTP 404이며 Google에 아직 알려지지 않았다. 11/30~12/6 PT 국내 확정 웹·이미지 검색은 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 같은 날짜의 KST GA4에서 새 가이드 조회와 전용 이벤트는 반환 행이 없었다.
- 4/4박자에서 한 박과 반 박이 어떻게 다른지 음표 그림과 표로 설명했다. 기존 고향의 봄 첫 마디의 스튜디오 모델로 만든 오디오는 80 BPM에서 솔·솔·미·파·솔을 0.75·0.75·0.375·0.375·0.75초 길이로 재생한다. 음 높이와 셋째 박의 두 8분음표는 MusicXML과 완성 WAV에서 대조했다. 가이드 아래에서 고향의 봄 악보·무료 PDF 및 80 BPM 메트로놈으로 갈 수 있고, 무료 악보 목록과 BPM 측정기에서 가이드로 연결된다. [Puget Sound 음표 길이](https://musictheory.pugetsound.edu/hw/MusicTheory.pdf#page=34) · [고향의 봄 MusicXML](scores/gohyangui-bom.musicxml)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 112개·검사 821개를 통과했다. 재생과 악보 이동은 각각 `score_rhythm_example_play`, `score_rhythm_sheet_click`으로 기록됨을 모의 GA4에서 확인했다. 두 이벤트 모두 `location=note_length_guide`와 `content_slug=gohyangui-bom`을 보낸다. `aae1dd5`의 Pages 배포는 01:25:05 KST에 성공했다. 운영 가이드·BPM 안내·악보·WAV·음표 그림·스크립트·스타일·PDF·사이트맵이 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 실제 오디오 컨트롤, 스튜디오 뷰어와 PDF 다운로드를 확인했고 QA 접속은 GA4에서 제외됐다. 네이버 IndexNow는 01:26:30 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47866063314) · [네이버 IndexNow 안내](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/14에 Google 첫 크롤링·색인을 점검한다. 12/17에 [저장한 MCP 조회 요청](note-length-guide-requests.json)으로 12/9~15 PT 국내 확정 검색 노출·클릭·검색어를 조회한다. 같은 날짜 범위의 KST GA4로 가이드 조회·재생·악보 이동 및 가이드에서 시작한 국내 Google 자연 검색 세션의 고향의 봄 PDF 클릭을 확인한다. [기존 주간 목표](score-organic-pdf-sessions-ga4-request.json)는 12/8~14 KST의 국내 Google 자연 검색 악보 PDF 버튼 클릭 **1→3세션**으로 비교한다. 실제 사용자 반응은 관찰 전이다.

### 12/8 조표의 샵·플랫과 엘리제를 위하여 제자리표 읽기

- 조표를 검색한 사용자가 기호 순서와 적용 범위를 읽고 실제 악보 속 임시표를 찾아보는 흐름을 시험한다. 데이터랩 11/8~12/6 비교에서 11/30~12/6의 반환 일자 평균 상대지수는 조표 73.57(7일), 제자리표 17.14(7일), 샵·플랫 15.83(3일), 샵 붙는 순서 27.50(1일)이었다. 임시표는 반환 행이 없었다. 100은 동일 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_62c4255784dcb6f1d458c9467e320df8)
- [조표 읽는 법](https://ddirori.com/score/guides/key-signatures/)은 배포 전 HTTP 404였고 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 웹·이미지 확정 검색은 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 같은 날짜의 KST GA4 가이드 조회·음 재생·악보 이동은 반환 행이 없었다.
- 샵과 플랫의 순서, 조표와 임시표의 적용 범위를 설명했다. 첫 보표의 조표를 바꿔 스튜디오 웹에서 샵 하나와 플랫 하나를 출력하고 그림으로 연결했다. 건반 소리로 파와 파 샵, 시와 시 플랫, 레 샵과 제자리표 레를 비교한다. 엘리제를 위하여의 첫 온마디에 나오는 D♯5와 D5의 제자리표를 Studio 모델과 MusicXML에서 확인했다. 기존 건반 가이드에서 새 안내로, 새 안내에서 엘리제를 위하여 웹 악보와 무료 PDF로 이어진다. [Puget Sound 조표](https://musictheory.pugetsound.edu/mt21c/MajorKeySignatures.html) · [임시표 설명](https://musictheory.pugetsound.edu/mt21c/Accidentals.html) · [엘리제를 위하여 MusicXML](scores/fur-elise.musicxml)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 116개·검사 847개를 통과했다. 여섯 건반의 MIDI 65·66·71·70·75·74를 대조했다. 모의 GA4에서 기존 `score_piano_note_play`와 `score_piano_notes_sheet_click`을 확인했고, 새 안내는 `location=key_signature_guide`를 사용한다. ‘샵·플랫’에 필요한 한글 두 글자를 웹 글꼴에 추가했다. `6a94081`의 Pages 배포는 08:01:45 KST에 성공했다. 운영 안내·기존 악보·조표 이미지·글꼴·PDF·사이트맵이 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 여섯 음, 스튜디오 뷰어, 실제 PDF 다운로드를 확인했다. 운영 QA는 GA4에서 제외됐으며 네이버 IndexNow는 08:02:09 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47940089635) · [네이버 IndexNow 안내](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/14에 Google의 첫 크롤링·색인을 점검한다. 12/17에는 [저장한 MCP 조회 요청](key-signature-guide-requests.json)으로 12/9~15 PT 대한민국 웹 검색 확정 노출·클릭·검색어를 확인한다. 같은 날짜 범위의 KST GA4에서 조회·음 재생·악보 이동과 가이드에서 시작한 대한민국 Google 자연 검색 세션의 엘리제를 위하여 PDF 버튼 클릭을 본다. [기존 주간 목표](score-organic-pdf-sessions-ga4-request.json)는 12/8~14 KST 국내 Google 자연 검색 악보 PDF 버튼 클릭 **1→3세션**으로 비교한다. 실제 사용자 반응은 관찰 전이다.

### 12/8 다장조 피아노 코드표 A4 한 장 추가

- 코드표를 검색하는 사용자가 실제로 인쇄·보관용 PDF를 받는지 시험한다. 네이버 데이터랩 11/8~12/6 비교에서 11/30~12/6의 7일 평균 상대지수는 피아노 코드표 70.79, 피아노 코드 49.12였다. 코드표 PDF·다장조 코드·코드 계이름 묶음은 반환 행이 없었다. 100은 동일 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_e11df2ce96ffc8129c43665e22ba7a7a)
- 기존 [피아노 코드표](https://ddirori.com/score/guides/piano-chords/)의 변경 전 URL 검사에서는 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 웹·이미지 검색 확정 합계는 각각 노출 0회·클릭 0회였으며 검색어 행은 없었다. 같은 날짜 범위의 KST GA4에서 조회·코드 재생·악보 및 스토어 이동·PDF 클릭은 반환 행이 없었다.
- 기존 대표 URL 첫 화면에 ‘A4 코드표 PDF 받기’를 추가했다. 출력물은 웹 코드표의 C·Dm·Em·F·G·Am·Bdim과 같은 구성음, 흰 건반 위치, 작은별 두 마디 반주 안내를 한 장에 담았다. PDF 렌더와 텍스트에서 한글 글꼴, A4 크기, 일곱 화음과 표시한 21개 건반 위치를 확인했다. [인쇄용 PDF](https://ddirori.com/assets/piano-chords-c-major-a4.pdf) · [Puget Sound 다장조의 3화음](https://musictheory.pugetsound.edu/hw/MusicTheory.pdf#page=58)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 116개·검사 849개를 통과했다. 자바스크립트 없이 키보드로 PDF를 받을 수 있었고 GA4 모의 검사에서 클릭 한 번에 기존 `score_pdf_download_click` 한 건(`location=chord_guide_pdf`, `content_slug=piano-chords`)이 기록됐다. `4b89c05`의 Pages 배포는 08:06:59 KST에 성공했다. 운영 가이드·PDF·작은별 악보·사이트맵이 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 실제 PDF 다운로드, C 화음 소리, 작은별 스튜디오 뷰어를 확인했다. 운영 QA 접속은 GA4에서 제외됐다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47941023583)
- 12/9의 기존 색인 점검을 이어간다. 12/17에는 [저장한 조회 조건](piano-chord-guide-requests.json)의 `pdf_experiment_periods`로 11/30~12/6과 12/9~15를 비교한다. Search Console은 PT 기준 대한민국의 확정 검색 노출·클릭·검색어를, GA4는 KST 기준 대한민국 운영 호스트의 가이드 조회와 `score_pdf_download_click`을 확인한다. 가이드 경로의 클릭으로 코드표 PDF를 구분한다. [기존 악보 PDF 주간 목표](score-organic-pdf-sessions-ga4-request.json)는 12/8~14 KST의 국내 Google 자연 검색 **1→3세션**으로 비교한다. 코드표 PDF 이용은 가이드의 별도 조회에서 확인한다. 실제 사용자 반응은 관찰 전이다.

### 12/8 바이올린 조율 기준음 공개

- 바이올린 조율을 검색한 사람이 네 줄의 기준음을 듣고 스코어 튜너까지 살펴보는지 확인한다. 데이터랩 11/8~12/6 동일 비교군의 11/30~12/6 반환 일자 평균 상대지수는 기타 튜닝 58.77(7일), 바이올린 조율 9.62(7일), 바이올린 튜너 3.25(4일), 첼로 조율 3.15(1일)였다. 바이올린 개방현 묶음은 반환 행이 없었다. 100은 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_4ce48d9e94e81b335b3fc99882b3fa10)
- [바이올린 조율 가이드](https://ddirori.com/score/guides/violin-tuning/)는 공개 전 HTTP 404였으며 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 웹·이미지 확정 검색은 각각 노출 0회·클릭 0회이고 검색어 행이 없었다. 같은 날짜의 KST GA4 조회·기준음 재생·App Store 이동은 반환 행이 없었다.
- A4=440 Hz로 맞춘 4번 G3(196.00 Hz), 3번 D4(293.66 Hz), 2번 A4(440.00 Hz), 1번 E5(659.26 Hz) 기준음을 한 줄씩 재생한다. A현부터 기준음과 비교하고 미세 조절 나사가 달린 줄은 조금씩 맞추도록 안내한다. 기타 튜닝 페이지에서 연결하고 스코어 연습 도구와 한국 App Store로 이어진다. 기존 기준음 생성·오디오 재생 방식을 재사용하며 현의 낮은 음부터 화면에 표시한다. [Yamaha 현 순서 및 조율 매뉴얼](https://data.yamaha.com/files/download/other_assets/6/3204496/violin_8multi_om_a0_vfg6890_web.pdf#page=1) · [공개 스코어 앱의 튜너 설명](https://apps.apple.com/kr/app/id6808164371)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 120개·검사 875개를 통과했다. WAV의 네 음은 영점을 통과하는 간격으로 계산한 주파수가 표시값과 각각 0.02 Hz 이내였다. 기타 기준음 여섯 WAV는 이전 바이트와 일치했다. 모의 GA4에서 `score_violin_reference_play`와 기존 `score_store_click`이 `location=violin_tuning_guide`로 기록됐고 두 번째 재생이 이전 음을 멈췄다. `fa542bc`의 Pages 배포가 08:15:07 KST에 성공했다. 운영 가이드·사이트맵·공유 스크립트와 스타일·네 WAV는 HTTP 200이며 빌드본과 일치했다. 데스크톱에 네 줄이 한 행에 보이고, iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 네 음 재생과 스코어 튜너 연결을 확인했다. 운영 QA는 GA4에서 제외됐고 네이버 IndexNow는 08:15:41 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47942412578) · [네이버 IndexNow 안내](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/14에 Google의 첫 크롤링·색인을 점검한다. 12/17에는 [저장한 MCP 조회 요청](violin-tuning-guide-requests.json)으로 12/9~15 PT 대한민국의 웹 검색 확정 노출·클릭·검색어를 읽는다. 같은 날짜 범위의 KST GA4로 조회·기준음 재생·App Store 이동을 확인한다. App Store 설치는 App Store Connect에서 확인한다. [기존 악보 PDF 주간 목표](score-organic-pdf-sessions-ga4-request.json)는 12/8~14 KST 국내 Google 자연 검색 **1→3세션**으로 비교한다. 실제 사용자 반응은 관찰 전이다.

### 12/8 젓가락 행진곡 첫 16마디 악보 공개

- 웹에서 곡명과 계이름을 찾은 사용자가 악보를 열어보고 PDF를 받는 흐름을 시험한다. 네이버 데이터랩 11/8~12/6 비교의 11/30~12/6 평균 상대지수는 젓가락 행진곡 52.87, 파헬벨 캐논 31.64, 환희의 송가 17.76, 미뉴에트 8.41이었으며 각각 7일이 반환됐다. 도라지 타령은 반환 2일 평균 7.01이었다. 100은 동일 비교군 전체 기간 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_505007e90ab9e7515664b50d70e06e82)
- 새 대표 주소는 공개 전 HTTP 404였고 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 웹·이미지 검색의 확정 응답은 각각 노출 0회·클릭 0회이며 검색어 행이 없었다. 같은 날짜의 KST GA4 곡 조회·PDF 버튼·App Store 클릭은 반환 행이 없었다.
- [젓가락 행진곡](https://ddirori.com/score/sheet-music/chopsticks/)을 무료 악보 목록의 클래식 그룹에 추가했다. 1877년 초판 독주보의 첫 16마디에서 오른손 음을 한 옥타브 낮춰 두 손 연습용으로 정리했다. 첫 여섯 박의 파·솔, 이어지는 음쌍과 마지막 한 박 쉼·도′·미′를 대조했다. 3/4박자와 원전 음 길이를 따르고, 다장조 한 보표에 한글 계이름을 붙였다. Studio 0.1.0-alpha.47(`5609c90a9`)로 저장·출력했다. 원전의 Fine까지의 구간이며 원본 MusicXML의 끝 마디선은 가져오기에서 일반 마디선으로 표시된다. [1877년 초판 스캔](https://commons.wikimedia.org/wiki/File:The_Celebrated_Chop_Waltz_(Solo),_1877,_p.1.png) · [Morgan Library 소장 기록](https://www.themorgan.org/music-manuscripts-and-printed-music/156782) · [편집용 MusicXML](scores/chopsticks.musicxml)
- MusicXML과 스튜디오 모델에서 16마디·동시음 44개·단음 3개·4분쉼표 1개를 확인했다. 한글 계이름 47개는 A4 한 장 PDF에서 순서까지 일치했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 124개·검사 903개를 통과했다. 모의 GA4에서는 기존 PDF 버튼과 스토어 이동이 각각 기록됐다. `567f82b`의 Pages 배포는 08:25:03 KST에 성공했다. 운영 목록·상세·뷰어·모델·이미지·PDF·글꼴·사이트맵이 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 47개 계이름, 스튜디오 뷰어 확대와 실제 PDF 다운로드를 확인했다. QA 접속은 GA4에서 제외됐으며 네이버 IndexNow는 08:25:43 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47944080825)
- 12/14에 Google 최초 크롤링과 색인을 확인하고, 12/17에 12/9~15 PT 대한민국 Google 웹 검색 확정 노출·클릭과 검색어를 읽는다. GA4는 [곡별 조회](sheet-music-ga4-request.json)에서 같은 날짜를 KST로 읽어 새 대표 주소·별칭의 페이지 조회와 PDF 버튼 클릭을 확인한다. [핵심 세션 조회](score-organic-pdf-sessions-ga4-request.json)는 곡·목록·캐럴 모음의 시작 경로와 이벤트 경로를 사용하며 인쇄용 빈 오선지 클릭을 제외한다. 조정한 조건으로 배포 전 11/30~12/6 KST 국내 Google 자연 검색의 기준 **1세션·1클릭**을 재확인했다. 12/8~14 KST 비교 목표는 **3세션**이다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/8 파헬벨 캐논 라장조 첫 구절 공개

- 곡명과 계이름을 검색한 사람이 웹 악보를 보고 PDF를 연습에 쓰는지 확인한다. 네이버 데이터랩 11/8~12/6 동일 비교군의 11/30~12/6 반환 일자 평균 상대지수는 캐논 악보 58.73(7일), 캐논 쉬운 악보 8.33(3일), 캐논 계이름 6.94(1일), 환희의 송가 26.39(7일)였다. 캐논 PDF는 반환 행이 없었다. 100은 동일 비교군 전체 기간 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_43a5a1f17c27661c52e3009e3ef576cf)
- 공개 전 새 주소는 HTTP 404였고 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 웹·이미지 검색 확정 합계는 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 같은 기간 KST GA4의 곡 조회·PDF 버튼·App Store 클릭은 반환 행이 없었다.
- [파헬벨 캐논 라장조 첫 구절](https://ddirori.com/score/sheet-music/canon-in-d/)을 무료 악보 목록의 클래식 그룹에 추가했다. 베를린 국립도서관 필사본 첫 페이지의 제1바이올린을 읽어, 베이스가 먼저 시작한 두 마디 뒤의 첫 네 마디(원전 3~6마디)를 오른손 선율로 옮겼다. 라장조 조표와 4/4박자, 원래 음높이와 4분음표 16개를 유지하고 한글 계이름을 붙였다. Studio 0.1.0-alpha.47(`5609c90a9`)에서 조판·저장·출력했으며, HTML에서도 네 마디 계이름을 읽을 수 있다. [베를린 소장 필사본 첫 페이지](https://commons.wikimedia.org/wiki/File:Pachelbel%27s_Canon_-_Mus.MS_16481-8_Page_1.jpg) · [편집용 MusicXML](scores/canon-in-d.musicxml) · [A4 PDF](https://ddirori.com/assets/canon-in-d.pdf)
- MusicXML·스튜디오 모델·A4 PDF 한 장에서 16음과 계이름 순서를 대조했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 128개·검사 931개를 통과했다. GA4 모의 검사에서 기존 PDF 클릭과 스토어 클릭이 각각 한 건씩 기록됐다. `252aaa5`의 Pages 배포는 08:54:06 KST에 성공했다. 운영 목록·상세·스튜디오 뷰어·모델·이미지·PDF·글꼴·사이트맵은 HTTP 200이며 로컬 빌드와 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 계이름 16개, 확대와 실제 PDF 다운로드를 확인했다. QA 접속은 GA4에서 제외됐으며 네이버 IndexNow는 08:54:34 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47948694011)
- 12/14에 Google 최초 크롤링과 색인을 확인한다. 12/17에는 12/9~15 PT 대한민국 Google 웹 검색의 확정 노출·클릭과 검색어를 읽는다. GA4는 [곡별 조회](sheet-music-ga4-request.json)에서 같은 날짜를 KST로 읽어 대표 주소·별칭의 조회·PDF 버튼 클릭·App Store 이동을 확인한다. [주간 자연 검색 PDF 클릭 세션](score-organic-pdf-sessions-ga4-request.json)에 새 곡을 포함한 뒤에도 11/30~12/6 KST 기준은 **1세션·1클릭**이다. 12/8~14 KST의 비교 목표는 **3세션**이다. PDF 버튼 클릭은 다운로드 완료와 구분한다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/8 피아노 페달 기호와 듣기 비교 가이드 공개

- 피아노 페달을 검색한 사람이 악보의 페달 표기를 읽고, 소리 차이를 들어본 뒤 작은별 악보로 이어지는지 확인한다. 네이버 데이터랩 11/8~12/6 비교군의 11/30~12/6 반환 일자 평균 상대지수는 피아노 페달 묶음 66.36(7일), 악상기호 32.80(6일), 셈여림표 20.97(4일), 피아노 운지법 18.55(4일), 피아노 스케일 16.13(3일)이었다. 별도 의도 비교군에서는 댐퍼 페달 45.62(7일), 페달 밟는 법 16.13(2일), 페달 기호는 반환 행이 없었다. 지수 100은 각 비교군 전체 기간의 최고값이다. [후보 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_c8a31ef46a70b13dd2ffc4018e69f293) · [페달 검색어 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_f209aa1a9302d849cc0744ae46fd083d)
- [피아노 페달 가이드](https://ddirori.com/score/guides/piano-pedal/)의 공개 전 응답은 HTTP 404이고 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 웹·이미지 검색의 확정 합계는 각각 노출 0회·클릭 0회이며 검색어 행은 없었다. 같은 기간 KST GA4는 가이드의 조회·예제 재생·악보 이동과, 가이드로 시작한 검색 세션의 작은별 PDF 클릭 모두 반환 행이 없었다.
- 오른쪽 댐퍼 페달의 역할과 Ped.·별표·페달선의 시작·끝·교체를 설명했다. C(도·미·솔)에서 F(파·라·높은 도)로 옮기는 2.5초 합성음 두 개를 제공한다. 두 예제의 음높이와 시작 시점은 같고 페달 예제에서 앞 음이 이어지다가 화음 교체 시 정리된다. 기존 피아노 코드표에서 이 가이드로 연결하고, 작은별 악보에 페달 위치를 표시해 연습할 수 있게 했다. [야마하 피아노 페달 설명](https://kr.yamaha.com/ko/musical-instruments/pianos/explore/musical-instrument-guide/piano/selection/) · [MusicXML 페달 표기](https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/pedal/)
- WAV에서 여섯 음의 주파수와 시작 시점, 지속음과 화음 교체를 검증했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 132개·검사 958개를 통과했다. 모의 GA4에서 각 예제의 `score_pedal_sample_play`가 한 번씩, 작은별 링크의 `score_pedal_sheet_click`이 한 번 기록됐다. `8b77058`의 Pages 배포는 09:00:23 KST에 성공했다. 운영 가이드·WAV·스타일·스크립트·사이트맵은 HTTP 200과 빌드본 일치를 확인했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 두 재생과 작은별 PDF 다운로드를 검증했고 QA 접속은 GA4에서 제외됐다. 네이버 IndexNow는 09:00:58 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/47949636839)
- 12/14에 Google의 첫 크롤링과 색인을 확인한다. 12/17에 [저장한 조회 조건](piano-pedal-guide-requests.json)으로 12/9~15 PT 대한민국 Google 웹 검색의 확정 노출·클릭·검색어를 읽는다. 같은 날짜의 KST GA4에서 가이드 조회·예제 재생·악보 이동과 이 가이드로 시작한 국내 Google 자연 검색 세션의 작은별 PDF 클릭을 확인한다. PDF 클릭과 실제 저장 완료는 구분한다. [기존 주간 자연 검색 목표](score-organic-pdf-sessions-ga4-request.json)는 12/8~14 KST의 **3세션**이다. 공개 후 실제 반응은 관찰 전이다.

### 12/8 아리랑 공개 후 자연 유입 후속 점검

09:00 KST 시작 시점 원격 `main`의 `8b77058`과 깨끗한 독립 worktree에서 시작했다. 기록 중 추가된 문서 커밋 `2668e6f`도 최종 push 전에 반영했다. 적용되는 `AGENTS.md`는 없고, 운영 변경은 `main` push 뒤 GitHub Pages로 배포되는 방식이다. 12/2 실제 제품 커밋은 `b90b3d2`이며 [Pages 실행](https://github.com/mann-lab-apps/ddirori/actions/runs/46776221537)은 09:08:23 KST에 시작해 09:08:56 KST에 성공으로 끝났다. 현재 운영 아리랑 대표 URL·목록 링크·PDF와 App Store 클릭 이벤트·사이트맵의 아리랑 항목과 `2026-12-02` 수정일을 다시 확인했다. 09:10 KST IndexNow HTTP 200은 저장소의 당시 접수 기록을 재사용했다. 과거 접수 이력을 외부에서 다시 조회하거나 새로 통지하지 않았다.

**Search Console.** 배포일 12/2를 제외하고 목록·징글벨은 11/28~12/1 PT와 12/3~6 PT를 각각 4일로 비교했다. 신규 아리랑은 배포 전 기준선이 없으므로 12/3~6 PT 공개 후 수치만 읽었다. 아리랑은 12/3 13:57:34 KST에 모바일로 정상 수집돼 색인 `PASS`이며 Google 대표 URL과 선언한 대표 URL이 운영 주소로 일치했다. 아리랑의 대한민국 웹·이미지 검색은 각각 노출 0회·클릭 0회가 명시적으로 반환됐고 검색어 행은 없었다. 목록의 웹 검색은 두 기간 모두 노출 1회·클릭 0회였고 검색어는 각각 ‘피아노 악보 pdf’와 ‘피아노 악보 다운로드’였다. 징글벨의 웹·이미지는 두 기간 모두 노출 0회·클릭 0회가 명시적으로 반환됐고 검색어 행은 없었다. 사이트맵은 12/8 08:13:56 KST에 다시 읽혔고 경고·오류는 0건이다.

**GA4.** 속성 시간대는 `Asia/Seoul`이다. 대한민국·운영 호스트·기존 QA 제외 조건에서 배포일을 뺀 11/29~12/1과 12/3~5 KST를 각각 3일로 비교했다. 12/5 종료 뒤 48시간 이상 지난 시각에 조회했다. 앞 구간은 목록 조회 1회·1세션, 징글벨 조회 1회·1세션과 PDF 버튼 클릭 1회·1세션이었다. 같은 세션 분석은 PDF 클릭 사용자 1명을 반환했고 이후 App Store 이동 행은 없었다. 뒤 구간은 목록 조회 1회·1세션만 반환했고 아리랑·징글벨의 조회·PDF 버튼·App Store 이동 및 같은 세션 순서에는 행이 없었다. 행 없음은 명시적 0건과 구분한다. PDF 이벤트는 버튼 클릭이며 파일 저장 완료가 아니다. 12/6 KST는 12/8 09:00 기준 일반 처리 시간 안이라 이번 판단에서 제외했다. App Store Connect는 12/7의 `credentials_missing` 결과를 재사용해 최신 노출과 최초 다운로드를 권한상 미조회로 남겼으며 기존 32회·3건을 새 관찰값으로 사용하지 않았다.

**판단과 조치.** 색인 차단·대표 URL 오류가 없고 아리랑에는 보완할 검색어가 아직 없다. 목록의 ‘다운로드’ 의도는 최신 `main`의 12/7 PDF 바로받기 변경이 이미 반영했다. `experiment/jingle-store-cta-20261129`의 `5a5055d`도 다시 검토했다. 징글벨에 한해 기존 `score_store_click`을 PDF 버튼 옆으로 옮기고 추적 위치를 `sheet_download`로 바꾸는 후보지만 원격 `main`에는 합쳐지지 않았다. 징글벨의 검색 유입과 PDF 사용이 반복됐다는 근거가 없으므로 적용 조건을 충족하지 않는다. 이번 한 가지 조치는 **현재 운영 유지**다. 제품 파일과 운영 배포는 없으며 읽기 전용 HTTP 확인은 페이지 스크립트를 실행하지 않아 GA4 QA 유입을 만들지 않았다.

다음 결정을 바꿀 지표 하나는 **아리랑의 대한민국 Google 웹 검색 첫 노출**이다. 12/14 KST에 배포일을 뺀 첫 7일인 12/3~9 PT의 노출·클릭·검색어와 같은 날짜의 성숙한 KST GA4 행을 다시 읽는다. 첫 노출이나 검색어가 생기면 질문 적합성에 따라 제목 또는 본문 한 곳을 검토하고, 계속 0이면 운영을 유지한다.

### 12/8 셈여림표와 크레셴도 듣기 가이드 공개

- 악상기호 뜻을 검색한 사람이 같은 마디를 들어 소리의 세기를 구분하고, 작은별 악보로 이어지는지 확인한다. 네이버 데이터랩 11/8~12/6 비교의 11/30~12/6 반환 일자 평균 상대지수는 크레셴도·크레센도 뜻과 기호 45.40(7일), 악상기호 22.59(6일), 셈여림표 14.44(4일), 피아노 운지법 12.78(4일), 피아노 스케일 11.11(3일)이었다. 100은 동일 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_193a3f3a6ac97f90c72ca1363567b9d2)
- [셈여림표 가이드](https://ddirori.com/score/guides/dynamics/)는 공개 전 HTTP 404였고 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 웹·이미지 검색의 확정 합계는 각각 노출 0회·클릭 0회이며 검색어 행은 없었다. 같은 기간 KST GA4는 가이드의 조회·예제 재생·악보 이동과, 가이드로 시작한 국내 Google 자연 검색 세션의 작은별 PDF 클릭에 반환 행이 없었다.
- 악보의 pp·p·mp·mf·f·ff, 크레셴도와 디미누엔도의 약어·벌어짐·좁아짐을 설명했다. 기존 스튜디오 모델에서 작은별 첫 마디 도·도·솔·솔을 읽어 80 BPM 네 박의 합성음 세 가지를 만들었다. 음과 박자를 고정하고 소리 세기를 일정하게 유지하거나 한 박씩 키우거나 줄였다. 기존 음표 길이 가이드에서 연결하고, 작은별 악보에 p와 f를 써서 연습하도록 안내했다. [Open University 셈여림 설명](https://www.open.edu/openlearn/mod/oucontent/view.php?id=102597&section=1.3) · [MusicXML의 셈여림 기호](https://www.w3.org/2021/06/musicxml40/musicxml-reference/data-types/wedge-type/)
- WAV에서 C4·C4·G4·G4, 80 BPM 시작 시각, 3초 길이 및 음별 실효 진폭의 유지·증가·감소를 대조했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 136개·검사 985개를 통과했다. GA4 모의 환경에서 세 예제의 `score_dynamics_sample_play`를 한 건씩, 작은별 링크의 `score_dynamics_sheet_click`을 한 건 기록했다. 공유 재생 스크립트에서 기존 페달 예제·악보 이동 이벤트도 확인했다. `1a4f1a7`의 Pages 배포는 16:08:19 KST에 성공했다. 운영 페이지·WAV·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 세 예제와 작은별 PDF 다운로드를 확인했고 QA는 GA4에서 제외됐다. 네이버 IndexNow는 16:08:42 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48007982986)
- 12/14에 Google의 첫 크롤링과 색인을 확인한다. 12/17에는 [저장한 조회 조건](dynamics-guide-requests.json)으로 12/9~15 PT 대한민국 Google 웹 검색 확정 노출·클릭·검색어를 읽는다. 같은 날짜의 KST GA4에서 페이지 조회·재생·악보 이동 및 이 가이드로 시작한 국내 Google 자연 검색 세션의 작은별 PDF 버튼 클릭을 확인한다. PDF 버튼 클릭은 실제 저장 완료와 구분한다. [기존 주간 자연 검색 목표](score-organic-pdf-sessions-ga4-request.json)는 12/8~14 KST의 **3세션**이다. 공개 후 실제 반응은 관찰 전이다.

### 12/8 스타카토와 레가토 듣기 가이드 공개

- ‘스타카토’와 ‘레가토’를 검색한 사람이 같은 네 음을 비교해 듣고 캐논 악보로 이어지는지 본다. 네이버 데이터랩 11/8~12/6 비교의 11/30~12/6 반환 일자 평균 상대지수는 스타카토·레가토(뜻 포함) 44.19(7일), 도돌이표 17.81(7일), 다카포·달세뇨 7.99(7일), 붙임줄·이음줄 2.21(6일), 피아노 운지법 0.84(4일)였다. 지수 100은 동일 비교군 전체 기간 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_9676e1e3b348806b6daa03afabd7d877)
- [스타카토와 레가토 가이드](https://ddirori.com/score/guides/articulation/)의 공개 전 응답은 HTTP 404였고 Google에 아직 알려지지 않았다. 11/30~12/6 PT 대한민국 웹·이미지 검색의 확정 합계는 각각 노출 0회·클릭 0회였으며 검색어 행은 없었다. 같은 기간 KST GA4의 조회·재생·악보 이동과, 이 페이지에서 시작한 국내 Google 자연 검색의 캐논 PDF 클릭은 반환 행이 없었다.
- 캐논 스튜디오 모델 첫 네 음 파♯′·미′·레′·도♯′의 음높이와 80 BPM을 유지한 3초 합성음 두 개를 만들었다. 스타카토는 음마다 0.27초 뒤 끊고, 레가토는 다음 박에 짧게 겹쳐 음 사이를 이었다. 각 박의 소리 길이를 막대로 표시하고, 음표 위·아래의 점과 이음줄을 설명했다. 기존 셈여림표 가이드에서 열 수 있으며 캐논 악보와 무료 PDF로 이어진다. [Open University 점 표기](https://www.open.edu/openlearn/mod/oucontent/view.php?id=1791&section=9.3) · [MusicXML 이음줄 예시](https://www.w3.org/2021/06/musicxml40/musicxml-reference/examples/slur-element/)
- 두 WAV의 F♯5·E5·D5·C♯5와 시작 시각을 대조하고 스타카토의 무음 구간과 레가토의 이어지는 소리를 확인했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 140개·검사 1012개를 통과했다. GA4 모의 환경에서 각각의 `score_articulation_sample_play`과 악보 링크의 `score_articulation_sheet_click`을 한 건씩 확인했다. `4d64a67`의 Pages 배포는 16:13:28 KST에 성공했다. 운영 페이지·음원·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 재생 전환과 캐논 PDF 다운로드를 확인했다. QA는 GA4에서 제외됐으며 네이버 IndexNow는 16:13:48 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48008719781)
- 12/14에 Google 첫 크롤링과 색인을 확인한다. 12/17에는 [저장한 조회 조건](articulation-guide-requests.json)으로 12/9~15 PT 대한민국 Google 웹 검색 노출·클릭·검색어와 같은 날짜 KST GA4의 조회·재생·악보 이동을 읽는다. 이 가이드에서 시작한 국내 Google 자연 검색의 캐논 PDF 버튼 클릭도 확인한다. PDF 클릭과 파일 저장 완료를 구분한다. [기존 주간 자연 검색 목표](score-organic-pdf-sessions-ga4-request.json)는 12/8~14 KST **3세션**이다. 공개 후 실제 반응은 관찰 전이다.

### 12/10 도돌이표와 1번·2번 괄호 가이드 공개

- 도돌이표의 뜻과 연주 순서를 찾는 사람이 예제를 끝까지 넘겨 본 뒤 기존 악보를 열어 보는지 확인한다. 네이버 데이터랩 11/10~12/8 비교의 12/2~8 반환 일자 평균 상대지수는 도돌이표 83.10(7일), 쉼표 52.01(7일), 붙임줄·이음줄 9.93(5일), 피아노 운지법 3.49(3일)이었다. 코드 자리바꿈은 반환 행이 없었다. 100은 동일 비교군 전체 기간 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_58a0081b1647ce8d1595f2bafe8345a5)
- [도돌이표 가이드](https://ddirori.com/score/guides/repeat-signs/)는 공개 전 HTTP 404였고 Google에 아직 알려지지 않았다. 12/1~7 PT 대한민국 웹·이미지 검색은 각각 확정 노출 0회·클릭 0회이며 검색어 행이 없었다. 같은 날짜 KST GA4에서 가이드 조회·예제 완료·악보 이동과 가이드로 시작한 국내 Google 자연 검색의 엘리제 PDF 클릭은 반환 행이 없었다.
- 시작·끝 도돌이표와 1번·2번 괄호를 다섯 마디 예제에 적용했다. 1 → 2 → 3 → 4 → 2 → 3 → 5를 한 마디씩 넘기며, 도입을 되풀이하지 않고 시작 도돌이표가 있는 2마디로 돌아가는 동작과 두 번째 연주의 1번 괄호 건너뛰기를 보여 준다. 같은 순서는 스크립트 없이 읽을 수 있다. 엘리제를 위하여 1867년 출판본 28쪽을 발췌해 시작 도돌이표 없이 곡 처음으로 돌아가는 실제 예도 보여 준다. 기존 스타카토·레가토에서 연결하고 엘리제 첫 구절 악보와 무료 PDF로 이어진다. [Open University 반복 표기](https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-8.2) · [MusicXML 반복과 괄호](https://www.w3.org/2021/06/musicxml40/tutorial/midi-compatible-part/#repeats) · [1867년 출판본](https://commons.wikimedia.org/wiki/File:IMSLP103834-PMLP14377-F%C3%BCr_Elise,_Beethoven-WoO.059,_1867.pdf)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 144개·검사 1042개를 통과했다. 키보드와 터치에서 마디 이동·강조·초기화를 확인했다. 모의 GA4에서 `score_repeat_example_complete`와 `score_repeat_sheet_click`이 각각 1건 기록됐고, 같은 페이지에서 예제를 다시 마쳐도 완료 이벤트가 중복되지 않았다. `542be2f`의 Pages 배포는 19:32:45 KST에 성공했다. 운영 페이지·초판 발췌 이미지·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 연주 순서와 실제 PDF 다운로드를 확인했다. QA를 GA4에서 제외했고 네이버 IndexNow는 19:34:56 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48526010178)
- 12/16에 Google의 첫 크롤링과 색인을 확인한다. 12/21에는 [저장한 조회 조건](repeat-signs-guide-requests.json)으로 공개일을 뺀 12/11~17 PT의 대한민국 Google 웹 검색 확정 노출·클릭·검색어와 같은 날짜의 KST GA4 조회·예제 완료·악보 이동을 읽는다. 이 가이드로 시작한 국내 Google 자연 검색 세션의 엘리제 PDF 버튼 클릭도 확인한다. PDF 버튼 클릭은 파일 저장 완료와 구분한다. 공개 후 실제 반응은 관찰 전이다.

### 12/11 쉼표 읽기와 고향의 봄 박자 연습 공개

- 악보 속 쉼표를 검색한 사람이 한 박과 반 박의 차이를 듣고 실제 연습곡으로 이어지는지 확인한다. 네이버 데이터랩 11/11~12/9 비교의 12/3~9 반환 일자 평균 상대지수는 쉼표 72.82(7일), 붙임줄·이음줄 13.13(6일), 점음표 4.87(4일), 피아노 운지법 4.87(2일)이었다. 코드 자리바꿈의 반환 행은 없었다. 100은 동일 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_21503015980918124dcb67b62599ba0a)
- [쉼표 가이드](https://ddirori.com/score/guides/rests/)는 공개 전 HTTP 404였고 Google에 아직 알려지지 않았다. 12/2~8 PT 대한민국 웹·이미지 검색의 확정 합계는 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 같은 날짜 KST의 GA4에서 가이드 조회·예제 재생·악보 이동과 가이드로 시작한 국내 Google 자연 검색의 고향의 봄 PDF 클릭은 반환 행이 없었다.
- 4/4박자 온쉼표·2분쉼표·4분쉼표·8분쉼표의 모양과 길이를 오선으로 설명했다. 80 BPM 네 박에 솔, 한 박 쉼, 미와 반 박 쉼, 도를 넣은 합성음 예제로 차이를 듣게 했다. 스튜디오 모델의 고향의 봄 4마디에 따라 높은 레 세 박과 마지막 한 박 쉼을 두 번째 예제로 제공했다. 피아노 소리를 쉬는 박에도 박자 클릭은 유지된다. 기존 음표 길이 가이드에서 열 수 있고 고향의 봄 PDF로 이어진다. [Open University의 쉼표](https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-4.3) · [SMuFL 쉼표](https://www.w3.org/2021/03/smufl14/tables/rests.html)
- 두 WAV에서 3초 길이, 80 BPM 박의 위치, 연습 음높이와 한 박·반 박 쉼을 확인했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 148개·검사 1069개를 통과했다. 모의 GA4에서 두 예제의 `score_rest_sample_play`과 악보 이동의 `score_rest_sheet_click`을 각각 한 번씩 확인했다. `809c5ee`의 Pages 배포는 04:46:56 KST에 성공했다. 운영 가이드·WAV·쉼표 이미지·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 재생과 고향의 봄 PDF 다운로드를 확인했다. QA를 GA4에서 제외했고 네이버 IndexNow는 04:47:23 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48632067298)
- 12/17에 Google의 첫 크롤링과 색인을 확인한다. 12/22에는 [저장한 조회 조건](rests-guide-requests.json)으로 공개일을 뺀 12/12~18 PT의 대한민국 Google 웹 검색 노출·클릭·검색어와 같은 날짜 KST의 조회·재생·악보 이동을 본다. 이 가이드에서 시작한 국내 Google 자연 검색 세션의 고향의 봄 PDF 버튼 클릭도 확인한다. PDF 버튼 클릭과 파일 저장 완료를 구분한다. 공개 후 실제 반응은 관찰 전이다.

### 12/11 다카포와 달세뇨 연주 순서 가이드 공개

- 두 반복 지시의 뜻을 검색한 사람이 예제에서 돌아가는 위치를 비교하고 연습 악보까지 열어 보는지 확인한다. 네이버 데이터랩 11/11~12/9 비교의 12/3~9 반환 일자 평균 상대지수는 다카포·달세뇨 77.50(7일), 셋잇단음표 33.07(7일), 붙임줄·이음줄과 못갖춘마디가 각각 20.32(각 6일), 점음표 8.77(5일)이었다. 100은 동일 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_5e724fa14b7042a898f68907ce91175e)
- [다카포와 달세뇨 가이드](https://ddirori.com/score/guides/jump-signs/)의 공개 전 응답은 HTTP 404였고 Google에 아직 알려지지 않았다. 12/2~8 PT 대한민국 웹·이미지 검색의 확정 합계는 각각 노출 0회·클릭 0회이며 검색어 행은 없었다. 같은 기간 KST GA4에는 가이드 조회·예제 완료·악보 이동과, 가이드에서 시작한 국내 Google 자연 검색 세션의 젓가락 행진곡 PDF 클릭에 반환 행이 없었다.
- 같은 다섯 마디에서 D.C. al Fine은 1 → 2 → 3 → 4 → 5 → 1 → 2 → 3, D.S. al Fine은 1 → 2 → 3 → 4 → 5 → 2 → 3을 차례로 보여 준다. 두 예제는 첫 번째 3마디의 Fine을 지나가고 돌아온 뒤 마친다. 스크립트를 끈 상태에서도 전체 순서를 읽을 수 있다. 기존 도돌이표 가이드의 마디 이동을 재사용했다. 1877년 젓가락 행진곡 독주판 첫 페이지에 인쇄된 Fine을 발췌해 보여 주고, 해당 지점까지의 16마디 연습 악보와 무료 PDF에 연결했다. [MusicXML의 재생 표기](https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/sound/) · [SMuFL의 세뇨 기호](https://www.w3.org/2021/03/smufl14/tables/repeats.html) · [1877년 독주판](https://commons.wikimedia.org/wiki/File:The_Celebrated_Chop_Waltz_(Solo),_1877,_p.1.png)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 152개·검사 1098개를 통과했다. 두 예제의 키보드 이동과 독립 초기화, 기존 도돌이표 동작을 확인했다. GA4 모의 환경에서 D.C.와 D.S. 각각의 `score_jump_example_complete`과 악보 이동 `score_jump_sheet_click`을 확인했다. `43bd48b`의 Pages 배포는 04:52:55 KST에 성공했다. 가이드·Fine 발췌 이미지·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 두 연주 순서와 실제 젓가락 행진곡 PDF 다운로드를 확인했다. QA는 GA4에서 제외했고 네이버 IndexNow는 04:53:20 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48633256409)
- 12/17에 Google 첫 크롤링과 색인을 확인한다. 12/22에는 [저장한 조회 조건](jump-signs-guide-requests.json)으로 공개일을 뺀 12/12~18 PT 대한민국 Google 웹 검색 노출·클릭·검색어와 같은 날짜 KST GA4의 조회·예제 완료·악보 이동을 읽는다. 이 가이드에서 시작한 국내 Google 자연 검색 세션의 젓가락 행진곡 PDF 버튼 클릭도 확인한다. PDF 버튼 클릭과 실제 저장 완료는 구분한다. 공개 후 사용자 반응은 관찰 전이다.

### 12/11 셋잇단음표 박자 듣기 가이드 공개

- 셋잇단음표를 검색한 사람이 한 박의 2등분과 3등분을 비교해 듣고 연습 도구로 이동하는지 확인한다. 네이버 데이터랩 11/11~12/9 비교의 12/3~9 반환 일자 평균 상대지수는 셋잇단음표 61.90(7일), 붙임줄·이음줄과 못갖춘마디 각각 38.03(각 6일), 겹박자 27.78(6일), 점음표 16.41(5일)이었다. 100은 동일 비교군 전체 기간의 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_5f6ff1d705fbba69ba8a7eb7bf1349b9)
- [셋잇단음표 가이드](https://ddirori.com/score/guides/triplets/)의 공개 전 응답은 HTTP 404였고 Google에 아직 알려지지 않았다. 12/2~8 PT 대한민국 웹·이미지 검색의 확정 합계는 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 같은 날짜 KST GA4에서 가이드 조회·재생·연습 도구 이동과 가이드로 시작한 국내 Google 자연 검색의 오선지 PDF 클릭은 반환 행이 없었다.
- 80 BPM의 같은 네 박을 2등분·3등분해 비교하는 합성음 두 개를 제공한다. 8분음표 두 개 또는 숫자 3과 괄호로 묶은 세 음의 모양과 0.375초·0.25초의 시작 간격을 설명했다. 기존 음표 길이 가이드에서 열 수 있고, 80 BPM을 설정한 메트로놈과 인쇄용 A4 오선지로 이어진다. [Open University의 셋잇단음표](https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-3.2) · [MusicXML의 잇단음표](https://www.w3.org/2021/06/musicxml40/tutorial/notation-basics/)
- 두 WAV에서 같은 80 BPM 박 시작, 3초 길이, E4의 8회·12회 시작을 확인했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 156개·검사 1125개를 통과했다. GA4 모의 검사에서 각 예제의 `score_triplet_sample_play`와 연습 도구 링크의 `score_triplet_practice_click`을 한 번씩 확인했다. `e4bcafb`의 Pages 배포는 05:41:30 KST에 성공했다. 운영 페이지·음원·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 두 예제 재생, 메트로놈 80 BPM 및 실제 PDF 다운로드를 확인했다. QA는 GA4에서 제외했고 네이버 IndexNow는 05:41:49 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48642702557)
- 12/17에 Google 첫 크롤링과 색인을 확인한다. 12/22에는 [저장한 조회 조건](triplets-guide-requests.json)으로 공개일을 뺀 12/12~18 PT 대한민국 Google 웹 검색 확정 노출·클릭·검색어, 같은 날짜 KST GA4 조회·재생·연습 도구 이동을 읽는다. 이 가이드로 시작한 국내 Google 자연 검색 세션의 오선지 PDF 버튼 클릭도 별도 조회한다. GA4에는 예제나 도구를 분리하는 맞춤 측정기준이 없어 저장한 가이드 조회는 이벤트 이름별로 합산한다. PDF 클릭은 파일 저장 완료와 구분한다. 공개 후 사용자 반응은 관찰 전이다.

### 12/11 붙임줄과 이음줄 듣기 가이드 공개

- 붙임줄과 이음줄의 차이를 검색한 사람이 곡선과 음 높이를 대조해 듣고 오선지까지 여는지 본다. 네이버 데이터랩 11/11~12/9 비교의 12/3~9 반환 일자 평균 상대지수는 붙임줄·이음줄과 못갖춘마디 각각 61.81(각 6일), 겹박자 45.14(6일), 점음표 28.12(4일)였다. 악보 마디는 반환 일자가 없었다. 100은 동일 비교군 전체 기간의 최고값이다. 같은 수준의 검색 신호를 보인 두 후보 중 기존 스타카토·레가토 가이드에서 비교 설명을 이어갈 수 있는 주제를 골랐다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_96bfe7fdf210bdb63b0b6235fdb1da42)
- [새 가이드](https://ddirori.com/score/guides/ties-and-slurs/)의 공개 전 응답은 HTTP 404였고 Google에 아직 알려지지 않았다. 12/2~8 PT 대한민국 웹·이미지 검색의 확정 합계는 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 같은 날짜 KST GA4에서 가이드 조회·재생·연습 링크와 가이드로 시작한 국내 Google 자연 검색의 PDF 버튼 클릭은 반환 행이 없었다. 한국 App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보가 없어 미조회다. 목표는 각각 32→100회와 3→5건이다.
- 같은 두 박에서 솔을 유지하는 붙임줄, 곡선 없이 솔을 두 번 누르는 예, 솔에서 라로 이어지는 이음줄을 오선과 80 BPM 합성음으로 비교한다. 기존 스타카토·레가토 가이드에서 연결하고 인쇄용 A4 오선지 PDF를 연습에 재사용했다. [Open University의 붙임줄 설명](https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-3.5) · [MusicXML의 이음줄 예시](https://www.w3.org/2021/06/musicxml40/musicxml-reference/examples/slur-element/)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 160개·검사 1152개를 통과했다. 세 WAV는 1.5초였고 둘째 박의 음 높이와 같은 음을 다시 칠 때의 무음 구간을 검증했다. GA4 모의 검사에서 재생마다 `score_ties_slurs_sample_play`가 한 번, 오선지 링크 클릭에 `score_ties_slurs_practice_click`이 한 번 기록됐다. `0a093d0`의 Pages 배포는 05:55:22 KST에 성공했다. 운영 페이지·음원·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 재생과 실제 PDF 다운로드를 확인하고 QA를 GA4에서 제외했다. 네이버 IndexNow는 05:56:42 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48645323983)
- 12/17에 Google 첫 크롤링과 색인을 확인한다. 12/22에는 [저장한 조회 조건](ties-and-slurs-guide-requests.json)으로 공개일을 뺀 12/12~18 PT 대한민국 Google 웹 검색 확정 노출·클릭·검색어와 같은 날짜 KST GA4의 조회·재생·연습 링크 클릭을 확인한다. 이 가이드에서 시작한 국내 Google 자연 검색 세션의 PDF 버튼 클릭도 읽는다. GA4 보고서는 예제 재생을 이벤트 이름으로 합산하며 PDF 클릭과 파일 저장 완료를 구분한다. 공개 후 사용자 반응은 관찰 전이다.

### 12/11 못갖춘마디와 갖춘마디 가이드 공개

- 못갖춘마디를 검색한 사람이 실제 악보의 첫 온마디를 찾고 무료 악보를 여는지 본다. 직전 네이버 데이터랩 11/11~12/9 비교를 재사용했다. 12/3~9 중 반환된 6일 평균 상대지수는 못갖춘마디와 붙임줄·이음줄이 각각 61.81이었다. 비교군의 최고값을 100으로 삼은 상대지수다. 기존 엘리제를 위하여 악보에서 한 8분음표 길이의 못갖춘마디를 확인해 주제를 골랐다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_96bfe7fdf210bdb63b0b6235fdb1da42)
- [새 가이드](https://ddirori.com/score/guides/pickup-measure/)의 공개 전 응답은 HTTP 404였고 Google에 아직 알려지지 않았다. 12/2~8 PT 대한민국 웹·이미지 검색 확정 합계는 각각 노출 0회·클릭 0회였으며 검색어 행이 없었다. 같은 날짜 KST GA4의 가이드 조회·음원 재생·악보 이동과 가이드로 시작한 국내 Google 자연 검색 세션의 PDF 버튼 클릭은 반환 행이 없었다. App Store 노출과 최초 다운로드는 직전 점검에서 인증 정보가 없어 미조회였으며 목표는 각각 32→100회와 3→5건이다.
- 스튜디오로 조판한 엘리제를 위하여 오른손 악보의 첫 두 마디를 보여 준다. Studio 저장 모델에서 첫 마디의 16분음표 둘과 첫 온마디의 여섯 음을 읽어, 8분음표 분당 80박의 3초 예제로 만들었다. 박을 표시하는 클릭은 첫 온마디의 ‘하나’에서 더 크게 들린다. 음표 길이 가이드와 연결하고 기존 [엘리제를 위하여 악보와 PDF](https://ddirori.com/score/sheet-music/fur-elise/)를 재사용했다. [Steps to Music Theory](https://odp.library.tamu.edu/stepstomusictheory/chapter/simple-meters/)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 164개·검사 1178개를 통과했다. 합성음에서 여덟 음의 높이와 첫 온마디의 강박을 대조했다. GA4 모의 검사에서 `score_pickup_sample_play`와 `score_pickup_sheet_click`을 한 건씩 확인했다. `487f574`의 Pages 배포는 06:08:14 KST에 성공했다. 운영 페이지·악보 이미지·WAV·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 실제 재생과 PDF 다운로드를 확인했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 06:08:31 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48647821131)
- 12/17에 Google 첫 크롤링과 색인을 확인한다. 12/22에는 [저장한 조회 조건](pickup-measure-guide-requests.json)으로 배포일을 뺀 12/12~18 PT 대한민국 Google 웹 검색 노출·클릭·검색어와 같은 날짜 KST GA4의 조회·재생·악보 이동을 읽는다. 이 가이드에서 시작한 국내 Google 자연 검색 세션의 엘리제를 위하여 PDF 버튼 클릭을 확인한다. 파일 저장 완료는 별개다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/11 6/8박자 세는 법 가이드 공개

- 겹박자나 6/8박자를 검색한 사람이 강세를 비교해 듣고 캐럴 악보를 여는지 본다. 기존 네이버 데이터랩 11/11~12/9 비교에서 12/3~9 반환 일자의 평균 상대지수는 겹박자 묶음 45.14(6일), 점음표 묶음 28.12(4일)였다. 비교군 최고값을 100으로 삼은 상대지수다. 최근 이미 공개한 주제들에 이어, 실제 6/8박자 악보와 연결할 수 있는 겹박자 묶음을 선택했다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_96bfe7fdf210bdb63b0b6235fdb1da42)
- [새 가이드](https://ddirori.com/score/guides/compound-meter/)의 공개 전 응답은 HTTP 404였다. Google에 알려지지 않은 주소였으며 12/2~8 PT 대한민국 웹·이미지 검색 확정 실적은 각 노출 0회·클릭 0회이고 검색어는 반환되지 않았다. 같은 날짜 KST GA4에서 가이드 조회·예제 재생·악보 이동과 이 페이지에서 시작한 국내 Google 자연 검색 세션의 캐럴 PDF 버튼 클릭은 반환 행이 없었다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회다. 목표는 각각 32→100회와 3→5건이다.
- 같은 8분음표 여섯 칸에 6/8박자의 3+3과 3/4박자의 2+2+2를 보여 주고 강세가 다른 클릭 음원을 제공한다. 스튜디오로 조판한 ‘고요한 밤 거룩한 밤’ 첫 두 마디에서 솔·라·솔과 점4분음표 미를 보여 준다. 같은 모델을 읽어 점4분음표 분당 60회의 예제를 만들었다. 기존 셋잇단음표 가이드에서 연결하고 무료 웹 악보와 PDF를 재사용했다. [Steps to Music Theory의 겹박자 설명](https://odp.library.tamu.edu/stepstomusictheory/chapter/compound-meters/)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 168개·검사 1205개를 통과했다. 두 비교 음원의 큰 박 위치와 실제 악보 음원의 두 마디 음 높이·길이를 확인했다. GA4 모의 검사에서 세 예제의 `score_compound_meter_sample_play`를 한 번씩, 악보 링크의 `score_compound_meter_sheet_click`을 한 번 확인했다. `f0606c3`의 Pages 배포는 13:25:23 KST에 성공했다. 운영 가이드·악보 이미지·WAV·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 음원 재생과 PDF 다운로드를 확인했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 13:26:06 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48713023385)
- 12/17에 Google 첫 크롤링과 색인을 확인한다. 12/22에는 [저장한 조회 조건](compound-meter-guide-requests.json)으로 배포일을 뺀 12/12~18 PT 대한민국 Google 웹 검색 노출·클릭·검색어와 같은 날짜 KST GA4의 조회·재생·악보 이동을 확인한다. 이 가이드로 시작한 국내 Google 자연 검색 세션의 ‘고요한 밤 거룩한 밤’ PDF 버튼 클릭도 읽는다. 파일 저장 완료와 공개 후 실제 사용자 반응은 별도 관찰 항목이다.

### 12/11 점음표 박자 세는 법 가이드 공개

- 점음표·점2분음표·점4분음표를 검색한 사람이 길이 차이를 이해하고 ‘고향의 봄’ 악보를 여는지 본다. 네이버 데이터랩 11/11~12/9 비교에서 12/3~9 반환 일자의 평균 상대지수는 점음표 묶음 28.12(4일)였다. 비교군의 최고값을 100으로 삼은 상대지수다. 공개한 다른 주제에 이어 기존 스튜디오 악보에서 실제 점음표를 짚어 줄 수 있는 이 주제를 선택했다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_96bfe7fdf210bdb63b0b6235fdb1da42)
- [새 가이드](https://ddirori.com/score/guides/dotted-notes/)의 공개 전 응답은 HTTP 404였고 Google에 아직 알려지지 않았다. 12/2~8 PT 대한민국 웹·이미지 검색 확정 실적은 각 노출 0회·클릭 0회였으며 검색어가 반환되지 않았다. 같은 날짜 KST GA4에서 가이드 조회·재생·악보 이동과 이 가이드에서 시작한 국내 Google 자연 검색 세션의 PDF 버튼 클릭은 반환 행이 없었다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회다. 목표는 각각 32→100회와 3→5건이다.
- 4/4박자의 점2분·점4분·점8분음표 길이를 표로 설명했다. 스튜디오로 조판한 ‘고향의 봄’ 4마디에서 점2분음표 레′와 4분쉼표를 보여 준다. 기존 쉼표 예제의 세 박짜리 레′와 같은 템포·같은 음 높이의 두 박짜리 예제를 만든 뒤 비교 재생을 제공했다. 음표 길이 가이드에서 새 안내로 연결했고 기존 ‘고향의 봄’ 악보와 무료 PDF를 재사용했다. [Open University의 점음표 설명](https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-3.5)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1232개를 통과했다. 두 WAV의 D5와 세 번째 박의 음 유무를 확인했다. GA4 모의 검사에서 두 재생의 `score_dotted_notes_sample_play`와 악보 링크의 `score_dotted_notes_sheet_click`을 각각 한 번 확인했다. `ef84273`의 Pages 배포는 13:31:02 KST에 성공했다. 운영 가이드·악보 이미지·WAV·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 재생과 PDF 다운로드를 확인했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 13:31:28 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48713752300)
- 12/17에 Google 첫 크롤링과 색인을 확인한다. 12/22에는 [저장한 조회 조건](dotted-notes-guide-requests.json)으로 공개일을 뺀 12/12~18 PT 대한민국 Google 웹 검색 확정 노출·클릭·검색어, 같은 날짜 KST GA4의 조회·재생·악보 이동을 읽는다. 가이드로 시작한 국내 Google 자연 검색 세션의 ‘고향의 봄’ PDF 버튼 클릭도 확인한다. PDF 클릭은 파일 저장 완료와 구분하며 공개 후 사용자 반응은 관찰 전이다.

### 12/11 징글벨 후렴 계이름 공개

- 계이름을 찾는 사람이 기존 징글벨 악보에서 후렴을 읽고 PDF를 여는지 본다. 11/11~12/9 네이버 데이터랩 비교의 12/3~9 반환 일자 평균 상대지수는 징글벨 77.83(7일), 나비야 49.70(7일), 작은별 26.93(7일), 고요한 밤 25.00(6일), 아리랑 10.57(7일)이었다. 비교군의 전체 기간 최고값을 100으로 삼았다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_3d8e7cac30a4f22114e8be16fc4d60bf)
- 12/2~8 PT 대한민국 Google 웹 검색 확정 실적에서 [징글벨](https://ddirori.com/score/sheet-music/jingle-bells/)은 노출 3회·클릭 0회였다. ‘징글벨 쉬운 악보 계이름’, ‘징글벨 악보 계이름’, ‘징글벨 피아노 쉬운 악보’가 각각 한 번 노출됐다. 이미지 검색은 노출·클릭 0회였다. URL은 색인됐고 Google 대표 URL이 일치했으며 마지막 크롤링은 11/30 16:44:47 KST였다. 같은 날짜 KST에서 GA4는 국내 `google / organic` 조회 1회·1세션을 반환했고, 계이름 링크·PDF·스토어 클릭은 반환 행이 없었다. 검색 실적과 GA4는 날짜 기준과 집계 범위가 다르다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회이며 목표는 각각 32→100회와 3→5건이다.
- 첫 화면에 ‘후렴 계이름 보기’를 추가했다. 기존 띠로리 스튜디오 저장 모델에서 17~32마디를 읽어 마디 번호가 있는 한글 계이름 목록을 표시한다. 첫 ‘미·미·미’부터 마지막 ‘도’까지 악보를 보며 찾을 수 있다. 32마디 전체 스튜디오 악보와 무료 PDF를 재사용했다. 사이트맵에서 이 URL의 수정일을 12/11로 갱신했다. [Google의 사이트맵 수정일 안내](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1235개를 통과했다. 모의 GA4에서 징글벨 `score_sheet_note_names_click`, `score_pdf_download_click`, `score_store_click`을 각각 한 건씩 확인했다. `2fd2458`의 Pages 배포는 13:36:37 KST에 성공했다. 운영 HTML·스튜디오 모델·이미지·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 16마디 바로가기와 실제 PDF를 확인했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 13:36:58 KST에 변경 URL을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48714468282)
- 12/17에 Google이 갱신 후 다시 크롤링했는지 확인한다. 12/27에는 [저장한 조회 조건](jingle-bells-chorus-requests.json)으로 12/2~8과 12/16~22의 같은 요일 구간을 대조한다. Search Console은 PT 대한민국 웹 검색 노출·클릭·검색어를, GA4는 KST 국가·QA 필터로 조회·계이름 바로가기·PDF 버튼 클릭을 읽는다. 크리스마스에 가까운 날짜의 수요와 재크롤링을 함께 본다. 소표본에서는 건수와 방향만 해석하며 공개 후 반응은 관찰 전이다.

### 12/11 나비야 16마디 계이름 공개

- ‘나비야 악보 계이름’을 검색한 사람이 기존 나비야 페이지에서 계이름을 읽고 PDF를 여는지 본다. 직전 네이버 데이터랩 11/11~12/9 비교에서 12/3~9의 평균 상대지수는 나비야 49.70(7일)으로 징글벨 77.83(7일)에 이어 두 번째였다. 비교군 전체 기간의 최고값을 100으로 삼은 상대지수다. 먼저 반영한 징글벨에 이어, ‘악보 계이름’ 검색어가 실제로 잡힌 나비야를 골랐다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_3d8e7cac30a4f22114e8be16fc4d60bf)
- [나비야 대표 주소](https://ddirori.com/score/sheet-music/nabiya/)는 변경 전 HTTP 200이었고 Google에 색인됐다. Google 대표 URL이 일치하며 마지막 크롤링은 11/30 16:16:54 KST였다. 12/2~8 PT 대한민국 웹 검색 확정 실적은 노출 2회·클릭 0회였다. ‘나비야 악보 계이름’과 ‘나비야 피아노’가 각각 한 번 노출됐다. 이미지 검색은 노출·클릭 0회였다. 같은 날짜 KST GA4에서 국내 조회·계이름 이동·PDF 버튼 클릭·스토어 이동은 반환 행이 없었다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회다. 목표는 각각 32→100회와 3→5건이다.
- 첫 화면에 ‘계이름 16마디 보기’를 추가하고, Studio 모델의 첫 솔·미·미부터 마지막 도까지 마디별로 표시했다. 8마디의 ‘도 쉼’과 초보 오른손 연습 설명을 넣었다. 16마디의 Studio 모델과 MusicXML에서 음 49개와 쉼표 한 개를 대조했다. 기존 Studio 웹 악보와 무료 PDF를 재사용하고 사이트맵의 해당 URL 수정일을 12/11로 갱신했다. [기존 조판 MusicXML](scores/nabiya.musicxml) · [Google 사이트맵 수정일 안내](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1238개를 통과했다. 모의 GA4에서 나비야 `score_sheet_note_names_click`, `score_pdf_download_click`, `score_store_click`을 한 건씩 확인했다. `724a78b`의 Pages 배포는 13:40:16 KST에 성공했다. 운영 HTML·Studio 모델·이미지·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 16마디 바로가기와 실제 PDF 다운로드를 확인했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 13:40:32 KST에 변경 URL을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48714891202)
- 12/17에 Google이 변경 후 재크롤링했는지 확인한다. 12/27에는 [저장한 조회 조건](nabiya-note-names-requests.json)으로 12/2~8과 12/16~22의 같은 요일 구간을 비교한다. Search Console에서 PT 대한민국 웹 검색 노출·클릭·검색어를, GA4에서 KST 국내 조회·계이름 바로가기·PDF 버튼 클릭을 읽는다. 소표본에서는 건수와 방향을 기록하고, PDF 버튼 클릭은 파일 저장 완료와 구분한다. 공개 후 사용자 반응은 관찰 전이다.

### 12/11 작은별 12마디 계이름 공개

- ‘작은별 악보 계이름’을 검색한 사람이 전곡 계이름을 읽고 무료 PDF를 여는지 본다. 네이버 데이터랩 11/11~12/9 비교의 12/3~9 평균 상대지수는 작은별 26.93(7일)로 같은 비교군의 징글벨 77.83과 나비야 49.70에 이어 세 번째였다. 두 곡을 먼저 개선한 뒤, Google에 실제로 계이름 검색어가 잡힌 작은별을 골랐다. 비교군의 전체 기간 최고값을 100으로 삼은 상대지수다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_3d8e7cac30a4f22114e8be16fc4d60bf)
- [작은별 대표 주소](https://ddirori.com/score/sheet-music/twinkle-twinkle/)는 변경 전 HTTP 200이었고 Google에 색인됐다. Google 대표 주소가 일치하며 마지막 크롤링은 12/4 05:28:07 KST였다. 12/2~8 PT 대한민국 웹 검색 확정 실적은 ‘작은별 악보 계이름’ 노출 1회·클릭 0회였고 이미지 검색은 노출·클릭 0회였다. 같은 날짜 KST의 GA4 국내 조회·계이름 이동·PDF 버튼 클릭·스토어 이동은 반환 행이 없었다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회다. 목표는 각각 32→100회와 3→5건이다.
- 첫 화면에 ‘계이름 12마디 보기’를 추가하고 기존 본문의 첫 두 마디 설명을 12마디 계이름으로 넓혔다. Studio 모델과 MusicXML의 음 42개, 1~4마디가 9~12마디에 되풀이되는 음과 길이를 확인했다. 기존 Studio 악보와 무료 PDF를 재사용했고, 사이트맵의 해당 URL 수정일을 12/11로 갱신했다. [기존 조판 MusicXML](scores/twinkle-twinkle.musicxml) · [Google 사이트맵 수정일 안내](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1241개를 통과했다. 기존 악보에서 저장 키와 URL 이름이 다른 경우도 브라우저 테스트의 데이터 조회에 반영했다. 작은별의 `score_sheet_note_names_click`, `score_pdf_download_click`, `score_store_click`을 GA4 모의 환경에서 한 건씩 확인했다. `2557330`의 Pages 배포는 13:47:51 KST에 성공했다. 운영 HTML·Studio 모델·이미지·PDF·사이트맵은 HTTP 200이고 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 12마디 바로가기와 실제 PDF 다운로드를 검증했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 13:48:06 KST에 변경 URL을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48715849456)
- 12/17에 Google이 갱신 후 다시 크롤링했는지 확인한다. 12/27에는 [저장한 조회 조건](twinkle-note-names-requests.json)으로 같은 요일인 12/2~8과 12/16~22를 대조한다. Search Console은 PT 대한민국 웹 검색 노출·클릭·검색어를, GA4는 KST 국내 조회·계이름 바로가기·PDF 버튼 클릭을 읽는다. 소표본에서는 건수와 방향을 기록하며 PDF 클릭과 파일 저장 완료를 구분한다. 공개 후 사용자 반응은 관찰 전이다.

### 12/11 아리랑 후렴과 한 절의 계이름 공개

- ‘아리랑 계이름 악보’를 검색한 사람이 본조아리랑의 한글 계이름과 무료 PDF를 찾는지 본다. 기존 네이버 데이터랩 11/11~12/9 비교에서 아리랑 계이름 묶음의 12/3~9 평균 상대지수는 10.57(7일)이었다. 비교군의 전체 기간 최고값을 100으로 삼은 상대지수다. 계이름 검색의 실제 노출이 확인된 곡을 이어서 보강하기로 했다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_3d8e7cac30a4f22114e8be16fc4d60bf)
- [아리랑 대표 주소](https://ddirori.com/score/sheet-music/arirang/)는 변경 전 HTTP 200이었고 Google에 색인됐다. 마지막 크롤링은 12/3 13:57:34 KST였고 Google 대표 주소가 일치했다. 첫 공개 다음 날부터인 12/3~8 PT 한국 웹 검색 확정 실적은 노출 3회·클릭 0회였다. ‘아리랑 계이름 악보’가 2회, ‘아리랑 쉬운 악보’가 1회 노출됐다. 이미지 검색은 노출·클릭 0회였다. 같은 날짜 KST GA4에서 국내 조회·계이름 이동·PDF 버튼 클릭·스토어 이동은 반환 행이 없었다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회이며 목표는 각각 32→100회와 3→5건이다.
- 첫 화면에 ‘계이름 16마디 보기’를 추가했다. 후렴 1~8마디와 한 절 9~16마디를 기존 스튜디오 모델에서 읽어 마디별로 표시한다. Studio 모델과 MusicXML의 음 68개의 계이름·높이·길이를 대조했다. 1마디 솔 G4와 9마디 솔′ G5의 한 옥타브 차이와 8·16마디의 세 박을 안내한다. 기존 Studio 악보와 무료 PDF를 재사용하고 사이트맵 수정일을 12/11로 갱신했다. [조판 MusicXML](scores/arirang.musicxml) · [국립민속박물관의 아리랑 자료](https://folkency.nfm.go.kr/topic/detail/6290)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1244개를 통과했다. GA4 모의 환경에서 아리랑 `score_sheet_note_names_click`, `score_pdf_download_click`, `score_store_click`을 각각 한 건 확인했다. `af7b6f1`의 Pages 배포는 13:51:46 KST에 성공했다. 운영 HTML·Studio 모델·이미지·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 16마디 바로가기와 PDF 다운로드를 확인했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 13:52:02 KST에 변경 URL을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48716293042)
- 12/17에 Google 재크롤링을 확인한다. 12/27에는 [저장한 조회 조건](arirang-note-names-requests.json)으로 같은 요일인 12/3~8과 12/17~22를 비교한다. PT 대한민국 Google 웹 검색 노출·클릭·검색어와 KST GA4 조회·계이름 이동·PDF 버튼 클릭을 읽는다. 소표본에서는 건수와 방향을 기록한다. PDF 버튼 클릭은 파일 저장 완료와 구분하며 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/11 고요한 밤 거룩한 밤 12마디 계이름 공개

- ‘고요한 밤 거룩한 밤 계이름’을 검색한 사람이 기존 캐럴 악보에서 전체 계이름을 읽고 무료 PDF를 여는지 본다. 네이버 데이터랩 11/11~12/9 비교에서 12/3~9 중 반환된 6일의 고요한 밤 계이름 묶음 평균 상대지수는 25.00이었다. 비교군 전체 기간의 최고값을 100으로 삼은 지수다. 지난 6/8박자 가이드와 직접 이어지고 계이름 검색 신호가 있는 캐럴을 골랐다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_3d8e7cac30a4f22114e8be16fc4d60bf)
- 이전 URL 검사에서 ‘발견됨 - 현재 색인이 생성되지 않음’이었고 이번 검사에서는 ‘Google에는 아직 알려지지 않은 URL입니다’가 반환됐다. 두 검사에서 색인 및 마지막 크롤링 시각은 확인되지 않았다. [운영 대표 주소](https://ddirori.com/score/sheet-music/silent-night/)는 HTTP 200, 자체 대표 URL과 `index,follow`를 반환했고 robots.txt의 크롤링 허용 및 사이트맵 등재를 확인했다. 12/2~8 PT 대한민국 Google 웹·이미지 확정 실적은 각각 노출·클릭 0회였고 검색어 행은 없었다. 같은 날짜 KST GA4 조회·계이름 이동·PDF 버튼 클릭·스토어 이동은 반환 행이 없었다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회다. 목표는 각각 32→100회와 3→5건이다. [Search Console 색인 상태 설명](https://support.google.com/webmasters/answer/7440203?hl=ko)
- 첫 화면에 ‘계이름 12마디 보기’를 추가했다. 기존 Studio 악보의 첫 솔·라·솔·미부터 마지막 ‘도 도 쉼’까지 표시하고 1~2마디의 6/8박자와 마지막 8분쉼표를 설명했다. MusicXML과 Studio의 12마디 음 47개·쉼표 한 개를 대조했다. 기존 [6/8박자 듣기 가이드](https://ddirori.com/score/guides/compound-meter/)와 악보·무료 PDF 동선을 사용하고, 사이트맵의 해당 URL 수정일을 12/11로 갱신했다. [기존 조판 MusicXML](scores/silent-night.musicxml)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1247개를 통과했다. GA4 모의 환경에서 `score_sheet_note_names_click`, `score_pdf_download_click`, `score_store_click`을 각각 한 건 확인했다. `a5d46fb`의 Pages 배포는 13:58:22 KST에 성공했다. 운영 HTML·Studio 모델·이미지·PDF·사이트맵이 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 계이름 이동과 실제 PDF 다운로드를 확인했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 13:58:42 KST에 변경 URL을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48717125583)
- 12/17에 Google의 크롤링·색인과 사이트맵 읽기 시각을 확인한다. 12/27에는 [저장한 조회 조건](silent-night-note-names-requests.json)으로 12/2~8과 12/16~22의 같은 요일 구간에서 한국 Google 웹 검색 노출·클릭·검색어 및 GA4 조회·계이름 바로가기·PDF 버튼 클릭을 비교한다. 그때까지 색인이 확인되지 않으면 해당 주소의 검색 효과는 판단 보류로 기록한다. 크리스마스 수요와 소표본을 고려하고 PDF 버튼 클릭은 실제 파일 저장과 구분한다.

### 12/11 생일 축하합니다 9마디 계이름 공개

- 계이름을 검색한 사람이 첫 솔 두 음부터 전곡을 읽고 무료 PDF를 여는지 본다. 네이버 데이터랩 11/11~12/9 비교에서 12/3~9 반환 일자 평균 상대지수는 생일 축하 50.00(7일), 젓가락 행진곡 25.95(7일), 캐논 18.33(1일), 기쁘다 구주 오셨네 16.94(6일), 엘리제를 위하여 11.11(6일)이었다. 비교군 전체 기간 최고값을 100으로 삼은 지수다. 가장 높은 묶음에서 실제 Google 계이름 검색도 확인돼 이 곡을 골랐다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_7b1e8d5d6c914f61ad09d7629aa477ba)
- [기존 악보](https://ddirori.com/score/sheet-music/happy-birthday/)는 변경 전 HTTP 200이었고 Google에 색인됐다. Google과 선언 대표 주소가 일치했고 마지막 크롤링은 12/8 13:49:59 KST였다. 첫 공개 다음 날인 12/8 PT 대한민국 웹 검색 확정 데이터는 ‘생일 축하합니다 피아노 악보 계이름’ 노출 1회·클릭 0회였다. 이미지 검색은 노출·클릭 0회였다. 같은 날짜 KST GA4에서 조회·계이름 바로가기·PDF 버튼 클릭·스토어 이동 행은 반환되지 않았다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회다. 목표는 각각 32→100회와 3→5건이다.
- 첫 화면에 ‘계이름 9마디 보기’를 추가했다. Studio와 MusicXML의 25개 음을 연주 순서로 확인했다. 첫 한 박의 솔 두 음, 6마디의 솔′과 마지막 두 박의 도′를 안내한다. 기존 Studio 뷰어와 무료 PDF를 재사용했고 사이트맵 수정일을 12/11로 갱신했다. [조판 MusicXML](scores/happy-birthday.musicxml) · [1922년 악보 자료](https://commons.wikimedia.org/wiki/File:The_Everyday_Song_Book,_page_20.jpg)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1249개를 통과했다. 기존 뷰어 테스트와 새 계이름 테스트의 변수 이름 충돌을 수정한 뒤 재실행했다. GA4 모의 환경에서 `score_sheet_note_names_click`, `score_pdf_download_click`, `score_store_click`을 한 건씩 확인했다. `56ea522`의 Pages 배포는 14:02:43 KST에 성공했다. 운영 HTML·Studio 악보·이미지·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 바로가기와 실제 PDF 다운로드를 확인했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 14:02:56 KST에 변경 URL을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48717642893)
- 12/17에 Google 재크롤링을 확인한다. 12/22에는 [저장한 조회 조건](birthday-note-names-requests.json)으로 최초 배포일과 이번 변경일을 뺀 같은 요일 구간 12/8~10과 12/15~17을 비교한다. PT 대한민국 Google 확정 웹 노출·클릭·검색어와 KST GA4 조회·계이름 이동·PDF 버튼 클릭을 읽는다. 같은 날짜의 처리 완료 여부와 소표본을 고려하며 공개 후 반응은 관찰 전이다.

### 12/11 젓가락 행진곡 첫 16마디 두 손 계이름 공개

- 젓가락 행진곡의 계이름을 검색한 사람이 동시에 누르는 음을 읽고 무료 PDF를 여는지 본다. 기존 네이버 데이터랩 11/11~12/9 비교에서 12/3~9 반환 일자 평균 상대지수는 젓가락 행진곡 25.95(7일)로 생일 축하 계이름 50.00(7일)에 이어 두 번째였다. 비교군 전체 기간 최고값을 100으로 삼은 지수다. 이미 조판한 두 손 악보에서 실제 음 쌍을 제공할 수 있어 선택했다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_7b1e8d5d6c914f61ad09d7629aa477ba)
- [젓가락 행진곡 대표 주소](https://ddirori.com/score/sheet-music/chopsticks/)는 변경 전 HTTP 200이었고, Google에 색인됐다. Google 대표 주소가 일치했고 마지막 크롤링은 12/8 14:00:12 KST였다. 최초 공개 다음 날 12/9의 PT 대한민국 웹·이미지 실적 요청에는 합계와 검색어 행이 반환되지 않았다. 같은 날짜 KST GA4의 국내 조회·계이름 이동·PDF 버튼 클릭·스토어 이동도 행이 반환되지 않았다. 조회 가능한 확정 날짜는 후속 점검에서 다시 확인한다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회다. 목표는 각각 32→100회와 3→5건이다.
- 첫 화면에 ‘계이름 16마디 보기’를 넣었다. 기존 Studio 모델의 `파·솔` 같은 가운데점은 한 박에 동시에 누르는 두 음이라는 점을 안내한다. 16마디의 각 세 박, 동시음 44쌍·단음 3개·쉼표 한 개와 마지막 ‘도 쉼 도′·미′’를 MusicXML과 대조했다. 기존 뷰어·PDF를 재사용하고 사이트맵의 수정일을 12/11로 갱신했다. [조판 MusicXML](scores/chopsticks.musicxml) · [MusicXML 동시음 표기](https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/chord/)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1251개를 통과했다. 모의 GA4에서 `score_sheet_note_names_click`, `score_pdf_download_click`, `score_store_click`을 각각 한 건 확인했다. `ae7d6ea`의 Pages 배포는 14:18:36 KST에 성공했다. 운영 HTML·Studio 모델·이미지·PDF·사이트맵이 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 계이름 바로가기와 실제 PDF 다운로드를 검증했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 14:18:52 KST에 변경 URL을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48719640330)
- 12/17에 Google 재크롤링을 확인한다. 12/22에는 [저장한 조회 조건](chopsticks-note-pairs-requests.json)으로 같은 요일인 12/9~10과 12/16~17의 한국 Google 웹 검색 노출·클릭·검색어와 KST GA4 조회·계이름 이동·PDF 버튼 클릭을 비교한다. 표본이 적으면 건수와 방향을 보고, 미반환과 명시적으로 보고된 0건은 각각 기록한다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/11 기쁘다 구주 오셨네 19마디 계이름 공개

- 계이름을 검색한 사람이 높은 도에서 내려오는 캐럴 선율을 읽고 무료 PDF를 여는지 본다. 네이버 데이터랩 11/11~12/9 비교의 12/3~9 반환 일자 평균 상대지수는 기쁘다 구주 오셨네 16.94(6일), 엘리제를 위하여 11.11(6일)이었다. 두 후보 모두 12/8 PT 한국 Google 웹 검색에 노출 0회였고 색인은 확인됐다. 상대지수가 더 높고 크리스마스까지 시기상 필요한 곡을 이번에 골랐다. 지수의 100은 전체 비교군 기간 최고값이다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_7b1e8d5d6c914f61ad09d7629aa477ba)
- [운영 대표 주소](https://ddirori.com/score/sheet-music/joy-to-the-world/)는 HTTP 200을 반환했다. Google 대표 주소는 일치했고 마지막 크롤링은 12/8 14:30:17 KST였다. 최초 공개 다음 날인 12/8 PT 대한민국 웹·이미지 확정 실적은 각각 노출 0회·클릭 0회였고 검색어 행은 없었다. 같은 날짜 KST GA4 조회·계이름 이동·PDF 버튼 클릭·스토어 이동은 반환 행이 없었다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회다. 목표는 각각 32→100회와 3→5건이다.
- 첫 화면에 ‘계이름 19마디 보기’를 추가했다. Studio 모델과 MusicXML에서 계이름과 음 높이·길이 57개를 대조했다. 도′에서 도까지 내려오는 첫 구절과 1마디 둘째 박의 점8분음표 시 및 16분음표 라를 설명했다. 기존 Studio 악보와 무료 PDF를 재사용하고 사이트맵에서 해당 URL의 수정일을 12/11로 갱신했다. [조판 MusicXML](scores/joy-to-the-world.musicxml)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1253개를 통과했다. GA4 모의 환경에서 `score_sheet_note_names_click`, `score_pdf_download_click`, `score_store_click`을 한 건씩 확인했다. `69d96c2`의 Pages 배포는 14:23:36 KST에 성공했다. 운영 HTML·Studio 모델·이미지·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 바로가기 및 실제 PDF 다운로드를 확인했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 14:23:59 KST에 변경 URL을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48720275066)
- 12/17에 Google 재크롤링을 확인한다. 12/22에는 [저장한 조회 조건](joy-to-the-world-note-names-requests.json)으로 같은 요일인 12/8~10과 12/15~17의 한국 Google 확정 웹 검색 노출·클릭·검색어 및 KST GA4 조회·계이름 이동·PDF 버튼 클릭을 비교한다. 달라진 크리스마스 수요와 표본의 크기를 고려한다. PDF 버튼 클릭은 실제 파일 저장 완료와 구분하고 공개 후 반응은 관찰 전으로 둔다.

### 12/11 엘리제를 위하여 첫 구절 9마디 계이름 공개

- 엘리제를 위하여 계이름을 검색한 사람이 첫 구절을 읽고 무료 PDF를 여는지 확인한다. 기존 네이버 데이터랩 11/11~12/9 비교의 12/3~9 중 반환된 6일 평균 상대지수는 11.11이었다. 비교군 전체 기간 최고값을 100으로 삼은 지수다. 공개된 실제 악보에 샵과 제자리표가 함께 있어, 계이름을 찾는 사람이 어느 건반을 눌러야 하는지 답할 수 있어 골랐다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_7b1e8d5d6c914f61ad09d7629aa477ba)
- [대표 주소](https://ddirori.com/score/sheet-music/fur-elise/)는 변경 전에도 HTTP 200을 반환했다. Google 색인 및 대표 주소 일치를 확인했다. 마지막 크롤링은 12/8 13:09:23 KST였다. 최초 공개 다음 날인 12/8 PT 대한민국 Google 웹·이미지 검색 확정 실적은 각 노출 0회·클릭 0회였고 검색어 행이 없었다. 같은 날짜의 KST GA4 조회·계이름 링크·PDF 버튼 클릭·스토어 이동은 반환 행이 없었다. App Store 노출·최초 다운로드는 Sales and Reports 인증 정보 미설정으로 미조회다. 목표는 각각 32→100회와 3→5건이다.
- 첫 화면에 ‘계이름 9마디 보기’를 추가했다. 기존 Studio 오른손 악보의 첫 미′·레♯′부터 마지막 라까지 표시했다. MusicXML과 Studio에서 음 35개와 16분쉼표 5개, 목록의 2·6번째 마디에 있는 두 레′ 제자리표를 대조했다. 1867년판 첫 구절의 Studio 악보와 무료 PDF를 재사용했고, 해당 URL 사이트맵 수정일을 12/11로 갱신했다. [조판 MusicXML](scores/fur-elise.musicxml) · [1867년판](https://commons.wikimedia.org/wiki/File:IMSLP103834-PMLP14377-F%C3%BCr_Elise,_Beethoven-WoO.059,_1867.pdf)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1255개를 통과했다. GA4 모의 환경에서 `score_sheet_note_names_click`, `score_pdf_download_click`, `score_store_click`을 각각 한 건 확인했다. `83d0718`의 Pages 배포는 15:07:17 KST에 성공했다. 운영 HTML·Studio 모델·이미지·PDF·사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 바로가기와 실제 PDF 다운로드를 확인했고 QA는 GA4에서 제외했다. 네이버 IndexNow는 15:07:34 KST에 변경 URL을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48725731715)
- 12/17에 Google 재크롤링을 확인한다. 12/22에는 [저장한 조회 조건](fur-elise-note-names-requests.json)으로 같은 요일의 12/8~10과 12/15~17을 비교한다. PT 대한민국 Google 웹 검색 확정 노출·클릭·검색어와 KST GA4 조회·계이름 이동·PDF 버튼 클릭을 읽는다. PDF 클릭은 실제 파일 저장 완료와 구분하고 소표본에서는 건수와 방향을 기록한다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/11 천사들의 노래가 첫 절과 글로리아 후렴 계이름 공개

- ‘천사들의 노래가 악보’ 검색으로 들어온 사람이 첫 절과 글로리아 후렴의 시작을 찾아 계이름을 읽고 PDF도 여는지 확인한다. 네이버 데이터랩 11/11~12/9 비교에서 12/3~9의 ‘천사들의 노래가 악보’ 묶음은 7일 평균 상대지수 49.54였다. 비교 기간과 검색어 묶음 전체의 최고값을 100으로 환산한 값이다. ‘천사들의 노래가 계이름’과 ‘글로리아 캐럴 악보’는 같은 7일에 반환된 값이 없었다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_6728554ab58903a5b203a5618d8664d2)
- 공개 다음 날인 12/8 PT 대한민국 Google 웹·이미지 검색 확정 실적은 각각 노출 0회, 클릭 0회였고 검색어 행은 없었다. Google 색인과 대표 주소 일치를 확인했고 마지막 크롤링은 12/8 16:10:26 KST였다. 12/8 KST GA4의 페이지 조회, 계이름 이동, PDF 버튼, 스토어 클릭은 반환 행이 없었다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 목표는 각각 32→100회와 3→5건이다. [곡 페이지](https://ddirori.com/score/sheet-music/angels-we-have-heard-on-high/)
- 첫 화면의 ‘계이름 16마디 보기’로 1~8마디 첫 절과 9마디에서 시작하는 후렴을 읽을 수 있게 했다. 9마디 첫 다섯 음은 솔·라·솔·파·미다. 15마디 도를 한 번 눌러 16마디 처음 두 박까지 총 여섯 박 유지하고 두 박 쉰다. Studio 모델과 MusicXML의 16마디, 새로 치는 음 53개, 붙임줄로 이어진 음과 쉼표를 대조했다. 기존 Studio 악보와 무료 PDF를 쓰고 이 페이지의 사이트맵 수정일을 12/11로 갱신했다. [조판 MusicXML](scores/angels-we-have-heard-on-high.musicxml) · [1891년판 도판 10](https://hymnologyarchive.squarespace.com/angels-we-have-heard-on-high)
- 스테이징과 운영 정적 검사 및 Chromium 레이아웃 172개·검사 1257개를 통과했다. GA4 모의 환경에서 계이름 바로가기, PDF 버튼, 스토어 이동 이벤트를 각각 한 건 확인했다. Pages 배포 커밋은 `c050b20`이고 15:13:29 KST에 완료됐다. 운영 HTML·Studio 모델·이미지·PDF·사이트맵은 HTTP 200이고 빌드와 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 바로가기와 PDF 다운로드를 확인했고 운영 브라우저 검증은 기존 QA 제외 경로에서 수행했다. IndexNow는 15:13:57 KST에 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48726556025)
- 12/17에 변경본을 Google이 다시 크롤링했는지 확인한다. 12/22에는 [저장한 조회 조건](angels-note-names-requests.json)으로 같은 요일인 12/8~10과 12/15~17을 비교한다. PT 대한민국 Google 웹 검색 확정 노출·클릭·검색어와 KST GA4 페이지 조회·계이름 링크 클릭·PDF 버튼 클릭을 읽는다. PDF 버튼 클릭과 실제 파일 저장은 따로 해석한다. 재크롤링이 비교 구간 뒤라면 검색 효과 판단을 보류한다. 공개 후 사용자 반응은 관찰 전이다.

### 12/11 무료 피아노 악보 목록에서 곡별 계이름 바로 열기

- 쉬운 피아노 악보를 찾은 방문자가 곡 목록에서 악보, 한글 계이름, 무료 PDF 중 필요한 항목을 골라 열 수 있게 한다. 11/11~12/9 네이버 데이터랩 비교에서 12/3~9 일간 평균 상대지수는 쉬운 피아노 악보 60.04, 무료 피아노 악보 30.85, 피아노 계이름 악보 7.73이었다. 세 묶음 모두 7일 값이 반환됐다. 100은 전체 비교 기간과 검색어 묶음의 최고값이다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_ace1fcef4cba967de0821f9a77ae83ce)
- 12/2~8 PT 대한민국 Google 웹 검색 확정 실적은 목록의 노출 7회·클릭 1회였다. 반환된 클릭 검색어는 ‘피아노악보 pdf’였고 이미지 검색은 노출·클릭 각 0회였다. Google 색인과 대표 주소 일치를 확인했다. 마지막 크롤링은 11/30 01:26:32 KST였다. 같은 날짜 범위의 KST GA4는 목록에 Google 자연 검색 조회 2회·2세션을 반환했다. PDF 버튼 클릭 행은 없었고 비교 기준 기간인 12/8~10 KST는 모든 이벤트 행이 미반환이었다. 새 목록 계이름 이벤트는 변경 전에 해당 위치에서 수집되지 않았다. App Store는 Sales and Reports 인증 미설정으로 미조회다. 기존 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.
- 계이름이 공개된 12개 곡에 바로가기를 추가했다. 징글벨은 ‘후렴 계이름 보기’로 표시하고, 제목은 각 악보로, 기존 13개 PDF 버튼은 각 파일로 연결한다. 계이름 링크에는 기존 `score_sheet_note_names_click`과 `location=catalog_notes`를 적용했다. 목록의 한국어 검색 설명과 사이트맵 수정일을 갱신했다. [운영 목록](https://ddirori.com/score/sheet-music/)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1260개를 통과했다. GA4 모의 환경에서 목록 PDF 버튼과 계이름 링크가 서로 다른 이벤트를 한 건씩 보냈다. Pages 커밋 `d43c07e`가 21:25:16 KST에 배포됐다. 운영 목록·CSS·사이트맵·13개 PDF를 빌드와 대조했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 징글벨 후렴 이동과 작은별 PDF 다운로드를 확인했고 QA를 제외했다. 네이버 IndexNow의 첫 요청은 HTTP 422였다. 확인 파일을 상위 /score/에도 배치한 `69e855c`를 배포한 뒤 21:27:00 KST에 변경 목록 URL을 접수했다(HTTP 200). [목록 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48782092373) · [확인 파일 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48782345036) · [네이버 갱신 요청 규격](https://searchadvisor.naver.com/guide/indexnow-request)
- 12/17에 목록의 Google 재크롤링을 확인한다. 12/22에는 [저장한 조회 조건](catalog-note-links-requests.json)으로 12/8~10과 12/15~17의 동일 요일 구간을 비교한다. Google 웹 검색 확정 노출·클릭은 PT로, 대한민국 운영 GA4의 목록 조회·계이름 링크·PDF 버튼은 KST로 조회한다. GA4는 페이지 경로와 이벤트 이름으로 목록 클릭을 확인한다. 계이름 링크는 배포 이후 이용 건수를 보며 PDF 버튼 클릭은 파일 저장과 따로 해석한다. 미반환과 보고된 0을 구분하고 Google 재크롤링이 비교 구간 뒤라면 검색 효과 판단을 보류한다. 공개 후 이용자 반응은 관찰 전이다.

### 12/11 피아노 건반 계이름 A4 건반표 공개

- ‘피아노 건반표’를 찾는 사람이 건반 이름을 확인한 뒤 인쇄용 PDF를 여는지 본다. 11/11~12/9 네이버 데이터랩 비교에서 12/3~9의 반환값 평균 상대지수는 피아노 건반표 23.43(7일)과 피아노 건반 계이름 10.56(5일)이었다. 100은 전체 기간과 비교군의 최고값이며, 검은 건반 검색어 묶음은 최근 7일에 반환된 값이 없었다. 기존 건반 가이드에서 검색 질문에 바로 답할 수 있어 골랐다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_5bd8b18e900049862eb42bc9ce04b0a8)
- 변경 전 운영 주소는 HTTP 200, 자체 대표 주소와 `index,follow`를 반환했다. Google 색인 및 대표 주소 일치를 확인했고 마지막 크롤링은 12/8 11:42:50 KST였다. 12/2~8 PT 대한민국 Google 웹·이미지 확정 노출과 클릭은 각각 0회였다. 검색어 행은 없었다. 12/2~8 및 12/8~10 KST의 GA4 조회·건반 재생·악보 이동·PDF 클릭에는 반환 행이 없었다. App Store 노출과 최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 32→100회와 3→5건이다.
- 가이드 첫 화면에서 [A4 건반표 PDF](https://ddirori.com/assets/piano-keyboard-notes-a4.pdf)를 받을 수 있게 했다. C4부터 C5까지 흰 건반 8개, 다섯 검은 건반의 C♯/D♭부터 A♯/B♭까지, 나비야와 작은별 첫 마디의 계이름을 한 장에 담았다. 기존 온라인 건반과 악보 링크를 이용할 수 있다. PDF 내 샵·플랫 글리프는 Noto Music을 포함해 인쇄에서도 표시된다. 검색 설명과 사이트맵 수정일을 갱신했다. [운영 가이드](https://ddirori.com/score/guides/piano-notes/) · [음이름 표기 참고](https://piano.org/theory/enharmonics/) · [Noto Music](https://github.com/notofonts/music)
- A4 한 페이지, 음이름 순서, 렌더링을 확인했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1262개를 통과했다. 자바스크립트를 꺼도 키보드로 PDF를 받을 수 있고 모의 GA4에서 `score_pdf_download_click`이 `piano_keyboard_pdf` 위치로 한 건 기록됐다. `fc1ae59`의 Pages 배포는 21:34:07 KST에 성공했다. 운영 HTML·PDF·사이트맵의 응답과 배포 파일은 일치했다. iPhone 15와 iPad Pro 11 WebKit 에뮬레이션에서 실제 PDF 다운로드를 확인하고 QA를 제외했다. IndexNow는 21:34:25 KST에 가이드 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48783433543)
- 12/17에 Google 재크롤링을 확인한다. 12/22에는 [저장한 조회 조건](piano-keyboard-chart-requests.json)으로 12/8~10과 12/15~17의 동일 요일 구간을 비교한다. PT 대한민국 Google 웹 검색 확정 노출·클릭·검색어와 KST GA4 가이드 조회·건반 재생·PDF 버튼·악보 이동을 읽는다. PDF 버튼 클릭과 실제 파일 저장을 구분한다. Google 재크롤링이 비교 구간 뒤라면 검색 효과 판단을 보류한다. 공개 후 반응은 관찰 전이다.

### 12/11 온라인 메트로놈에서 3/4박자와 4/4박자 연습

- ‘무료 메트로놈’이나 ‘피아노 메트로놈’을 찾아온 사용자가 같은 빠르기에서 마디 첫 박을 듣고 연습곡으로 이동하는지 본다. 11/11~12/9 네이버 데이터랩 비교에서 12/3~9 일간 반환값 평균 상대지수는 메트로놈 묶음 83.48(7일), 4/4박자 2.29(7일), 3/4박자 1.21(6일)이었다. 전체 기간과 비교군의 최고값이 100이다. 2/4박자와 메트로놈 사용법의 해당 구간 반환 행은 없었다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_79edd1787b06cc3358e8044f765bb6e1)
- Google 색인과 대표 주소 일치를 확인했다. 마지막 크롤링은 12/4 06:12:02 KST다. 12/2~8 PT 대한민국 Google 웹 검색에서 ‘무료 메트로놈’과 ‘피아노 메트로놈’이 각 1회 노출됐고 합계는 노출 2회·클릭 0회였다. 이미지 검색은 모두 0회였다. 12/2~8 및 12/8~10 KST GA4의 도구 조회·재생 시작에는 반환 행이 없었다. 새 박자 설정과 악보 링크 이벤트는 이번 배포 후부터 수집된다. App Store 노출·최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 각각 32→100회와 3→5건이다.
- 메트로놈에서 60 BPM의 3/4 또는 4/4를 바로 맞출 수 있게 했다. 연주 중에 설정을 바꾸면 재생을 멈추고 시작 버튼에 초점을 옮긴다. 첫 마디 강세를 비교한 뒤 3/4는 젓가락 행진곡의 파·솔 동시음 세 번, 4/4는 작은별의 도·도·솔·솔을 쳐 볼 수 있다. 기존 탭·빠르기 조절과 나비야 2/4 설명을 이용할 수 있다. 검색 제목과 설명 및 사이트맵 수정일을 갱신했다. [운영 메트로놈](https://ddirori.com/score/tools/metronome/) · [박자표 참고](https://openmusictheory.github.io/meter.html)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 172개·검사 1266개를 통과했다. 오디오 예약값의 박 간격 1초와 각 마디 첫 박의 1320 Hz 및 나머지 박의 880 Hz를 대조했다. 모의 GA4에서는 `score_metronome_preset_select`, `score_metronome_start`, `score_metronome_sheet_click`을 각각 두 건 확인했다. `dcd16cd`의 Pages 배포는 21:46:38 KST에 완료됐다. 초기 배포에서 아이폰 첫 화면 아래로 밀린 박자 설정을 시작 버튼 바로 아래로 옮겼다. 레이아웃 수정 뒤 정적 검사와 모바일 재검증을 거쳤고 운영 HTML·JS·CSS·사이트맵은 최종 배포본과 일치했다. [초기 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48785192577) iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 3박·4박 설정과 재생·정지, 작은별 악보 이동을 확인했고 QA는 제외했다. IndexNow는 21:46:54 KST에 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48785463384)
- 12/17에 Google 재크롤링을 확인한다. 12/22에는 [저장한 조회 조건](metronome-meter-practice-requests.json)으로 같은 요일인 12/8~10과 12/15~17의 국내 Google 웹 검색 확정 노출·클릭과 KST GA4 조회·재생 시작을 비교한다. 박자 설정과 곡 링크는 배포 뒤의 이용 건수를 기록한다. 검색 효과는 비교 기간 내 재크롤링과 표본을 함께 보고 판단한다. 공개 후 반응은 관찰 전이다.

### 12/11 환희의 송가 16마디 쉬운 피아노 악보 공개

- ‘환희의 송가 악보’를 찾는 사람이 곡의 첫 주제를 웹에서 읽고 연습용 PDF를 여는지 본다. 네이버 데이터랩 11/11~12/9 비교의 12/3~9 반환값 평균 상대지수는 환희의 송가 악보 26.98(7일), 계이름 13.19(2일), 비교군의 캐논 악보 61.11(7일)이었다. 100은 전체 기간과 비교군의 최고값이다. 캐논은 기존에 공개했고, 환희의 송가는 새로 답할 수 있는 악보 검색 수요가 있어 골랐다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_c484847a137c3ea4345767a8921c1fc1)
- 새 곡은 배포 전 HTTP 404였고 Google에 아직 알려지지 않았다. 12/2~8 PT 대한민국 Google 웹·이미지 확정 실적은 각각 노출·클릭 0회였고 검색어 행은 없었다. 같은 날짜 범위 KST GA4의 곡 조회·계이름 바로가기·PDF 버튼·스토어 이동은 반환 행이 없었다. 기존 무료 악보 목록은 같은 PT 기간 국내 웹 검색 노출 7회·클릭 1회였다. 같은 날짜 범위의 기존 KST GA4 조회에서 목록의 Google 자연 검색 조회는 2회·2세션이었다. App Store 노출·최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 1863년 Breitkopf & Härtel 총보에서 베토벤 교향곡 9번 4악장 첫 첼로 주제의 첫 16마디를 읽었다. 라장조에서 다장조로 옮기고 원전 첼로 악보보다 높은 음역에 놓았다. 첫 미는 2분음표이고 12~13마디 사이 미의 붙임줄을 유지했다. Studio 0.1.0-alpha.47(`5609c90a9`)에서 조판해 뷰어 저장 모델과 무료 A4 PDF 한 장을 내보냈다. 무료 악보 목록의 클래식 항목과 계이름 바로가기를 추가했다. [1863년판 원전](https://commons.wikimedia.org/wiki/File:IMSLP61853-PMLP01607-Symphony_No.9,_Op.125_(Beethoven,_Ludwig_van),_IV._Presto.pdf) · [MusicXML](scores/ode-to-joy.musicxml) · [운영 악보](https://ddirori.com/score/sheet-music/ode-to-joy/)
- Studio 모델과 MusicXML의 16마디·56개 음 시작·붙임줄을 원전과 대조했고, A4 PDF에서 계이름의 순서와 배치를 확인했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 176개·검사 1296개를 통과했다. 모의 GA4에서 곡 상세의 계이름·PDF·스토어 클릭을 각각 한 건 확인했다. `2599229`의 Pages 배포는 21:56:16 KST에 완료됐다. 운영 목록·곡 HTML·PDF·미리보기·뷰어·사이트맵은 빌드본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 뷰어 확대, 계이름 이동과 PDF 다운로드를 확인했고 QA를 제외했다. IndexNow는 21:56:35 KST에 새 URL을 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48786992027)
- 12/17에 Google의 첫 크롤링과 색인을 확인한다. 12/23에 [저장한 조회 조건](ode-to-joy-acquisition-requests.json)으로 12/4~10과 12/12~18의 국내 Google 웹 검색 확정 노출·클릭·검색어와 KST GA4 조회·계이름·PDF·스토어 클릭을 읽는다. 배포 전 404였던 주소이므로 공개 뒤 최초 유입 여부를 관찰한다. 색인이 없다면 검색 효과 판단을 보류하고 PDF 버튼 클릭과 실제 저장, 스토어 이동과 설치는 각각 기록한다. 실제 사용자 반응은 관찰 전이다.

### 12/12 무료 A4 오선지에 피아노 큰보표 추가

- 오선지를 찾은 방문자가 일반 오선지와 양손용 큰보표 PDF 중 어떤 파일을 여는지 본다. 네이버 데이터랩 11/12~12/10 비교의 12/4~10 일간 평균 상대지수는 오선지 83.06, 오선지 PDF·인쇄 25.28, 피아노 악보 보는 법 11.50이었다. 세 묶음은 7일 값이 반환됐다. 100은 비교군 전체 기간의 최고값이다. 피아노 오선지와 큰보표 묶음은 해당 7일에 반환된 행이 없었다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_3fb430fe7708d027e4d42b7f4ccaaf6e)
- 공개 전 운영 오선지 대표 주소의 HTTP 200, Google 색인과 대표 주소 일치를 확인했다. 마지막 크롤링은 12/8 13:39:52 KST다. 12/8~9 PT 대한민국 Google 웹·이미지 확정 노출과 클릭은 각각 0회였고 검색어 행은 없었다. 같은 날짜 범위 KST GA4의 페이지 조회·기존 PDF 클릭은 반환 행이 없었다. App Store 노출·최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 첫 화면에 피아노 큰보표 PDF 버튼을 추가하고 두 양식의 미리보기를 나란히 제공했다. A4 세로 한 장에 위쪽 높은음자리표·아래쪽 낮은음자리표를 중괄호로 묶은 큰보표 5묶음이며, 선 간격은 2mm다. 기존 일반 오선지 PDF는 바이트 단위로 동일하다. 검색 제목·설명과 사이트맵 수정일을 갱신하고 두 미리보기를 이미지 사이트맵에 넣었다. [운영 오선지](https://ddirori.com/score/sheet-music/staff-paper/) · [큰보표 PDF](https://ddirori.com/assets/grand-staff-paper-a4.pdf) · [큰보표 표기 참고](https://open-musictheory.github.io/docs/fundamentals/basic-natation/)
- PDF에서 50개 수평 오선, 5개 세로 연결선과 중괄호·음자리표의 벡터 경로 15개를 확인했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 176개·검사 1298개를 통과했다. 키보드로 자바스크립트 없이 두 파일을 받고, 모의 GA4에서 두 유형의 `score_pdf_download_click`을 파일 URL과 위치로 구분했다. 실제 GA4의 기존 다른 악보 클릭에서도 `linkUrl` 반환을 확인했다. `f1b892c`의 Pages 배포는 02:16:28 KST에 성공했다. 운영 HTML·두 PDF·미리보기·사이트맵이 빌드와 일치했고 iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 첫 화면과 실제 다운로드를 확인했다. QA는 GA4에서 제외했다. IndexNow는 02:16:41 KST에 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48834239583)
- 12/18에 Google 재크롤링을 확인한다. 12/23에는 [저장한 조회 조건](grand-staff-paper-requests.json)으로 같은 요일의 12/9~11과 12/16~18 PT 대한민국 Google 웹 검색 확정 노출·클릭·검색어 및 KST GA4 조회·PDF 버튼 클릭을 비교한다. GA4의 파일별 요청은 `linkUrl`로 기존과 새 PDF를 구분한다. 새 PDF는 공개 뒤 최초 클릭을 관찰한다. PDF 버튼 클릭과 저장 완료를 구분하고 미반환을 0으로 바꾸지 않는다.

### 12/12 기타 6줄 튜닝 음과 줄별 기준음 바로가기

- ‘기타 줄별 음’이나 ‘기타 6번줄 음’을 찾은 사람이 줄 번호와 음이름을 확인하고 해당 기준음을 듣는지 본다. 네이버 데이터랩 11/12~12/10 동일 비교군의 12/4~10 일간 평균 상대지수는 기타 튜닝 64.34, 기타 튜너 25.82였다. 두 묶음은 모두 7일 값이 반환됐다. 100은 전체 기간과 비교군의 최고값이다. 표준 6현을 택한 직접 근거는 기존 페이지로 이어진 국내 검색어다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_1977f3a66f69165d762cf54d370c8844)
- Google 색인과 대표 주소 일치를 확인했고 마지막 크롤링은 12/4 00:12:18 KST였다. 12/2~9 PT 대한민국 웹 검색 확정 실적은 9노출·0클릭이었다. ‘기타 튜닝 음’이 4회였고 ‘기타 6번줄 음’, ‘기타 6줄 음’, ‘기타 음’, ‘기타 음 조율’, ‘기타 줄별 음’이 각각 1회였다. 이미지 검색은 노출·클릭 각 0회였다. 같은 날짜 범위 KST GA4의 조회·기준음 재생·스토어 이동은 반환 행이 없었다. App Store는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 첫 화면에서 6번부터 1번까지 E2·A2·D3·G3·B3·E4와 한글 음이름을 읽고 각 기준음으로 이동할 수 있다. 기존 단일 조율 데이터에서 링크를 만들고 가장 굵은 6번의 낮은 미와 가장 가는 1번의 높은 미를 구분했다. 링크는 오디오 제목으로 이동하며 재생은 오디오 조작에서 시작한다. 검색 제목·설명과 사이트맵 수정일을 갱신했다. [운영 기타 튜닝](https://ddirori.com/score/guides/guitar-tuning/) · [Yamaha 표준 조율](https://kr.yamaha.com/ko/musical-instruments/guitars-basses-amps/explore/musical-instrument-guide/acoustic-guitar/trivia001.html)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 176개·검사 1300개를 통과했다. 여섯 WAV의 주파수를 대조하고 자바스크립트를 끈 상태에서 키보드로 1번 줄에 이동했다. 모의 GA4에서 새 `score_guitar_string_jump`와 기존 `score_guitar_reference_play`·`score_store_click`을 구분했다. `8e5782e`의 Pages 배포는 02:22:26 KST에 성공했다. 운영 페이지·스타일·WAV·사이트맵은 배포본과 일치했다. iPhone 15·iPad Pro 11 WebKit 에뮬레이션에서 첫 화면의 여섯 링크, E2·E4 이동과 재생을 확인했고 QA는 제외했다. IndexNow는 02:22:48 KST에 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48835381359)
- 12/18에 Google 재크롤링을 확인한다. 12/23에는 [저장한 조회 조건](guitar-string-summary-requests.json)으로 12/9~11과 12/16~18의 같은 요일에 대한민국 웹 검색 확정 노출·클릭·검색어와 KST GA4 조회·기준음 재생을 비교한다. 새 줄 이동 이벤트는 공개 뒤 사용 건수를 본다. 미반환과 명시적 0건을 구분하고 재크롤링까지 검색 효과의 판단을 보류한다.

### 12/12 BPM 측정 결과에서 한 박 간격 표시

- ‘BPM 측정’으로 방문한 사람이 탭으로 잰 속도를 이해하고 메트로놈에 적용하는지 본다. 네이버 데이터랩 11/12~12/10 비교의 12/4~10 일간 평균 상대지수는 BPM 측정 12.95, BPM 뜻 61.14였고 각각 7일 값이 반환됐다. 100은 전체 비교군과 기간의 최고값이다. ‘BPM 박 간격’ 묶음은 해당 7일에 반환값이 없다. 결과의 박 간격 표시는 이미 찾고 있는 측정 도구의 보완으로 선택했다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_7b80fe9c4c200fa23671255b98ca240c)
- Google에 색인됐고 대표 주소가 일치했다. 마지막 크롤링은 12/4 05:08:29 KST였다. 12/3~9 PT 대한민국 Google 웹 검색에서 ‘bpm 측정’ 노출 1회·클릭 0회였고 이미지 검색은 각각 0회였다. 같은 날짜 범위 KST GA4에서 조회·측정·메트로놈 이동은 반환 행이 없었다. App Store는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 App Store 노출 32→100회와 최초 다운로드 3→5건이다.
- 측정한 정수 BPM으로 `60 ÷ BPM`을 계산해 결과 옆에 한 박의 길이를 초 단위로 표시한다. 120 BPM은 한 박 약 0.50초다. 첫 탭, 긴 공백, 측정 범위 밖과 초기화에서는 간격을 비운다. 메트로놈에 기존과 같은 빠르기를 전달하며 기존 `score_bpm_measure`와 `score_bpm_metronome_click`을 재사용한다. 계산 설명, 검색 설명, 사이트맵 수정일을 갱신했다. [운영 BPM 측정기](https://ddirori.com/score/guides/bpm/)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 176개·검사 1301개를 통과했다. 첫 Chromium 실행 중 기존 메트로놈 180 BPM 오디오 검사가 한 차례 실패했고 같은 빌드의 재실행에서 통과했다. 60·120 BPM, 긴 공백과 범위 밖 입력, 초기화, 메트로놈 전달, 기존 GA 이벤트를 검증했다. `9bd1c4e`의 Pages 배포는 04:30:21 KST에 성공했다. 운영 HTML·JS·CSS·글꼴·사이트맵이 빌드본과 일치했다. iPhone 15·iPad Pro 11·데스크톱 WebKit에서 첫 화면과 실동작을 확인했고 QA 트래픽은 제외했다. IndexNow는 04:30:43 KST에 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48858803956)
- 12/18에 Google 재크롤링을 확인한다. 12/23에는 [저장한 조회 조건](bpm-beat-interval-requests.json)으로 대한민국 Google 웹 검색 확정 노출·클릭·검색어는 12/8~10과 12/15~17 PT, GA4 조회·측정·메트로놈 이동은 12/9~11과 12/16~18 KST에서 비교한다. 두 조회 모두 각 보고서 시간대의 배포일을 뺀 같은 요일을 사용한다. 재크롤링이 비교 기간보다 늦거나 표본이 적으면 검색 효과 판단을 보류한다. 이용 이벤트의 반환 행이 없으면 그대로 기록한다. 공개 후 반응은 관찰 전이다.

### 12/12 낮은음자리표에서 가운데 도와 미의 덧줄 듣기

- ‘왼손 계이름’을 검색한 사람이 오선 밖의 음을 보고 들은 뒤 바흐 악보에서 찾아보는지 확인한다. 네이버 데이터랩 11/12~12/10 비교에서 12/4~10 일간 평균 상대지수는 낮은음자리표 78.18, 피아노 코드표 68.83, 바이올린 조율 21.56, 피아노 악보 보는 법 12.60이었다. 각각 7일 값이 반환됐다. 100은 비교군 전체 기간의 최고값이다. 아이패드 악보 묶음은 이 7일의 반환값이 없었다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_3065839b07f96d7d204cb1f74dc41539)
- Google 색인과 대표 주소 일치를 확인했고 마지막 크롤링은 12/8 13:29:46 KST였다. 12/3~9 PT의 대한민국 Google 웹 검색 확정 실적에서 ‘왼손 계이름’ 노출 2회·클릭 0회였다. 이미지 검색의 노출과 클릭은 각각 0회였다. 같은 날짜의 KST GA4에서 가이드 조회·건반 재생·바흐 악보 이동과 Google 자연 검색으로 시작한 세션의 바흐 PDF 버튼 클릭은 반환 행이 없었다. App Store 노출·최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 첫 화면에 덧줄 예제로 이동하는 링크를 추가했다. 맨 위 줄 바로 위의 시(B3)에서 시작해 가운데 도(C4), 레(D4), 미(E4)를 첫·둘째 덧줄과 대조하고 네 건반 소리를 들을 수 있다. 바흐 BWV 846 첫 마디의 아래 오선과 연결하고 기존 Studio 악보와 PDF를 사용한다. GA 속성에 맞춤 측정기준이 없어 새 건반에는 별도 이름 `score_bass_ledger_note_play`를 쓰고 기존 건반 이벤트와 구분한다. 검색 설명과 사이트맵 수정일을 갱신했다. [운영 낮은음자리표 가이드](https://ddirori.com/score/guides/bass-clef/) · [Open University 덧줄 설명](https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-2.4) · [바흐 MusicXML](scores/bach-bwv-846.musicxml)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 176개·검사 1303개를 통과했다. 기존 F3 재생과 새 B3·C4·D4·E4의 오선 위치·두 덧줄·음높이·이벤트를 확인했다. 배포 전에 화면에서 레와 미의 덧줄 위치가 어긋난 것을 확인해 수정했다. `b1f4ed5`의 Pages 배포는 04:39:32 KST에 성공했다. 운영 가이드, 공유 스크립트·스타일, 바흐 악보와 PDF, 사이트맵은 HTTP 200이며 빌드본과 일치했다. iPhone 15·iPad Pro 11·데스크톱 WebKit에서 예제와 PDF 다운로드를 확인했고 QA 트래픽은 제외했다. IndexNow는 04:39:55 KST에 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48860407035)
- 12/18에 Google 재크롤링을 확인한다. 12/23에는 [저장한 조회 조건](bass-clef-ledger-requests.json)으로 대한민국 웹 검색의 12/8~10과 12/15~17 PT, GA4의 12/9~11과 12/16~18 KST를 비교한다. 각 시간대의 배포일을 빼고 같은 요일을 맞췄다. 새 재생 이벤트는 공개 이후 건수를 읽고 PDF 버튼 클릭과 파일 저장 완료를 구분한다. 재크롤링이 늦거나 표본이 적으면 검색 효과 판단을 보류한다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/12 오 거룩한 밤 첫 절 오른손 계이름 악보 공개

- ‘오 거룩한 밤 악보’를 찾은 사람이 웹 악보와 연습용 PDF를 사용하는지 본다. 네이버 데이터랩 11/12~12/10 비교의 12/4~10 평균 상대지수는 징글벨 악보 80.07, 오 거룩한 밤 58.18, 천사 찬송하기를 15.97, 저 들 밖에 한밤중에 9.09, 위 위시 유 2.99였다. 모두 7일 값이 반환됐고 100은 전체 기간의 비교군 최고값이다. 징글벨은 기존에 공개돼 있어 미수록 후보 중 검색 신호가 가장 높은 오 거룩한 밤을 골랐다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_666fb1405e66974ed1d86d9349ec5c5a)
- 공개 전 곡 대표 주소는 HTTP 404였고 Google에 아직 알려지지 않았다. 12/3~9 PT 국내 웹·이미지 검색의 확정 노출과 클릭은 각각 0회였으며 검색어 행은 없었다. 캐럴 목록은 Google에 색인됐고 같은 기간 국내 웹 검색 노출·클릭 각각 0회였다. 같은 날짜의 KST GA4에서 새 곡 조회·계이름 이동·PDF 버튼·스토어 이동은 반환 행이 없었다. App Store 노출·최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 아돌프 아당의 Léon Grus판에서 성악 선율 2~27마디를 읽고 다장조 4/4박자 오른손 악보로 옮겼다. 꾸밈음 두 곳을 생략했고 음의 높이·길이·붙임줄을 대조했다. Studio 0.1.0-alpha.47(`5609c90a9`)의 저장 모델로 웹에서 첫 절 26마디를 열 수 있으며 한글 계이름 96개와 무료 A4 PDF를 제공한다. 첫 내보내기에서 마지막 보표 한 줄이 둘째 쪽에 남아 Studio에서 시스템 간격을 조정해 한 쪽으로 다시 내보냈다. 캐럴 목록과 전체 악보 목록에서 연결하고 기존 네 곡 합본과 새 곡의 개별 PDF를 안내했다. [Léon Grus판 공개 자료](https://www.mutopiaproject.org/cgibin/piece-info.cgi?id=640) · [조판 MusicXML](scores/o-holy-night.musicxml) · [운영 악보](https://ddirori.com/score/sheet-music/o-holy-night/)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 180개·검사 1332개를 통과했다. 모델과 PDF의 계이름을 대조했고, 모의 GA4에서 곡별 계이름·PDF 버튼·스토어 이동이 구분됐다. `254914f`의 Pages 배포는 04:59:25 KST에 완료됐다. 운영 목록·곡 HTML·PDF·미리보기·Studio 모델과 뷰어·사이트맵이 빌드본과 일치했다. iPhone 15·iPad Pro 11·데스크톱 WebKit에서 확대, 계이름 이동과 PDF 다운로드를 확인했고 QA 트래픽은 제외했다. IndexNow는 04:59:46 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48863927387)
- 12/18에 Google 첫 크롤링과 색인을 확인한다. 12/23에는 [저장한 조회 조건](o-holy-night-acquisition-requests.json)으로 국내 Google 웹 검색의 공개 후 첫 일주일(12/12~18 PT) 노출·클릭·검색어와 GA4의 첫 일주일(12/13~19 KST) 조회·계이름·PDF·스토어 클릭을 읽는다. 날짜별 집계가 아직 반환되지 않으면 판단을 보류한다. PDF 버튼 클릭과 저장 완료, 스토어 이동과 설치를 구분한다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/12 피아노 코드표에서 C·C7·Cmaj7 비교

- 네이버 데이터랩 11/12~12/10 비교에서 12/4~10 ‘피아노 코드표’의 평균 상대지수는 76.48이며 7일 값이 반환됐다. 피아노 7 코드 묶음은 2일 평균 8.59, 피아노 C 코드는 1일 5.05, 피아노 코드 반주는 1일 6.06이었고 마이너 코드 묶음은 반환값이 없었다. 100은 비교군과 전체 기간의 최고값이다. 기존 코드표가 다장조 3화음만 보여주고 있어 7화음을 같은 근음에서 비교하는 예제를 추가했다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_c18f8e1ce250c18799bdcb2bce423200)
- 배포 전 운영 주소의 HTTP 200, `index,follow`, 대표 주소 일치, robots 허용, 사이트맵 항목과 스코어 소개에서의 내부 링크를 확인했다. Search Console에는 해당 URL이 아직 알려지지 않았다. 12/3~9 PT 대한민국 웹·이미지 검색 확정 노출·클릭은 각각 0회였고 검색어 행은 없었다. 같은 날짜 범위 KST GA4의 조회·재생·PDF 버튼·작은별 이동·스토어 이동은 반환 행이 없었다. App Store 노출·최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 첫 화면에서 비교 예제로 이동해 C의 도·미·솔, C7에 추가되는 시♭, Cmaj7에 추가되는 시를 건반과 소리로 확인할 수 있다. 기존 PDF 버튼에는 다장조를 명시했다. 해당 PDF와 작은별 반주 동선을 사용하고 새 재생은 별도 `score_chord_compare_play` 이벤트로 조회한다. 검색 제목·설명과 사이트맵 수정일을 갱신했다. [운영 피아노 코드표](https://ddirori.com/score/guides/piano-chords/) · [Open Music Theory 7화음 설명](https://open-musictheory.github.io/docs/fundamentals/triads/)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 180개·검사 1334개를 통과했다. 구성음을 MIDI 60·64·67, 60·64·67·70, 60·64·67·71로 대조했고, 모의 GA4에서 세 비교 재생과 기존 이벤트를 확인했다. `25c1298`의 Pages 배포는 05:04:58 KST에 성공했다. 운영 HTML·JS·CSS·글꼴·PDF·사이트맵이 빌드본과 일치했고 iPhone 15·iPad Pro 11·데스크톱 WebKit에서 건반 강조·재생·PDF 다운로드·작은별 이동을 확인했다. QA는 GA에서 제외했다. IndexNow는 05:05:19 KST에 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48864903544)
- 12/18에 Google의 첫 크롤링과 색인을 확인한다. 12/23에는 [저장한 조회 조건](piano-seventh-chord-requests.json)으로 대한민국 Google 웹 검색의 12/8~10과 12/15~17 PT 확정 노출·클릭·검색어 및 GA4의 12/9~11과 12/16~18 KST 조회·재생·PDF 클릭을 비교한다. 기존 주소의 첫 색인 여부를 함께 보고 새 비교 재생은 공개 후 건수를 기록한다. 미반환을 0건으로 바꾸지 않으며 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/12 샵·플랫 개수로 장조와 단조 찾기

- ‘샵 순서’를 검색한 방문자가 조표 개수를 선택해 바뀌는 음과 대응하는 조를 확인하는지 본다. 네이버 데이터랩 11/12~12/10 비교의 12/4~10 평균 상대지수는 음표 길이 66.51, 조표·샵 플랫 23.65, 바이올린 조율 19.93, 피아노 페달 19.45, 장조·단조 구분 10.68이었다. 모두 7일 값이 반환됐으며 100은 비교 전체의 최고값이다. 조표 가이드를 선택한 직접 근거는 해당 페이지의 국내 Google 검색어다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_ed42b8c7a7e1449815a37a1c029f15cd)
- Google에 색인됐고 대표 주소가 일치했다. 변경 전 마지막 크롤링은 12/8 13:39:32 KST였다. 12/3~9 PT 대한민국 웹 검색 확정 실적은 ‘샵 순서’ 노출 1회·클릭 0회, 이미지 검색은 각각 0회였다. 같은 날짜 KST GA4에서 가이드 조회·음 듣기·악보 이동과 자연 검색 세션의 엘리제 PDF 버튼 클릭은 반환 행이 없었다. App Store 노출·최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 기호 없음과 샵·플랫 1~7개에서 바뀌는 음, 장조와 단조의 한글·영문 표기를 보여 준다. 첫 화면에서 이동할 수 있고 자바스크립트 없이도 전체 표를 연다. 조표가 같은 장조와 단조를 후보로 제시하고 중심음을 확인하도록 안내한다. GA의 `score_key_signature_select`가 선택을 기록한다. 기존 음 듣기와 엘리제 악보 동선을 사용하고 검색 제목·설명 및 사이트맵 수정일을 갱신했다. [운영 조표 가이드](https://ddirori.com/score/guides/key-signatures/) · [장조 조표](https://pressbooks.nebraska.edu/openmusictheory/chapter/major-scales/) · [단조 조표](https://viva.pressbooks.pub/openmusictheorycopy/chapter/minor-scales/)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 180개·검사 1338개를 통과했다. 15개 결과의 음과 조 이름, 자바스크립트 없이 표가 열리는지, 모의 GA에서 선택당 이벤트가 한 번 발생하는지 대조했다. 첫 모바일 확인에서 WebKit의 선택 상자가 44px 목표보다 작아 선택 상자 스타일을 교체했고, 320px의 표에서는 음이름과 샵·플랫 기호가 함께 줄바꿈되도록 수정했다. `4c50131`의 Pages 배포는 11:37:32 KST에 성공했다. 운영 HTML·JS·CSS·글꼴·엘리제 악보와 PDF·사이트맵이 빌드본과 일치했다. WebKit의 320px, iPhone 15, 데스크톱에서 개수 선택·표·PDF를 확인했고 QA를 제외했다. IndexNow는 11:38:01 KST에 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48920259633)
- 12/18에 Google 재크롤링을 확인한다. 12/23에는 [저장한 조회 조건](key-signature-lookup-requests.json)으로 대한민국 웹 검색 12/8~10과 12/15~17 PT의 확정 노출·클릭·검색어와 GA4 12/9~11과 12/16~18 KST의 조회·음 듣기·조표 선택·엘리제 PDF 버튼 클릭을 비교한다. 새 선택은 공개 후의 사용 건수를 보며 PDF 클릭과 실제 저장 완료는 구분한다. 재크롤링이 늦거나 표본이 적으면 효과 판단을 보류한다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/12 온음표부터 16분음표까지 길이 비교

- ‘음표 길이’나 ‘음표 종류’를 찾은 사용자가 기본 음표의 모양과 박 수를 비교하고 예제를 듣는지 본다. 네이버 데이터랩 11/12~12/10 비교의 12/4~10 일간 평균 상대지수는 음표 길이·종류 71.87, 8분음표 30.51, 온음표·2분음표 30.06, 4분음표 24.40, 16분음표 16.22였다. 다섯 묶음의 7일 값이 반환됐고 100은 전체 기간의 비교군 최고값이다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_2c0ce7c0e217999b536dcdf67a1e408a)
- 운영 대표 주소는 Google에 색인됐고 마지막 크롤링은 12/8 13:58:39 KST였다. 변경 전 12/3~9 PT 대한민국 웹·이미지 검색의 확정 노출과 클릭은 각각 0회였고 검색어 행은 없었다. 같은 날짜 범위 KST GA4의 조회·재생·악보 이동과 자연 검색 세션의 고향의 봄 PDF 버튼 클릭은 반환 행이 없었다. App Store 노출·최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 기존 목표는 App Store 노출 32→100회와 최초 다운로드 3→5건이다.
- 4/4의 4·2·1·½·¼박을 80 BPM에서 3·1.5·0.75·0.375·0.1875초와 대조한다. 온음표·2분음표·16분음표의 Bravura 기호를 추가했다. 같은 솔을 각 마디 첫 박에서 다른 길이로 재생하는 15초 예제를 두고, 음이 끝난 뒤에도 박자 클릭을 이어 간다. 새 재생은 `score_note_duration_play`로 구분하며 기존 고향의 봄 예제와 PDF를 사용한다. 검색 제목·설명과 사이트맵 수정일을 갱신했다. [운영 음표 길이 가이드](https://ddirori.com/score/guides/note-length/) · [박 단위 참고](https://viva.pressbooks.pub/openmusictheorycopy/chapter/rhythmic-rest-values/) · [SMuFL 개별 음표](https://smufl.formats.music/latest/tables/individual-notes.html)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 180개·검사 1340개를 통과했다. WAV에서 다섯 구간의 끝과 마지막 음 뒤 박자 클릭을 대조했고 기존 쉼표 WAV 세 개는 이전 빌드와 바이트 단위로 일치했다. 모의 GA4에서 새 비교 재생과 곡 예제 재생·악보 이동을 구분했다. `9ca5583`의 Pages 배포는 11:44:37 KST에 성공했다. 운영 페이지·스크립트·다섯 기호·비교 WAV·기존 곡 PDF·사이트맵이 빌드본과 일치했다. iPhone 15·iPad Pro 11·데스크톱 WebKit에서 표·재생·악보 다운로드를 확인했고 QA를 제외했다. IndexNow는 11:45:00 KST에 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48920944421)
- 12/18에 Google 재크롤링을 확인한다. 12/23에는 [저장한 조회 조건](note-duration-chart-requests.json)으로 대한민국 웹 검색 확정 노출·클릭·검색어는 12/8~10과 12/15~17 PT, GA4 조회·예제 재생·고향의 봄 PDF 버튼 클릭은 12/9~11과 12/16~18 KST에서 비교한다. 새 재생은 공개 이후 건수를 읽으며 PDF 버튼 클릭과 파일 저장 완료를 구분한다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/12 피아노 왼쪽·가운데·오른쪽 페달 역할

- ‘피아노 페달 역할’을 검색한 방문자가 세 페달과 기종별 차이를 확인한 뒤 댐퍼 예제를 듣거나 작은별 악보를 여는지 본다. 네이버 데이터랩 11/12~12/10 비교의 12/4~10 평균 상대지수는 피아노 페달 67.74, 페달 역할 33.64로 각각 7일 값이 반환됐다. 페달 밟는 법은 3일 반환 평균 16.13이었다. 왼쪽·가운데 페달과 페달 기호 묶음은 해당 기간의 반환값이 없다. 100은 전체 기간과 비교군의 최고값이다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_008068b6337932c2275d4b58f56af983)
- 운영 페이지와 사이트맵은 HTTP 200이며 대표 주소, `index,follow`와 코드표의 내부 링크를 확인했다. Search Console에는 아직 알려지지 않은 주소였다. 12/3~9 PT 대한민국 웹·이미지 검색의 확정 노출·클릭은 각각 0회였으며 검색어 행은 없었다. 같은 날짜 범위 KST GA4에서 조회·예제 재생·작은별 악보 이동 및 자연 검색 세션의 PDF 버튼 클릭은 반환 행이 없었다. App Store 노출·최초 다운로드는 Sales and Reports 인증 미설정으로 미조회다. 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 첫 화면에서 역할 설명으로 이동할 수 있다. 왼쪽 소프트의 작동 방식, 가운데 소스테누토와 연습용 머플러, 오른쪽 댐퍼를 설명했다. 가운데 기능은 모델별로 확인해야 한다고 안내하고 소스테누토를 도·미로 확인하는 예를 넣었다. 기존 댐퍼 예제와 작은별 PDF를 쓰며 새 바로가기는 `score_pedal_types_click`으로 집계한다. 검색 제목·설명과 사이트맵 수정일을 갱신했다. [운영 페달 가이드](https://ddirori.com/score/guides/piano-pedal/) · [야마하의 기종별 페달 설명](https://kr.yamaha.com/ko/musical-instruments/pianos/explore/musical-instrument-guide/piano/selection/)
- 운영·스테이징 정적 검사와 Chromium 레이아웃 180개·검사 1341개를 통과했다. 자바스크립트 없이 새 바로가기로 이동하고, 모의 GA4에서 바로가기와 기존 음원 재생·악보 이동을 구분했다. `2e95a66`의 Pages 배포는 12:40:43 KST에 성공했다. 운영 HTML과 스타일·음원·PDF·사이트맵이 빌드본과 일치했다. WebKit 320px 모바일·iPad Pro 11·데스크톱에서 두 음원과 작은별 다운로드를 확인했고 QA 트래픽을 제외했다. IndexNow는 12:41:10 KST에 대표 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48926409633)
- 12/18에 Google의 첫 크롤링과 색인을 확인한다. 12/23에는 [저장한 조회 조건](piano-pedal-types-requests.json)으로 대한민국 Google 웹 검색의 12/8~10과 12/15~17 PT 확정 노출·클릭·검색어를 비교한다. GA4는 12/9~11과 12/16~18 KST의 조회·역할 바로가기·재생과 작은별 PDF 버튼 클릭을 읽는다. 새 이벤트는 공개 뒤부터 보며, 클릭과 파일 저장 완료를 구분한다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/12 어메이징 그레이스 오른손 계이름 악보 공개

- ‘어메이징 그레이스 악보’를 찾은 사람이 웹 악보와 연습용 PDF를 이용하는지 본다. 네이버 데이터랩 11/12~12/10 비교의 마지막 7일(12/4~10) 평균 상대지수는 어메이징 그레이스 악보 54.62(7일 반환), 사랑의 인사 악보 26.23(6일), 올드 랭 사인 악보 14.29(7일)였다. 아베 마리아 악보와 백조 악보는 같은 구간에 반환 행이 없었다. 비교 기간 전체 최고값이 100인 상대지수다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_214cd0269f10c2e4c094dbbccd932b8b)
- 공개 전 새 곡 주소는 HTTP 404였고 Google에 아직 알려지지 않았다. 12/3~9 PT 국내 Google 웹·이미지 검색의 확정 노출과 클릭은 각각 0회였으며 검색어 행은 없었다. 색인된 전체 악보 목록은 같은 조건에서 웹 노출 6회와 클릭 0회를 기록했다. 12/3~9 KST GA4에서 새 곡의 조회·계이름 이동·PDF 버튼·스토어 이동은 반환 행이 없었고, 목록의 Google 자연 검색 조회는 2세션 2회였다. 두 보고서의 날짜 경계가 다르다. App Store Connect는 인증 미설정으로 미조회했고 기존 목표는 노출 32→100회와 최초 다운로드 3→5건으로 유지한다.
- 1847년판 The Southern Harmony 8쪽의 New Britain 가운데 보표에서 한 절을 다장조 3/4박자의 오른손 악보로 옮겼다. 시작 두 박의 쉼을 살리고 판본의 두 번째 끝마디로 마친다. 기존 띠로리 스튜디오 0.1.0-alpha.47(`5609c90a9`)에서 15마디·한글 계이름 36개를 조판했다. 웹 뷰어, 텍스트 계이름, A4 한 쪽 PDF를 제공하고 전체 악보 목록에 연결했다. [1847년판 스캔](https://commons.wikimedia.org/wiki/File:New_Britain_Southern_Harmony_Amazing_Grace.jpg) · [조판 MusicXML](scores/amazing-grace.musicxml) · [운영 악보](https://ddirori.com/score/sheet-music/amazing-grace/)
- 판본의 음높이와 박자, Studio 모델의 음 위치·길이, 웹과 PDF의 계이름을 대조했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 184개·검사 1371개를 통과했다. 모의 GA4에서 곡별 계이름 이동·PDF 버튼·스토어 이동이 구분됐다. `2521200`의 Pages 배포는 12:51:35 KST에 완료됐다. 운영 목록·곡 HTML·PDF·미리보기·Studio 뷰어와 모델·사이트맵이 빌드본과 일치했다. iPhone 15·iPad Pro 11·데스크톱 WebKit에서 확대, 계이름 이동과 PDF 파일 다운로드를 확인했고 QA 트래픽은 제외했다. IndexNow는 12:51:59 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48927426106)
- 12/18에 Google의 첫 크롤링과 색인을 확인한다. 12/23에는 [저장한 조회 조건](amazing-grace-acquisition-requests.json)으로 첫 일주일의 국내 Google 웹 검색 노출·클릭·검색어(12/12~18 PT)와 GA4 조회·계이름·PDF 버튼·스토어 클릭(12/13~19 KST)을 읽는다. 날짜별 확정 집계가 반환된 뒤 판단한다. PDF 버튼 클릭은 파일 저장 완료와, 스토어 이동은 설치와 구분한다. 공개 후 사용자 반응은 관찰 전이다.

### 12/12 사랑의 인사 첫 주제 오른손 계이름 악보 공개

- ‘사랑의 인사 악보’를 검색한 방문자가 웹에서 첫 주제를 읽고 연습용 PDF를 이용하는지 본다. 이전 네이버 데이터랩 비교(11/12~12/10)의 마지막 7일(12/4~10) 평균 상대지수는 어메이징 그레이스 악보 54.62(7일), 사랑의 인사 악보 26.23(6일), 올드 랭 사인 악보 14.29(7일)였다. 아베 마리아 악보와 백조 악보의 해당 기간 반환 행은 없었다. 비교 기간과 후보 전체의 최고값을 100으로 둔 지수다. 이미 공개한 어메이징 그레이스 다음으로 신호가 높은 미수록 곡을 선택했다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_214cd0269f10c2e4c094dbbccd932b8b)
- 공개 전 새 주소는 HTTP 404였고 Google에 아직 알려지지 않았다. 12/3~9 PT 국내 Google 웹·이미지 검색의 확정 노출과 클릭은 각각 0회였고 검색어 행은 없었다. 12/3~9 KST GA4는 조회, 계이름 이동, PDF 버튼, 스토어 이동 행을 반환하지 않았다. App Store Connect 실적은 인증 미설정으로 미조회이며 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 1899년 Schott 판본 1쪽의 바이올린 첫 주제를 마장조에서 다장조로 장3도 내렸다. 반주로 시작하는 두 마디를 덜고 두 번째 끝마디 두 마디를 사용해 2/4박자 16마디를 조판했다. 임시표 두 곳, 붙임줄과 이음줄을 살려 한글 계이름 40개를 달았다. 기존 띠로리 스튜디오 0.1.0-alpha.47(`5609c90a9`)의 웹 뷰어, 텍스트 계이름, A4 한 쪽 PDF를 제공하고 전체 악보 목록의 클래식 구역에 연결했다. [Schott 판본 1쪽](https://s9.imslp.org/files/imglnks/usimg/1/11/IMSLP558533-PMLP03415-Elgar_Salut_d%27Amour_vn_%26_pno_in_E_Score.pdf#page=2) · [MusicXML](scores/salut-damour.musicxml) · [운영 악보](https://ddirori.com/score/sheet-music/salut-damour/)
- 16마디의 시작 박, 음높이와 음 길이, 쉼표와 마지막 붙임줄을 Studio 모델과 대조했고 PDF의 계이름 순서와 이음줄을 확인했다. 정적 검사 두 구성과 Chromium 레이아웃 188개·검사 1401개를 통과했다. 모의 GA에서 곡별 계이름·PDF·스토어 이동이 구분됐다. `6267b20`의 Pages 배포는 16:42:25 KST에 완료됐다. 운영 목록·대표 페이지·PDF·미리보기·Studio 뷰어와 모델·사이트맵이 빌드와 일치했다. iPhone 15·iPad Pro 11·데스크톱 WebKit에서 보기와 확대, PDF 다운로드가 통과했고 QA는 집계에서 제외했다. IndexNow는 16:42:49 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48948311517)
- 12/18에 첫 크롤링과 색인을 확인한다. 12/23에는 [저장한 조회 조건](salut-damour-acquisition-requests.json)으로 국내 Google 웹 검색 노출·클릭·검색어(12/12~18 PT)와 GA4 페이지 조회·계이름·PDF·스토어 클릭(12/13~19 KST)의 공개 후 첫 일주일을 읽는다. 집계가 반환된 뒤 판단하며 사용자 PDF 버튼 클릭과 실제 저장, 스토어 이동과 설치는 각각 구분한다. 공개 후 실제 사용자 반응은 관찰 전이다.

### 12/12 올드 랭 사인 한 절과 후렴 악보 공개

- ‘올드 랭 사인 악보’와 ‘석별의 정 악보’를 찾은 방문자가 웹에서 선율을 읽고 연말 연습용 PDF를 이용하는지 본다. 기존 네이버 데이터랩 후보 비교(11/12~12/10)에서 12/4~10 ‘올드 랭 사인 악보’의 일간 평균 상대지수는 14.29였고 7일 값이 반환됐다. 같은 비교에서 앞선 두 곡은 이미 공개했고 아베 마리아 악보와 백조 악보는 마지막 7일의 반환 행이 없었다. 100은 전체 비교 기간과 후보의 최고값이다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_214cd0269f10c2e4c094dbbccd932b8b)
- 공개 전 새 주소는 HTTP 404였고 Google에 아직 알려지지 않았다. 12/3~9 PT 국내 Google 웹·이미지 검색의 확정 노출·클릭은 각각 0회였고 검색어 행은 없었다. 12/3~9 KST GA4에서 조회·계이름·PDF·스토어 이동의 반환 행은 없었다. App Store Connect 실적은 인증 미설정으로 미조회이며 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 1917년 The Progressive Music Series 139쪽의 윗성부를 바장조에서 다장조로 완전5도 올렸다. 원래 4/4박자와 절·후렴의 한 박짜리 시작, 세 박짜리 끝마디를 유지했다. 각 부분의 못갖춘마디와 끝마디를 포함해 18마디에 계이름 56개를 표시했다. 띠로리 스튜디오 0.1.0-alpha.47(`5609c90a9`)에서 후렴 표시와 A4 PDF를 만들고, 웹 뷰어와 텍스트 계이름을 제공해 전체 악보 목록에 연결했다. [1917년 판본](https://urresearch.rochester.edu/fileDownloadForInstitutionalItem.action?itemFileId=86257&itemId=26058#page=143) · [MusicXML](scores/auld-lang-syne.musicxml) · [운영 악보](https://ddirori.com/score/sheet-music/auld-lang-syne/)
- 판본, Studio 모델과 PDF에서 음높이·위치·길이, 네 못갖춘마디와 계이름 순서를 대조했다. 첫 PDF에서 마지막 보표가 둘째 장으로 넘어가 보표 크기와 시스템 간격, 줄바꿈을 조정해 A4 한 장으로 다시 내보냈다. 두 정적 구성과 Chromium 레이아웃 192개·검사 1431개를 통과했다. 모의 GA에서 곡별 계이름·PDF·스토어 이동을 구분했다. `139c566`의 Pages 배포는 16:53:36 KST에 완료됐다. 운영 목록·대표 페이지·PDF·미리보기·Studio 뷰어와 모델·사이트맵이 빌드와 일치했다. iPhone 15·iPad Pro 11·데스크톱 WebKit에서 확대와 실제 PDF 다운로드를 확인했고 QA는 GA 집계에서 제외했다. IndexNow는 16:53:59 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48949308018)
- 12/18에 Google 크롤링·색인을 확인한다. 12/23에는 [저장한 조회 조건](auld-lang-syne-acquisition-requests.json)으로 첫 주의 국내 Google 웹 검색(12/12~18 PT) 노출·클릭·검색어와 GA4(12/13~19 KST)의 페이지 조회·계이름·PDF·스토어 이동을 읽는다. 2027년 1/8에는 같은 조건으로 12/29~1/4 연말 주간을 확인한다. GA 귀속 날짜는 KST, Search Console 날짜는 PT다. PDF 클릭과 실제 저장, 스토어 이동과 설치는 각각 구분한다. 공개 후 사용자 반응은 관찰 전이다.

### 12/12 작은별 한 마디로 피아노 악보 읽기

- 기존 높은음자리표 가이드에서 오선의 음과 박자를 한 번에 연습한 방문자가 작은별 악보 또는 PDF를 여는지 본다. 네이버 데이터랩 11/12~12/10 비교의 12/4~10 평균 상대지수는 피아노 악보 보는 법 71.84(7일), 피아노 트릴·꾸밈음 26.50(7일), 바이올린 운지법·음계 20.05(6일), 피아노 스케일·다장조 음계 8.99(5일), 피아노 손가락 번호·운지법 7.25(1일)였다. 100은 전체 비교 기간과 후보의 최고값이다. 별도로 조회한 다섯 좁은 클래식 악보 후보는 마지막 일주일 반환 행이 없어 이번에는 검색 신호가 있는 가이드를 개선했다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_45386ae3c6ed2b3c8844cb5577722ba0)
- 해당 주소는 Google에 색인됐고 대표 URL이 일치했다. 배포 전 마지막 크롤링은 12/8 11:42:50 KST였다. 12/3~9 PT 국내 웹·이미지 검색의 확정 노출·클릭은 각각 0회였고 검색어 행은 없었다. 같은 날짜 KST GA4에서 가이드 조회·건반 재생·PDF 클릭·악보 이동과 해당 가이드로 시작한 Google 자연 검색 세션의 작은별 PDF 클릭은 반환 행이 없었다. App Store Connect 인증 미설정으로 지표는 미조회이며 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 검색 제목·설명과 첫 화면 바로가기를 갱신했다. 공개된 작은별 Studio 모델의 첫 마디에서 도·도·솔·솔과 박 순서를 읽어 오선에 표시한다. 모차르트 K.265 주제 판본의 2/4박자 두 마디에 걸친 음열을 확인했고, 실습은 이미 제공하는 한 옥타브 아래의 4/4 오른손 편곡을 따른다. 같은 음열의 기존 80 BPM 음원과 건반표 PDF·작은별 PDF를 재사용한다. 첫 마디 듣기는 `score_piano_first_measure_play`로 집계한다. [운영 가이드](https://ddirori.com/score/guides/piano-notes/) · [모차르트 디지털 에디션](https://dme.mozarteum.at/DME/objs/pdf/nma_199_49_57.pdf#page=1)
- 음원이 0.75초 간격의 C4·C4·G4·G4 네 음이며 재생 시간이 3초임을 확인했다. 정적 검사 두 구성과 Chromium 레이아웃 192개·검사 1433개를 통과했다. 모의 GA에서 재생 이벤트를 기존 건반표 PDF·악보 이동과 구분했다. `7d35d45`의 Pages 배포가 17:31:40 KST에 완료됐다. 운영 가이드·음원·PDF 두 개·사이트맵이 빌드본과 일치하고 iPhone 15·iPad Pro 11·데스크톱 WebKit에서 첫 마디 이동, 실제 재생과 작은별 PDF 다운로드를 확인했다. QA는 집계에서 제외했다. IndexNow는 17:33:02 KST에 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48952663337)
- 12/18에 재크롤링을 확인하고, 12/23에 [저장한 조회 조건](piano-first-measure-requests.json)으로 12/3~9와 12/13~19 PT의 국내 Google 웹 확정 노출·클릭·검색어 및 12/3~9와 12/13~19 KST의 조회·건반 재생·악보 이동·PDF 클릭을 비교한다. 첫 마디 듣기는 공개 후 사용 수를 기록한다. 가이드로 시작해 작은별 PDF를 누른 Google 자연 검색 세션을 확인하며, 클릭은 저장 완료와 구분한다. 재크롤링이나 집계가 늦으면 판단을 보류한다. 실제 사용자 반응은 관찰 전이다.

### 12/12 피아노 트릴 기호와 연주법 공개

- ‘트릴 뜻’이나 ‘피아노 트릴 연주법’을 찾은 방문자가 두 예제를 듣고 관련 악보 읽기 안내로 이어지는지 본다. 기존 데이터랩 후보 비교에서 피아노 트릴·꾸밈음 묶음은 12/4~10 일간 평균 상대지수 26.50(7일)이었다. 같은 날짜의 별도 세부 비교에서 트릴 뜻·기호는 58.33(7일), 꾸밈음·장식음은 28.47(6일), 모르덴트는 20.83(1일)이었다. 피아노 트릴·연주법과 턴 기호는 반환 행이 없었다. 각 비교군의 전체 기간 최고값을 100으로 둔 지수다. [주제 후보 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_45386ae3c6ed2b3c8844cb5577722ba0) · [트릴 세부 검색어](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_7d6179c0f66ea2f477fe2023120b0e4d)
- 공개 전 URL은 HTTP 404였고 Google에 아직 알려지지 않았다. 12/3~9 PT 국내 Google 웹·이미지 검색의 확정 노출·클릭은 각각 0회였고 검색어 행은 없었다. 같은 날짜 KST GA4의 페이지 조회·예제 재생·관련 가이드 이동은 반환 행이 없었다. App Store Connect 실적은 인증 미설정으로 미조회이며 기존 목표는 노출 32→100회와 최초 다운로드 3→5건이다.
- 새 가이드에서 같은 레 2분음표에 tr 표시가 있는지 비교한다. 80 BPM 두 박 동안 레를 누른 소리와 레에서 시작해 레·미를 번갈아 여덟 음을 치는 소리를 제공한다. 시작음과 윗음이 판본·조표·임시표에 따라 달라질 수 있음을 설명하고 모차르트 K.265 주제의 실제 기호를 연결했다. 기존 스타카토·레가토와 높은음자리표 가이드에서 새 페이지로 연결한다. 예제 재생은 `score_trill_sample_play`, 관련 가이드 이동은 `score_trill_guide_click`으로 집계한다. 모의 수집에서 두 음원의 `key` 값을 대조했으며, GA4에 사용자 정의 측정기준이 없어 실적 조회는 예제 합계로 시작한다. [운영 가이드](https://ddirori.com/score/guides/trill/) · [MEI 표기](https://music-encoding.org/guidelines/v5/content/cmn.html#cmnOrnamentsTrills) · [모차르트 디지털 에디션](https://dme.mozarteum.at/DME/objs/pdf/nma_199_49_57.pdf#page=1)
- WAV의 두 예제는 각각 1.5초다. 한 음을 유지하는 예제는 MIDI 62, 번갈아 치는 예제는 0.1875초 간격의 MIDI 62·64 네 쌍임을 대조했다. 운영·스테이징 정적 검사와 Chromium 레이아웃 196개·검사 1458개를 통과했다. `5b7b795`의 Pages 배포는 17:41:22 KST에 완료됐다. 운영 HTML·연결 가이드·음원·사이트맵이 빌드본과 일치했다. iPhone 15·iPad Pro 11·데스크톱 WebKit에서 두 음원의 재생과 가이드 이동을 확인했고 QA를 집계에서 제외했다. IndexNow는 17:41:53 KST에 새 주소를 접수했다(HTTP 200). [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48953535262)
- 12/18에 Google 크롤링·색인을 확인한다. 12/23에 [저장한 조회 조건](trill-acquisition-requests.json)으로 첫 일주일의 국내 Google 웹 확정 노출·클릭·검색어(12/13~19 PT)와 GA4(12/13~19 KST)의 페이지 조회·예제 재생·관련 가이드 이동을 확인한다. 조회가 반환되고 색인이 확인된 뒤 검색 반응을 판단한다. 공개 후 실제 사용자 반응은 관찰 전이다.


### 12/12 바이올린 1포지션 라장조 운지표 공개

- **가설** — 바이올린 운지법이나 운지표를 찾는 초보자가 D현과 A현의 1포지션 표를 검색에서 발견하고, 라장조 한 옥타브의 기준음을 재생한다.
- **검색어 선택** — [네이버 데이터랩 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_55533c0fe2c5735a6f3648acc679be72)의 11/12~12/10 조회에서 최근 7일(12/4~10) 중 운지법·운지표는 6일 평균 상대지수 27.35, 바이올린 음계는 4일 평균 16.67, 바이올린 조율은 7일 평균 57.14였다. 라장조 음계와 1포지션으로 좁힌 묶음은 반환 행이 없었다. 평균은 반환일 기준이며 검색량은 제공되지 않는다.
- **배포 전** — Search Console 12/3~9 PT의 대한민국 확정 웹·이미지 실적에서 운지표 URL과 기존 조율 URL은 각각 노출 0회·클릭 0회, 검색어 행 없음이었다. URL 검사에서 두 URL 모두 Google에 아직 알려지지 않은 상태였고 새 URL의 배포 전 HTTP 응답은 404였다. GA4 12/3~9 KST의 대한민국 운영 호스트, 기존 QA 제외 조건과 페이지·이벤트 필터에서 운지표·조율·조표의 반환 행은 없었다. App Store Connect는 조회 키가 없어 미조회다.
- **변경** — [바이올린 운지표](https://ddirori.com/score/guides/violin-fingering/)에서 D현 D4·E4·F♯4·G4, A현 A4·B4·C♯5·D5를 각각 개방현·검지·중지·약지로 제시한다. 라장조 상행 80 BPM·6초 합성 기준음을 넣고 기존 바이올린 조율·조표 가이드와 왕복 링크를 연결했다. [야마하 운지 자료](https://www.yamaha.com/en/musical_instrument_guide/violin/play/play003.html), [NHME 1포지션 표](https://www.nhme.org/_media/violin-scales4.pdf#page=8).
- **검증·배포** — 스테이징·운영 정적 검증, 브라우저 레이아웃 200개·검사 1484개, 여덟 음의 WAV 주파수와 0–3 운지 대조를 통과했다. iPhone·iPad·데스크톱 WebKit에서 표, 가로 넘침, 실제 재생 및 가이드 동선을 확인했다. 모의 GA에서 `score_violin_scale_open`, `score_violin_scale_play`, `score_violin_scale_guide_click`을 검증했고 운영 QA 접속은 GA 요청 없이 완료했다. GitHub Pages [배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48955536928) 커밋 `73e676b`, 18:03:24 KST. 대표 URL·연결 페이지·음원·사이트맵은 HTTP 200 및 빌드와 일치했다. IndexNow는 18:05:26 KST, HTTP 200로 접수됐다.
- **다음 확인** — 12/18 KST에 URL 검사로 최초 발견·색인 상태와 대표 URL을 확인한다. 12/23 KST에 [저장된 요청](violin-fingering-acquisition-requests.json)으로 공개 후 첫 7일 Search Console 12/13~19 PT, GA4 12/13~19 KST를 읽고, 한국 검색에서 운지법·운지표 노출과 기준음 재생이 생겼는지 확인한다. 사용자 반응은 관찰 전이다. App Store 노출 32→100회 및 최초 다운로드 3→5건 목표를 유지한다.


### 12/12 소프라노 리코더 운지표 공개

- **가설** — 리코더 운지법이나 운지표를 검색한 초보자가 소프라노 리코더에서 막을 구멍을 찾고 다장조 상행 기준음을 재생한다.
- **검색어 선택** — [네이버 데이터랩 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_8d4821e3dfc2680b0bbc6a58c36049ca)의 11/12~12/10 조회에서 12/4~10의 반환일 평균 상대지수는 리코더 운지법·운지표 59.29(7일), 악보 임시표 8.60(6일), 피아노 반주법 7.10(5일), 피아노 스케일·음계 6.67(5일)였다. 피아노 양손 연습은 반환 행이 없었다. 평균은 반환일 기준이며 절대 검색량은 제공되지 않는다.
- **배포 전** — 새 URL은 HTTP 404였고 Google에 아직 알려지지 않았다. 12/3~9 PT 국내 Google 웹·이미지 확정 실적은 각각 노출 0회·클릭 0회, 검색어 행 없음이었다. 기존 메트로놈은 색인 상태에서 국내 웹 노출 4회·클릭 0회를 기록했다. 같은 날짜의 KST GA4에서 대한민국·운영 호스트·QA 제외 조건으로 운지표, 메트로놈, 음표 가이드와 스코어의 해당 이벤트를 조회했을 때 반환 행은 없었다. App Store Connect는 이전 점검에서 인증 미설정으로 미조회다.
- **변경** — [운영 가이드](https://ddirori.com/score/guides/recorder-fingering/)는 낮은 도부터 높은 도까지 실제 음높이 C5~C6와 뒤 엄지 0번·앞 1~7번의 운지를 제공한다. 파는 독일식 0–4, 바로크식 0–4와 6·7을 막는다. 80 BPM 6초 합성 기준음으로 연습하고 80 BPM 메트로놈과 높은음자리표 계이름으로 이어진다. 기존 두 도구에서 운지표로 돌아오는 링크도 추가했다. [야마하 운지표](https://data.yamaha.com/files/download/other_assets/5/656985/recorder_pla_201604_R1_web.pdf#page=1).
- **검증·배포** — 두 빌드 구성에서 52개 페이지와 1,895개 내부 참조를 검증했다. WAV의 실제 기본 주파수 여덟 개와 제조사 도표의 아홉 운지 조합, 320px 화면에서 스크립트 없이 표·키보드 이동, iPhone·iPad·데스크톱에서 네이티브 재생과 메트로놈 동선을 확인했다. 모의 GA에서 두 진입 위치의 `score_recorder_guide_open`, 기준음 `score_recorder_scale_play`, 후속 도구별 `score_recorder_guide_click`을 대조했다. 운영 QA는 GA 요청 없이 완료했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48956265722) 커밋 `0d41df4`가 18:11:34 KST에 반영됐다. 운영 HTML·음원·사이트맵은 HTTP 200 및 빌드와 일치했다. IndexNow는 18:11:53 KST에 HTTP 200로 접수했다.
- **다음 확인** — 12/18 KST에 URL 검사로 첫 크롤링·색인과 대표 URL을 확인한다. 12/23 KST에 [저장한 요청](recorder-fingering-acquisition-requests.json)으로 공개 후 첫 7일의 한국 Search Console 확정 노출·클릭·검색어(12/13~19 PT), GA4 가이드 진입·재생·도구 이동(12/13~19 KST)을 확인한다. 실제 사용자 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/12 조표 가이드에서 제자리표 앞뒤 마디 듣기

- **가설** — 제자리표 뜻을 찾은 초보자가 기존 조표 가이드에서 기호의 적용 범위를 읽고 두 예제 중 하나를 재생한다.
- **검색어 선택** — [네이버 데이터랩 세부 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_507f14b79558b658f2a938a6a1f3bf88)의 11/12~12/10 조회에서 마지막 7일(12/4~10)의 반환일 평균 상대지수는 제자리표 61.54(6일), 악보 샵·플랫 42.31(2일), 겹샵·겹플랫 42.31(2일)이었다. 악보 임시표·적용 범위와 올림표·내림표 묶음은 반환 행이 없었다. 상대지수는 절대 검색량이 아니다. 기존 URL에 관련 설명이 있어 보강했다.
- **배포 전** — 현재 조표 URL은 Google 색인과 자체 대표 URL을 확인했다. 마지막 크롤링은 12/8 13:39:32 KST였다. Google Search Console 12/3~9 PT 대한민국 웹 검색 확정 실적은 ‘샵 순서’ 노출 1회·클릭 0회였다. 이미지 검색은 노출·클릭이 모두 0회였고 검색어 반환 행은 없었다. 같은 날짜 KST GA4의 해당 URL 조회·조표 선택·건반 재생·악보 이동은 기존 대한민국·QA 제외 조건으로 조회했을 때 반환 행이 없었다. App Store Connect는 최근 점검에서 인증 미설정으로 미조회다.
- **변경** — 기존 [조표 가이드](https://ddirori.com/score/guides/key-signatures/#accidental-practice)의 제목과 설명에 제자리표를 추가하고, 첫 화면에서 예제로 이동할 수 있게 했다. 같은 오선 위치의 파(F4)를 2/4박자 두 마디에 두었다. 조표에 파♯가 있을 때 ♮가 붙으면 파·파 다음 파♯가 나며, 조표에 기호가 없을 때 ♯가 붙으면 파♯·파♯ 다음 파가 난다. 두 예제는 80 BPM·3초다. 조표 선택기와 엘리제를 위하여 악보 이동을 유지했다. [임시표 규칙](https://odp.library.tamu.edu/stepstomusictheory/chapter/more-basics/) · [임시표와 조표의 관계](https://odp.library.tamu.edu/stepstomusictheory/chapter/major-scales-keys/).
- **검증·배포** — 운영·스테이징 정적 검사, WAV의 주파수·반복음·끝음 길이, 320px 키보드 이동과 스크립트 없이 오선·음원 표시를 검증했다. iPhone·iPad·데스크톱에서 재생, 기존 조표 선택기와 악보 링크가 동작했다. 모의 GA에서 `score_accidental_jump`와 `score_accidental_sample_play` 두 종류의 이벤트를 확인했고 QA는 수집에서 제외했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48958425228) 커밋 `c903ad4`가 18:34:59 KST에 완료됐고 운영 HTML·WAV·사이트맵이 HTTP 200 및 빌드와 일치했다. IndexNow는 18:35:23 KST에 HTTP 200로 접수했다.
- **다음 확인** — 12/18 KST에 Google URL 검사의 재크롤링 시각을 확인한다. 12/23 KST에는 [저장한 요청](accidental-example-requests.json)으로 12/3~9와 12/13~19 PT의 국내 웹 확정 노출·클릭·검색어를 비교하고, 12/3~9와 12/13~19 KST의 GA4 조회·관련 악보 이동을 읽는다. 새 바로가기와 재생 이벤트는 배포 뒤 발생 건수를 확인한다. 같은 날 조표 선택기와 관련 링크도 바뀌었으므로 페이지 전체 수치에서 제자리표 변경의 효과를 따로 추정하기는 어렵다. ‘제자리표’ 관련 검색어와 전용 예제 이벤트를 우선 확인한다. 공개 후 사용자 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/12 초보 기타 코드표와 60 BPM 연습 공개

- **가설** — 기타 코드표나 초보 운지법을 검색한 방문자가 코드표에서 줄과 프렛을 확인한 뒤 기준음을 재생하거나 메트로놈으로 이동한다.
- **검색어 선택** — [네이버 데이터랩 후보 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_ccfb7532c0d584c745a0e44b6ba87852)의 11/12~12/10 조회에서 마지막 7일(12/4~10)의 반환일 평균 상대지수는 기타 코드표·운지 78.01(7일), 우쿨렐레 튜닝 21.12(7일), 바이올린 활 잡는 법 2.84(2일), 피아노 반주법 2.34(5일), 피아노 스케일·음계 2.20(5일)이었다. 상대지수는 절대 검색량이 아니다.
- **배포 전** — 코드표 URL은 HTTP 404로 Google에 알려지지 않았다. 12/3~9 PT 국내 웹·이미지 확정 실적에서 노출·클릭은 각각 0회였고 검색어 행이 없었다. 같은 조건에서 기존 조율 가이드는 Google에 색인됐고 웹 노출 9회·클릭 0회였다. 대표 URL이 일치했고 ‘기타 튜닝 음’의 노출은 4회였다. 12/3~9 KST GA4의 운영 호스트·대한민국·QA 제외 조건에서 코드표, 조율 가이드와 메트로놈의 해당 이벤트는 반환 행이 없었다. App Store Connect 지표는 최근 인증 점검에서 미조회다.
- **변경** — [운영 코드표](https://ddirori.com/score/guides/guitar-chords/)는 표준 조율의 G(320003)·Em(022000)·C(x32010)·D(xx0232)를 왼손 손가락 번호와 개방현, 치지 않는 줄로 표시한다. 코드마다 굵은 줄에서 가는 줄 순서의 합성음을 제공한다. G→Em→C→D를 60 BPM, 코드당 네 박으로 바꾸는 연습과 기존 조율 가이드를 연결했다. 조율 가이드에도 코드표 바로가기를 넣었다. [Fender G·C·D](https://www.fender.com/articles/chords/essential-beginner-chords-g-c-d) · [Fender Em](https://www.fender.com/articles/chords/learn-how-to-play-e-minor-chord).
- **검증·배포** — 두 빌드의 53개 페이지 및 내부 참조 1,933개, 제조사 운지표와 21개 줄별 실제 음높이를 검증했다. 320px에서 스크립트 없이 키보드 이동과 코드표 표시를, iPhone·iPad·데스크톱에서는 재생과 60 BPM 동선을 확인했다. 모의 GA에서 조율 가이드 진입 `score_guitar_chord_open`, 코드별 `score_guitar_chord_play`, 후속 동선 `score_guitar_chord_next`를 확인했고 QA는 수집에서 제외했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48958932708) 커밋 `30fded5`가 18:40:36 KST에 완료됐다. 운영 HTML·WAV·사이트맵을 빌드와 대조했고 IndexNow는 18:40:54 KST, HTTP 200로 접수됐다.
- **다음 확인** — 12/18 KST에 Google 첫 발견·색인과 대표 URL을 확인한다. 12/23 KST에는 [저장한 요청](guitar-chord-acquisition-requests.json)으로 공개 후 첫 7일의 한국 웹 검색 확정 노출·클릭·검색어(12/13~19 PT), GA4 페이지 조회·기준음 재생·메트로놈/조율 이동(12/13~19 KST)을 읽는다. 실제 사용자 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/12 우쿨렐레 GCEA 기준음과 로우 G 비교 공개

- **가설** — 우쿨렐레 튜닝을 검색한 초보자가 표준 GCEA 중 필요한 줄의 기준음을 재생하거나 스코어 튜너 안내로 이동한다.
- **검색어 선택** — [네이버 데이터랩 후보 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_ccfb7532c0d584c745a0e44b6ba87852)에서 우쿨렐레 튜닝은 앞서 공개한 기타 코드표에 이어 두 번째였다(12/4~10의 반환일 평균 상대지수 21.12, 7일). [별도 세부 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_3660de6e93782298a241d1199a2a9475)의 11/12~12/10 조회에서 마지막 7일 우쿨렐레 튜닝·조율은 평균 54.65(7일)였고, 튜닝 음·하이 G와 로우 G·GCEA 묶음에는 반환 행이 없었다. 각 수치는 서로 다른 비교군의 상대지수다.
- **배포 전** — 새 URL은 HTTP 404였고 Google에 알려지지 않았다. 12/3~9 PT 국내 확정 웹·이미지 실적은 각각 노출·클릭 0회이고 검색어 행은 없었다. 같은 날짜 KST GA4에서 운영 호스트·대한민국·QA 제외 조건으로 새 가이드와 연결 페이지의 해당 이벤트를 요청했을 때 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [운영 가이드](https://ddirori.com/score/guides/ukulele-tuning/)에 4번 G4·3번 C4·2번 E4·1번 A4 순서의 표준 조율음과 로우 G용 4번 줄 G3를 제공했다. 기존 기타 가이드와 양쪽으로 연결하고 스코어 튜너 안내로 이어지게 했다. [Lanikai 조율 안내](https://lanikaiukuleles.com/wp-content/uploads/2023/03/Lanikai_CareGuide_2023.pdf#page=5) · [Kala 하이 G와 로우 G](https://support.kalabrand.com/hc/en-us/articles/360028870411-What-Is-The-Difference-Between-High-G-and-Low-G-Tuning).
- **검증·배포** — 두 빌드의 정적 검증과 다섯 WAV의 실제 주파수·4초 길이를 확인했다. 320px에서 자바스크립트 없이 표기와 키보드 이동을 확인했다. iPhone·iPad·데스크톱에서는 두 G음 재생, 다른 음을 켰을 때 앞 음 정지, 스코어 튜너 링크를 확인했다. 모의 GA의 `score_ukulele_guide_open`, `score_ukulele_reference_play`, `score_ukulele_next`를 확인했고 운영 QA는 수집에서 제외했다. ‘우쿨렐레’의 두 글자가 추가된 웹 글꼴은 150,444바이트로, 검사 상한은 150 KiB로 적용했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48984612234) 커밋 `426e57f`가 23:18:42 KST에 완료됐다. 운영 HTML·음원·사이트맵과 빌드가 일치했고, IndexNow는 23:19:04 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/18 KST에 Google 첫 크롤링·색인·대표 URL을 확인한다. 12/23 KST에는 [저장한 요청](ukulele-tuning-acquisition-requests.json)으로 공개 후 첫 7일의 국내 웹 검색 확정 노출·클릭·검색어(12/13~19 PT), GA4 조회·기준음·튜너 이동(12/13~19 KST)을 확인한다. 공개 후 이용자 반응은 관찰 전이다. App Store 노출 32→100회 및 최초 다운로드 3→5건 목표를 유지한다.


### 12/12 초보 우쿨렐레 코드표와 손가락 전환 연습 공개

- **가설** — 우쿨렐레 코드나 코드표를 검색한 초보자가 네 코드의 손가락을 확인하고 기준음을 재생하거나 메트로놈으로 이동한다.
- **검색어 선택** — [네이버 데이터랩 후보 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_82c651f2c34d9a11c6fd162426f98157)의 11/12~12/10 조회에서 마지막 7일(12/4~10)의 반환일 평균 상대지수는 우쿨렐레 코드표 65.27(7일), 바이올린 활 4.42(2일), 기타 타브 악보 읽기 3.87(4일), 피아노 음계 3.43(5일), 기타 카포 사용법 2.76(1일)이었다. 최근 공개한 조율 가이드와 이어지고 비교군에서 상대지수가 높아 골랐다. 수치는 절대 검색량이 아니다.
- **배포 전** — 새 URL은 HTTP 404였고 Google에 알려지지 않았다. 12/3~9 PT 국내 확정 웹·이미지 검색의 노출·클릭은 각각 0회였고 검색어 반환 행이 없었다. 같은 날짜 KST의 GA4에서 운영 호스트·대한민국·QA 제외 조건으로 코드표 및 조율·메트로놈의 지정 이벤트를 요청했을 때 행이 반환되지 않았다. App Store Connect는 최근 인증 점검에서 미조회다.
- **변경** — [운영 코드표](https://ddirori.com/score/guides/ukulele-chords/)에 하이 G GCEA의 C(0003)·Am(2000)·F(2010)·G7(0212) 운지와 4→1번 줄 합성음을 제공한다. Am→F에서 4번 줄 2프렛의 중지, F→G7에서 2번 줄 1프렛의 검지를 두는 전환을 추가했다. 코드당 네 박으로 바꾸는 60 BPM 메트로놈과 기존 조율에 연결하고 조율에서도 코드표를 열 수 있게 했다. [Fender 초보 코드](https://www.fender.com/articles/chords/ukulele-chords-for-beginners) · [Ukulele Tricks G7 운지](https://ukuleletricks.com/ukulele-chords/g/7/).
- **검증·배포** — 운영·스테이징 정적 검증과 네 코드 16개 음의 실제 주파수, 기존 기타 코드표의 HTML·네 음원 일치를 확인했다. 320px에서 스크립트 없이 키보드 이동과 프렛 표시를 확인했고 iPhone·iPad·데스크톱에서 재생과 60 BPM 이동을 검증했다. 모의 GA의 `score_ukulele_chord_open`, `score_ukulele_chord_play`, `score_ukulele_chord_next`를 확인했고 운영 QA는 수집에서 제외했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48985609828) 커밋 `6a489fd`가 23:28:56 KST에 반영됐다. 운영 HTML·공유 CSS·WAV·사이트맵과 빌드는 일치했고, IndexNow는 23:29:14 KST, HTTP 200로 접수됐다.
- **다음 확인** — 12/18 KST에 Google 첫 크롤링·색인과 대표 URL을 확인한다. 12/23 KST에는 [저장한 요청](ukulele-chord-acquisition-requests.json)으로 공개 후 첫 7일의 한국 웹 검색 확정 노출·클릭·검색어(12/13~19 PT), GA4의 조율에서 코드표로 이동·기준음 재생·후속 도구 이동(12/13~19 KST)을 확인한다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/12 기타 타브 악보 네 박 예제 공개

- **가설** — 기타 타브 악보를 검색한 초보자가 여섯 줄의 방향과 프렛 번호를 확인하고, 같은 박의 두 음을 듣거나 메트로놈으로 이동한다.
- **검색어 선택** — [네이버 데이터랩 후보 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_1189576610c5f27afe63eb127e613a2e)의 11/12~12/10 조회에서 12/4~10의 반환일 평균 상대지수는 기타 타브 악보 80.54(7일), 초보 피아노 연습곡 13.79(5일), 피아노 음계·손가락 12.41(5일), 기타 카포 사용법 8.62(1일)였다. 피아노 양손 연습은 반환 행이 없었다. 타브 묶음은 읽기와 악보를 찾는 검색어를 함께 포함하므로 전체 지수를 읽기 가이드의 수요로 해석하기는 어렵다.
- **배포 전** — 새 URL은 HTTP 404였고 Google에 알려지지 않았다. 12/3~9 PT 국내 웹·이미지 확정 실적은 각각 노출·클릭 0회였고 검색어 반환 행은 없었다. 같은 날짜 KST GA4에서 운영 호스트·대한민국·QA 제외 조건으로 새 페이지와 연결되는 코드표·메트로놈의 지정 이벤트를 요청했을 때 행이 반환되지 않았다. App Store Connect는 최근 인증 점검에서 미조회다.
- **변경** — [운영 예제](https://ddirori.com/score/guides/guitar-tab/)에서 1번 줄 E4부터 6번 줄 E2까지의 줄 순서와 0·프렛 숫자를 보여준다. 60 BPM의 자체 예제에서 E4→G4→C4를 치고, 넷째 박에는 E4와 C4를 한꺼번에 튕긴다. 기존 코드표와 서로 연결하고 조율·메트로놈 이동을 제공한다. [Fender 타브 표기 참고](https://www.fender.com/articles/techniques/how-to-read-tabs).
- **검증·배포** — 운영·스테이징 정적 검사, 다섯 위치와 각 1초 구간의 음높이를 확인했다. 마지막 박의 두 음을 같은 두 시간 구간에서 모두 검출했다. 320px와 스크립트 없이 키보드로 예제 이동, iPhone·iPad·데스크톱에서 재생과 60 BPM 동선을 검증했다. 모의 GA에서 `score_guitar_tab_open`, `score_guitar_tab_play`, `score_guitar_tab_next`를 확인했고 운영 QA는 수집에서 제외했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48986556270) 커밋 `6ab5fd2`가 23:38:41 KST에 반영됐다. 운영 HTML·음원·사이트맵은 빌드와 일치했고 IndexNow는 23:38:59 KST, HTTP 200로 접수됐다.
- **다음 확인** — 12/18 KST에 Google 첫 발견·색인과 대표 URL을 확인한다. 12/23 KST에는 [저장한 요청](guitar-tab-acquisition-requests.json)으로 공개 후 첫 7일의 국내 웹 검색 확정 노출·클릭·검색어(12/13~19 PT)와 GA4의 코드표 진입·예제 재생·후속 이동(12/13~19 KST)을 확인한다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/12 초보 피아노 네 곡을 악보 목록 앞으로 이동

- **가설** — 초보 피아노 악보를 검색해 기존 목록에 들어온 사람이 전체 목록을 읽기 전에 연습곡을 골라 한글 계이름을 연다.
- **검색어 선택** — [네이버 데이터랩 세부 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_31e8544f7b387d2c94bef01bc4d60f97)의 11/12~12/10 조회에서 12/4~10 ‘초보 피아노 악보’ 묶음은 7일 평균 상대지수 58.18이었다. 쉬운 곡·초보 곡, 피아노 연습곡, 한 손 피아노 악보 묶음은 같은 구간에 행이 없었다. 검색량 추정치 대신 비교 기간 내 상대 신호로 사용했다.
- **배포 전** — 기존 목록 URL은 색인됐으며 Google 대표 주소가 일치했다. 마지막 크롤링은 11/30 01:26:32 KST였다. 12/3~9 PT 국내 Google 웹 확정 노출은 6회·클릭 0회였고 ‘피아노 악보 pdf’는 3회였다. 이미지 노출·클릭은 0회였다. 동일 날짜의 KST GA4에서 목록은 Google 자연 검색 조회 2회(2세션), 징글벨 조회 1회(1세션)였다. 지정한 기존 계이름·PDF·스토어 이벤트와 목록을 첫 페이지로 방문한 세션의 대상 곡 PDF에는 반환 행이 없었다. App Store Connect는 최근 점검에서 인증 미설정으로 미조회다.
- **변경** — [운영 목록](https://ddirori.com/score/sheet-music/)의 한 손·클래식 목록 앞에 나비야, 작은별, 징글벨 후렴, 고향의 봄을 두었다. 각 카드에서 기존 계이름으로 직접 이동하며 징글벨은 17마디부터 열린다. 첫 화면에 초보 연습곡과 전체 악보·PDF로 가는 링크를 두고 기존 연습 도구는 목록 아래에서 제공한다. 검색 설명에 초보 연습곡과 PDF를 명시했다.
- **검증·배포** — 네 곡의 Studio 모델에서 첫 연습 마디와 문구를 대조했다. 운영·스테이징 정적 검사와 320px 키보드 이동, 390×844 첫 화면의 첫 PDF, iPhone·iPad·데스크톱의 계이름 이동 및 실제 PDF 저장을 확인했다. 모의 GA에서 네 선택의 `score_beginner_pick_click`과 기존 `score_sheet_note_names_click`·`score_pdf_download_click`을 구분했다. 운영 QA는 GA에 보내지 않았다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48987706421) 커밋 `a93ff86`가 23:50:26 KST에 반영됐다. 운영 목록·관련 곡·CSS·PDF·사이트맵은 빌드와 일치했고 IndexNow는 23:50:46 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/18 KST에 Google 재크롤링을 확인한다. 12/23 KST에는 [저장한 요청](beginner-piano-catalog-requests.json)으로 12/3~9와 12/13~19 PT의 국내 웹 검색 확정 노출·클릭·검색어, 12/3~9와 12/13~19 KST의 GA4 목록·대상 곡 조회와 PDF 버튼 이벤트를 비교한다. 새 선택 이벤트는 배포 후 건수를 본다. 첫 페이지가 목록인 세션의 PDF 버튼은 보조로 보며, 선택 클릭의 후속 시퀀스나 저장 완료를 뜻하지 않는다. Google의 재크롤링이 12/11 개선과 이번 변경을 함께 반영하면 검색 실적 변화의 원인 분리가 어렵다. 공개 후 사용자 반응은 관찰 전이다. App Store 노출 32→100회 및 최초 다운로드 3→5건을 유지한다.


### 12/13 다장조와 다단조 자연 단음계 비교 공개

- **가설** — 장음계·단음계 또는 피아노 음계를 검색한 초보자가 같은 도로 시작하는 두 음계를 비교하고 기준음을 재생한다.
- **검색어 선택** — [네이버 데이터랩 후보 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_ec4250eb7313fe6f2b941bd547cfd463)의 11/12~12/10 조회에서 마지막 7일(12/4~10) 반환일 평균 상대지수는 장음계·단음계 38.10(3일), 피아노 음계·운지 25.71(5일), 피아노 코드 반주법 23.57(5일)이었다. 반음·온음과 왼손 연습은 반환 행이 없었다. 서로 다른 반환일의 평균이며 절대 검색량은 제공되지 않는다. 비교 의도와 피아노에서 바로 연습할 수 있는 범위가 겹쳐 이 주제를 선택했다.
- **배포 전** — 새 URL은 HTTP 404였고 Google에 알려지지 않았다. 12/3~9 PT 국내 확정 웹·이미지 검색은 각각 노출과 클릭이 0회였고 검색어 행은 없었다. 같은 날짜의 KST GA4에서 대한민국 운영 호스트·QA 제외 조건으로 새 페이지와 기존 조표·건반 가이드의 지정 조회·이벤트를 요청했을 때 반환 행이 없었다. App Store Connect는 최근 점검에서 인증 미설정으로 미조회다.
- **변경** — [운영 가이드](https://ddirori.com/score/guides/major-minor-scales/)에서 다장조 C4·D4·E4·F4·G4·A4·B4·C5와 다단조 자연 단음계 C4·D4·E♭4·F4·G4·A♭4·B♭4·C5를 각각 80 BPM으로 들을 수 있다. 미–파·시–높은 도와 레–미♭·솔–라♭의 반음 위치, 바뀌는 세 건반을 표시했다. 조표·건반 가이드와 왕복 연결을 추가했다. [OpenLearn 장음계와 단음계](https://www.open.edu/openlearn/mod/oucontent/view.php?id=1791&printable=1).
- **검증·배포** — 두 구성의 정적 검사와 16개 음의 WAV 주파수 및 반음 배열을 확인했다. 320px에서 스크립트 없이 키보드로 이동했고, iPhone·iPad·데스크톱에서 두 음원 재생과 음원 전환, 건반 가이드 이동을 검증했다. 모의 GA에서 `score_scale_compare_open`, `score_scale_compare_play`, `score_scale_compare_next`를 확인하고 운영 QA를 제외했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/48992321929) 커밋 `405b62d`가 00:35:54 KST에 반영됐다. 운영 HTML·연결 페이지·WAV·사이트맵과 빌드는 일치했고, IndexNow는 00:36:15 KST, HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google 첫 발견·색인과 대표 URL을 확인한다. 12/24 KST에는 [저장한 요청](scale-comparison-acquisition-requests.json)으로 공개 후 첫 7일의 국내 확정 웹 검색 노출·클릭·검색어(12/13~19 PT)와 GA4 조회·기준음 재생·관련 가이드 이동(12/14~20 KST)을 읽는다. 배포일을 각각의 시간대에서 제외했으므로 두 날짜 범위가 다르다. 공개 후 사용자 반응은 관찰 전이다. App Store 노출 32→100회 및 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 다장조 피아노 양손 상행 운지표 공개

- **가설** — 피아노 스케일이나 손가락 번호를 검색한 초보자가 다장조 한 옥타브에서 손가락 교차를 확인하고 기준음을 듣거나 느린 메트로놈으로 이동한다.
- **검색어 선택** — [네이버 데이터랩 세부 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_f386a0a194da72f5fa7137bd0ec00650)의 11/12~12/10 조회에서 마지막 7일(12/4~10) 반환일 평균 상대지수는 피아노 스케일·음계 29.52(5일), 피아노 손가락 번호·운지 23.81(1일)이었다. 다장조 음계와 왼손 음계를 좁혀 조회했을 때는 반환 행이 없었다. 다장조는 범용 검색에 답하는 구체적 연습 예제로 선택했다.
- **배포 전** — 새 URL은 HTTP 404였고 Google에 알려지지 않았다. 12/3~9 PT 국내 확정 웹·이미지 검색은 각각 노출·클릭 0회였고 검색어 행은 없었다. 같은 날짜 KST의 GA4에서 대한민국·운영 호스트·QA 제외 조건으로 새 페이지와 기존 음계 비교·건반 가이드를 요청했을 때 지정 조회·이벤트 행이 없었다. App Store Connect는 최근 인증 점검에서 미조회다.
- **변경** — [운영 가이드](https://ddirori.com/score/guides/piano-scale-fingering/)의 C4~C5 한 옥타브에 오른손 1·2·3·1·2·3·4·5와 왼손 5·4·3·2·1·3·2·1을 표시했다. 오른손 미→파의 엄지와 왼손 솔→라의 중지 교차를 설명한다. 기존 80 BPM 다장조 WAV와 60 BPM 메트로놈을 연결했다. 음계 비교와 건반 계이름 가이드에서도 새 운지표를 열 수 있다. [Baylor Piano Basics 한 옥타브 음계](https://openbooks.library.baylor.edu/pianobasics/chapter/one-octave-major-scales/).
- **검증·배포** — 운영·스테이징 정적 검사, 운지표와 교차 위치, 기존 WAV의 8개 음높이와 바이트 일치를 확인했다. 320px에서 자바스크립트 없이 키보드 이동과 운지표가 동작했고 iPhone·iPad·데스크톱에서 재생과 60 BPM 연결을 확인했다. 모의 GA에서 `score_piano_scale_fingering_open`, `score_piano_scale_fingering_play`, `score_piano_scale_fingering_next`를 확인했고 운영 QA는 수집에서 제외했다. [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/49006691125) 커밋 `e60e04c`가 02:55:37 KST에 반영됐다. 운영 HTML·음원·사이트맵은 빌드와 일치했고 IndexNow는 02:55:56 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google 첫 크롤링·색인과 대표 URL을 확인한다. 12/24 KST에는 [저장한 요청](piano-scale-fingering-acquisition-requests.json)으로 공개 후 첫 7일 국내 확정 웹 검색 노출·클릭·검색어(12/13~19 PT)와 GA4 조회·기준음 재생·메트로놈 이동(12/14~20 KST)을 확인한다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회 및 최초 다운로드 3→5건을 유지한다.


### 12/13 기존 코드표에 왼손 반주 두 마디 추가

- **가설** — 피아노 코드표나 코드 반주를 검색한 초보자가 코드표에서 C→F 전환을 확인하고 반주를 듣거나 메트로놈을 연다.
- **검색어 선택** — [네이버 데이터랩 세부 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_da0f54a4ee89ca951084ea65e03d4204)의 11/12~12/10 비교에서 12/4~10 반환일 평균 상대지수는 피아노 코드표·기본 코드 74.48(7일), 피아노 코드 반주·반주법 8.76(5일)이었다. 왼손 반주·분산화음·코드 진행 묶음에는 행이 없었다. 기존 코드표에 더 넓은 코드표 수요와 연결되는 연습을 추가했다.
- **배포 전** — 코드표는 HTTP 200, 자체 대표 URL 선언, 사이트맵 등재, robots 허용을 확인했다. Google URL 검사에서는 ‘발견됨 - 현재 색인이 생성되지 않음’으로 마지막 크롤링과 Google 대표 URL이 반환되지 않았다. 12/3~9 PT 대한민국 확정 웹·이미지 검색에서 각각 노출·클릭 0회이고 검색어 행이 없었다. 같은 날짜 KST의 대한민국·운영 호스트·QA 제외 GA4에서 코드표 조회 및 기존 코드 재생·작은별·PDF·스토어 이벤트의 반환 행이 없었다. App Store Connect는 최근 인증 점검에서 미조회다.
- **변경** — [운영 코드표](https://ddirori.com/score/guides/piano-chords/#chord-accompaniment)에 C3·E3·G3에서 F3·A3·C4로 바뀌는 두 마디의 건반과 박 순서를 표시했다. 60 BPM에서 세 음을 동시에 누르거나 한 박에 한 음씩 눌러 둘째 음으로 돌아오는 두 음원을 비교한다. 첫 화면에서 예제로 이동하고 60 BPM 메트로놈 또는 작은별 반주로 이어진다. A4 코드표 PDF와 기존 코드 재생을 유지했다. [Baylor Piano Basics 반주 방식](https://openbooks.library.baylor.edu/pianobasics/chapter/accompaniment-styles/).
- **검증·배포** — 운영·스테이징 정적 검사, 두 WAV의 여덟 박 음높이·동시음, 기존 WAV 바이트 일치, 320px에서 키보드 이동과 스크립트 없이 표 표시를 검증했다. iPhone·iPad·데스크톱의 음원 전환, PDF 저장, 작은별과 60 BPM 이동이 동작했다. 모의 GA에서 섹션 이동, 두 방식 재생, 메트로놈 클릭을 구분했고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49007023417) 커밋 `0d58165`가 02:58:53 KST에 반영됐다. 운영 HTML·PDF·음원·사이트맵이 빌드와 일치했고 IndexNow는 02:59:17 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google URL 검사로 첫 크롤링과 색인을 확인한다. 12/24 KST에 [저장한 요청](piano-accompaniment-acquisition-requests.json)으로 기존 12/3~9와 공개 후 첫 7일(12/13~19 PT 및 12/14~20 KST)의 같은 필터를 비교한다. 첫 판단은 국내 검색 노출·클릭과 예제 재생 건수이며 PDF 클릭은 보조다. 새 이벤트는 배포 후 건수를 본다. 기본 GA4 보고서에서는 두 예제의 재생을 합계로 확인한다. 이전 12/12 코드표 변경도 Google 첫 크롤링에 포함될 수 있어 검색 변화의 원인은 분리하기 어렵다. 공개 후 사용자 반응은 관찰 전이다. App Store 노출 32→100회 및 최초 다운로드 3→5건을 유지한다.


### 12/13 크리스마스 캐럴 다섯 곡 합본 공개

- **가설** — 쉬운 캐럴 피아노 악보를 찾은 사람이 목록과 같은 다섯 곡을 한 번에 받을 수 있으면, 모음 방문이 합본 PDF 버튼 클릭으로 이어진다.
- **검색어 선택** — [네이버 데이터랩 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_6fa65800078e85b593d83ab11fd44290)의 11/12~12/10 조회에서 12/4~10 쉬운 캐럴 피아노 악보 묶음의 7일 평균 상대지수는 44.92였다. 기타 카포는 60.12, 기타 타브 악보는 11.46으로 각각 7일 값이 있었다. 캐럴은 시즌 검색 의도에 맞고 이미 색인된 목록과 기존 PDF로 행동을 관찰할 수 있어 선택했다.
- **배포 전** — 모음은 색인됐고 Google 대표 URL이 일치한다. 마지막 크롤링은 12/8 13:22:53 KST였다. 12/3~9 PT 국내 확정 웹 검색과 이미지 검색은 각각 노출·클릭 0회이며 검색어 행은 없었다. GA4는 대한민국·운영 호스트·QA 제외 조건에서 12/3~9와 12/4~10 KST 모음 조회와 PDF 클릭에 반환 행이 없었다. 4곡 합본 배포 다음 날부터의 12/8~10 KST도 반환 행이 없었다. App Store Connect는 최근 인증 점검에서 미조회다.
- **변경** — [캐럴 모음](https://ddirori.com/score/sheet-music/christmas-carols/)과 같은 순서로, 징글벨 2쪽·고요한 밤 거룩한 밤·천사들의 노래가·기쁘다 구주 오셨네·오 거룩한 밤 각 1쪽을 한 파일에 담았다. 첫 화면과 검색 설명을 5곡에 맞췄으며, A4 6쪽과 한글 책갈피를 안내한다. 합본 URL과 `score_pdf_download_click`의 `carol_collection` 위치는 기존 값을 사용한다.
- **검증·배포** — 합본 6쪽의 렌더가 각 스튜디오 PDF 원본과 픽셀 단위로 일치했고 책갈피는 1·3·4·5·6쪽을 가리켰다. 스테이징·운영 빌드와 320px에서 스크립트 없는 키보드 다운로드를 확인했다. iPhone·iPad·데스크톱에서 다운로드한 합본이 빌드와 일치했고 개별 악보 링크가 열렸다. 모의 GA에서 합본 클릭 1회와 기존 위치·파일명을 확인했고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49008882996) 커밋 `d776003`가 03:16:59 KST에 반영됐다. 운영 HTML·두 PDF·사이트맵은 빌드와 일치했고 IndexNow는 03:17:19 KST에 HTTP 200를 반환했다.
- **다음 확인** — 12/19 KST에 Google URL 검사의 재크롤링을 확인한다. 12/24 KST에는 [저장한 요청](carol-five-song-acquisition-requests.json)으로 첫 주의 국내 Google 확정 노출·클릭·검색어(12/13~19 PT)와 모음 조회·합본 PDF 버튼 클릭(12/14~20 KST)을 읽는다. 4곡 12/8~10과 5곡의 첫 3일도 같은 필터로 대조한다. 기존 이벤트는 클릭을 세므로 파일 저장 완료와 구분하며, 합본 버전은 배포 전후 날짜로 구분한다. 크리스마스가 가까워지면서 수요도 달라질 수 있으므로 건수와 경로를 기록한다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 기타 코드표에 카포 2프렛 비교 추가

- **가설** — 기타 카포나 코드표를 검색한 초보자가 같은 모양에서 실제 음이 바뀌는 이유를 확인하고, 비교 음원을 재생하거나 코드 전환을 연습한다.
- **검색어 선택** — [네이버 데이터랩 세부 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_6e39800a5f4135cbb7a6301e6b4d18c6)의 11/12~12/10 조회에서 12/4~10 반환일 평균 상대지수는 기타 카포·카포 61.79(7일), 기타 코드표 25.44(7일), 카포 사용법 0.61(1일)이었다. 카포 2프렛과 코드 변환 묶음은 반환 행이 없었다. 범용 신호와 기존 네 가지 코드의 연결을 근거로 코드표 안의 예제 하나를 골랐다.
- **배포 전** — 기존 코드표는 운영 HTTP 200, 자체 canonical과 index 허용, 사이트맵 등재가 확인됐다. Search Console에서는 아직 Google에 알려지지 않은 URL이었으며 마지막 크롤링과 Google 대표 URL은 반환되지 않았다. 12/3~9 PT 국내 확정 웹 및 이미지 검색은 각각 노출·클릭 0회, 검색어 반환 행 없음이었다. 같은 날짜 KST의 GA4에서 대한민국·운영 호스트·QA 제외 조건의 지정 조회와 기존 코드 재생·후속 이동 이벤트는 반환 행이 없었다. App Store Connect는 최근 인증 점검에서 미조회다.
- **변경** — [운영 코드표](https://ddirori.com/score/guides/guitar-chords/#guitar-capo)에서 카포 설치 위치와 G→A, Em→F♯m, C→D, D→E를 안내한다. 같은 G 모양의 기존 기준음과 카포 2프렛 기준음을 굵은 줄부터 비교한다. 기존 네 코드와 조율·타브·60 BPM 메트로놈 동선을 유지했다. [Fender 카포 설명](https://www.fender.com/articles/parts-and-accessories/what-is-a-capo).
- **검증·배포** — 운영·스테이징 정적 검사, 두 WAV의 여섯 줄 음높이와 각 줄 반음 두 칸 상승, 기존 WAV의 바이트 일치를 확인했다. 320px 키보드와 스크립트 없는 표, iPhone·iPad·데스크톱의 두 음원 재생과 연습 동선을 검증했다. 모의 GA에서 `score_guitar_capo_open`, `score_guitar_capo_play`, `score_guitar_capo_practice`를 확인했고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49009226016) 커밋 `a1a4e7a`가 03:20:09 KST에 공개됐다. HTTP 200과 운영 HTML·CSS·WAV·사이트맵의 빌드 일치를 확인했고 IndexNow는 03:20:38 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google 첫 크롤링·색인과 대표 URL을 확인한다. 12/24 KST에 [저장한 요청](guitar-capo-acquisition-requests.json)으로 첫 7일 국내 확정 검색 노출·클릭·검색어(12/13~19 PT)와 GA4 조회·예제 이동·재생·연습 이동(12/14~20 KST)을 읽는다. 기본 GA4 보고서는 두 음원의 재생 합계를 보여준다. Google 첫 크롤링에 기존 코드표와 카포 내용이 함께 반영되면 검색 변화의 원인을 분리하기 어렵다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 작은별 큰보표 양손 연습 추가

- **가설** — 악보 읽는 법을 검색한 초보자가 한 마디에서 두 손의 시작과 지속 시간을 확인하고, 양손 기준음을 듣거나 작은별 오른손 악보로 이동한다.
- **검색어 선택** — [네이버 데이터랩 세부 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_86772aa3b99d6000ca181899ed49b0f6)의 11/12~12/10 조회에서 12/4~10의 7일 평균 상대지수는 음표 종류 8.59, 악보 읽는 법 6.47, 악보 기호 2.33, 악상기호 1.31이었다. 음표 종류는 기존 길이 가이드가 다룬다. 오른손 첫 마디를 이미 제공하는 피아노 가이드에서 악보 읽기 예제를 두 손으로 확장했다.
- **배포 전** — 피아노 악보 가이드는 Google에 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 12/8 11:42:50 KST였다. 국내 12/3~9 PT 웹·이미지 검색 확정 수치는 각각 노출·클릭 0회, 검색어 반환 행 없음이었다. 같은 날짜 KST의 대한민국·운영 호스트·QA 제외 GA4에서 피아노 악보·낮은음자리표의 지정 조회·이벤트에 반환 행이 없었다. 같은 기간 App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [운영 가이드](https://ddirori.com/score/guides/piano-notes/#grand-staff-practice)에 4/4 큰보표를 하나 추가했다. 기존 작은별 첫 마디의 C4·C4·G4·G4는 오른손 4분음표 네 개로 표시하고 왼손 C3 온음표를 첫 박에 맞췄다. 80 BPM 기준음과 기존 작은별 오른손 악보의 계이름, 낮은음자리표를 연결했다. 낮은음자리표에서도 연습으로 이동할 수 있다. [Open Music Theory 큰보표](https://pressbooks.nebraska.edu/openmusictheory/chapter/the-keyboard-and-grand-staff/).
- **검증·배포** — 스테이징·운영 정적 검사와 WAV의 오른손 음 및 저음이 세 박 경계를 넘어 계속되는지 대조했다. 320px에서 스크립트 없이 첫 박의 위아래 정렬과 키보드 이동을 확인했고, iPhone·iPad·데스크톱에서 재생과 기존 악보 이동을 확인했다. 모의 GA에서 두 위치의 `score_grand_staff_open`, `score_grand_staff_play`, `score_grand_staff_sheet_click`을 확인했으며 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49010708133) 커밋 `f31d5b0`가 03:34:14 KST에 반영됐다. 운영 HTML·CSS·WAV·사이트맵과 빌드는 일치했고 IndexNow는 03:34:40 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google URL 검사로 재크롤링과 대표 URL을 확인한다. 12/24 KST에는 [저장한 요청](piano-grand-staff-acquisition-requests.json)으로 첫 주 국내 Google 검색 확정 노출·클릭·검색어(12/13~19 PT), GA4 조회·양손 예제 재생·악보 이동(12/14~20 KST)을 읽는다. 배포 전후 같은 필터를 사용하며 새 이벤트는 배포 후 건수를 본다. 기존 악보의 계이름 이동은 다운로드로 세지 않는다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 네 가지 박자표 읽기 공개

- **가설** — 박자표의 숫자를 검색한 초보자가 네 박자의 차이를 비교한 뒤 클릭 음원을 듣거나 해당 박자의 악보를 연다.
- **검색어 선택** — [네이버 데이터랩 후보 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_05ede7887bb193ecc52f43a345b4eaa4)의 11/12~12/10 조회에서 12/4~10 반환일 평균 상대지수는 박자표 읽기 34.21(4일), 장3도·완전5도 묶음 26.32(1일)였다. 음정 계산·피아노 음정·코드 자리바꿈 묶음은 반환 행이 없었다. 박자표 수요와 기존 악보 네 곡을 연결할 수 있어 이 주제를 골랐다.
- **배포 전** — 새 URL은 HTTP 404였고 Google에는 알려지지 않았다. 12/3~9 PT 대한민국 웹·이미지 확정 노출·클릭은 각각 0회였고 검색어 행은 없었다. 동일 날짜 KST의 GA4에서 대한민국·운영 호스트·QA 제외 조건으로 새 페이지와 음표 길이·겹박자·메트로놈의 지정 조회·이벤트를 요청했을 때 반환 행이 없었다. App Store Connect는 최근 인증 점검에서 미조회다.
- **변경** — [운영 가이드](https://ddirori.com/score/guides/time-signatures/)에서 2/4·3/4·4/4의 4분음표 박과 6/8의 점4분음표 두 박을 한 표에 표시했다. 8분음표가 1/3초 간격인 두 마디 클릭을 네 종류로 제공한다. 3/4와 6/8 클릭은 기존 음원을 재사용했다. 나비야·젓가락 행진곡·작은별·고요한 밤 거룩한 밤의 기존 연습 악보와 음표 길이·겹박자 가이드 두 곳에서 연결했다. [Open Music Theory 홑박자](https://pressbooks.nebraska.edu/openmusictheory/chapter/simple-meter-and-time-signatures/) · [겹박자](https://pressbooks.nebraska.edu/openmusictheory/chapter/compound-meters-and-time-signatures/).
- **검증·배포** — 운영·스테이징 정적 검사, Studio 악보의 각 첫 마디 박자, 오디오의 클릭 간격과 마디·묶음 시작 강세를 검증했다. 이전 음원 42개는 바이트 단위로 일치했다. 320px 화면에서 자바스크립트 없이 키보드 이동, iPhone·iPad·데스크톱에서 네 음원과 악보 이동을 확인했다. 모의 GA에서 두 진입 위치의 `score_time_signature_open`, 네 음원의 `score_time_signature_play`, 곡별 `score_time_signature_sheet_click`을 확인했고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49016151705) 커밋 `df4fd79`가 04:27:15 KST에 반영됐다. 운영 HTML·CSS·음원·사이트맵이 빌드와 일치했고 IndexNow는 04:27:39 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google 첫 크롤링·색인과 대표 URL을 확인한다. 12/24 KST에는 [저장한 요청](time-signatures-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭·검색어(12/13~19 PT)와 GA4 가이드 진입·강세 재생·악보 이동(12/14~20 KST)을 조회한다. 기본 GA4에서는 재생과 악보 이동을 이벤트별 합계로 본다. 악보 이동과 PDF 버튼 클릭은 각각 다른 행동이다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 초보 피아노 연습곡 세 곡 합본 공개

- **가설** — 쉬운 피아노 악보를 찾은 방문자가 목록 첫 화면에서 세 곡을 한 번에 받을 수 있으면, 무료 악보 목록 조회가 합본 PDF 버튼 클릭으로 이어진다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_7294e5efc5bdda9eeb1e6b1bd750b025)의 11/12~12/10 비교에서 12/4~10 평균 상대지수는 쉬운 피아노 악보 59.08, 나비야·작은별·고향의 봄 36.99, 피아노 계이름 악보 8.42였다. 세 묶음 모두 7일 값이 반환됐다. PDF·모음 묶음에는 반환 행이 없어서 합본은 페이지 안에서 행동으로 검증한다.
- **배포 전** — [무료 악보 목록](https://ddirori.com/score/sheet-music/)은 색인 상태였고 Google 대표 URL이 일치했다. 마지막 크롤링은 11/30 01:26:32 KST였다. 12/3~9 PT 대한민국 웹 검색 확정 노출은 6회, 클릭은 0회였다. ‘피아노 악보 pdf’가 3회였고 이미지 검색 노출은 0회였다. 12/3~9 KST GA4는 대한민국·운영 호스트·QA 제외 조건에서 목록의 Google 자연 검색 조회 2회와 징글벨 조회 1회를 반환했다. 같은 조건의 목록 PDF 버튼 클릭과 파일별 `linkUrl` 보고서는 반환 행이 없었다. App Store Connect는 최근 인증 점검에서 미조회다.
- **변경** — [초보 연습곡 합본](https://ddirori.com/assets/beginner-piano-three-songs-a4.pdf)에 작은별·나비야·고향의 봄 스튜디오 PDF를 1쪽씩 담고 각 곡의 한글 책갈피를 붙였다. 목록 첫 화면에서 받을 수 있고, 기존 네 곡의 계이름 바로가기와 개별 PDF를 유지했다. 기존 `score_pdf_download_click`에 `catalog_beginner_bundle` 위치, 합본 URL, 파일명을 넣는다.
- **검증·배포** — A4 3쪽의 렌더가 Studio 원본과 픽셀 단위로 일치하고 책갈피가 1·2·3쪽을 가리키는지 확인했다. 운영·스테이징 정적 검사, 320px에서 자바스크립트 없는 키보드 다운로드, iPhone·iPad·데스크톱의 합본과 개별 PDF 저장을 검증했다. 모의 GA에서 자바스크립트 모듈이 로드되기 전의 합본 클릭과 로드 후의 개별 클릭이 서로 다른 URL로 한 번씩 기록됐다. 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49016769703) 커밋 `0f17564`가 04:33:14 KST에 반영됐다. 운영 HTML·PDF·사이트맵은 빌드와 일치했고 IndexNow는 목록 디렉터리의 확인 파일로 요청했을 때 HTTP 422를 반환했다. 상위 /score/의 확인 파일로 다시 요청해 04:34:10 KST에 HTTP 200로 접수했다.
- **다음 확인** — 12/19 KST에 Google URL 검사로 재크롤링을 확인한다. 12/24 KST에 [저장한 요청](beginner-piano-bundle-acquisition-requests.json)으로 첫 주 국내 Google 확정 노출·클릭·검색어(12/13~19 PT)와 GA4 목록 조회·합본 및 개별 PDF 버튼 클릭(12/14~20 KST)을 비교한다. 파일별 보고서는 `linkUrl`에 표시된 합본 주소를 사용한다. 목록의 앞선 변경도 같은 크롤링에 반영될 수 있어, 검색 변화와 합본 클릭을 각각 관찰한다. 합본 클릭은 저장 완료와 구분한다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 아이패드 PDF 필기 사본 형식 안내

- **가설** — ‘아이패드 PDF 필기’를 검색한 방문자가 일반 PDF 사본과 편집 가능한 주석의 차이를 읽고, 나비야 예제를 받거나 App Store로 이동한다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_548865bac6fc6e5c366c81cfa81b3bc1)의 11/12~12/10 비교에서 12/4~10 반환일 평균 상대지수는 아이패드 PDF 필기 53.25(7일), 아이패드 악보 앱 31.82(5일)였다. 악보 필기·악보 정리·아이패드 PDF 악보 묶음에는 반환 행이 없었다. PDF 필기 중에서도 앱에서 지원하는 사본 형식에 답하도록 기존 가이드를 보강했다.
- **배포 전** — 기존 URL은 Google에 색인됐으며 대표 URL이 일치했다. 마지막 크롤링은 11/28 14:10:44 KST였다. 12/3~9 PT의 국내 확정 웹·이미지 검색은 각각 노출·클릭 0회, 검색어 반환 행 없음이었다. 같은 날짜 KST GA4에서 대한민국·운영 호스트·QA 제외 조건의 가이드 조회·예제 PDF 버튼 클릭·스토어 이동에는 반환 행이 없었다. App Store Connect는 Sales and Reports 인증 미설정으로 미조회다.
- **변경** — [아이패드 가이드](https://ddirori.com/score/guides/ipad-pdf/#share-pdf)의 검색 제목·설명을 ‘아이패드 PDF 필기’에 맞추고 목차에서 형식 선택으로 이어지게 했다. ‘필기 포함 PDF 공유/인쇄’에서 보기와 인쇄용 일반 PDF 사본 또는 지원되는 편집 가능 주석을 고르는 흐름을 안내한다. 나비야 예제에 표시한 뒤 파일에 저장하고 확인하는 방법과 한글 텍스트 주석의 형식별 차이를 적었다. 공개 버전 1.1.2 및 출시 소스 `9712d7cbf`의 선택 이름과 문구를 대조했다. [한국 App Store](https://apps.apple.com/kr/app/id6808164371).
- **검증·배포** — 운영·스테이징 정적 검사와 320px에서 자바스크립트 없이 키보드 이동·다운로드를 확인했다. iPhone·iPad·데스크톱에서 새 목차 이동, 실제 나비야 PDF 다운로드와 App Store 주소가 동작했다. 모의 GA의 `score_ipad_pdf_format_open`, 기존 PDF·스토어 클릭을 구분했고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49050033331) 커밋 `2b1f169`가 10:15:10 KST에 반영됐다. 운영 HTML·PDF·기존 촬영 이미지와 사이트맵이 빌드와 일치했으며, IndexNow는 10:15:22 KST에 HTTP 200를 반환했다.
- **다음 확인** — 12/19 KST에 Google URL 검사에서 재크롤링을 확인한다. 12/24 KST에 [저장한 요청](ipad-pdf-format-acquisition-requests.json)으로 첫 주 국내 Google 검색 확정 노출·클릭·검색어(12/13~19 PT), GA4 조회·형식 목차 이동·예제 PDF 클릭·App Store 이동(12/14~20 KST)을 확인한다. 직전 가이드 변경도 같은 크롤링에 포함될 수 있어 건수와 경로를 기록한다. App Store 목표는 노출 32→100회와 최초 다운로드 3→5건이다.


### 12/13 웹 메트로놈 6/8 연습 추가

- **가설** — 메트로놈을 검색하거나 박자 가이드에 온 초보자가 6/8의 큰 두 박을 60 BPM에서 시작하고 해당 악보를 열어 본다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_fd73bda946021406ab6b40feec1179c5)의 11/12~12/10 비교에서 12/4~10 반환일 평균 상대지수는 온라인 메트로놈 50.51(7일), 6/8박자 42.35(7일), 박자표 23.21(4일)이었다. 6/8 메트로놈 및 메트로놈 세분박에 반환 행이 없었다. 두 기존 접점에서 6/8 연습으로 이어지는 흐름을 검증한다.
- **배포 전** — [웹 메트로놈](https://ddirori.com/score/tools/metronome/)은 색인 상태였고 대표 URL이 일치했다. 마지막 크롤링은 12/4 06:12:02 KST였다. 12/3~9 PT 국내 웹 검색 확정 노출 4회, 클릭 0회였다. 검색어는 메트로놈·무료 메트로놈·박자 맞추기·피아노 메트로놈 각 1회였다. 이미지 노출·클릭은 각각 0회였다. 같은 날짜 KST의 대한민국·운영 호스트·QA 제외 GA4에서 지정 조회·재생·설정·악보 이동은 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — 점4분음표 BPM의 6/8 설정에서 작은 클릭을 셋씩 두 묶음으로 구분한다. 마디 첫 클릭과 둘째 큰 박을 다른 강세로 표시했고 60 BPM 바로가기, 두 박자 가이드의 사전 설정 링크와 고요한 밤 연습 악보를 연결했다. 기존 6박과 홑박자 설정을 제공한다. [Open Music Theory 겹박자](https://pressbooks.nebraska.edu/openmusictheory/chapter/compound-meters-and-time-signatures/).
- **검증·배포** — 운영·스테이징 정적 검사와 실제 AudioContext 예약값, 묶음 간격과 강세를 대조했다. 모바일·키보드에서 직접 설정과 사전 설정 링크, 기존 박자 전환과 정지를 검증했다. 모의 GA는 진입 `score_metronome_six_eight_open`, 직접 설정, 기존 전체 재생 시작과 6/8 재생 시작 `score_metronome_six_eight_start`, 악보 이동을 구분했고 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49050718924) 커밋 `4c03f08`가 10:22:53 KST에 반영됐다. 운영 페이지와 스크립트·사이트맵이 빌드와 일치했고 IndexNow는 10:23:26 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google 재크롤링과 대표 URL을 확인한다. 12/24 KST에는 [저장한 요청](metronome-six-eight-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭·검색어(12/13~19 PT)와 GA4 조회·진입·6/8 재생·악보 이동(12/14~20 KST)을 확인한다. 6/8 재생은 전체 재생의 일부로 읽는다. 동일 크롤링에서 이전 변경도 반영될 수 있어 실제 행동과 검색 건수를 함께 기록한다. App Store 목표는 노출 32→100회와 최초 다운로드 3→5건이다.


### 12/13 기타 표준 조율 여섯 줄 이어 듣기

- **가설** — 기타 줄별 음을 검색한 방문자가 가이드 첫 화면에서 기준음을 한 번에 재생하고, 필요한 줄로 이동해 다시 비교할 수 있다.
- **검색어 선택** — [네이버 데이터랩 후보 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_64ce8177c528fce62b5be859f81f6301)의 12/4~10 반환일 평균 상대지수는 기타 튜닝 64.43, 바이올린 조율 6.65였다. 두 묶음은 각각 7일 값이 있었고 A440·A442, 반음 다운, 드롭 D 묶음에는 반환 행이 없었다.
- **배포 전** — 기타 가이드는 Google 색인 상태였고 대표 URL이 일치했다. 마지막 크롤링은 12/4 00:12:18 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/3~9 PT의 대한민국 확정 웹 검색에서 노출 9회, 클릭 0회였다. ‘기타 튜닝 음’이 4회, ‘기타 6번줄 음’, ‘기타 6줄 음’, ‘기타 음’, ‘기타 음 조율’, ‘기타 줄별 음’이 각 1회였다. 이미지 검색 노출·클릭은 각각 0회였다. 같은 날짜 KST의 대한민국·운영 호스트·QA 제외 GA4에서 가이드 조회·줄별 재생·줄 이동·스토어 클릭은 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [기타 조율 가이드](https://ddirori.com/score/guides/guitar-tuning/) 첫 화면에서 6→1번 줄 순서로 A4 = 440 Hz 기준의 E2·A2·D3·G3·B3·E4를 18초 동안 이어 듣는다. 한 줄마다 2.65초 기준음 뒤에 약 0.35초 여유를 두었다. 현재 재생 중인 줄을 텍스트와 테두리로 표시하고 각 줄의 개별 재생으로 이동할 수 있다. 이어 듣기와 줄별 재생은 서로 일시정지한다. [Fender 표준 기타 조율](https://www.fender.com/online-guitar-tuner/).
- **검증·배포** — 운영·스테이징 정적 검사와 생성된 WAV의 여섯 음 주파수·순서·길이, 기존 WAV 59개 바이트 일치를 확인했다. 320px 화면에서 스크립트 없이 개별 줄로 키보드 이동을 확인했다. iPhone·iPad·데스크톱 브라우저에서 첫 화면 재생, 줄 표시, 재생 위치 변경, 이어 듣기와 개별 음원의 전환을 검증했다. 모의 GA에서 `score_guitar_tuning_sequence_play`와 기존 줄 이동·개별 재생을 구분했고 운영 QA는 수집에서 제외했다. 전체 웹 브라우저 검사는 무료 악보 목록의 ‘작은별’ 링크 이름을 찾는 단계에서 중단됐다. 배포 전 빌드에서도 같은 선택자가 일치하지 않는 것을 확인했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49054255779) 커밋 `92e3e40`가 11:03:05 KST에 반영됐다. 운영 가이드·스크립트·CSS·WAV·사이트맵이 빌드와 일치했고 IndexNow는 11:03:29 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google의 재크롤링을 확인한다. 12/24 KST에 [저장한 요청](guitar-tuning-sequence-acquisition-requests.json)으로 첫 주 대한민국 웹 검색 확정 노출·클릭·검색어(12/13~19 PT)와 GA4 가이드 조회·이어 듣기·개별 줄 재생·App Store 이동(12/14~20 KST)을 확인한다. 이어 듣기는 새 이벤트이므로 공개 후 처음 기록된 세션 수를 본다. 배포 후 사용자 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 빈 기타 타브 A4 PDF 공개

- **가설** — 인쇄할 오선지나 기타 타브를 찾은 사람이 연습용 용지를 발견하면, 두 기존 페이지 중 한 곳에서 같은 빈 타브 PDF를 받으려고 한다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_401e7d872327a34b0754f061143809ab)의 11/12~12/10 비교에서 12/4~10 반환일 평균 상대지수는 오선지 PDF·인쇄 81.63(7일), 기타 타브 악보 59.18(7일), 기타 타브 보는 법 20.00(4일)이다. 빈 기타 타브 양식과 작은별 기타 묶음은 반환 행이 없었다. 넓은 검색 주제를 다루는 기존 두 페이지에서 먼저 선택을 관찰한다.
- **배포 전** — 오선지는 색인됐고 Google 대표 URL이 일치했다. 최근 크롤링은 12/8 13:39:52 KST였다. 타브 가이드는 발견됐고 크롤링·대표 URL 행이 없었다. Google의 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/3~9 PT 대한민국의 웹·이미지 검색 확정 노출과 클릭은 두 페이지 모두 각각 0회였고 검색어 행은 없었다. 같은 날짜 KST GA4의 대한민국·운영 호스트·QA 제외 조건에서 두 페이지 조회와 PDF·연습·스토어 이벤트, 파일별 링크 보고서는 반환 행이 없었다. 타브 가이드가 12/12에 처음 공개됐으므로 12/3~9는 해당 가이드 공개 전이다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [무료 A4 오선지](https://ddirori.com/score/sheet-music/staff-paper/#guitar-tab-paper)와 [기타 타브 읽기 가이드](https://ddirori.com/score/guides/guitar-tab/)의 첫 화면에 [같은 PDF](https://ddirori.com/assets/guitar-tab-paper-a4.pdf)를 연결했다. A4 세로 한 장에 여섯 줄씩 8단을 두고 위에서부터 1번 E4·2번 B3·3번 G3·4번 D3·5번 A2·6번 E2를 인쇄했다. 오선지에는 PDF에서 직접 렌더한 미리보기가 있고 타브 가이드에서는 해당 위치로 이동할 수 있다. 기존 `score_pdf_download_click`에 같은 파일명과 각 페이지의 `staff_paper_guitar_tab`·`guitar_tab_guide` 위치를 넣었다. [Berklee 기타 타브 표기](https://online.berklee.edu/takenote/guitar-notation-basics/).
- **검증·배포** — 운영·스테이징 정적 검사, A4 크기, 선 48개와 2.7mm 줄 간격, 줄 이름, 미리보기의 렌더 일치를 확인했다. 기존 오선지·큰보표 PDF와 타브 예제 음원은 이전 빌드와 바이트가 일치한다. 320px에서 스크립트 없이 키보드 다운로드를 확인했고 iPhone·iPad·데스크톱에서 두 버튼과 미리보기로 이동해 받는 파일을 검증했다. 모의 GA에서 모듈 로드 전후 각각 한 번의 클릭을 기록했고 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49054976075) 커밋 `c871340`가 11:11:15 KST에 반영됐다. 운영 HTML·PDF·PNG·사이트맵은 빌드와 일치했고 IndexNow는 두 페이지를 11:11:31 KST에 HTTP 200로 접수했다.
- **다음 확인** — 12/19 KST에 오선지 재크롤링과 타브 가이드의 첫 크롤링·색인을 확인한다. 12/24 KST에는 [저장한 요청](blank-guitar-tab-acquisition-requests.json)으로 첫 주 국내 Google 확정 노출·클릭·검색어(12/13~19 PT), GA4 조회·파일별 클릭 세션(12/14~20 KST)을 읽는다. 새 PDF는 링크 주소 끝의 `/assets/guitar-tab-paper-a4.pdf`와 클릭이 발생한 페이지로 구분한다. PDF 버튼 클릭과 파일 저장 완료는 구분한다. 초기 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 온라인 피아노 흰 건반 자판 연습

- **가설** — 온라인 피아노나 건반 계이름을 검색한 초보자가 컴퓨터 자판으로 도~높은 도를 치며 오선의 음 위치를 확인하고, 작은별 첫 마디나 무료 악보를 연다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_3330eb4e02bb0850b724f98b1d78c2ac)의 11/12~12/10 비교에서 12/4~10 반환일 평균 상대지수는 온라인 피아노 56.99, 리코더 운지표 33.59, 가상 피아노 키보드 21.27이었다. 세 묶음 모두 7일 값이 있었다. 악보 확대·페이지 전환과 피아노 코드 자리바꿈에는 반환 행이 없었다. [국내 온라인 피아노 사례](https://www.jhnsoft.co.kr/online-piano/)에서 확인한 자판 입력을 기존 오선 계이름 연습에 적용했다.
- **배포 전** — 가이드는 Google에 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 12/8 11:42:50 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/3~9 PT 대한민국의 확정 웹·이미지 검색 노출과 클릭은 각각 0회였고 검색어 행은 없었다. 같은 날짜 KST의 대한민국·운영 호스트·QA 제외 GA4에서 가이드 조회·기존 건반 재생·악보 이동·PDF 버튼 클릭은 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [운영 가이드](https://ddirori.com/score/guides/piano-notes/#piano-key-guide)에서 도(C4)~높은 도(C5)를 화면 흰 건반이나 A·S·D·F·G·H·J·K로 연주한다. 누른 음을 기존 오선과 상태 문구에 표시한다. 글자 키는 건반 영역에 포커스가 있을 때 동작하고, 누르고 있는 키의 반복 입력과 Ctrl·Alt·Meta 조합은 건너뛴다. 기존 작은별·나비야와 A4 건반표 동선을 유지했다. [W3C 글자 단축키](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html) · [MDN 물리 자판 위치](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code).
- **검증·배포** — 운영·스테이징 정적 검사와 320px에서 스크립트 없는 안내 및 건반 이동을 검증했다. 데스크톱에서 재생된 여덟 음의 Web Audio 주파수 261.63~523.25 Hz와 오선 위치를 확인했다. iPhone·iPad 브라우저 환경에서 터치 재생과 작은별 동선을 확인했다. 브라우저 테스트에 한글 문자와 물리 키 위치를 함께 입력해 정상 재생을 확인했다. 모의 GA에서 `score_piano_keyboard_play`와 기존 `score_piano_note_play`를 구분했고 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49055488792) 커밋 `03db73e`가 11:17:11 KST에 반영됐다. 운영 가이드·스크립트·CSS·기존 연습 자료·사이트맵이 빌드와 일치했고 IndexNow는 11:17:32 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google 재크롤링을 확인한다. 12/24 KST에는 [저장한 요청](online-piano-keys-acquisition-requests.json)으로 첫 주 국내 확정 검색 노출·클릭·검색어(12/13~19 PT), GA4 조회와 자판·화면 재생, 악보 이동(12/14~20 KST)을 읽는다. 새 이벤트는 처음 기록된 세션 수를 본다. 한 세션에서 두 입력 방식을 쓸 수 있으므로 이벤트별 세션 수를 합치지 않는다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 리코더 솔·라·시 두 마디 연습 공개

- **가설** — 리코더 악보나 운지표를 찾은 초보자가 기존 운지표에서 왼손 세 음으로 불 수 있는 두 마디를 보고 기준음을 재생한다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_a562e086c89a13e3e5fdbab32732a2fe)의 11/12~12/10 비교에서 12/4~10 반환일 평균 상대지수는 리코더 악보 70.01(7일), 리코더 운지표 26.47(7일), 리코더 파 운지 3.46(1일)이었다. 리코더 도레미와 운지표 PDF 묶음은 반환 행이 없었다. 악보 의도에 답하는 짧은 연습을 기존 운지표에 넣었다.
- **배포 전** — 리코더 운지표는 Google에 색인됐고 대표 URL이 일치했다. 최근 크롤링은 12/13 15:00:48 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/3~9 PT 대한민국 확정 웹·이미지 검색 노출과 클릭은 각각 0회였고 검색어 행은 없었다. 같은 날짜 KST GA4의 대한민국·운영 호스트·QA 제외 조회 및 기존 재생은 반환 행이 없었다. 이 기간은 운지표 공개 전이다. 원래 공개일인 12/12 KST를 별도로 조회했을 때도 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [운영 가이드](https://ddirori.com/score/guides/recorder-fingering/#recorder-first-tune) 첫 화면에서 두 마디 계이름 악보로 이동한다. 첫 마디는 솔·라·시·쉼, 둘째 마디는 시·라·솔(두 박)이다. 80 BPM에서 합성 기준음과 박 소리를 듣고 같은 페이지의 전체 운지표로 돌아갈 수 있다. 왼손으로 솔(G5)은 0·1·2·3번, 라(A5)는 0·1·2번, 시(B5)는 0·1번을 막는다. [야마하 소프라노 리코더 운지](https://www.yamaha.com/en/musical_instrument_guide/recorder/play/play002.html).
- **검증·배포** — 스테이징·운영 정적 검사, 6초 WAV의 0.75초 박 간격·기본 주파수·쉼과 마지막 솔의 유지음을 검증했다. 기존 다장조 음원은 이전 빌드와 일치한다. 320px 화면에서 스크립트 없이 표와 키보드 이동을 확인했다. iPhone·iPad·데스크톱 브라우저에서 재생, 운지표 왕복과 기존 음원 전환을 확인했다. 모의 GA에서 `score_recorder_first_tune_open`, `score_recorder_first_tune_play`, 기존 `score_recorder_scale_play`를 구분했고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49076711398) 커밋 `017147b`가 15:27:42 KST에 반영됐다. 운영 HTML·CSS·WAV·사이트맵은 빌드와 일치했고 IndexNow는 15:27:59 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google URL 검사로 재크롤링을 확인한다. 12/24 KST에 [저장한 요청](recorder-first-tune-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭·검색어(12/13~19 PT)와 GA4 조회·계이름 악보 이동·새 음원 재생(12/14~20 KST)을 확인한다. 첫 행동 신호는 두 마디 음원을 재생한 세션 수다. 배포 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건을 유지한다.


### 12/13 안단테·모데라토·알레그로 빠르기 비교 공개

- **가설** — 빠르기말이나 안단테·알레그로를 검색한 방문자가 같은 작은별 첫 마디를 세 빠르기로 들어 보고, 고른 속도를 메트로놈으로 연다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_9bed918a7a821bbbd52df45137e7953d)의 11/12~12/10 비교에서 12/4~10 반환일 평균 상대지수는 안단테·알레그로·모데라토 90.84(7일), BPM 계산기 3.95(7일), 빠르기말 2.54(6일)였다. BPM 변환과 샵·플랫 묶음은 반환 행이 없었다. 실제 유입 검색어는 새 페이지의 Search Console에서 확인한다.
- **배포 전** — 새 URL은 HTTP 404였고 Google에 알려지지 않았다. 12/3~9 PT 대한민국 확정 웹 검색에서 새 주소는 노출·클릭 0회, 기존 BPM 가이드는 1회(‘bpm 측정’), 메트로놈은 4회 노출이었고 두 페이지 모두 클릭 0회였다. 이미지 검색 노출·클릭은 세 페이지 모두 0회였다. BPM 가이드와 메트로놈은 색인됐으며 대표 URL이 일치했다. 같은 날짜 KST 국내·운영 호스트·QA 제외 GA4에서 지정 조회·이벤트는 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [빠르기말 가이드](https://ddirori.com/score/guides/tempo-markings/)에 안단테·모데라토·알레그로의 뜻과 작은별의 네 4분음표를 각각 80·112·144 BPM으로 듣는 예제를 추가했다. 숫자는 비교용 예시로 안내한다. 각 예제에서 같은 속도의 메트로놈을 열고, 기존 BPM 측정기와 메트로놈에서 가이드로 들어올 수 있다. [Texas A&M 공개 음악 이론 교재](https://odp.library.tamu.edu/stepstomusictheory/chapter/simple-meters/).
- **검증·배포** — 운영·스테이징 정적 검사, 스튜디오 악보와 세 WAV의 네 음높이, 박 간격과 총 길이를 대조했다. 기존 WAV 61개는 바이트 단위로 일치했다. 320px에서 자바스크립트 없이 오디오 표시와 키보드 이동을 확인했다. iPhone·iPad·데스크톱 브라우저에서 재생·전환과 메트로놈 속도 적용, 두 진입 위치를 확인했다. 모의 GA에서 `score_tempo_guide_open`, 세 음원의 `score_tempo_sample_play`, `score_tempo_metronome_open`을 확인했고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49077277925) 커밋 `ec2df87`가 15:34:21 KST에 반영됐다. 운영 HTML·CSS·음원·사이트맵이 빌드와 일치했고 IndexNow는 15:34:46 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 새 가이드의 첫 크롤링·색인과 대표 URL을 확인한다. 12/24 KST에 [저장한 요청](tempo-markings-acquisition-requests.json)으로 국내 웹 검색 확정 노출·클릭·검색어(12/13~19 PT), GA4 조회·세 빠르기 예제 재생·같은 속도 메트로놈 이동(12/14~20 KST)을 읽는다. 기본 GA4 보고서는 세 음원의 재생을 합계로 보여준다. 공개 후 사용자 반응은 관찰 전이며 App Store 노출 32→100회와 최초 다운로드 3→5건을 유지한다.


### 12/13 피아노 코드표에 열두 장조 조옮김 추가

- **가설** — 코드 진행이나 조옮김을 찾은 방문자가 피아노 코드표에서 I–V–vi–IV의 대상 장조를 골라 필요한 코드 이름을 확인한다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_59b252aa7ecd50f8efc02fcf72a4faad)의 11/12~12/10 비교에서 12/4~10 반환일 평균 상대지수는 악보 조옮김 90.00(2일), 조표·으뜸음 76.67(6일), 피아노 코드 진행 60.00(2일)이었다. 코드 조옮김과 음정 계산은 반환 행이 없었다. 짧게 관측된 관련 의도를 기존 코드표에 추가하고 조 선택을 확인한다.
- **배포 전** — [피아노 코드표](https://ddirori.com/score/guides/piano-chords/)는 HTTP 200, 자체 canonical, 색인 허용과 사이트맵 등재를 확인했다. Google URL 검사에는 ‘발견됨 - 현재 색인이 생성되지 않음’으로 표시됐고 마지막 크롤링이나 Google 대표 URL은 반환되지 않았다. 사이트맵 최근 읽기는 12/13 10:18:40 KST였다. 12/3~9 PT 국내 웹·이미지 검색 확정 노출과 클릭은 각각 0회였고 검색어 행은 없었다. 같은 날짜 KST GA4 국내·운영 호스트·QA 제외 조건에 조회·기존 코드 재생·기존 PDF 버튼 클릭·App Store 이동 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [조옮김 선택기](https://ddirori.com/score/guides/piano-chords/#chord-transpose)에 원하는 장조를 골라 I–V–vi–IV를 읽는 동작과 열두 조 전체 표를 추가했다. 다장조 C–G–Am–F를 사장조 G–D–Em–C로 바꾸는 등 같은 순서의 코드 이름을 확인할 수 있다. 첫 화면에서 바로 이동하고, 기본 코드와 건반으로 돌아갈 수 있다. [Open Music Theory 장조 로마숫자 표기](https://pressbooks.nebraska.edu/openmusictheory/chapter/roman-numerals/).
- **검증·배포** — 운영·스테이징 정적 검사와 열두 장조의 코드 및 샵·플랫 표기를 검증했다. 320px에서 스크립트 없이 키보드로 전체 표를 열었고, iPhone·iPad·데스크톱 브라우저에서 12개 선택 결과와 기존 C 코드 재생·실제 PDF 다운로드를 확인했다. 모의 GA에서 `score_chord_transpose_open`과 `score_chord_transpose_select`를 구분했고 초기값은 선택으로 수집하지 않는다. 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49078654921) 커밋 `9c3f132`가 15:50:37 KST에 반영됐다. 운영 URL·스크립트·CSS·기존 PDF·사이트맵이 빌드와 일치했고 IndexNow는 15:50:58 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google 첫 크롤링과 색인 상태를 확인한다. 12/24 KST에 [저장한 요청](chord-transposition-acquisition-requests.json)으로 첫 주 국내 확정 노출·클릭·검색어(12/13~19 PT)와 GA4 조회·조옮김 진입·조 선택(12/14~20 KST)을 읽는다. 첫 사용 신호는 조를 선택한 세션 수다. 검색 변화에는 기존 코드표와 새 섹션이 같은 크롤링에 반영되는 영향이 있을 수 있다. 공개 후는 관찰 전이며 App Store 노출 32→100회와 최초 다운로드 3→5건을 유지한다.


### 12/13 징글벨 후렴 72 BPM 연습 음원 공개

- **가설** — 징글벨 계이름이나 쉬운 피아노 악보를 검색한 사람이 기존 후렴을 느리게 듣고 계이름을 따라가거나 PDF를 받으려고 한다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_5f045405905d40736b95b16c70416a79)의 11/12~12/11 비교에서 12/5~11 반환일 평균 상대지수는 징글벨 악보·계이름 91.56, 고요한 밤 악보·계이름 46.37, 생일 축하 악보·계이름 21.20, 석별의 정 악보 2.83이었다. 각각 7일 값이 있었고 캐논 원곡 악보는 반환 행이 없었다.
- **배포 전** — 징글벨은 Google에 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 12/13 14:12:27 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 국내 확정 웹 검색에서 노출 4회·클릭 0회였다. ‘징글벨 쉬운 악보 계이름’, ‘징글벨 악보 계이름’, ‘징글벨 피아노 쉬운 악보’가 각각 1회였고 ‘처음부터 끝까지’가 1회였다. 이미지 검색 노출·클릭은 각각 0회였다. 같은 날짜 KST GA4 국내·운영 호스트·QA 제외 조건에서 `google / organic` 조회 1회·1세션이 반환됐고, PDF·스토어 클릭은 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [징글벨 후렴](https://ddirori.com/score/sheet-music/jingle-bells/#score-practice-audio)에 기존 스튜디오 악보 17~32마디를 72 BPM으로 연습하는 합성음을 넣었다. 시작 전 준비 두 박을 듣고, 첫 마디의 미·미·미부터 마지막 도까지 동일한 계이름과 악보를 보며 따라 칠 수 있다. 첫 화면의 ‘후렴 천천히 듣기’가 음원과 계이름을 연다. 기존 스튜디오 악보·PDF를 제공한다. [기존 선율 출처](https://www.kinder-wollen-singen.de/lieder/jingle-bells/).
- **검증·배포** — 운영·스테이징 정적 검사와 WAV의 준비 두 박, 51개 음높이, 점음표 길이, 34박 전체를 확인했다. 기존 스튜디오 모델·미리보기·PDF는 이전 빌드와 바이트가 일치했다. 320px에서 자바스크립트 없이 이동과 기본 오디오 표시를, iPhone·iPad·데스크톱에서 실제 재생과 PDF 받기를 확인했다. 모의 GA에서 `score_sheet_practice_audio_open`, `score_sheet_practice_audio_play`, 기존 `score_pdf_download_click`을 구분했고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49079235648) 커밋 `bfa420c`가 15:57:32 KST에 반영됐다. 운영 HTML·음원·PDF·사이트맵은 빌드와 일치했고 IndexNow는 15:57:56 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 검색엔진 재크롤링을 확인한다. 12/24 KST에 [저장한 요청](jingle-refrain-audio-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭·검색어(12/13~19 PT)와 GA4 조회·후렴 재생·PDF 클릭(12/14~20 KST)을 확인한다. 첫 행동 신호는 재생 세션 수다. 크리스마스에 가까워지는 시기의 검색 수요와 함께 읽고, PDF 클릭은 파일 저장 완료와 구분한다. 공개 후 사용자 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건을 유지한다.


### 12/13 생일 축하합니다 못갖춘마디 연습 음원 공개

- **가설** — 생일 축하 노래 계이름을 찾은 방문자가 80 BPM 오른손 연습을 재생해 첫 솔·솔과 라의 첫 박을 구분하고, 계이름이나 PDF로 이어간다.
- **선택 근거** — 12/5~11 네이버 비교에서 생일 축하 악보·계이름 묶음은 7일 평균 상대지수 21.20이었다. 같은 구간 대한민국 Google 웹 검색에서 이 페이지의 노출은 4회, 클릭은 0회였다. ‘생일 축하 계이름’ 3회와 ‘생일 축하합니다 피아노 악보 계이름’ 1회로 모두 악보와 직접 관련된 검색어였다. 이미지 노출과 클릭은 각각 0회였다. [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_5f045405905d40736b95b16c70416a79).
- **배포 전** — [생일 축하합니다 악보](https://ddirori.com/score/sheet-music/happy-birthday/)는 색인됐고 실제 대표 URL이 일치했다. 마지막 크롤링은 12/8 13:49:59 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 같은 12/5~11 KST GA4 국내·운영 호스트·QA 제외 조건에서 조회·계이름 클릭·PDF 클릭에는 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [운영 연습](https://ddirori.com/score/sheet-music/happy-birthday/#score-practice-audio)에서 준비 두 박 뒤 첫 못갖춘마디의 솔·솔을 반 박씩 듣는다. 다음 라에서 높은 클릭으로 첫 박을 표시하고 각 마디의 시작을 따라간다. 스튜디오 악보 그대로 마지막 높은 도는 두 박 유지한다. 첫 화면에서 듣기와 기존 계이름에 접근하고 PDF를 받을 수 있다. [원곡 참고판](https://commons.wikimedia.org/wiki/File:The_Everyday_Song_Book,_page_20.jpg) · [LilyPond 못갖춘마디 용어](https://lilypond.org/doc/v2.25/Documentation/music-glossary/anacrusis).
- **검증·배포** — 운영·스테이징 정적 검사, 기존 스튜디오 모델의 25개 음과 준비를 포함한 26박, 여덟 마디 강박을 대조했다. 이전 WAV와 기존 Studio 모델·미리보기·PDF는 바이트가 일치했다. 320px에서 스크립트 없이 키보드 이동과 기본 오디오 표시, iPhone·iPad·데스크톱에서 실제 재생과 PDF 받기를 확인했다. 모의 GA에서 듣기 위치 이동, 재생 `score_sheet_practice_audio_play`의 `pickup`, 기존 PDF 클릭을 구분했고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49079651212) 커밋 `e366ac9`가 16:02:05 KST에 반영됐다. 운영 HTML·음원·PDF·사이트맵이 빌드와 일치했고 IndexNow는 16:02:29 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google 재크롤링을 확인한다. 12/24 KST에 [저장한 요청](birthday-pickup-audio-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭·검색어(12/13~19 PT)와 GA4 조회·연습 음원 재생·PDF 버튼 클릭(12/14~20 KST)을 확인한다. 첫 행동 신호는 재생 세션 수다. PDF 클릭은 파일 저장 완료와 구분한다. 공개 후 반응은 관찰 전이며 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 기타 코드표에 네 줄 F코드 추가

- **가설** — ‘기타 F코드 잡는 법’이나 쉬운 F코드를 검색한 사람이 기존 코드표에서 짧은 바레의 손 모양을 확인하고, 네 줄 기준음을 재생하거나 C→F 연습을 연다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_65094c60187b841fb3dad2afe732f59b)의 11/12~12/11 비교에서 12/5~11 반환일 평균 상대지수는 기타 F코드 61.09, 기타 코드표 33.60, 기타 Bm코드 28.20, 우쿨렐레 코드표 17.86으로 각각 7일 값이 있었다. 기타 코드 전환은 1일 값 1.37이었다. 이 값은 묶음 간 상대 관심도를 나타낸다.
- **배포 전** — [기타 코드표](https://ddirori.com/score/guides/guitar-chords/)가 Google에 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 12/13 14:52:35 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 국내 웹·이미지 검색 확정 노출·클릭은 각각 0회였고 검색어 행은 없었다. 같은 날짜 KST의 GA4 국내·운영 호스트·QA 제외 조건에서 조회와 기존 기타 코드·카포 재생 행이 없었다. 기준 기간은 코드표가 12/12 공개되기 전이라 본문 변경 효과를 비교할 기준선이 부족하다. App Store Connect 인증 미설정으로 미조회다.
- **변경** — [쉬운 F코드](https://ddirori.com/score/guides/guitar-chords/#guitar-f-chord)를 첫 화면에 연결했다. `xx3211` 도표에서 1·2번 줄 1프렛을 검지 하나로 누르는 짧은 바레를 표시했다. 4번 줄부터 F3·A3·C4·F4를 듣고, C 코드에서 검지를 눕히고 중지·약지를 한 줄씩 옮기는 법을 확인한 뒤 60 BPM으로 연습할 수 있다. [Fender F코드 운지](https://www.fender.com/articles/chords/learn-how-to-play-f-chord-on-guitar).
- **검증·배포** — 운영·스테이징 정적 검사에서 다섯 코드와 링크를 확인했다. 네 줄 기준음이 각각 0.4초에 174.61·220.00·261.63·349.23 Hz임을 검증했고 기존 WAV 66개는 바이트 단위로 일치했다. 320px에서 스크립트 없이 키보드 이동과 도표를 확인했고 iPhone·iPad·데스크톱에서 F와 C 재생, 가로 넘침 없음, 60 BPM 적용을 확인했다. 모의 GA에서 `score_guitar_f_open`, `score_guitar_f_play`, `score_guitar_f_practice`가 구분됐고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49080685652) 커밋 `b1fc68f`가 16:14:05 KST에 반영됐다. 운영 HTML·CSS·WAV·사이트맵은 빌드와 일치했고 IndexNow는 16:14:30 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 Google 재크롤링과 대표 URL을 확인한다. 12/24 KST에 [저장한 요청](guitar-f-acquisition-requests.json)으로 기타 코드표의 대한민국 웹 검색 확정 노출·클릭·검색어(12/13~19 PT)와 GA4 조회·F코드 열기·음원 재생·연습 이동(12/14~20 KST)을 확인한다. 첫 행동 신호는 `score_guitar_f_play` 세션 수다. 보고서에서 이벤트별로 반환 행이 없는 경우를 0건 집계나 집계 대기와 구분한다. 같은 페이지의 카포 추가와 초기 색인이 가까운 날짜에 진행돼 검색 노출만으로 F코드의 효과를 특정하기 어렵다. 공개 후 사용자 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건을 유지한다.


### 12/13 젓가락 행진곡 왼손 8마디 연습 공개

- **가설** — ‘젓가락 행진곡 왼손 악보’나 계이름을 찾은 방문자가 첫 8마디의 왼손만 듣고 따라 치거나 기존 무료 PDF를 받으려고 한다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_bdd774e3546af13702c6d0fffc4cecd6)에서 12/5~11 상대지수 평균은 고요한 밤 거룩한 밤 64.39, 나비야 33.71, 젓가락 행진곡 20.76, 엘리제를 위하여 20.50, 캐논 5.86이었다. 다섯 묶음 모두 7일 값이 있었고 전체 비교 기간은 11/12~12/11이다. 같은 일자의 국내 Google 웹 검색에서 젓가락 행진곡 5회, 나비야와 엘리제를 위하여 각각 1회, 고요한 밤과 캐논 0회가 확인됐다. 실제로 잡힌 왼손 검색 의도를 기존 악보에서 해결할 수 있는 젓가락 행진곡을 골랐다.
- **배포 전** — [젓가락 행진곡 대표 URL](https://ddirori.com/score/sheet-music/chopsticks/)은 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 12/8 14:00:12 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 국내 확정 웹 검색의 노출은 5회, 클릭은 0회였다. ‘젓가락 행진곡 계이름’, ‘젓가락 행진곡 악보’, ‘젓가락 행진곡 악보 계이름’, ‘젓가락 행진곡 왼손 악보’, ‘젓가락행진곡 계이름’이 각각 1회였다. 이미지 노출·클릭은 각각 0회였다. 같은 날짜 KST의 GA4 국내·운영 호스트·QA 제외 조건에서 조회·계이름 이동·PDF 및 App Store 클릭 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [왼손 8마디 천천히 듣기](https://ddirori.com/score/sheet-music/chopsticks/#score-practice-audio)를 첫 화면에 추가했다. 기존 띠로리 스튜디오 조판의 첫 8마디에서 두 음 중 아래 음을 가져왔다. 준비 세 박을 듣고 60 BPM으로 한 박에 한 음씩 연주한다. 마디 첫 박의 높은 클릭, 한글 계이름 8마디와 기존 두 손 계이름·무료 PDF를 제공한다. [1877년 초판 독주보](https://commons.wikimedia.org/wiki/File:The_Celebrated_Chop_Waltz_(Solo),_1877,_p.1.png).
- **검증·배포** — 운영·스테이징 정적 검사와 왼손 24음의 실제 음높이, 준비 3박을 포함한 27초, 여덟 마디의 첫 박을 검증했다. 기존 WAV 67개, 스튜디오 모델·미리보기·PDF는 이전 빌드와 바이트가 일치했다. 320px에서 스크립트 없이 키보드 이동과 오디오 표시를, iPhone·iPad·데스크톱에서 실제 재생과 PDF 받기를 검증했다. 모의 GA에서 `score_sheet_practice_audio_open`, `score_sheet_practice_audio_play`의 `left_hand`, 기존 `score_pdf_download_click`을 구분했고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49081359676) 커밋 `595939c`가 16:21:50 KST에 반영됐다. 운영 HTML·음원·기존 PDF·사이트맵을 빌드와 대조했고 IndexNow는 16:25:09 KST에 HTTP 200로 접수됐다.
- **다음 확인** — 12/19 KST에 재크롤링·대표 URL을 확인한다. 12/24 KST에 [저장한 요청](chopsticks-left-hand-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭과 왼손 관련 검색어(12/13~19 PT), GA4 조회·왼손 연습 재생·PDF 버튼 클릭(12/14~20 KST)을 읽는다. 우선 확인할 사용 신호는 왼손 음원 재생 세션 수다. PDF 버튼 클릭과 파일 저장 완료를 구분한다. 공개 후 사용자 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 빈 오선지에 3mm 넓은 A4 양식 추가

- **가설** — 빈 오선지 PDF나 인쇄용 양식을 찾는 방문자가 음표를 크게 쓰기 위한 넓은 양식을 선택한다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_e25fb9f8b90589d1e26d99f33f9b0e25)의 11/12~12/11 비교에서 12/5~11 반환일 평균 상대지수는 빈 오선지 70.33, 바이올린 조율 58.24, 온라인 메트로놈 32.97로 각각 7일 값이 있었다. 피아노 검은 건반과 드롭 D 튜닝은 반환 행이 없었다. 빈 오선지 묶음의 상대 관심도와 기존 페이지에서 파일로 제공할 수 있는 용도를 근거로 넓은 양식 한 가지를 골랐다. 넓은 양식 자체의 검색량은 이 비교로 확인되지 않았다.
- **배포 전** — [빈 오선지](https://ddirori.com/score/sheet-music/staff-paper/)는 Google에 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 12/13 15:20:05 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 국내 확정 웹·이미지 검색에서 노출과 클릭은 각각 0회였고 검색어 행은 없었다. 같은 날짜 KST의 GA4 국내·운영 호스트·QA 제외 조건에서는 조회·PDF 클릭·App Store 이동 행이 없었다. 기존 파일 URL별 PDF 클릭도 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [넓은 오선지 PDF](https://ddirori.com/assets/wide-staff-paper-a4.pdf)와 미리보기, 첫 화면 다운로드 버튼을 추가했다. 세로 A4 한 장에 3mm 간격의 다섯 줄을 8단 배치했다. 같은 페이지에 일반 2mm 오선지, 피아노 큰보표, 기타 타브 용지를 제공한다. 인쇄 설정은 A4 세로, 실제 크기 또는 100%로 안내한다. [Adobe PDF 인쇄 배율 안내](https://helpx.adobe.com/uk/acrobat/desktop/print-documents/set-up-and-print-pdfs/page-size.html).
- **검증·배포** — PDF 벡터에서 210×297mm, 오선 8단의 줄 40개, 3mm 간격을 실측했고 130dpi 렌더링과 미리보기가 픽셀 단위로 일치했다. 기존 PDF·미리보기 여섯 파일의 바이트가 같았다. 운영·스테이징 정적 검사, 320px에서 스크립트 없이 키보드 다운로드, iPhone·iPad·데스크톱 브라우저의 실제 PDF 받기를 확인했다. 모의 GA에서 초기 로딩 전후 각 클릭이 한 번만 기록됐고 위치 `wide_staff_paper`와 파일 URL을 확인했다. 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49092673872) 커밋 `42f15c1`가 18:27:21 KST에 반영됐다. 운영 HTML·PDF·미리보기·사이트맵을 빌드와 대조했고 IndexNow는 18:29:09 KST에 HTTP 200으로 접수됐다.
- **다음 확인** — 12/19 KST에 재크롤링과 대표 URL을 확인한다. 12/24 KST에는 [저장한 요청](wide-staff-paper-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭·검색어(12/14~20 PT), GA4 조회와 네 양식의 PDF 버튼 클릭 세션(12/14~20 KST)을 확인한다. 우선 볼 행동은 `wide-staff-paper-a4.pdf` URL의 클릭 세션이다. 검색 노출은 오선지 페이지 전체의 수치이며, 버튼 클릭과 파일 저장 완료를 구분한다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건을 유지한다.


### 12/13 웹 메트로놈에 피아노 다장조 연습 추가

- **가설** — ‘피아노 메트로놈’을 검색한 사람이 웹에서 다장조 음계를 어떻게 맞춰 칠지 확인하고 60 또는 80 BPM 설정을 고른다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_d34a415128804af1e152616a54d78859)의 11/12~12/11 비교에서 12/5~11 반환일 평균 상대지수는 BPM 측정기 48.50, 피아노 메트로놈 43.19, 온라인·무료 메트로놈 31.56으로 각각 7일 값이 있었다. 박자 맞추기는 11.63(1일), 메트로놈 빠르기 묶음은 반환 행이 없었다. 국내 Google 웹 검색에서 BPM 가이드는 노출 1회였고 기존 메트로놈은 6회였다. 그중 ‘피아노 메트로놈’이 1회 있어 이 질문에 답하는 연습을 골랐다.
- **배포 전** — [웹 메트로놈](https://ddirori.com/score/tools/metronome/)은 색인 상태였고 대표 URL이 일치했다. 마지막 크롤링은 12/13 14:21:16 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 대한민국 확정 웹 검색은 노출 6회, 클릭 0회였다. ‘메트로놈’이 2회이고 ‘메트로놈 박자’, ‘무료 메트로놈’, ‘박자 맞추기’, ‘피아노 메트로놈’이 각각 1회였다. 이미지 노출·클릭은 각각 0회였다. 같은 날짜 KST의 국내·운영 호스트·QA 제외 GA4에서 지정 조회·설정·재생은 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [피아노 메트로놈 연습](https://ddirori.com/score/tools/metronome/#metronome-piano-practice)에서 4/4로 다장조 여덟 음을 두 마디에 나눠 치고 60 또는 80 BPM을 눌러 설정할 수 있다. 시작을 누른 뒤 네 박을 먼저 듣고 다음 첫 박부터 친다. 빠르기 설정을 누르면 시작 버튼으로 초점이 간다. 기존 다장조 오른손·왼손 운지표로 연결했다. [Open Music Theory 홑박자](https://openmusictheory.github.io/meter.html).
- **검증·배포** — 운영·스테이징 정적 검사와 Web Audio 예약시간으로 60 BPM의 1초, 80 BPM의 0.75초 클릭 간격과 네 박 첫 박 강세를 확인했다. 320px에서 스크립트 없이 키보드로 연습 설명에 접근했고 iPhone·iPad·데스크톱에서 60·80 설정과 재생, 기존 6/8 전환과 운지표 이동을 확인했다. 모의 GA에서 `score_metronome_piano_open`, `score_metronome_piano_preset_select`의 `60`·`80`, 기존 전체 재생 및 운지표 클릭을 확인했다. 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49093999711) 커밋 `6c57c53`가 18:41:33 KST에 반영됐다. 운영 HTML·스크립트·운지표·사이트맵이 빌드와 일치했고 IndexNow는 18:42:14 KST에 HTTP 200으로 접수됐다.
- **다음 확인** — 12/19 KST에 재크롤링과 대표 URL을 확인한다. 12/24 KST에는 [저장한 요청](metronome-piano-practice-acquisition-requests.json)으로 첫 주 대한민국 웹 검색 확정 노출·클릭·검색어(12/14~20 PT)와 GA4 조회·피아노 설정 선택·전체 재생 시작(12/14~20 KST)을 읽는다. 첫 행동 신호는 `score_metronome_piano_preset_select` 세션 수다. 전체 재생 시작은 기존 박자 설정에서도 발생한다. 공개 후 사용자 반응은 관찰 전이고 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 본조아리랑 후렴 8마디 연습 음원 공개

- **가설** — ‘아리랑 계이름 악보’로 들어온 사람이 기존 본조아리랑 악보의 후렴을 느리게 듣고 한글 계이름이나 무료 PDF를 펼친다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_304da626bec7fb94f779e7bab4fd49e7)의 11/12~12/11 비교에서 12/5~11 상대지수 평균은 오 거룩한 밤 59.23, 기쁘다 구주 오셨네 45.86, 고요한 밤 거룩한 밤 42.82, 아리랑 10.87, 올드 랭 사인 2.53이었다. 모두 7일 값이 반환됐다. 다섯 운영 URL 중 같은 기간 국내 Google 웹 검색 노출이 돌아온 아리랑을 골랐다. 검색어는 기존 계이름과 후렴 연습으로 답할 수 있었다.
- **배포 전** — [아리랑 대표 URL](https://ddirori.com/score/sheet-music/arirang/)은 Google에 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 12/13 07:06:41 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 대한민국 웹 검색 확정 실적은 노출 4회, 클릭 0회였다. ‘아리랑 계이름 악보’ 2회, ‘아리랑 쉬운 악보’ 1회, ‘아리랑 악보’ 1회였다. 이미지 노출·클릭은 각각 0회다. 같은 날짜 KST의 GA4 국내·운영 호스트·QA 제외 조건에서 조회·계이름 이동·PDF 클릭·App Store 이동 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [아리랑 후렴 8마디 천천히 듣기](https://ddirori.com/score/sheet-music/arirang/#score-practice-audio)를 첫 화면에 연결했다. 기존 스튜디오 악보의 후렴을 60 BPM으로 합성했다. 준비 세 박 뒤 첫 솔을 한 박, 이어지는 솔·라는 반 박씩 치고, 마지막 도는 세 박 동안 유지한다. 계이름 16마디와 기존 미리보기·무료 PDF를 함께 제공한다. [국립민속박물관 아리랑](https://folkency.nfm.go.kr/topic/detail/6290).
- **검증·배포** — 운영·스테이징 정적 검사와 스튜디오 모델의 36개 음높이, 준비를 포함한 27초, 여덟 마디 첫 박 강세를 검증했다. 기존 WAV 68개와 스튜디오 모델·미리보기·PDF는 바이트 단위로 일치했다. 320px에서 스크립트 없이 키보드 이동과 오디오 표시를, iPhone·iPad·데스크톱 브라우저에서 실제 재생과 PDF 받기를 확인했다. 모의 GA에서 열기, `score_sheet_practice_audio_play`의 `refrain`, 기존 PDF 클릭이 구분됐고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49104801473) 커밋 `33a1192`가 20:38:11 KST에 반영됐다. 운영 HTML·음원·PDF·사이트맵을 대조했고 IndexNow는 20:48:18 KST에 HTTP 200으로 접수됐다.
- **다음 확인** — 12/19 KST에 재크롤링·대표 URL을 확인한다. 12/24 KST에는 [저장한 요청](arirang-refrain-audio-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭·검색어(12/14~20 PT)와 GA4 후렴 재생·PDF 버튼 클릭(12/14~20 KST)을 확인한다. 첫 행동 신호는 후렴을 재생한 세션 수다. PDF 버튼 클릭은 파일 저장 완료와 구분한다. 공개 후 반응은 관찰 전이고 App Store 노출 32→100회, 최초 다운로드 3→5건 목표를 유지한다.


### 12/13 BPM 측정기에 90 BPM 기준음 연습 추가

- **가설** — ‘BPM 측정’으로 들어온 사람이 기준음에 맞춰 탭하는 방법을 익히고 잰 빠르기로 메트로놈을 열 수 있다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_1afe9f179cd69c5b3448dd949644115a)의 11/12~12/11 비교에서 12/5~11 반환일 평균 상대지수는 BPM 측정기 48.50, 무료 메트로놈 31.56으로 각각 7일 값이 있었다. 박자 맞추기는 1일 값 11.63이었고 BPM 계산·시간 및 BPM 확인 방법은 반환 행이 없었다. 국내 Google의 실제 ‘bpm 측정’ 노출도 확인돼 예제 하나를 기존 도구에 연결했다.
- **배포 전** — [BPM 측정기](https://ddirori.com/score/guides/bpm/)는 Google에 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 12/13 14:30:05 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 국내 확정 웹 검색에서 ‘bpm 측정’ 노출 1회·클릭 0회였다. 이미지 노출과 클릭은 각각 0회였다. 같은 날짜 KST의 GA4 국내·운영 호스트·QA 제외 조건에서 조회·측정·메트로놈 이동 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — 측정 패널 안에 [90 BPM 기준음](https://ddirori.com/score/guides/bpm/#bpm-reference-title)과 탭 안내를 추가했다. 4/4의 여덟 클릭이 ⅔초 간격으로 들리며 첫째와 다섯째 클릭에 강세가 있다. 박마다 한 번씩 누르고 기존 박 길이 표시와 메트로놈 링크를 사용할 수 있다. [Music Theory for the 21st-Century Classroom](https://musictheory.pugetsound.edu/hw/MusicTheory.pdf#page=36).
- **검증·배포** — 운영·스테이징 정적 검사와 WAV의 여덟 클릭, 14,700프레임 간격, 두 강세를 검증했다. 기존 WAV 69개는 바이트가 일치했다. 320px 키보드와 iPhone·iPad·데스크톱 브라우저에서 실제 재생, 90 BPM 간격으로 입력한 다섯 탭의 결과 90 BPM·0.67초, 재측정과 메트로놈 전달을 검증했다. 모의 GA에서 `score_bpm_reference_play`의 `90_bpm`, `score_bpm_measure`, `score_bpm_metronome_click`이 각각 기록됐다. 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49124029090) 커밋 `f970134`가 23:52:06 KST에 반영됐다. 운영 HTML·WAV·메트로놈·사이트맵이 빌드와 일치했고 IndexNow는 23:55:25 KST에 HTTP 200으로 접수됐다.
- **다음 확인** — 12/19 KST에 재크롤링과 대표 URL을 확인한다. 12/24 KST에 [저장한 요청](bpm-reference-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭·검색어(12/14~20 PT)와 GA4 기준음 재생·측정·메트로놈 이동(12/14~20 KST)을 확인한다. 첫 행동 신호는 기준음 재생 세션 수다. 측정과 이동은 페이지 전체에서 발생하며 최근의 박 길이 표시 변경도 같은 페이지에서 진행됐다. 공개 후 사용자 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/14 기타 튜닝 가이드에 프렛 비교 조율표 추가

- **가설** — ‘기타 튜닝 음’이나 ‘기타 음 조율’을 검색한 사람이 첫 기준음을 듣고, 나머지 줄을 프렛과 개방현을 비교해 조율한다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_ca10bbd30412d148023ddb5e7563433d)의 11/12~12/11 비교에서 12/5~11 반환일 평균 상대지수는 기타 튜닝 음 62.17, 피아노 낮은음자리표 31.24, 바이올린 조율 8.00, 기타 타브 악보 7.29로 각각 7일 값이 있었다. 기타 상대 조율 묶음에는 반환 행이 없었다. 기존 국내 Google 웹 검색은 기타 튜닝 10회, 낮은음자리표 5회, 바이올린 조율·기타 타브 0회였다. ‘기타 튜닝 음’과 ‘기타 음 조율’에 이어서 사용할 수 있는 조율표를 골랐다.
- **배포 전** — [기타 튜닝](https://ddirori.com/score/guides/guitar-tuning/)은 Google에 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 12/4 00:12:18 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 국내 확정 웹 검색 노출 10회, 클릭 0회였다. ‘기타 튜닝 음’이 5회이고 ‘기타 6번줄 음’, ‘기타 6줄 음’, ‘기타 음’, ‘기타 음 조율’, ‘기타 줄별 음’이 각 1회였다. 이미지 노출·클릭은 각각 0회였다. 같은 날짜 KST의 국내·운영 호스트·QA 제외 GA4에서 조회·개별 기준음 및 이어 듣기·App Store 이동 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [프렛 비교 조율표](https://ddirori.com/score/guides/guitar-tuning/#guitar-fret-comparison)를 첫 화면에 연결했다. 6번 줄 E2를 먼저 맞춘 뒤 눌러 낸 프렛 음과 다음 가는 줄의 개방현을 비교한다. 3번 줄에서 2번 줄로 갈 때는 4프렛이고 다른 네 곳은 5프렛이다. 표의 각 음은 기존 줄별 기준음으로 연결된다. [Yamaha 기타 조율 안내](https://www.yamaha.com/en/musical_instrument_guide/acoustic_guitar/play/play002.html) · [Classical Guitar Corner의 6번 줄 시작 예제](https://www.classicalguitarcorner.com/wp-content/uploads/Tuning-a-Guitar-By-Ear.pdf#page=1).
- **검증·배포** — 운영·스테이징 정적 검사, 표준 음높이 여섯 개와 프렛 간격 5·5·5·4·5를 확인했다. 기존 WAV 70개가 바이트 단위로 일치했다. 320px에서 스크립트 없이 키보드로 표와 2번 줄 기준음에 접근했고 iPhone·iPad·데스크톱 브라우저에서 B3 재생과 기존 이어 듣기의 정지를 확인했다. 모의 GA에서는 `score_guitar_relative_open`, `score_guitar_relative_reference`, 실제 재생의 `score_guitar_reference_play`가 순서대로 기록됐다. 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49126568923) 커밋 `124ef1a`가 00:16:23 KST에 반영됐다. 운영 HTML·CSS·기준음·사이트맵이 빌드와 일치했고 IndexNow는 00:18:30 KST에 HTTP 200으로 접수됐다.
- **다음 확인** — 12/20 KST에 재크롤링과 대표 URL을 확인한다. 12/25 KST에는 [저장한 요청](guitar-fret-comparison-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭·검색어(12/14~20 PT), GA4 조율표 진입·기준음 이동·재생(12/15~21 KST)을 확인한다. 첫 행동 신호는 조율표에서 줄별 기준음으로 이동한 세션 수다. 이어 듣기 변경이 같은 페이지에 있어 검색 변화만으로 조율표 효과를 특정하기 어렵다. 공개 후 반응은 관찰 전이고 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.


### 12/14 낮은음자리표에 왼손 계이름 세 문제 추가

- **가설** — ‘왼손 계이름’을 검색한 사람이 줄과 칸에 있는 음을 이름 없이 읽고 정답을 확인한 뒤 기존 건반으로 음을 들어 본다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_030365c4052ec4e755c70b143e966c88)의 11/12~12/11 비교 중 12/5~11 반환일 평균 상대지수는 피아노 코드표 78.48, 낮은음자리표 56.15, 피아노 악보 보는 법 31.83으로 각각 7일 값이 있었다. 왼손 계이름과 악보 덧줄은 반환 행이 없었다. 같은 날짜 국내 Google 검색에서 피아노 코드표와 피아노 악보 계이름 페이지는 노출 0회, 낮은음자리표는 5회였다. 실제 노출이 잡힌 ‘왼손 계이름’에 맞춰 짧은 문제를 추가했다.
- **배포 전** — [낮은음자리표 가이드](https://ddirori.com/score/guides/bass-clef/)는 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 12/13 15:45:06 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 대한민국 웹 검색 확정 실적은 노출 5회, 클릭 0회였다. ‘왼손 계이름’ 3회, ‘낮은음자리표’와 ‘낮은음자리표 읽는법’이 각각 1회였고 이미지 노출과 클릭은 모두 0회였다. 같은 날짜 KST의 국내·운영 호스트·QA 제외 GA4에서 조회·건반 재생·악보 이동 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [왼손 계이름 세 문제](https://ddirori.com/score/guides/bass-clef/#bass-note-quiz)에서 맨 아래 줄 솔(G2), 아래에서 둘째 칸 도(C3), 아래에서 넷째 줄 파(F3)를 이름 없이 보여 준다. 각 정답을 펼친 후 기존 건반에서 같은 음을 들을 수 있다. 첫 화면에서 문제와 덧줄 안내가 각각 연결된다. [Open University 오선과 음높이](https://www.open.edu/openlearn/history-the-arts/introduction-music-theory-2-pitch-and-notation/content-section-1.2).
- **검증·배포** — 운영·스테이징 정적 검사와 낮은음자리표에서 세 음표의 오선 중심점, 320px에서 자바스크립트 없는 키보드 답 보기, iPhone·iPad·데스크톱 브라우저의 조작을 확인했다. 기존 건반의 G2·C3·F3 주파수와 오선 강조도 확인했다. 모의 GA에서 `score_bass_quiz_open`과 `score_bass_quiz_reveal`이 기록됐고 답을 닫을 때는 이벤트가 발생하지 않았다. 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49129640175) 커밋 `816bb8a`가 00:45:37 KST에 반영됐다. 운영 HTML·CSS·JS·음자리표 이미지·사이트맵이 빌드와 일치했고 IndexNow는 00:48:01 KST에 HTTP 200으로 접수됐다.
- **다음 확인** — 12/20 KST에 재크롤링과 대표 URL을 확인한다. 12/25 KST에는 [저장한 요청](bass-clef-self-check-acquisition-requests.json)으로 첫 주 국내 웹 검색 확정 노출·클릭·검색어(12/14~20 PT), GA4 문제 진입·답 확인·건반 재생(12/15~21 KST)을 확인한다. 첫 행동 신호는 답을 한 번 이상 펼친 세션 수다. 답 열기는 읽기 시도이며 정답을 맞힌 횟수로 기록하지 않는다. 공개 후 반응은 관찰 전이고 App Store 노출 32→100회와 최초 다운로드 3→5건을 유지한다.


### 12/14 캐럴 모음에서 징글벨과 고요한 밤 미리듣기

- **가설** — 징글벨 계이름을 찾은 사람이 다른 캐럴을 둘러보고, 모음에서 두 곡의 소리를 먼저 들으면 계이름 연습이나 합본 PDF 열기로 이어진다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_1d7e5919c1eee81056f8f0c072463009)의 11/12~12/11 비교에서 12/5~11 반환일 평균 상대지수는 징글벨 연습 90.92, 쉬운 피아노 악보 37.17, 고요한 밤 연습 31.73, 크리스마스 캐럴 악보 29.13으로 각각 7일 값이 있었다. 캐럴 계이름은 2.13(5일)이었다. 국내 Google 웹 검색에서 일반 악보 목록은 6회, 징글벨은 4회, 캐럴 모음과 고요한 밤은 각 0회였다. 징글벨에서 캐럴 모음으로 들어갈 경로를 만들었다.
- **배포 전** — [캐럴 모음](https://ddirori.com/score/sheet-music/christmas-carols/)과 징글벨은 Google에 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 모음 12/8 13:22:53 KST, 징글벨 12/13 14:12:27 KST였다. 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 국내 확정 웹 검색은 모음 노출·클릭 각 0회, 징글벨 노출 4회·클릭 0회였다. 징글벨 노출 중 세 검색어가 악보·계이름과 관련됐다. 둘 다 이미지 노출과 클릭은 각각 0회였다. 고요한 밤은 발견됐고 색인은 대기 상태였다. 같은 날짜 KST GA4의 국내·운영 호스트·QA 제외 조건에서 징글벨과 일반 악보 목록은 `google / organic` 조회가 각각 1회였고 모음 조회·합본 PDF 클릭에는 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [두 곡 미리듣기](https://ddirori.com/score/sheet-music/christmas-carols/#carol-previews)에서 기존 스튜디오 악보 기반 징글벨 17~32마디(2/4, 72 BPM)와 고요한 밤 첫 두 마디(6/8, 큰 박 60 BPM)를 재생한다. 각 곡은 기존 한글 계이름으로 이어지고 징글벨 첫 화면에서도 모음을 열 수 있다. 캐럴 5곡 합본 PDF와 기존 다섯 곡 목록을 제공한다. [징글벨 참고 선율](https://www.kinder-wollen-singen.de/lieder/jingle-bells/) · [고요한 밤 참고 선율](https://www.kinder-wollen-singen.de/lieder/stille-nacht-heilige-nacht/).
- **검증·배포** — 운영·스테이징 정적 검사, 두 음원과 스튜디오 모델, 합본 및 곡별 PDF가 기존 빌드와 바이트 단위로 일치했다. 320px에서 스크립트 없는 키보드 이동과 합본 다운로드를 검증했다. 운영 iPhone·iPad·데스크톱 브라우저에서 실제 재생 전환, 고요한 밤 첫 마디 계이름과 합본 다운로드를 확인했다. 첫 운영 데스크톱 실행은 징글벨 음원 시작을 기다리다 시간이 초과됐고 같은 배포의 재실행에서 두 곡 재생이 확인됐다. 모의 GA에서 `score_carol_hub_open`, 두 곡의 `score_carol_preview_play`, 계이름 이동과 기존 합본 PDF 클릭이 구분됐고 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49138897183) 커밋 `aabd6e1`가 02:12:36 KST에 반영됐다. 두 페이지와 운영 음원·PDF·사이트맵이 빌드와 일치했고 IndexNow는 02:27:48 KST에 HTTP 200으로 접수됐다.
- **다음 확인** — 12/20 KST에 캐럴 모음과 징글벨의 재크롤링을 확인한다. 12/25 KST에는 [저장한 요청](carol-preview-acquisition-requests.json)으로 두 페이지의 첫 주 대한민국 웹 검색 확정 실적(12/14~20 PT)과 GA4 징글벨→모음 이동·미리듣기·합본 PDF 클릭(12/15~21 KST)을 확인한다. 첫 행동 신호는 모음의 미리듣기 재생 세션 수다. 성탄절에 가까워지는 시기와 합본 갱신 시점이 겹친다. PDF 버튼 클릭은 파일 저장 완료와 구분한다. 공개 후 반응은 관찰 전이고 App Store 목표는 노출 32→100회와 최초 다운로드 3→5건이다.


### 12/14 무료 피아노 악보 목록에서 양손 연습 시작하기

- **가설** — ‘피아노 악보 PDF’를 찾은 방문자가 한 손 다음에 무엇을 연습할지 고르고 양손 악보를 받거나 아이패드에서 여는 방법을 확인한다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_9b3ee99e09a8babe122379c663477634)의 11/12~12/11 비교에서 12/5~11 무료 피아노 악보 PDF의 반환일 평균 상대지수는 61.65(7일), 태블릿 악보 넘기기는 28.95(2일)였다. 아이패드 PDF 악보·아이패드 악보 필기·PDF 악보 정리는 반환 행이 없었다. 같은 구간 대한민국 Google에서 무료 악보 목록은 노출 6회, 스코어 소개는 1회, 아이패드 가이드·피아노 코드표는 0회였다. 무료 악보 목록의 검색어와 기존 악보를 근거로 양손 연습 순서를 추가했다.
- **배포 전** — [무료 피아노 악보 목록](https://ddirori.com/score/sheet-music/)은 Google에 색인됐고 대표 URL이 일치했다. 마지막 크롤링은 11/30 01:26:32 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/5~11 PT 대한민국 확정 웹 검색 노출 6회·클릭 0회였다. ‘피아노 악보 pdf’ 3회, ‘쉬운 피아노 악보 pdf’, ‘피아노 무료 악보’, ‘피아노 악보 다운로드’ 각 1회였다. 이미지 노출·클릭은 각각 0회였다. 같은 날짜 KST GA4의 국내·운영 호스트·QA 제외 조건에 `google / organic` 조회 1회·1세션이 반환됐고 목록의 PDF 버튼 클릭 행은 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [양손 연습 순서](https://ddirori.com/score/sheet-music/#two-hand-practice)를 악보 목록의 첫 화면에서 열 수 있다. 작은별 큰보표의 낮은 도를 유지하며 도·도·솔·솔을 치고, 젓가락 행진곡에서 첫 두 마디의 왼손 파에 오른손 솔을 더한 뒤, 바흐 다장조 전주곡의 왼손 음을 유지하며 오른손 16분음표를 연습한다. 젓가락 행진곡과 바흐는 기존 스튜디오 PDF를 직접 받을 수 있고, 이어서 아이패드의 악보 가져오기 안내를 열 수 있다. [OpenLearn 피아노 악보 읽기](https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-8.3).
- **검증·배포** — 작은별의 기존 큰보표 예제와, 젓가락 행진곡 첫 마디 3/4의 파·솔, 바흐 첫 마디의 왼손 도와 오른손 16분음표를 대조했다. 스튜디오 모델, 두 곡 PDF, 기존 초보 합본의 바이트가 이전 빌드와 일치했다. 운영·스테이징 정적 검사, 320px에서 스크립트 없는 키보드 이동과 PDF 받기, iPhone·iPad·데스크톱 브라우저에서 두 PDF와 아이패드 안내를 확인했다. 모의 GA에서 진입·연습 선택·곡별 PDF 제목과 URL·가이드 이동을 확인했고 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49143375424) 커밋 `9f57e57`이 02:54:47 KST에 반영됐다. 운영 HTML·PDF·사이트맵은 빌드와 일치했다. IndexNow는 첫 요청의 HTTP 422 이후 상위 키 경로로 다시 보내 02:58:30 KST에 HTTP 200으로 접수됐다.
- **다음 확인** — 12/20 KST에 Google 재크롤링을 확인한다. 12/25 KST에 [저장한 요청](catalog-two-hand-practice-acquisition-requests.json)으로 대한민국 웹 검색 확정 실적(12/14~20 PT)과 GA4 양손 연습 선택·PDF 버튼 클릭·아이패드 가이드 이동(12/15~21 KST)을 읽는다. 첫 행동 신호는 `score_two_hand_practice_pick` 세션 수다. 새 PDF 버튼은 링크 제목과 파일 URL로 읽는다. 버튼 클릭은 파일 저장 완료와 구분한다. 공개 후 반응은 관찰 전이며 App Store 노출 32→100회, 최초 다운로드 3→5건 목표를 유지한다.

### 12/14 기타 코드표에 카포 프렛 선택기 추가

- **가설** — ‘기타 코드표’나 ‘기타 카포’를 찾은 방문자가 카포 위치를 바꿔 같은 손 모양에서 실제로 들리는 코드 이름을 확인한다.
- **검색어 선택** — [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_0d6bd9d0ffa5232ddcadd7b4695adc2c)의 11/12~12/11 비교에서 12/5~11 평균 상대지수는 기타 코드표 73.12, 우쿨렐레 코드표 39.32, 기타 카포 38.06, 리코더 운지 21.26, 바이올린 튜닝 7.70이었다. 대응하는 기타·우쿨렐레·리코더·바이올린 가이드의 같은 국내 Google 기준선은 모두 노출 0회였다.
- **배포 전** — [기타 코드표](https://ddirori.com/score/guides/guitar-chords/)는 색인됐고 Google 대표 URL이 일치했다. 마지막 크롤링은 12/13 14:52:35 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/6~12 PT 대한민국 웹 검색 확정 실적은 노출·클릭 각 0회, 검색어 행 없음이었다. 이 기간은 코드표가 공개되기 전 날짜를 포함한다. 같은 날짜 KST의 GA4 국내·운영 호스트·QA 제외 조건에서는 조회·카포 관련 이벤트가 반환되지 않았다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [카포 선택기](https://ddirori.com/score/guides/guitar-chords/#guitar-capo)에서 0~5프렛을 고르면 G·Em·C·D·F 모양에서 들리는 코드가 표시된다. 한 프렛마다 근음이 반음 올라가고 장·단 구분은 유지된다. 첫 화면에서 표로 이동할 수 있다. 기존 2프렛 G·A 비교 음원을 제공하며 스크립트를 끄면 2프렛 표가 표시된다. [Yamaha 카포 설명](https://hub.yamaha.com/guitars/g-how-to/the-art-of-using-a-capo/).
- **검증·배포** — 운영·스테이징 정적 검사에서 코드 30개를 대조했다. 320px의 스크립트 없는 표와 키보드 이동, iPhone·iPad·데스크톱 WebKit의 프렛 선택, 화면 너비, G·A 음원 재생을 확인했다. 기존 두 WAV는 이전 빌드와 일치했다. 모의 GA에서 프렛을 바꿀 때만 `score_guitar_capo_fret_select`가 한 번 전송되고 선택값이 `key`에 담겼다. 운영 QA는 수집에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49201807181) 커밋 `e1851d0`이 11:56:40 KST에 반영됐다. 운영 HTML·CSS·스크립트·두 WAV·사이트맵의 HTTP 200 응답이 빌드와 일치했다. IndexNow는 11:57:12 KST에 HTTP 200으로 접수됐다.
- **다음 확인** — 12/20 KST에 재크롤링과 대표 URL을 확인한다. 12/25 KST에 [저장한 요청](guitar-capo-fret-selector-acquisition-requests.json)으로 12/14~20 PT 대한민국 웹 검색 확정 노출·클릭·검색어와 12/15~21 KST GA4 프렛 선택 세션을 확인한다. GA는 운영 호스트·국내·QA 제외 필터를 적용하고 이벤트 전체의 세션 수와 발생 횟수를 읽는다. 검색 노출과 프렛 선택은 공개 후 관찰 전이다. App Store 노출 32→100회, 최초 다운로드 3→5건 목표를 유지한다.

### 12/14 우쿨렐레 코드표 A4 PDF 공개

- **가설** — ‘우쿨렐레 코드표’를 찾는 방문자가 C·Am·F·G7 손가락 위치를 한 장으로 받아 연습에 사용한다. 첫 행동 신호는 이 파일의 버튼을 누른 세션 수다.
- **검색어 선택** — [네이버 데이터랩 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_0d6bd9d0ffa5232ddcadd7b4695adc2c)의 11/12~12/11 조회에서 12/5~11 평균 상대지수는 기타 코드표 73.12, 우쿨렐레 코드표 39.32, 기타 카포 38.06, 리코더 운지 21.26, 바이올린 튜닝 7.70이었다. 이미 카포 실험을 시작한 기타 가이드와 별개로, 웹에 네 코드의 운지와 음원이 있고 인쇄용 파일이 없던 우쿨렐레를 선택했다. 지수는 비교군의 상대 관심도다.
- **배포 전** — [우쿨렐레 코드표](https://ddirori.com/score/guides/ukulele-chords/)는 색인됐고 Google 대표 URL이 일치했다. 마지막 크롤링은 12/13 12:09:08 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/6~12 PT 대한민국 웹 검색 확정 실적에서 우쿨렐레 코드표, 리코더 운지표, 피아노 코드표와 빈 오선지는 각 노출 0회였고 무료 악보 목록은 5회였다. 우쿨렐레 코드표는 클릭 0회·검색어 행 없음이었다. 이 기준 기간에는 가이드 공개 전 날짜가 포함된다. 같은 일자 KST의 GA4 국내·운영 호스트·QA 제외 조건에서 가이드 조회, 재생, 다음 링크, PDF 버튼 클릭의 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — 안내 첫 화면에 [우쿨렐레 코드표 A4 PDF](https://ddirori.com/assets/ukulele-chords-a4.pdf)를 연결했다. 하이 G 조율에서 G·C·E·A 줄 순서, 빈 원과 손가락 번호, 네 코드의 운지를 한 장에 정리했다. 60 BPM으로 C → Am → F → G7을 한 코드에 네 박씩 연습할 수 있다. 기존 웹 도표와 PDF가 같은 운지 데이터를 사용한다. [Fender 우쿨렐레 코드 안내](https://www.fender.com/articles/techniques/how-to-play-ukulele).
- **검증·배포** — 인쇄 렌더링과 PDF 벡터에서 세로 A4 한 장, 네 코드의 줄 표시 16개와 손가락 번호 7개를 확인했다. 기존 음원 네 개는 이전 빌드와 일치했다. 운영·스테이징 정적 검사, 320px 스크립트 없는 키보드 다운로드, iPhone·iPad·데스크톱 WebKit 다운로드가 통과했다. 모의 GA에서 초기 로딩 전후의 클릭당 `score_pdf_download_click` 한 건과 파일 URL을 확인했고 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49202645570) 커밋 `0bffbc3`이 12:04:12 KST에 반영됐다. 운영 HTML·PDF·음원·사이트맵은 HTTP 200이며 빌드와 일치했다. IndexNow는 12:04:38 KST에 HTTP 200으로 응답했다.
- **다음 확인** — 12/20 KST에 재크롤링과 대표 URL을 확인한다. 12/25 KST에 [저장한 요청](ukulele-chords-pdf-acquisition-requests.json)으로 12/14~20 PT 대한민국 확정 웹 검색 노출·클릭·검색어와 12/15~21 KST GA4 PDF 버튼 클릭 세션을 확인한다. GA는 국내·운영 호스트·QA 제외 조건과 이 PDF의 URL을 사용한다. 클릭은 파일 저장 완료와 구분한다. 공개 후 반응은 관찰 전이고 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.

### 12/14 젓가락 행진곡 왼손 8마디 PDF 공개

- **가설** — ‘젓가락 행진곡 왼손 악보’를 찾는 방문자가 기존 60 BPM 음원과 같은 왼손 8마디를 내려받는다. 첫 행동 신호는 왼손 PDF 버튼 클릭 세션 수다.
- **검색어 선택** — 12/6~12 PT 대한민국 Google 웹 검색에서 젓가락 행진곡은 노출 5회로, 비교한 곡별 페이지인 징글벨·아리랑(각 4회)과 엘리제를 위하여(1회)보다 많았다. 정확히 ‘젓가락 행진곡 왼손 악보’가 한 번 나타났다. 앞선 [네이버 데이터랩 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_bdd774e3546af13702c6d0fffc4cecd6)의 12/5~11 평균 상대지수는 젓가락 행진곡 20.76이었다. 기존 왼손 음원과 별개로 왼손만 실린 인쇄용 악보를 추가했다.
- **배포 전** — [젓가락 행진곡](https://ddirori.com/score/sheet-music/chopsticks/)은 색인됐고 Google 대표 URL이 일치했다. 마지막 크롤링은 12/8 14:00:12 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/6~12 PT 국내 확정 웹 검색의 노출은 5회, 클릭은 0회였다. 계이름을 포함한 검색어가 세 건이었고, 나머지는 ‘젓가락 행진곡 악보’와 ‘젓가락 행진곡 왼손 악보’ 각 한 건이었다. 같은 일자 KST 국내·운영 호스트·QA 제외 GA4에서 곡 조회·연습 음원·PDF 버튼 클릭·스토어 이동의 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — 기존 스튜디오 두 손 악보에서 아래 음 24개를 옮겨 [왼손 첫 8마디 A4 악보](https://ddirori.com/assets/chopsticks-left-hand.pdf)를 만들었다. 3/4박자의 각 마디에 4분음표 세 개를 적고 높은음자리표와 한글 계이름을 사용했다. 첫 화면의 왼손 바로가기에서 이 PDF와 기존 60 BPM 음원을 열 수 있다. [편집용 MusicXML](scores/chopsticks-left-hand.musicxml) · [1877년 초판 독주보](https://commons.wikimedia.org/wiki/File:The_Celebrated_Chop_Waltz_(Solo),_1877,_p.1.png).
- **검증·배포** — 띠로리 스튜디오 0.1.0-alpha.47(`5609c90a9`)에서 MusicXML을 가져와 네 마디씩 두 줄의 세로 A4로 내보냈다. 스튜디오 모델에서 24개의 4분음표, 한글 계이름, 박 위치와 3/4를 비교했고 PDF 인쇄 렌더링을 검토했다. 기존 두 손 PDF·스튜디오 모델·미리보기와 왼손 음원은 이전 빌드와 일치했다. 운영·스테이징 정적 검사, 320px 스크립트 없는 키보드 이동과 다운로드, iPhone·iPad·데스크톱 WebKit에서 두 PDF와 27초 왼손 음원을 검증했다. 모의 GA에서 왼손·두 손 PDF의 URL과 위치가 구분되고 왼손 클릭당 이벤트가 한 건 발생했다. 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49204518558) 커밋 `ea85d9e`이 12:20:04 KST에 반영됐다. 운영 HTML·PDF·음원·사이트맵은 HTTP 200이며 빌드와 일치했다. IndexNow는 12:20:19 KST에 HTTP 200으로 응답했다.
- **다음 확인** — 12/20 KST에 재크롤링과 대표 URL을 확인한다. 12/25 KST에 [저장한 요청](chopsticks-left-hand-pdf-acquisition-requests.json)으로 12/14~20 PT의 대한민국 웹 검색 확정 노출·클릭·검색어와 12/15~21 KST의 GA4 왼손 PDF 클릭 세션을 확인한다. 파일 URL로 왼손 클릭을 읽고, 기존 오디오 바로가기 이벤트는 진입 신호로만 사용한다. 클릭은 파일 저장 완료와 구분한다. 공개 후 반응은 관찰 전이며 App Store 노출 32→100회, 최초 다운로드 3→5건 목표를 유지한다.

### 12/14 고향의 봄 첫 8마디 60 BPM 연습 음원 공개

- **가설** — ‘고향의 봄 계이름’을 찾은 방문자가 첫 8마디를 60 BPM으로 들으며 악보의 박과 쉼을 익힌다. 첫 행동 신호는 새 음원을 재생한 세션 수다.
- **검색어 선택** — 12/6~12 PT 대한민국 웹 검색에서 고향의 봄은 노출 8회였다. 같은 기간 작은별과 엘리제를 위하여는 각 1회, 나비야와 캐논은 각 0회였다. 고향의 봄 노출 중 일곱 건이 계이름 검색어였다. 이전 [네이버 데이터랩](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_64c06991aa67d1deb5abb867bc2c835f)의 11/30~12/6 평균 상대지수는 고향의 봄 악보 49.81(7일), 고향의 봄 계이름 10.53(2일)이었다.
- **배포 전** — [고향의 봄](https://ddirori.com/score/sheet-music/gohyangui-bom/)은 색인됐고 Google 대표 URL이 일치했다. 마지막 크롤링은 11/30 15:49:06 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 최근 계이름 갱신 뒤 재크롤링은 아직 확인되지 않았다. 12/6~12 PT 대한민국 웹 검색 노출 8회·클릭 0회였다. ‘고향의 봄 악보 계이름’ 4회, ‘고향의 봄 계이름’ 2회, ‘고향의봄 계이름’과 ‘고향의 봄 악보’ 각 1회였다. 이미지 검색은 노출 1회·클릭 0회였다. 같은 일자 KST의 국내·운영 호스트·QA 제외 GA4에서 조회·계이름 이동·PDF 클릭·App Store 이동의 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [첫 8마디 천천히 듣기](https://ddirori.com/score/sheet-music/gohyangui-bom/#score-practice-audio)를 첫 화면에 연결했다. 기존 띠로리 스튜디오 오른손 악보의 음을 60 BPM으로 합성했다. 준비 네 박 뒤 첫 솔부터 따라 치고 1마디 셋째 박의 미·파를 반 박씩 나눈다. 4마디 높은 레와 8마디 가운데 도를 세 박 누른 뒤 한 박 쉰다. 재생기 아래에서 16마디의 계이름을 볼 수 있다. [한국저작권위원회 곡 정보](https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?menuNo=200277&wrtSn=9021794).
- **검증·배포** — 운영·스테이징 정적 검사와 36초 WAV의 준비 클릭 네 번, 음 29개의 음높이, 첫 박 강조 여덟 번, 4·8마디 넷째 박의 쉼을 확인했다. 기존 스튜디오 모델·미리보기·PDF는 이전 빌드와 일치했다. 320px에서 스크립트 없이 키보드로 이동했고, iPhone·iPad·데스크톱 WebKit에서 실제 음원 재생과 PDF 다운로드를 확인했다. 모의 GA에서 진입과 재생 이벤트를 구분했고 재생에는 `opening` 값이 기록됐다. 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49205100864) 커밋 `95adde6`이 12:24:44 KST에 반영됐다. 운영 HTML·WAV·PDF·스튜디오 모델·사이트맵은 HTTP 200이며 빌드와 일치했다. IndexNow는 12:25:14 KST에 HTTP 200으로 응답했다.
- **다음 확인** — 12/20 KST에 재크롤링과 대표 URL을 확인한다. 12/25 KST에 [저장한 요청](hometown-opening-audio-acquisition-requests.json)으로 12/14~20 PT 국내 확정 웹 검색 노출·클릭·검색어와 12/15~21 KST GA4 재생 세션을 확인한다. 이 페이지 경로에서 `score_sheet_practice_audio_play`가 발생한 세션을 집계한다. 공개 후 반응은 관찰 전이며 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.

### 12/14 웹 메트로놈에 한 마디씩 무음 연습 추가

- **가설** — ‘박자 맞추기’를 검색한 방문자가 메트로놈의 클릭을 한 마디씩 끄고 자기 박이 돌아오는 첫 클릭과 맞는지 확인한다.
- **검색어 선택** — 12/6~12 PT 대한민국 웹 검색에서 메트로놈은 노출 6회였다. 비교한 조표 가이드는 4회, 음표 길이는 3회, 피아노 건반 계이름은 1회였다. 메트로놈 검색어 중 ‘메트로놈 박자’가 2회, ‘박자 맞추기’가 1회였다. 앞선 [네이버 데이터랩 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_d34a415128804af1e152616a54d78859)의 12/5~11 평균 상대지수에서 온라인·무료 메트로놈은 31.56(7일), 박자 맞추기는 11.63(1일)이었다.
- **배포 전** — [무료 온라인 메트로놈](https://ddirori.com/score/tools/metronome/)은 색인됐고 Google 대표 URL이 일치했다. 마지막 크롤링은 12/13 14:21:16 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/6~12 PT 국내 확정 웹 검색은 노출 6회·클릭 0회였다. ‘메트로놈’과 ‘메트로놈 박자’ 각 2회, ‘무료 메트로놈’과 ‘박자 맞추기’ 각 1회였다. 이미지 노출과 클릭은 각각 0회였다. 같은 날짜 KST의 GA4 국내·운영 호스트·QA 제외 조건에서 조회와 재생·피아노 설정 이벤트는 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — 첫 화면에서 [소리 없이 박자 맞추기](https://ddirori.com/score/tools/metronome/#metronome-gap-practice)로 이동한다. 4/4·60 BPM 설정 후 시작을 누르면 클릭 네 박과 무음 네 박이 반복된다. 무음 마디에는 박 표시도 멈춘다. 기존 빠르기와 박자 설정으로 연습할 수 있으며 일반 박자·피아노 프리셋을 누르면 일반 재생 설정으로 돌아간다. [무음 마디 연습 예시](https://apps.apple.com/us/app/gap-click-by-benny-greb/id1443682940).
- **검증·배포** — 운영·스테이징 정적 검사와 모의 시계에서 4/4·60 BPM 클릭이 0·1·2·3초에 울리고 4~7초에 소리와 박 표시가 비며 8초의 첫 박에 강세가 돌아오는 것을 확인했다. 320px의 스크립트 없는 키보드 이동, BPM·6/8 설정과 연속 재생, 무음 설정을 바꿀 때 정지를 검증했다. iPhone·iPad·데스크톱 WebKit의 실제 Web Audio에서 2박·200 BPM의 0·0.3·1.2초 클릭과 복귀 강세를 확인했고 운영 QA는 제외했다. 모의 GA에서 클릭으로 연습을 열고 시작했을 때 `score_metronome_gap_start` 한 건이 기록됐다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49214309337) 커밋 `9e6102b`이 13:44:07 KST에 반영됐다. 운영 HTML·CSS·JS·사이트맵은 HTTP 200이며 빌드와 일치했다. IndexNow는 13:45:12 KST에 HTTP 200으로 응답했다.
- **다음 확인** — 12/20 KST에 재크롤링과 대표 URL을 확인한다. 12/25 KST에 [저장한 요청](metronome-gap-practice-acquisition-requests.json)으로 12/14~20 PT 대한민국 웹 검색 확정 노출·클릭·검색어와 12/15~21 KST GA4 무음 연습 시작 세션을 확인한다. 일반 재생과 무음 연습의 시작 이벤트를 각각 조회한다. 시작 세션은 연습을 시작한 행동이며 박자가 맞았는지는 관찰하지 않는다. 공개 후 반응은 관찰 전이며 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.

### 12/14 조표 가이드에 샵·플랫 계이름 문제 추가

- **가설** — ‘샵 계이름 읽는 법’이나 ‘플랫 기호’를 찾은 방문자가 조표를 보고 세 음을 읽은 뒤 답을 펼쳐 확인한다.
- **검색어 선택** — 12/6~12 PT 국내 Google 웹 검색에서 조표는 노출 4회였다. 앞서 변경한 메트로놈은 6회, 음표 길이 가이드는 3회, 피아노 건반 계이름은 1회였다. 조표에서 확인한 ‘샵 계이름 읽는 법’, ‘샵 순서’, ‘악보 샵 플랫’, ‘플랫 기호’에 맞춰, 개수로 조를 찾는 기존 표에 실제 음을 읽는 예제를 더했다.
- **배포 전** — [조표 가이드](https://ddirori.com/score/guides/key-signatures/)는 색인됐고 Google 대표 URL이 일치했다. 마지막 크롤링은 12/13 17:50:05 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/6~12 PT 대한민국 확정 웹 검색은 노출 4회·클릭 0회였고 위 네 검색어가 각 1회였다. 같은 날짜 KST의 국내·운영 호스트·QA 제외 GA4에서 조회·조표 선택·기준음 재생 행이 반환되지 않았다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — 첫 화면에 [샵·플랫 계이름 문제](https://ddirori.com/score/guides/key-signatures/#signature-note-practice)를 연결했다. 높은음자리표에서 샵 두 개가 붙은 악보를 파♯·솔·도♯′로, 플랫 두 개가 붙은 악보를 시♭·미♭′·라로 읽는다. 답을 펼쳐 각 계이름의 기준음을 듣는다. 파가 조표와 다른 옥타브에 있어도 반음 올라가는 예제를 포함했다. [Open Music Theory 조표](https://pressbooks.nebraska.edu/openmusictheory/chapter/major-scales/).
- **검증·배포** — 높은음자리표의 파·도 샵과 시·미 플랫 위치, 두 악보의 음표 위치 여섯 곳을 확인했다. 320px에서 스크립트 없이 키보드로 두 답을 펼쳤고 iPhone·iPad·데스크톱 WebKit에서 기준음 여섯 개의 주파수, 기존 조표 선택과 기준음을 확인했다. 모의 GA에서 문제 진입, 두 답 열기, 기준음 재생을 구분했고 답 닫기는 집계하지 않았다. 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49215159727) 커밋 `60e58e3`이 13:51:35 KST에 반영됐다. 운영 페이지·CSS·스크립트·글꼴·사이트맵의 HTTP 200 응답이 빌드와 일치했다. IndexNow는 13:52:02 KST에 HTTP 200으로 응답했다.
- **다음 확인** — 12/20 KST에 재크롤링과 대표 URL을 확인한다. 12/25 KST에 [저장한 요청](key-signature-note-practice-acquisition-requests.json)으로 12/14~20 PT 국내 웹 검색 확정 노출·클릭·검색어와 12/15~21 KST GA4 `score_key_signature_answer_open` 세션을 확인한다. 답을 연 세션은 풀이 행동을 나타내며 정답 여부는 수집하지 않는다. 공개 후 반응은 관찰 전이며 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.

### 12/14 음표 길이 가이드에 네 박 리듬 만들기 추가

- **가설** — ‘4분음표’나 ‘4분쉼표’를 검색한 방문자가 두 기호를 바꿔 보고, 네 박 리듬을 실제로 재생한다.
- **검색어 선택** — 12/6~12 PT 국내 웹 검색에서 음표 길이 가이드가 3회 노출됐다. ‘4분음표’, ‘4분 음표’, ‘4분 쉼표’가 각 1회였다. 비교한 피아노 건반 계이름과 BPM 가이드는 각 1회, 쉼표·점음표·박자표 가이드는 각 0회였다.
- **배포 전** — [음표 길이 가이드](https://ddirori.com/score/guides/note-length/)는 색인됐고 Google 대표 URL이 일치했다. 마지막 크롤링은 12/13 15:08:12 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/6~12 PT 대한민국 확정 웹 검색은 노출 3회·클릭 0회였다. 같은 날짜 KST의 국내·운영 호스트·QA 제외 GA4에서 가이드 조회와 기존 음원·악보 이동 행이 반환되지 않았다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — 첫 화면에서 [4분음표·4분쉼표로 네 박 만들기](https://ddirori.com/score/guides/note-length/#quarter-pattern)를 연다. 각 박의 기호를 고르고 80 BPM으로 듣는다. 기존 기호 이미지와 재생 동작을 사용한다. 클릭은 네 박에 모두 들리며 4분음표를 고른 박에서만 솔을 연주한다. 기본 리듬은 음표·쉼표·음표·쉼표이며 스크립트 없이도 들을 수 있다. [Open Music Theory 음표와 쉼표 길이](https://open-musictheory.github.io/docs/fundamentals/rhythmic-values/).
- **검증·배포** — 16개 WAV를 각각 검사해 3초 길이, 0.75초 간격의 클릭 네 번, 음표 박의 솔(G4)과 쉼표 박의 클릭만을 검증했다. 기존 음원과 기호 이미지가 이전 빌드와 일치했다. 운영·스테이징 정적 검사, 320px 스크립트 없는 키보드 접근, iPhone·iPad·데스크톱 WebKit의 기호 변경·실제 재생·기존 음원과의 정지를 확인했다. 모의 GA에서 편집과 재생을 구분하고 재생당 한 이벤트와 선택 리듬 값을 확인했다. 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49240944711) 커밋 `2dc4ce9`이 17:06:44 KST에 반영됐다. 운영 HTML·CSS·스크립트·16개 WAV·사이트맵의 HTTP 200 응답이 빌드와 일치했다. IndexNow는 17:06:53 KST에 HTTP 200으로 응답했다.
- **다음 확인** — 12/21 KST에 재크롤링과 대표 URL을 확인한다. 12/26 KST에 [저장한 요청](quarter-pattern-acquisition-requests.json)으로 12/15~21 PT 국내 웹 검색 확정 노출·클릭·검색어와 12/15~21 KST GA4 `score_quarter_pattern_play` 세션을 확인한다. 이 이벤트는 실제 소리가 시작됐을 때 기록된다. 공개 후 반응은 관찰 전이며 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.

### 12/14 온라인 피아노에 검은 건반 다섯 개 추가

- **가설** — ‘피아노 건반 계이름’을 검색한 방문자가 검은 건반을 눌러 한 음의 샵·플랫 이름을 확인한다.
- **검색어 선택** — 12/6~12 PT 국내 Google 웹 검색에서 가이드는 ‘피아노 건반 계이름’으로 1회 노출됐다. 기존 A4 건반표에 있는 다섯 검은 건반을 온라인에서도 눌러 볼 수 있게 하는 편이 이 검색어에 답한다. 검은 건반에 한정한 검색 수요는 관찰되지 않았다.
- **배포 전** — [피아노 건반 계이름](https://ddirori.com/score/guides/piano-notes/)은 색인됐고 Google 대표 URL이 일치했다. 마지막 크롤링은 12/8 11:42:50 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/6~12 PT 대한민국 확정 웹 검색은 노출 1회·클릭 0회였고 이미지 검색은 각각 0회였다. 같은 날짜 KST의 국내·운영 호스트·QA 제외 GA4에서 가이드 조회·건반 재생·PDF 버튼 클릭 행이 반환되지 않았다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — 첫 화면에서 [온라인 건반](https://ddirori.com/score/guides/piano-notes/#piano-key-guide)을 연다. 한 옥타브의 검은 건반 다섯 개를 누르면 각각의 샵·플랫 이름과 동일한 피치가 나오고, 오선에는 그 음의 샵 표기를 표시한다. 컴퓨터 자판 W·E·T·Y·U와 화면을 사용할 수 있다. [Open Music Theory 반음과 이명동음](https://human.libretexts.org/Bookshelves/Music/Music_Theory/Open_Music_Theory_2e_%28Gotham_et_al.%29/01%3A_Fundamentals/1.05%3A_Half_Steps_Whole_Steps_and_Accidentals).
- **검증·배포** — 320px에서 검은 건반 다섯 개의 배치·24px 이상 터치 폭, 스크립트 없는 이름 표기를 확인했다. iPhone·iPad·데스크톱 WebKit에서 다섯 기준음의 주파수, 오선의 샵, 흰 건반을 눌렀을 때의 표시 전환, 기존 A4 PDF 다운로드를 검증했다. 모의 GA에서 자판 W·E·T·Y·U로 재생하고 검은 건반 이벤트와 기존 흰 건반 자판 이벤트를 구분했다. 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49242043427) 커밋 `739de51`이 17:13:42 KST에 반영됐다. 운영 HTML·CSS·스크립트·기존 PDF·사이트맵은 HTTP 200이며 빌드와 일치했다. IndexNow는 17:14:03 KST에 HTTP 200으로 응답했다.
- **다음 확인** — 12/21 KST에 재크롤링과 대표 URL을 확인한다. 12/26 KST에 [저장한 요청](piano-black-keys-acquisition-requests.json)으로 12/15~21 PT 국내 웹 검색 확정 노출·클릭·검색어와 12/15~21 KST의 GA4 `score_piano_black_key_play` 세션을 확인한다. 국내·운영 호스트·QA 제외 조건에서 한 번 이상 검은 건반을 누르고 소리가 재생된 세션을 집계한다. 공개 후 반응은 관찰 전이며 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.

### 12/15 엘리제를 위하여 첫 구절 3/8박자 연습 음원 공개

- **가설** — ‘엘리제를 위하여 피아노 쉬운 악보’를 찾은 방문자가 첫 구절을 재생해 계이름과 리듬을 익힌다. 첫 행동 신호는 음원을 재생한 세션 수다.
- **배포 전** — [엘리제를 위하여 악보](https://ddirori.com/score/sheet-music/fur-elise/)는 색인됐고 Google 대표 URL이 일치했다. 마지막 크롤링은 12/14 03:00:06 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/7~13 PT 대한민국 확정 웹 검색에서 ‘엘리제를 위하여 피아노 쉬운 악보’ 노출 1회·클릭 0회였다. 이미지 검색은 노출과 클릭 각각 0회였다. 같은 날짜 KST의 국내·운영 호스트·QA 제외 GA4에서는 페이지 조회·계이름 이동·PDF 클릭·스토어 이동의 반환 행이 없었다. 음원은 아직 공개 전이었고 App Store Connect는 인증 미설정으로 미조회다.
- **변경** — 첫 화면에 [첫 구절 천천히 듣기](https://ddirori.com/score/sheet-music/fur-elise/#score-practice-audio)를 연결했다. 기존 띠로리 스튜디오 악보의 3/8박자 오른손 선율을 8분음표 80 BPM으로 들을 수 있다. 준비 클릭 세 번 뒤 짧은 첫 마디의 미′·레♯′로 시작한다. 제자리표 레′, 16분쉼표, 마지막 짧은 마디의 길게 누르는 라까지 이어진다. [1867년 Nohl 초판 28쪽](https://commons.wikimedia.org/wiki/File:IMSLP103834-PMLP14377-F%C3%BCr_Elise,_Beethoven-WoO.059,_1867.pdf).
- **검증·배포** — 운영·스테이징 정적 검사와 20.25초 음원의 35음, 16분쉼표 5개, 강박 8개, 양 끝 짧은 마디를 검증했다. 기존 PDF·미리보기·스튜디오 모델과 앞서 공개한 WAV 87개는 이전 빌드와 일치했다. 320px에서 스크립트 없이 키보드로 재생기에 이동했다. iPhone·iPad·데스크톱 WebKit에서 음원 재생과 PDF 다운로드를 확인했다. 모의 GA에서 링크 진입과 재생을 확인했고 재생에 `opening` 값이 기록됐다. 운영 QA는 집계에서 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49490784694) 커밋 `9682090`이 16:45:32 KST에 반영됐다. 운영 HTML·WAV·PDF·스튜디오 모델·사이트맵은 HTTP 200이며 빌드와 일치했다. IndexNow는 16:46:35 KST에 HTTP 200으로 응답했다.
- **다음 확인** — 12/21 KST에 재크롤링과 대표 URL을 확인한다. 12/26 KST에 [저장한 요청](fur-elise-opening-audio-acquisition-requests.json)으로 12/15~21 PT 대한민국 확정 웹 검색 노출·클릭·검색어와 12/16~22 KST GA4 재생 세션을 확인한다. 운영 호스트·국내·해당 페이지 경로·QA 제외 조건에서 `score_sheet_practice_audio_play`가 발생한 세션을 집계한다. 재생 시작이 기록되며 완청 수는 수집하지 않는다. 공개 후 반응은 관찰 전이다. App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.

### 12/15 파헬벨 캐논 첫 네 마디 72 BPM 연습 음원 공개

- **가설** — 쉬운 캐논 악보를 찾은 방문자가 네 마디를 천천히 들으며 오른손을 따라 치고 PDF를 연다. 첫 행동 신호는 음원을 재생한 세션 수다.
- **검색어 선택** — 앞선 네이버 데이터랩 11/8~12/6 비교군에서 11/30~12/6 반환일 평균 상대지수는 캐논 악보 58.73(7일), 캐논 쉬운 악보 8.33(3일), 캐논 계이름 6.94(1일)였다. 12/7~13 PT Google에서 기타 튜닝과 낮은음자리표는 각각 11회와 6회 노출됐고 12/14 개선의 관찰 기간이 진행 중이다. 이번에는 기존 스튜디오 캐논 악보에서 따라 칠 수 있는 첫 구절을 추가했다. [네이버 데이터랩 원자료](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_43a5a1f17c27661c52e3009e3ef576cf).
- **배포 전** — [캐논 악보](https://ddirori.com/score/sheet-music/canon-in-d/)는 색인됐고 Google 대표 URL이 일치했다. 마지막 크롤링은 12/8 13:19:30 KST, 사이트맵 읽기는 12/13 10:18:40 KST였다. 12/7~13 PT 대한민국 확정 웹·이미지 검색에서 각각 노출 0회·클릭 0회였으며 검색어 행은 없었다. 같은 날짜 KST의 국내·운영 호스트·QA 제외 GA4에서 캐논의 조회·계이름 이동·PDF 버튼 클릭·App Store 이동 행은 반환되지 않았다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — 첫 화면에서 [첫 네 마디 천천히 듣기](https://ddirori.com/score/sheet-music/canon-in-d/#score-practice-audio)를 연다. 준비 클릭 네 박에 이어 기존 스튜디오 4/4 오른손 선율이 72 BPM으로 시작한다. 원곡의 베이스가 레·라·시·파♯, 솔·레·솔·라를 두 마디 연주하고 반복하는 지점에 오른손 첫 파♯′가 들어오는 것을 안내했다. 음원에서 오른손 선율과 박자 클릭을 들을 수 있다. [베를린 국립도서관 소장 필사본](https://commons.wikimedia.org/wiki/File:Pachelbel%27s_Canon_-_Mus.MS_16481-8_Page_1.jpg).
- **검증·배포** — 운영·스테이징 정적 검사와 16.67초 WAV의 준비 클릭 네 번, 4분음표 16개, 강박 네 번을 검증했다. 기존 PDF·미리보기·스튜디오 모델과 앞서 공개한 WAV 88개는 이전 빌드와 일치했다. 320px에서 스크립트 없는 키보드 이동과 iPhone·iPad·데스크톱 WebKit의 실제 음원 재생·PDF 다운로드를 확인했다. 모의 GA에서는 링크 진입·`opening` 재생·PDF 클릭을 구분했고 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49491785554) 커밋 `530ca25`이 16:52:00 KST에 반영됐다. 운영 HTML·WAV·PDF·스튜디오 모델·사이트맵은 HTTP 200이며 빌드와 일치했다. IndexNow는 16:53:24 KST에 HTTP 200으로 응답했다.
- **다음 확인** — 12/21 KST에 재크롤링과 대표 URL을 확인한다. 12/26 KST에 [저장한 요청](canon-opening-audio-acquisition-requests.json)으로 12/15~21 PT 대한민국 확정 웹 검색 노출·클릭·검색어와 12/16~22 KST GA4 재생 세션·PDF 버튼 클릭 세션을 읽는다. GA4에서 국내·운영 호스트·캐논 페이지 경로·QA 제외 조건으로 `score_sheet_practice_audio_play`와 `score_pdf_download_click` 세션을 각각 집계한다. 재생과 파일 저장 완료 여부는 시작·버튼 이벤트에서 알 수 없다. 공개 후 반응은 관찰 전이며 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.

### 12/15 피아노 악상기호 빠른 찾기 가이드 공개

- **가설** — 악상기호 뜻을 찾은 방문자가 셈여림·빠르기·음의 연결을 비교하고, 원하는 소리 예제로 이동한다. 첫 행동 신호는 상세 가이드 이동 세션 수다.
- **검색어 선택** — 네이버 데이터랩의 11/8~12/6 비교군에서 11/30~12/6 악상기호 반환일 평균 상대지수는 32.80(6일)이었다. 12/7~13 PT 대한민국 Google 웹 검색에서 기존 셈여림표 가이드는 노출 5회·클릭 0회였고, ‘디미누엔도’가 4회, ‘셈여림’이 1회였다. 빠르기말·스타카토 가이드 노출은 각각 0회였다. [네이버 데이터랩 후보 비교](https://datalab.naver.com/keyword/trendResult.naver?hashKey=N_c8a31ef46a70b13dd2ffc4018e69f293).
- **배포 전** — 새 URL은 HTTP 404로 Google에 아직 알려지지 않았고 12/7~13 PT 대한민국 확정 웹·이미지 검색의 노출과 클릭은 각각 0회였다. 같은 날짜 KST의 국내·운영 호스트·QA 제외 GA4에서 새 페이지와 상세 가이드·작은별 이동은 반환 행이 없었다. App Store Connect는 인증 미설정으로 미조회다.
- **변경** — [피아노 악상기호 가이드](https://ddirori.com/score/guides/expression-marks/)에서 표기 10개와 rit.와 dim.이 함께 나올 때의 차이를 설명했다. 셈여림·템포·스타카토와 레가토의 듣기 예제 세 곳을 각각 연결했고, 작은별 첫 마디에 소리 크기 변화를 적어 보는 연습과 무료 PDF가 있는 악보로 이어진다. 스코어 소개와 기존 셈여림표 가이드에서 새 안내를 열 수 있다. [Open University 연주 표기](https://www.open.edu/openlearn/history-the-arts/music/an-introduction-music-theory/content-section-8.1).
- **검증·배포** — 운영·스테이징 정적 검사, 한글 글꼴 부분집합 갱신, 320px에서 스크립트 없는 키보드 이동, iPhone·iPad·데스크톱 WebKit에서 상세 예제 세 곳과 작은별 PDF 다운로드를 확인했다. 모의 GA에서 두 진입 위치, 상세 이동 3종, 작은별 이동이 구분됐고 운영 QA는 제외했다. [GitHub Pages](https://github.com/mann-lab-apps/ddirori/actions/runs/49493203772) 커밋 `7b08d8b`이 17:01:14 KST에 반영됐다. 대표 페이지·세 예제·악보·PDF·사이트맵은 HTTP 200이며 빌드와 일치했다. IndexNow는 17:01:31 KST에 HTTP 200으로 응답했다.
- **다음 확인** — 12/21 KST에 첫 크롤링·색인·대표 URL을 확인한다. 12/27 KST에 [저장한 요청](expression-marks-acquisition-requests.json)으로 12/16~22 PT 대한민국 확정 웹 검색 노출·클릭·검색어와 12/16~22 KST GA4 상세 이동 세션을 확인한다. 국내·운영 호스트·새 페이지 경로·QA 제외 조건에서 `score_expression_detail_click`이 한 번 이상 발생한 세션을 집계한다. 작은별 이동은 별도 이벤트로 기록한다. 공개 후 반응은 관찰 전이며 App Store 노출 32→100회와 최초 다운로드 3→5건 목표를 유지한다.

### 12/17 악보·가이드 유입 판단

비교 구간은 12/1~7과 12/8~14로 양쪽 모두 화~월 7일이다. Search Console은 대한민국 Google 웹 검색 확정분(PT)을, GA4는 대한민국·운영 호스트·기존 QA 제외 조건(KST)을 사용했다. Search Console의 스코어 범위는 `/score/` 아래 운영 페이지와 기존 별칭이며 페이지 기준 집계다. 악보에는 곡 상세와 모음을, 가이드·도구에는 오선지와 웹 도구를 포함했다. GA4의 검색 진입은 해당 페이지에서 시작한 세션이다. [Search Console 집계 기준](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) · [GA4 처리 시간](https://support.google.com/analytics/answer/11198161?hl=ko).

| 지표 | 12/1~7 | 12/8~14 |
|---|---:|---:|
| 스코어 검색 노출 / 클릭 | 38 / 1 | 141 / 1 |
| 악보 상세·목록·모음 검색 노출 / 클릭 | 28 / 1 | 54 / 1 |
| 가이드·도구 검색 노출 / 클릭 | 9 / 0 | 87 / 0 |
| Google 자연 검색으로 악보에서 시작한 세션 / 활성 사용자 | 2 / 2 | 4 / 3 |
| Google 자연 검색으로 가이드·도구에서 시작한 세션 | 반환 행 없음 | 반환 행 없음 |
| 기존 조건의 PDF 버튼 클릭 세션 | 1 | 반환 행 없음 |
| 국내 사이트 전체 세션 / 활성 사용자 | 3 / 3 | 10 / 7 |

- 앞 주에는 악보 목록에서 Google 자연 검색 세션 2건이 시작됐고, 뒤 주에는 고향의 봄·나비야·징글벨·엘리제를 위하여에서 한 건씩 시작됐다. 뒤 주 Google 자연 검색 사이트 전체 8세션 중 방문 페이지 미지정이 2세션이었다. 못갖춘마디 가이드는 Google 자연 검색으로 분류된 세션에서 조회 1회가 있었고 해당 가이드에서 시작한 행은 없었다. 징글벨 연습 음원 재생은 뒤 주 1회였다.
- [기존 국내 Google 자연 검색 PDF 기준](score-organic-pdf-sessions-ga4-request.json)으로 11/30~12/6의 1세션·1클릭을 재현했다. 목표 기간인 12/8~14는 단일 기간으로 재조회해도 반환 행이 없어 주간 3세션 달성 신호를 확인하지 못했다. 두 비교 주의 사이트 전체 스코어 App Store 이동 이벤트도 반환 행이 없었다. 최신 App Store 노출과 최초 다운로드는 MCP 인증 미설정으로 미조회다. App Store 목표는 각각 32→100회와 3→5건이다.
- **결정** — 공개한 악보의 검색 유입 전략을 유지한다. 신규 주제 수를 늘리는 일의 우선순위를 낮추고, 다음 사이클에서는 검색 노출이 가장 많은 젓가락 행진곡 한 페이지의 클릭을 본다. 12/8~14 PT 이 페이지는 19노출·0클릭, 평균 게재순위 8.7이며 계이름 관련 세 검색어가 15노출이었다. 마지막 크롤링은 12/8 14:00 KST로, 12/14 12:20 KST에 추가한 왼손 PDF의 검색 반영을 아직 확인하지 못했다.
- **다음 판정** — 기존 12/20 색인 점검과 12/25 첫 주 점검에서 최신 크롤링, 계이름 검색의 노출·클릭, 왼손 PDF 클릭을 확인한다. 재크롤링 뒤 확정된 7일에서 계이름 노출이 이어지고 클릭이 계속 없으면 검색 제목 한 줄의 ‘계이름·무료 PDF’ 표현을 시험한다. 클릭이 생기면 PDF 버튼 클릭을 다음 판단 근거로 읽는다. 출시 후 7일이 아직 지나지 않았거나 Google 재크롤링이 확인되지 않으면 관찰 시작점을 그 날짜에 맞춘다. [젓가락 행진곡 첫 주 조회 조건](chopsticks-left-hand-pdf-acquisition-requests.json).

#### 12/17 젓가락 행진곡에서 띠로리 스코어로 이어지는지 확인

- 빠른 계이름 확인과 무료 악보는 검색으로 발견되는 입구다. 띠로리 스코어는 받은 악보를 iPad에서 열고 다시 볼 마디에 표시하는 사용 흐름으로 연결한다. 운영 페이지 하단에서 PDF 가져오기 안내와 App Store 링크를 확인했다. [젓가락 행진곡의 iPad 연습 안내](https://ddirori.com/score/sheet-music/chopsticks/#ipad-practice).
- 12/9~15 PT 대한민국 Google 웹 검색 확정분은 **22노출·0클릭**이며 계이름 관련 세 검색어의 노출은 17회였다. Google 마지막 크롤링은 12/8 14:00 KST였다. 12/8~14 KST GA4에서 Google 자연 검색으로 이 곡에서 시작한 세션과 그 세션의 iPad 가이드 조회·스토어 이동은 반환 행이 없었다.
- 첫 주에는 기존 검색 클릭과 왼손 PDF 클릭 외에, 이 곡에서 시작한 국내 Google 자연 검색 세션에서 iPad 가이드 조회와 `score_store_click`을 함께 읽는다. 스토어 클릭은 곡 페이지와 가이드에서 집계한다. 두 값은 방문자가 제품 사용 설명이나 스토어에 관심을 보인 행동이다. [저장한 GA4 조회](chopsticks-left-hand-pdf-acquisition-requests.json).
- 로컬 검토본 `32852ab`에 **젓가락 행진곡 계이름 · 무료 피아노 악보 PDF | 띠로리 스코어**를 준비했다. 기존 빌드 검사를 통과했고 대표 URL과 별칭에서 제목과 동일한 Open Graph 제목만 바뀌는 것을 확인했다. 12/20 KST에 재크롤링을 확인하고 12/25 KST에 첫 주를 조회한다. 기존 PDF 변경을 Google이 읽은 뒤 확정 7일에도 계이름 노출이 이어지고 클릭이 없으면 이 제목을 적용한다. 검색 클릭이 반복돼도 제품 안내·스토어 이동 신호가 약할 때는 왼손 PDF 근처에서 필기 사용 장면 하나를 시험한다.

#### 12/21 바흐 BWV 846 · 분석 코드가 늦게 로드될 때 첫 PDF 클릭 보존 (운영 반영)

[바흐 전주곡](https://ddirori.com/score/sheet-music/bach-bwv-846/)의 국내 실적을 두 주로 나눠 조회했다. GA4는 운영 호스트에서 기존 QA를 제외하고 곡 경로와 별칭만 합쳤다. 목록에서 바로 받은 PDF는 제외했다. Search Console은 대표 URL의 확정 웹 검색 실적이며, 색인은 정상이고 Google 대표 URL이 일치했다.

| 2026년 | GA4 KST · 곡 조회 | PDF 버튼 클릭 | App Store 클릭 | Search Console PT · 노출 / 클릭 |
| --- | --- | --- | --- | --- |
| 12/5~11 | 1세션 1회 | 1세션 1회 | 행 없음 | 0회 / 0회, 검색어 행 없음 |
| 12/12~18 | 행 없음 | 행 없음 | 행 없음 | 1회 / 0회, ‘바흐 평균율 1번 악보’ |

첫 주 태블릿의 `google / organic` 세션은 무료 악보 목록에서 시작했다. 곡 페이지의 조회와 PDF 클릭을 묶어 `landingPage`로 다시 조회한 결과 `/score/sheet-music` 1세션·이벤트 2회였다. 바흐 페이지로 직접 들어온 검색 클릭으로 집계하지 않는다. GA4의 빈 행은 0으로 채우지 않았다.

**재현과 변경** 기준 `1f9c90f`에서 분석 모듈 로딩 전후에 한 번씩 PDF를 받았다. 개별 페이지는 첫 클릭이 누락돼 2회 중 1회가 기록됐고 목록의 양손 PDF 링크는 2회 모두 기록됐다. 개별 페이지에도 목록과 같은 방식으로 첫 클릭을 임시 보관하고 실제 파일명 `bach-bwv-846-prelude.pdf`를 함께 기록하도록 했다. `score_pdf_download_click`과 위치 `sheet_download`, PDF 주소, 스토어 링크를 유지했다. 과거 누락 규모는 알 수 없다.

**검증** 로컬 Chromium의 태블릿 터치와 데스크톱 Enter 입력에서 각각 두 클릭이 한 번씩 기록됐다. 분석 모듈 오류·자바스크립트 비활성화·QA 제외 상태에서는 태그 요청과 이벤트 없이 같은 PDF를 받았다. 루트와 `/ddirori` 빌드 검사를 통과했고 루트 빌드에서 바흐 대표 페이지와 별칭만 달라졌다. 232개 화면 배치에서 검사 1,676개와 분석 회귀 시나리오 15개를 통과했다. 실제 GA4로 테스트 이벤트를 보내지 않았다.

**배포** 2026-12-21 17:48:20 KST에 [GitHub Pages 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/50763340268)가 완료됐다. 수정 커밋은 `fb488e8`이다. 17:48 KST에 대표 주소와 `/score-bach-prelude.html`이 모두 HTTP 200을 반환했고 HTML이 검증한 빌드와 일치했다. PDF·공통 스크립트·GA4 설정의 해시는 배포 전과 같았다.

**운영 검증** 실제 공개 페이지를 Chromium에서 열고 GA4 설정과 전송 스크립트는 테스트용으로 격리했다. 대표 주소의 태블릿 터치와 별칭의 데스크톱 Enter 입력에서 분석 모듈 로딩 전후 PDF 클릭이 각각 한 번씩 기록됐다. 곡 상세 페이지에서 받으면 위치는 `sheet_download`, 목록의 양손 PDF는 `catalog_two_hand_pdf`였다. 연습 안내의 App Store 링크와 클릭 이벤트도 유지됐다. 분석 모듈 오류·자바스크립트 비활성화·QA 모드에서는 이벤트 없이 같은 PDF를 받았다.

**다음 판정** 사용자 반응은 아직 관찰 전이다. 배포일을 뺀 12/22~28 KST의 국내 상세 페이지 `score_pdf_download_click` 세션을 12/31 KST에 [GA4 저장 요청](bach-pdf-click-ga4.json)으로 확인한다. 운영 호스트에서 QA와 악보 목록을 제외하고 별칭까지 한 번에 집계한다. 클릭 세션이 반복되면 같은 페이지의 `score_store_click`을 확인한다. 행이 없으면 0으로 채우지 않고 조회 행과 수집 상태를 먼저 점검한다.

적용 전후에 수집 범위가 달라져 클릭 증가만으로 수요 증가를 판단할 수 없다. PDF 클릭은 저장 완료나 앱 설치를 뜻하지 않는다. 12/25 고향의 봄 QR 후보, 12/26 건반 가이드, 12/30 젓가락 행진곡의 기존 판단 일정은 유지한다.

<a id="score-search-ctr"></a>

### 12/27 기존 콘텐츠의 검색 CTR · 생일 축하합니다 제목 실험

**이번 목표**　12/28~1/10 PT 14일간 스코어 전체의 국내 Google 웹 검색 CTR **0.5% 이상**. 초기 의사결정 기준으로 사용한다. Search Console 확정분에서 국가 `kor`, 유형 `web`, 집계 `byPage`, 페이지 정규식 `^https://(www\.)?ddirori\.com/score([/-].*)?$`를 유지한다. 검색어 필터 없는 총 클릭을 총 노출로 나눈다. 행이 없거나 노출이 없으면 CTR을 계산하지 않는다.

| 2026년 12/11~24 PT 확정분 | 노출 | 클릭 | CTR |
| --- | ---: | ---: | ---: |
| 스코어 전체 | 668 | 0 | 0% |
| 생일 축하합니다 대표 URL | 65 | 0 | 0% |
| 이 곡의 ‘생일축하합니다 악보’ 띄어쓰기 4종 | 49 | 0 | 0% |

- 12/12~25 스코어 전체도 709노출·0클릭이었다. 직전 두 기간은 13일이 겹친다. 12/18~24 PT로 날짜를 맞춰도 GA4 국내 Google 자연 검색 세션 시작은 7건, Search Console 국내 웹·이미지·동영상 검색 클릭은 각각 0건이었다. 차이의 원인은 미확인이다. GA4 세션을 CTR에 넣지 않는다.
- 한 곡에 검색어가 집중되고 한 손 피아노용 무료 PDF가 이미 있어, [생일 축하합니다](https://ddirori.com/score/sheet-music/happy-birthday/)를 선택했다. ‘생일 축하합니다 쉬운 피아노 악보 · 한글 계이름’을 **‘생일 축하합니다 악보 · 한 손 피아노 계이름과 무료 PDF’**로 바꾸고 브랜드 표기를 유지했다.
- [6f7b3d1](https://github.com/mann-lab-apps/ddirori/commit/6f7b3d1eee293491e2cdf87a966431e0d8f5e07c)을 12/27 22:31:47 KST에 [GitHub Pages에 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/52115948106)했다. 61페이지 검증과 테스트 25개를 통과했다. 빌드 파일 394개 중 대표 주소와 별칭의 HTML 제목과 공유 제목만 변경됐다. 두 URL 모두 HTTP 200이고 운영 HTML과 검증본이 일치했다.

**다음 판정**　배포 직전 마지막 Google 크롤링은 12/14 03:37 KST였다. 12/30에 재크롤링 여부를 확인한다. [검색에 표시되는 제목](https://developers.google.com/search/docs/appearance/title-link?hl=ko)과 사용자 반응은 아직 미확인이다. 전체 목표와 별도로 이 곡은 배포 전 14일(12/13~26 PT)과 재크롤링 다음 날부터 14일의 확정분을 비교한다. 같은 검색어 묶음에서 게재순위·기기 구성이 크게 달라지거나 새 제목 표시가 확인되지 않으면 효과 판정을 보류한다. 첫 클릭은 반복 여부를 보고, 비슷한 노출과 위치에서도 클릭이 없으면 다음 후보인 다카포·달세뇨의 연주 순서 안내를 검색 제목에 드러낼지 검토한다. 12/30 젓가락 행진곡과 12/31 바흐의 관찰 일정은 유지한다.

<a id="score-titles-ctr"></a>

### 12/27 스코어 검색 제목을 기존 콘텐츠 전체로 확대

**결정**　[생일 축하합니다](#score-search-ctr)에 이어 같은 날 나머지 54개 페이지에도 검색 제목과 공유 제목을 적용했다. 기존의 한 곡씩 순차 변경 계획은 이번 일괄 적용으로 대체한다. 12/30 젓가락 행진곡과 12/31 바흐의 관찰에서는 제목 변경 시점을 구분하고, 이전 제목 후보를 다시 적용하지 않는다.

- 가이드 32개, 악보·목록·용지 20개, 메트로놈과 스코어 소개 각 1개다. [다카포·달세뇨](https://ddirori.com/score/guides/jump-signs/)에는 알 피네 연주 순서, [고향의 봄](https://ddirori.com/score/sheet-music/gohyangui-bom/)에는 계이름과 16마디 PDF, [젓가락 행진곡](https://ddirori.com/score/sheet-music/chopsticks/)에는 왼손·양손 분량을 표시했다.
- 12/11~24 PT 국내 Google 웹 검색 확정분은 전체 668노출·0클릭이다. 이번에 변경한 54개 중 42개의 URL 행에서 603노출·0클릭이 확인됐다. 나머지 12개는 행이 없었다. 별도 변경한 생일 악보는 65노출·0클릭이었다.
- [2ebf38f](https://github.com/mann-lab-apps/ddirori/commit/2ebf38f66fcdb1a5f61cbfa43bfe09daf6bc4937)를 2026-12-27 22:45:00 KST에 [GitHub Pages에 배포](https://github.com/mann-lab-apps/ddirori/actions/runs/52117536821)했다. 운영·미리보기 빌드에서 각각 62페이지와 2,290개 참조를 검증했고 테스트 25개를 통과했다. 빌드 파일 396개 중 대표·별칭 HTML 108개의 제목과 OG 제목만 달라졌다. 22:45:35 KST에 108개 주소 모두 HTTP 200이며 본문을 포함한 파일 해시가 검증본과 일치했다. 분석 이벤트를 전송하지 않았다.
- **다음 판정**　기존 기준대로 2026-12-28~2027-01-10 PT의 스코어 전체 국내 Google 웹 검색 CTR **0.5%**를 목표로 한다. 확정분의 전체 클릭 합계를 전체 노출 합계로 나눈다. 페이지별로는 재크롤링과 검색 결과에 표시된 제목을 먼저 확인하고 비슷한 검색어·게재순위·기기 조건에서 클릭이 반복되는지 본다. 미반영 페이지와 행이 없는 페이지는 따로 표시한다. 전체를 동시에 바꿔 미변경 대조군이 없다. Google 검색 결과 반영 및 클릭 변화는 아직 미확인이다.

<a id="score-title-ctr-check"></a>

### 12/28 스코어 검색 제목 변경 후 첫 점검

**결정**　제목 55개를 유지한다. 첫 관찰 대상은 [생일 축하합니다 악보](https://ddirori.com/score/sheet-music/happy-birthday/)다. 아래 검색어 묶음 중 노출이 가장 많고 모바일과 데스크톱의 평균 게재순위도 각각 9.3위와 9.4위로 비슷했다. 12/30 KST에 생일 악보와 젓가락 행진곡, 12/31에 바흐의 재수집을 점검한다.

**URL 검사**　12/27 23:57~12/28 00:03 KST에 55개 중 47개가 색인 상태였다. 이 47개에 기준 기간 노출 668회 중 666회가 집중됐다. 마지막 크롤링 시각이 있는 48개는 모두 배포 이전이고 Google 대표 URL이 일치했다. 나머지 7개는 두 값 모두 미확인이다. 배포 뒤 재수집이나 [실제 검색 제목](https://developers.google.com/search/docs/appearance/title-link?hl=ko)이 확인된 페이지는 아직 없다.

- 크롤링 후 미색인 1개는 [장음계·단음계](https://ddirori.com/score/guides/major-minor-scales/)다. 이전 2노출·0클릭과 현재 색인 상태를 구별한다.
- 발견 후 미색인 3개는 [피아노 코드](https://ddirori.com/score/guides/piano-chords/), [오 거룩한 밤](https://ddirori.com/score/sheet-music/o-holy-night/), [고요한 밤 거룩한 밤](https://ddirori.com/score/sheet-music/silent-night/)이다.
- Google에 아직 알려지지 않은 4개는 [환희의 송가](https://ddirori.com/score/sheet-music/ode-to-joy/), [석별의 정](https://ddirori.com/score/sheet-music/auld-lang-syne/), [사랑의 인사](https://ddirori.com/score/sheet-music/salut-damour/), [어메이징 그레이스](https://ddirori.com/score/sheet-music/amazing-grace/)다.
- [사이트맵](https://ddirori.com/sitemap.xml)에 대상 55개가 각각 한 번씩 있고 Google이 마지막으로 읽은 시각은 12/24 13:24 KST다. 미색인 8개 모두 운영 HTTP 200, 자기 참조 canonical, `index,follow`, 배포본과 동일한 파일 해시를 확인했다. 응답 헤더와 robots.txt에서도 색인·수집 차단은 확인되지 않았다. 사이트 설정과 제품은 변경하지 않았다.

**기준선**　12/11~24 PT 국내 Google 웹 검색 확정분은 668노출·0클릭이다. 모바일 295회, 데스크톱 346회, 태블릿 27회였다. 55개 중 43개에 URL 행이 있었고 12개에는 행이 없었다. 아래는 각 페이지에서 공백을 제외하고 [지정한 검색어](score-title-ctr-requests.json)와 정확히 일치한 행만 모은 값이다. 네 묶음 모두 클릭은 0건이었다.

| 페이지와 검색어 | 노출 | 모바일 | 데스크톱 | 태블릿 | 평균 게재순위 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 생일 축하합니다 악보 | 49 | 24 | 20 | 5 | 9.4 |
| 젓가락 행진곡 계이름·악보 계이름 | 31 | 4 | 26 | 1 | 7.4 |
| 고향의 봄 계이름·악보 계이름 | 30 | 24 | 5 | 1 | 8.8 |
| 달세뇨 뜻·다카포 뜻 | 31 | 21 | 9 | 1 | 10.0 |

**판정 대기**　[읽기 전용 조회 명령](../scripts/score-title-ctr.py)으로 기존 14일 기준선을 재현했다. [Search Console 집계 정보](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)에서 첫 미확정일은 12/26 PT였다. 실험 기간인 12/28~1/10 PT는 아직 시작 전이었다. 2027-01-14 KST에 1/10까지 확정됐는지 먼저 확인한다. 전체 노출이 이전과 같은 668회라면 4클릭부터 목표 0.5%를 넘는다. 실제 판정은 해당 기간의 전체 노출 수를 쓴다. 확인 시점은 계획이며 자동 실행을 예약하지 않았다.

<a id="score-title-ctr-follow-up"></a>

<details>
<summary>후속 판정용 목표모드 프롬프트</summary>

띠로리 스코어 검색 제목 실험을 네 슬라이스로 이어서 실행해줘. 중간 결과를 공유한 뒤에도 가능한 작업을 계속해줘.

1. mann-lab-apps/ddirori 최신 main에서 docs/acquisition-backlog.md의 12/28 점검 기록과 그 뒤의 변경을 읽어줘. 생일 악보 배포 시각은 12/27 22:31:47 KST, 나머지 54개는 22:45:00 KST야. Search Console URL 검사로 생일 악보·젓가락 행진곡·고향의 봄·다카포와 달세뇨부터 마지막 크롤링, 색인, Google 대표 URL을 확인하고 이전 미확인 주소를 이어서 점검해줘. 마지막 크롤링을 최초 재수집 시각으로 간주하지 말고, 검색에 실제 표시된 제목도 별도 근거가 있을 때만 기록해줘.

2. 저장소 루트에서 `uv run scripts/score-title-ctr.py`를 실행해줘. 대한민국 Google 웹 검색의 2026-12-11~24와 2026-12-28~2027-01-10 PT 확정분을 비교해줘. 전체 클릭 합계 ÷ 전체 노출 합계로 CTR 0.5% 이상인지 판단해줘. 집계 대기·행 없음·노출 0회·조회 실패는 각각 따로 기록하고 CTR 판정은 보류해줘. 노출이 있는 행의 클릭 0건은 실제 0건으로 기록해줘.

3. 네 검색어 묶음의 노출·클릭·평균 게재순위를 같은 페이지와 기기끼리 대조해줘. 실험 중 신규 페이지와 제목 재변경, 재크롤링 전 노출이 섞인 경우를 표시해줘. 전체 목표 달성과 제목 변경 효과를 구분하고, GA4 세션과 App Store 노출은 CTR 계산에서 제외해줘.

4. 기존 배치를 유지할지, 다음에 개선할 페이지 한 곳을 고를지 결정해줘. 데이터가 아직 부족하면 필요한 신호와 재확인 날짜만 정해줘. 관찰값과 결정 근거를 백로그에 남기고 결과와 다음 행동 한 가지를 짧게 보고해줘. 이번 판정에서는 제목 변경, 콘텐츠 추가 발행, 광고, 앱 출시를 하지 않아.

</details>

<a id="hometown-ctr-description"></a>

### 12/28 다음 검색 설명 후보 · 고향의 봄

**결정**　제목 실험을 유지하면서 [고향의 봄](https://ddirori.com/score/sheet-music/gohyangui-bom/)의 설명 한 줄을 검토용으로 준비했다. 생일 악보는 예정대로 먼저 재수집을 점검한다. 두 곡의 모바일 노출은 각각 24회였지만, 생일 악보는 4일, 고향의 봄은 12일에 걸쳐 관찰됐다.

| 12/11~24 PT 검색어 묶음 | 노출이 잡힌 날 | 노출 중 하루 최댓값 | 모바일 노출일 | 모바일 평균 순위 | 데스크톱 평균 순위 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 생일 축하합니다 악보 | 8일 | 28/49 | 4일 | 9.33 | 9.40 |
| 젓가락 행진곡 계이름 | 10일 | 7/31 | 4일 | 5.75 | 7.65 |
| 고향의 봄 계이름 | 12일 | 6/30 | 12일 | 8.75 | 9.20 |
| 달세뇨 뜻·다카포 뜻 | 10일 | 5/31 | 9일 | 9.86 | 10.56 |

[기준선 요청](score-title-ctr-requests.json)의 `byQueryDevice`에 `date`를 마지막 차원으로 추가했다. 같은 페이지·공백 제거 검색어·기기별 노출과 클릭 합계가 기존 네 묶음과 일치했다. 네 묶음 모두 클릭 0건이었다. 고향의 봄 모바일은 앞 7일에 5일·8회·평균 8.50위, 뒤 7일에 7일·16회·평균 8.88위였다. 표본이 작아 이 결과로 설명에 문제가 있다고 단정하지 않는다.

**검색 결과 표본**　‘고향의 봄 악보 계이름’ 관련 한국어 공개 검색에서 [악보숲](https://scoreforest.com/sheet/hometown-spring/piano/beginner/)은 초급·무료 PDF·계이름을, [마피아](https://www.mapianist.com/sheet/132862)는 쉬운 계이름 악보와 미리보기를 안내한다. [사운드리더](https://www.soundleader.co.kr/ContV2/msheet.php?idx=97732&pap=main_msheetView)는 구매 전 미리보기 범위를 설명한다. 한국 Google의 기기별 실제 순위는 미확인이다. 띠로리에서는 PDF를 받기 전에 16마디 계이름을 모두 읽을 수 있어 이 점을 앞에 둔다.

**검토 문구 · 미적용**

> 고향의 봄 한글 계이름 16마디를 PDF 다운로드 없이 바로 보세요. 첫 8마디는 60 BPM으로 들으며 오른손으로 따라 쳐 보세요.

**검증**　`bf0819d`의 임시 사본에서 `src/score-sheets.json`의 `score-hometown-spring.description`만 바꿨다. 전후 빌드에서 각각 62페이지·2,290개 참조 검증을 통과했다. 396개 파일 중 대표 주소와 별칭 HTML의 검색 설명·OG 설명만 달라졌다. 운영 HTML은 기존 배포본과 일치했고, 첫 응답에 바로가기와 한글 계이름 16마디가 모두 있었다. 분석 이벤트 전송과 운영 배포는 없었다.

**적용 조건**　1/10 PT까지 확정된 전체 CTR이 0.5%에 미달하면 다음 후보를 검토한다. 고향의 봄 제목이 재수집된 뒤 같은 모바일 검색어가 두 주 모두 비슷한 순위에서 반복되고 클릭이 여전히 0건일 때 설명 한 곳만 시험한다. 아직 관찰 기간이 짧거나 노출·순위가 달라진 경우, 목표를 달성했거나 해당 검색어에서 클릭이 발생한 경우에는 현재 설명을 유지한다. [Google이 실제로 표시한 검색 설명](https://developers.google.com/search/docs/appearance/snippet?hl=ko)을 확인하지 못하면 문구의 효과는 미확인으로 남긴다.

<details>
<summary>고향의 봄 설명 후보 판정용 목표모드 프롬프트</summary>

띠로리 스코어의 12/28~1/10 PT 검색 제목 실험을 다음 네 단계로 이어서 점검해줘. 12/28 백로그의 ‘고향의 봄’ 설명 후보는 아직 미적용 상태야.

1. 최신 main에서 제목 변경 이력과 Search Console URL 검사를 대조해줘. 생일 악보와 고향의 봄을 우선 확인하고, 확인한 크롤링 시각과 검색 결과에 실제 표시된 문구는 따로 기록해줘.
2. `uv run scripts/score-title-ctr.py`로 대한민국 웹 검색 확정분을 비교해줘. 총 클릭 ÷ 총 노출로 0.5% 달성 여부를 판정하고 집계 대기, 행 없음, 노출 0회, 미조회를 구분해줘.
3. 같은 요청에 날짜 차원을 추가해 고향의 봄 모바일 계이름 검색이 두 주 모두 반복되는지 확인해줘. 날짜별 합계가 기존 집계와 다르면 차이를 기록해줘. 재수집 전후가 섞이거나 순위가 크게 달라졌으면 문구 효과 판정은 보류해줘.
4. 위 적용 조건을 대조해 설명 후보 한 건을 채택할지 보류할지 결정하고, 근거와 다음 행동 한 가지를 백로그에 남겨줘. 이 점검에서는 운영 문구를 변경하지 않아.

</details>

<a id="score-ctr-crosscheck"></a>

### 12/28 스코어 검색 클릭과 자연 검색 세션 대조

**판단**　제목 55개를 유지한다. 12/18~24 PT의 국내 스코어 웹 검색 CTR은 **0/421 = 0%**다. GA4의 Google 자연 검색 세션 시작 7건도 재현했다. 두 값이 다른 원인은 미확인이다. 7건을 검색 클릭에 더하거나 누락된 클릭으로 처리하지 않는다.

| 2026-12-18~24 PT · 대한민국 | 관찰값 | 대조 결과 |
| --- | --- | --- |
| Search Console 확정 웹 · 도메인 전체 | 속성 기준 1,186노출·9클릭, 페이지 기준 총계 1,189노출·9클릭 | 속성 기준 날짜별 7일 합계와 총계 일치. URL별 42행 합계는 430노출·0클릭이다. |
| Search Console 확정 웹 · 스코어 | 421노출·0클릭 | 날짜별 7일과 URL별 40행 합계 모두 일치. GA4에서 진입이 잡힌 6개 대표 URL에 각각 노출이 있고 클릭은 모두 0건이다. |
| GA4 · 운영 호스트의 Google 자연 검색 | 세션 시작 9건 | 스코어 7건, 홈 2건, 경로 미지정 0건. 전체 9건의 추천 호스트는 모두 `www.google.com`이었다. |
| GA4 · 스코어 진입 | 악보 4건, 가이드 2건, 소개 1건 | `page_view` 7회, `first_visit` 7회. 같은 조건에서 바이올린 음계 재생 2회, 악보 계이름 클릭 1회가 잡혔다. |
| GA4 · 스코어 진입 후 버튼 | `score_pdf_download_click`, `score_store_click` 모두 행 없음 | 이벤트별 조회에도 행이 없었다. 파일 저장 완료와 앱 설치는 미조회다. |

**확인한 범위**

- PT 12/18~24는 KST 12/18 17시 이상, 12/25 17시 미만이다. GA4의 8일 응답에서 12/25 21시 레슨 1건이 빠졌다. KST 달력의 12/18~24로 세어도 스코어는 7건이다. Search Console에서 앞뒤 하루인 12/17과 12/25도 스코어 웹 42회·56회 노출에 각각 0클릭이었다. 첫 미확정일은 12/26 PT였다.
- 국내 스코어 이미지 검색은 2노출·0클릭이었다. 동영상·뉴스 검색·Discover·Google 뉴스는 각각 0노출·0클릭 행이 반환돼 CTR을 계산하지 않았다. 날짜 경계와 검색 유형으로는 차이가 설명되지 않는다.
- 운영 호스트로 한정한 웹 검색은 430노출·0클릭이다. 도메인에서 스코어 경로를 제외한 별도 조회는 9노출·0클릭이었다. 전체 속성의 9클릭은 재조회에서도 URL별로 배분할 수 없었다. [Search Analytics API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)는 모든 행을 보장하지 않는다. 이번 차이의 원인이 행 누락인지도 미확인이다. 도메인 클릭 9건과 GA4 세션 시작 9건의 대응 관계는 알 수 없다.
- [GA4의 세션 출처](https://support.google.com/analytics/answer/9191807?hl=ko)에는 이전 유입이 반영될 수 있다. 이번 스코어 세션 시작과 페이지 조회의 추천 호스트는 모두 Google이었다. [세션과 검색 클릭의 측정 차이](https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console?hl=ko)를 감안해 재방문·QA·특정 검색 결과에 원인을 돌리지 않는다. 행동은 같은 기간·진입 조건의 합계로만 봤다.

<details>
<summary>같은 기간을 다시 조회하는 방법</summary>

1. 저장소 루트에서 `uv run scripts/score-title-ctr.py`로 [국내 웹 검색 확정분](score-title-ctr-requests.json)을 읽는다. 이번 재실행에서 기준선 12/11~24 PT는 668노출·0클릭, 실험 기간은 `pending`이었다. 부분 기간은 `searchAnalytics.common`에 PT 시작일·종료일과 `reports.totals`를 적용한다. 도메인 전체는 국가 필터만 남기고 `byProperty`로 별도 조회한다.
2. 아래 코드를 저장소 루트에서 Python 3.9 이상으로 실행한다. [기존 GA4 요청](score-organic-pdf-sessions-ga4-request.json)의 운영 호스트(`ddirori.com`, `www.ddirori.com`), KR, `google / organic`과 QA 제외 조건을 유지한다. 캠페인 접두사 `studio_release_validation_`, 소스 `codex_setup`·`release_check`, 매체 `qa`·`internal_validation`만 명시적으로 제외한다. 표식 없는 자체 접속은 구분할 수 없다.

```python
import json
from datetime import datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

def request(start, end):
    pt, kr = ZoneInfo("America/Los_Angeles"), ZoneInfo("Asia/Seoul")
    lo = datetime.fromisoformat(start).replace(tzinfo=pt).astimezone(kr)
    hi = (datetime.fromisoformat(end).replace(tzinfo=pt) + timedelta(days=1)).astimezone(kr)
    q = json.loads(Path("docs/score-organic-pdf-sessions-ga4-request.json").read_text())
    q.update(date_ranges=[dict(start_date=str(lo.date()), end_date=str(hi.date()))],
             dimensions=["dateHour", "landingPage", "eventName"], metrics=["eventCount", "sessions"], limit=500)
    filters = q["dimension_filter"]["and_group"]["expressions"]
    assert [x["filter"]["field_name"] for x in filters[7:]] == ["landingPage", "pagePath", "eventName"]
    filters[7]["filter"]["string_filter"]["value"] = "^/score([/-].*)?$"
    filters[8:] = [{"filter": {"field_name": "eventName", "string_filter": {"match_type": "EXACT", "value": "session_start"}}}]
    return q, lo.strftime("%Y%m%d%H"), hi.strftime("%Y%m%d%H")

q, start_hour, stop_hour = request("2026-12-18", "2026-12-24")
print(json.dumps(q), start_hour, stop_hour, sep="\n")
```

3. 첫 줄 JSON으로 GA4 MCP `run_report`를 호출한다. 응답 시간대가 `Asia/Seoul`이고 전체 행을 받았는지 확인한다. 행이 잘렸으면 나머지 행도 조회한다. 다음 두 줄의 범위 `start_hour <= dateHour < stop_hour`에서 `session_start`의 `eventCount`를 합한다. 이번 요청은 이전 요청과 일치했고 시간 경계는 `2026121817`과 `2026122517`이었다.
4. 전체 진입은 `landingPage` 필터만 빼고 차원을 `dateHour, landingPage, pageReferrer`로 바꿔 추천 호스트만 집계한다. 경로는 `pageReferrer` 대신 `pagePath`로 별도 대조한다. 스코어 행동은 원래 요청에서 `eventName` 필터만 빼고 `pagePath` 차원을 추가한다. 행 없음·명시적 0·집계 대기·미조회를 구별하고 사용자별로 연결하지 않는다.

</details>

<details>
<summary>다음 목표모드 프롬프트 · 스코어 제목 실험</summary>

띠로리 스코어의 제목 실험을 아래 순서로 이어가고, 중간 결과 뒤에도 가능한 단계를 계속해줘.

1. 최신 main의 이 기록과 [제목 실험 기준](#score-title-ctr-follow-up)을 읽어줘. 12/30 KST에는 생일 악보와 젓가락 행진곡의 배포 뒤 재수집 여부를 먼저 확인해줘. 실제 검색 결과에 표시된 제목은 별도로 확인해줘.
2. 2027-01-14 KST 판정 시 1/10 PT까지 확정됐다면 기존 명령으로 12/11~24와 12/28~1/10 PT 국내 스코어 웹 검색을 비교해줘. 총 클릭 ÷ 총 노출로 목표 0.5%를 판정하고, 행 없음·노출 없음·집계 대기·조회 실패 시 판정을 보류해줘.
3. 네 검색어 묶음을 같은 페이지·기기·비슷한 순위에서 대조해줘. 위 절차로 두 기간의 GA4 세션 시작과 행동도 별도로 확인해줘. 도메인 전체 클릭이나 GA4 세션으로 스코어 CTR을 보정하지 않아.
4. 제목을 유지할지, [고향의 봄 설명 후보](#hometown-ctr-description)를 다음 실험으로 검토할지 한 가지 결정과 근거를 백로그에 남겨줘. 확정 전에는 재수집 결과만 기록해줘. 운영 문구·태그·앱 변경, 외부 게시, 자동 예약은 하지 않아.

</details>

<a id="score-ctr-crawl-dec29"></a>

### 12/29 제목 변경 후 Google 재수집과 첫날 잠정치

**결정**　55개 제목을 유지한다. 12/30 KST에 생일 악보와 젓가락 행진곡부터 재수집 여부를 확인한다. 12/27 PT 클릭은 실험 시작 전이고 12/28 PT는 아직 집계 중이다. 국내 웹 CTR 0.5% 판정은 2026-12-28~2027-01-10 PT 전체가 확정된 뒤 진행한다.

**재수집**　`54ee21d` 기준으로 [생일 악보](#score-search-ctr)는 12/27 22:31:47 KST, [나머지 54개](#score-titles-ctr)는 22:45:00 KST 배포 시각과 Search Console의 마지막 크롤링을 각각 대조했다. 55개 중 배포 후 크롤링을 확인한 페이지는 없었다. 48개는 배포 전이 마지막이고 7개는 시각이 없었다. 기준선에서 노출이 잡힌 43개 모두 배포 전이 마지막이어서 재수집 확인 페이지가 차지한 기준선 노출은 **0/668회**다. 나머지 12개에는 기준선 URL 행이 없었다.

색인은 47개에서 48개로 늘었다. [장음계·단음계](https://ddirori.com/score/guides/major-minor-scales/)는 색인 상태로 바뀌었지만 마지막 크롤링은 12/13 15:09 KST 그대로였다. 색인된 48개의 Google 대표 URL은 모두 일치했다. 사이트맵 마지막 읽기는 12/24 13:24 KST로 이전 점검과 같았다. 미색인 악보 6개는 발견 상태다. [피아노 코드](https://ddirori.com/score/guides/piano-chords/)는 발견에서 미확인으로 바뀌었다. 이 가이드는 HTTP 200, 자기 참조 대표 주소, `index,follow`, 사이트맵 1회 수록을 확인했다.

| 페이지 | 최종 크롤링 KST | 12/11~24 PT 국내 웹 노출 |
| --- | --- | ---: |
| [생일 축하합니다](https://ddirori.com/score/sheet-music/happy-birthday/) | 12/14 03:37 | 65 |
| [젓가락 행진곡](https://ddirori.com/score/sheet-music/chopsticks/) | 12/20 23:59 | 42 |
| [고향의 봄](https://ddirori.com/score/sheet-music/gohyangui-bom/) | 12/19 23:05 | 31 |
| [다카포·달세뇨](https://ddirori.com/score/guides/jump-signs/) | 12/13 14:27 | 101 |
| [무료 악보 목록](https://ddirori.com/score/sheet-music/) | 12/20 17:15 | 47 |
| [엘리제를 위하여](https://ddirori.com/score/sheet-music/fur-elise/) | 12/14 03:00 | 10 |

위 6개는 색인 상태이고 Google 대표 URL이 일치했다. 분석 태그를 실행하지 않고 HTML만 받아 HTTP 200, 대표 주소, 새 제목과 배포본 해시를 확인했다. 주요 검색어와 사이트 한정 공개 검색 표본에서 띠로리 결과를 확인하지 못했다. 한국 Google에 실제로 표시된 제목과 기기별 순위는 미확인이다.

**[국내 웹 검색](score-title-ctr-requests.json)**　기존 명령으로 기준선 668노출·0클릭을 재현했다. 첫 미확정일은 12/28 PT였고 실험 기간 상태는 `pending`이었다.

- **12/27 PT 확정**　42노출·1클릭. 무료 악보 목록에서 데스크톱 ‘한손 피아노 악보’가 2노출·1클릭, 평균 8위였다. 이 검색어의 기준선 행은 없었다. 목록의 마지막 크롤링은 제목 배포 전이다.
- **12/28 PT 잠정**　60노출·0클릭. 모바일 ‘달 세뇨 알 피네’가 다카포·달세뇨 페이지에서 23노출·0클릭, 평균 20위였다. 이 검색어는 기준선 14일에 7일간 24노출·0클릭, 평균 18.96위였다. 이 검색어 하나가 첫날 잠정 노출의 38%를 차지했다. 기존 네 검색어 묶음과 전체 CTR 계산은 유지하고, 검색어 구성 변화를 해석할 때 이 항목을 별도로 본다.

**[GA4 국내 Google 자연 검색](#score-ctr-crosscheck)**　기존 운영 호스트·QA 제외 조건으로 12/11~24 PT 세션 시작 13건, 12/27 PT 2건을 확인했다. 12/28 PT는 KST 12/28 17시부터 12/29 17시 직전까지다. 엘리제를 위하여 진입 1건과 PDF 버튼 클릭 2회가 1세션에서 잡혔다. 같은 범위의 `file_download` 2회는 중복 집계를 피하려고 더하지 않았다. `score_store_click`과 Search Console의 해당 페이지 행은 없었다. 당일 GA4 수치도 잠정으로 두고 PDF 저장 완료·앱 설치·검색 클릭으로 환산하지 않는다.

<details>
<summary>다음 목표모드 프롬프트 · 12/30 제목 재수집과 첫날 집계 확인</summary>

띠로리 스코어의 검색 제목 실험을 다음 네 슬라이스로 이어가고 중간 보고 후에도 가능한 작업을 계속해줘.

1. 최신 main에서 [두 배포 시각](#score-titles-ctr)과 12/29 기록을 읽어줘. 생일 악보와 젓가락 행진곡을 먼저 검사하고 다카포·달세뇨, 무료 악보 목록, 고향의 봄, 엘리제를 위하여도 대조해줘. 재수집이 확인되면 55개까지 넓혀 해당 페이지의 기준선 노출 합계를 668회와 비교해줘. 마지막 크롤링과 실제 검색 제목은 구분해줘.
2. 기존 `uv run scripts/score-title-ctr.py`로 확정 경계를 확인해줘. 12/28 PT가 확정되면 같은 국내 웹 조건에서 잠정 60노출·0클릭과 비교해줘. 무료 악보 목록의 ‘한손 피아노 악보’와 다카포·달세뇨의 ‘달 세뇨 알 피네’를 같은 기기끼리 따로 봐줘. 12/27 클릭은 실험에서 제외하고 기존 네 묶음은 유지해줘.
3. [GA4 조회 절차](#score-ctr-crosscheck)로 12/28 PT의 엘리제를 위하여 PDF 클릭 세션과 스토어 이동을 다시 확인해줘. 행 없음·0건·집계 대기·미조회를 구분하고 검색 클릭이나 설치로 환산하지 않아.
4. 관찰값과 다음 판단 한 가지를 백로그에 기록해줘. 전체 CTR 0.5%는 1/10 PT까지 확정된 뒤 1/14 KST에 판정할 계획이야. 운영 문구·태그·앱 변경, 외부 게시, 자동 예약은 하지 않아.

</details>

<a id="score-ctr-catalog-intent"></a>

### 12/29 무료 악보 목록의 ‘한손 피아노 악보’ 검색 의도

**결정**　[무료 악보 목록](https://ddirori.com/score/sheet-music/)의 검색 설명 변경을 보류한다. 확정된 한 손 검색은 하루에 그쳤고, [55개 URL 점검](#score-ctr-crawl-dec29)에서 확인한 목록의 마지막 크롤링은 12/20 17:15 KST로 제목 배포(12/27 22:45 KST) 전이었다. 12/27 PT 클릭은 제목 실험에서 제외한다.

**Search Console**　11/29~12/27 PT 확정 대한민국 웹 검색에서 목록은 68노출·2클릭이었다. 데스크톱 53노출·2클릭, 모바일 12노출·0클릭, 태블릿 3노출·0클릭이다. 그중 12/11~24 PT 목록 기준선은 47노출·0클릭이다. 아래는 같은 목록의 데스크톱 검색어 일부로, 공백과 영문 대소문자만 통일했다.

| 검색어 | 노출된 날 | 노출 | 클릭 | 평균 게재순위 |
| --- | ---: | ---: | ---: | ---: |
| 한손 피아노 악보 | 1일(12/27) | 2 | 1 | 8.00 |
| 피아노 악보 PDF | 7일 | 7 | 1 | 23.57 |
| 피아노 악보 | 12일 | 13 | 0 | 39.77 |

첫 미확정일인 **12/28 PT**는 목록 확정 행이 없고 잠정 3노출·0클릭이다. ‘한손 피아노 악보’는 모바일 1노출·0클릭, 평균 10위였다. 기기가 달라 데스크톱에서 반복됐다고 볼 수 없다. 순위 차이와 적은 표본을 고려해 검색어별 CTR 우열도 판단하지 않는다.

**[GA4](#score-ctr-crosscheck)**　11/29~12/27 PT(한국 시각 11/29 17시부터 12/28 17시 직전) 국내 Google 자연 검색에서 목록으로 진입한 세션 시작 3건, 목록 조회 3회, 바흐 BWV 846 상세 조회 1회, 해당 악보의 `score_pdf_download_click` 1회였다. `file_download` 1회는 더하지 않았고 파일 저장 완료는 알 수 없다. `score_store_click` 행은 없었다. 이 중 12/27 PT에는 세션 시작과 목록 조회가 각 1건이고 상세 조회·PDF·스토어 이동 행은 없었다. 12/28 PT는 목록 진입 행이 없어 집계 대기로 둔다. 두 도구의 집계는 개별 방문 단위로 연결하지 않았다.

**설명 검토안**　제목에는 무료 PDF·초보 연습곡·한글 계이름이 들어간다. 현재 설명은 세 곡 이름과 양손 연습 순서를 안내한다. 실제로는 ‘전체 악보와 PDF 보기’에서 한 손 12곡의 계이름과 PDF를 선택할 수 있고 ‘초보 연습곡 3곡 PDF 받기’로 묶음도 받는다.

> 한 손 피아노 악보 12곡의 한글 계이름을 바로 보세요. 작은별·나비야·고향의 봄은 무료 PDF 한 파일에 담았어요.

`5b8c777`의 격리 사본에서 `src/score-catalog.html`의 설명 한 줄만 바꿔 빌드했다. 62페이지·로컬 참조 2,290개 검증과 테스트 25개가 통과했다. 12곡의 개별 링크와 3곡 묶음을 확인했다. 산출물 398개 중 목록 HTML 두 경로에서 검색 설명과 자동 생성된 `og:description`만 달라졌다. 운영 변경·배포·추가 예약은 없었다. 제목 실험 종료 후 같은 기기와 비슷한 순위에서 한 손 검색 노출이 여러 날 반복되는데도 클릭이 약할 때 곡 수를 다시 확인하고 검토한다.

<details>
<summary>다음 목표모드 프롬프트 · 12/30 KST 재수집과 목록 검색어 확인</summary>

띠로리 스코어의 검색 CTR 실험을 다음 네 슬라이스로 연속 진행해줘.

1. 12/30 KST에 최신 main과 [직전 55개 점검](#score-ctr-crawl-dec29)을 읽고 생일 축하합니다와 젓가락 행진곡부터 검사해줘. 다카포·달세뇨, 무료 악보 목록, 고향의 봄, 엘리제를 위하여도 각 배포 시각과 대조해줘. 재수집이 확인되면 55개로 넓혀 해당 페이지의 기준선 노출 합계를 668회와 비교해줘. 실제 검색 제목은 따로 확인해줘.
2. `uv run scripts/score-title-ctr.py`로 확정 경계를 확인하고 12/28 PT가 확정되면 국내 웹 전체 잠정 60노출·0클릭과 목록 3노출·0클릭을 각각 대조해줘. 기존 네 묶음을 유지하고 목록의 ‘한손 피아노 악보’와 ‘피아노 악보 PDF’, 다카포·달세뇨의 ‘달 세뇨 알 피네’를 URL·기기별로 비교해줘. 12/27 클릭은 실험에서 제외해줘.
3. 같은 GA4 조건으로 목록 진입 후 악보 열람·PDF 버튼·스토어 이동과 엘리제를 위하여의 PDF 클릭 세션을 구분해 재확인해줘. 빈 행·0건·집계 대기·미조회를 구분해줘.
4. 백로그에 결과와 결정 하나를 남겨줘. 국내 웹 CTR 목표 0.5%는 2026-12-28~2027-01-10 PT 전체가 확정된 뒤 1/14 KST에 판정할 계획이야. 운영 문구·태그·앱을 유지하고 추가 게시·예약은 하지 않아.

</details>

<a id="score-ctr-jump-intent"></a>

### 12/29 알 피네 노출 증가와 다음 검색 설명 실험

**결정**　55개 제목 실험을 유지한다. 실험 종료 후 설명을 한 곳만 시험할 조건이 갖춰지면 [고향의 봄](#hometown-ctr-description)을 먼저 검토한다. 모바일 ‘고향의 봄 계이름’ 묶음은 노출된 12일 모두 일평균 순위가 10위 이내였다. ‘달 세뇨 알 피네’는 노출된 7일 모두 10위 밖이었다. [무료 악보 목록](#score-ctr-catalog-intent)의 ‘한손 피아노 악보’는 확정된 데스크톱 노출이 하루뿐이다.

**대한민국 Google 웹 검색**　[기존 조건](score-title-ctr-requests.json)에서 12/11~24 PT 확정 기준선은 스코어 668노출·0클릭, [다카포·달세뇨 가이드](https://ddirori.com/score/guides/jump-signs/) 101노출·0클릭이다. 아래는 **모바일**만 모았다. 각 URL에서 공백을 뺀 검색어를 묶고 순위는 노출 수로 가중 평균했다. 10위 이내 일수는 노출이 있는 날의 일평균 기준이다.

| 검색어 | 노출 | 클릭 | 평균 순위 | 10위 이내 일수 / 노출일 |
| --- | ---: | ---: | ---: | ---: |
| 달 세뇨 알 피네 | 24 | 0 | 18.96 | 0/7 |
| 달세뇨 뜻·다카포 뜻 | 21 | 0 | 9.86 | 7/9 |
| 고향의 봄 계이름·악보 계이름 | 24 | 0 | 8.75 | 12/12 |

- **12/27 PT 확정**　스코어 42노출·1클릭 중 가이드 8노출·0클릭. 모바일 알 피네는 3노출·0클릭, 평균 17.67위다. 이날은 실험에서 제외한다.
- **12/28 PT 잠정**　첫 미확정일이다. 스코어 60노출·0클릭 중 가이드 35노출·0클릭. 모바일 알 피네가 23노출·0클릭, 평균 20위로 기준선 하루 최대 8노출을 넘었다. 스코어 전체 노출에서 차지한 비중이 기준선 3.6%에서 이날 38.3%로 커졌다. 모바일 뜻 묶음은 8노출·0클릭, 평균 9.25위였다. [직전 검사](#score-ctr-crawl-dec29)에서 가이드의 마지막 크롤링은 12/13 14:27 KST였다. 새 제목의 효과와 증가세 지속 여부는 미확인이다.
- **[GA4](#score-ctr-crosscheck)**　12/11~27 PT와 12/28 PT 잠정 구간에서 가이드로 진입한 국내 Google 자연 검색의 세션 시작·예제 완료·악보 이동·PDF 클릭·스토어 이동은 모두 행이 없었다. [가이드 조회 조건](jump-signs-guide-requests.json)에서도 국내 전체 경로의 페이지 조회 행이 없었다. 같은 기준선의 스코어 전체 국내 Google 자연 검색 세션 시작은 13건으로 재확인했다. 가이드 행동 수와 전환율은 미확인으로 둔다.

**설명 검토안 · 미적용**　한국어 공개 검색에서 [KOCW 강의자료](https://kocw.xcache.kinxcdn.com/KOCW/document/2019/shinhan/parkjoowon0923/3.pdf#page=15)는 화살표로 연주 순서를 보여주고 [육아크루](https://www.yugacrew.com/crewletter/repeat-sign-da-capo-fine)는 기호 풀이와 학습지를 제공한다. 띠로리의 현재 제목과 설명은 뜻과 순서를 안내한다. 직접 눌러 돌아갈 마디를 비교하는 방법을 설명에 추가할 여지가 있다. 한국 Google에 실제 표시된 문구와 기기별 경쟁 순위는 미확인이다.

> 달세뇨 알 피네는 세뇨 기호로 돌아가 Fine에서 끝나요. 다카포와 어떻게 다른지 5마디 예제에서 ‘다음 마디’를 눌러 비교해 보세요.

`b0e4347`의 임시 사본에서 `src/score-jump-signs.html` 검색 설명 한 줄만 바꿨다. 기존 운영 HTML 해시 대조, 변경 전후 62페이지·2,290개 참조 검증과 테스트 25개가 통과했다. 산출물 398개 중 가이드의 대표·별칭 HTML 두 파일에서 검색 설명과 자동 생성된 공유 설명만 달라졌다. 외부 통신을 차단한 390·1440px 브라우저에서 두 예제의 복귀 마디·Fine 종료·초기화와 예제 완료·악보 이동 이벤트를 검증했다. 배포와 예약은 하지 않았다.

<details>
<summary>다음 목표모드 프롬프트 · 12/30 KST 제목 재수집 및 첫날 확정치</summary>

띠로리 스코어의 국내 검색 CTR 실험을 아래 4개 슬라이스로 연속 처리해줘.

1. 12/30 KST부터 최신 main과 [12/29 점검](#score-ctr-crawl-dec29)을 읽고 생일 악보·젓가락 행진곡부터 마지막 크롤링을 각 배포 시각과 대조해줘. 다카포·달세뇨, 무료 악보 목록, 고향의 봄, 엘리제를 위하여도 확인하고 재수집이 있으면 55개로 넓혀 해당 URL들의 기준선 노출 합계를 668회와 비교해줘. 실제 표시 제목은 별도로 확인해줘.
2. `uv run scripts/score-title-ctr.py`로 확정 경계를 확인해줘. 12/28 PT가 확정되면 잠정값인 전체 60노출, 가이드 35노출, 목록 3노출과 각각 0클릭을 대조해줘. 기존 네 묶음을 유지하고 모바일 알 피네 23노출·평균 20위와 목록의 한손 피아노 악보·피아노 악보 PDF를 같은 URL·기기별로 따로 봐줘. 12/27 PT는 제외해줘.
3. 기존 GA4 조건에서 목록·가이드 진입 후 행동과 엘리제를 위하여의 PDF 클릭 세션·스토어 이동을 각각 확인해줘. 빈 행·0건·집계 대기·미조회를 구분하고 검색 클릭이나 설치로 환산하지 않아.
4. 백로그에 결과와 다음 판단 하나를 기록해줘. 2026-12-28~2027-01-10 PT 전체가 확정되면 1/14 KST에 전체 클릭 ÷ 전체 노출로 목표 0.5%를 판정할 계획이야. 미달 시 [고향의 봄 적용 조건](#hometown-ctr-description)을 먼저 살펴봐 줘. 운영 문구·태그·앱 변경, 외부 게시, 추가 예약은 하지 않아.

</details>

<a id="score-ctr-opportunities"></a>

### 12/29 기존 네 검색어 묶음 밖의 CTR 후보

**결정**　제목 실험 후 첫 설명 후보는 [고향의 봄](#hometown-ctr-description)으로 유지한다. 악보 앱으로 이어질 수 있는 모바일 검색을 우선해 봤다. ‘고향의 봄 계이름’은 두 주 모두 꾸준히 보였고, PDF를 받기 전에 16마디 전체 계이름을 볼 수 있다. 새 후보 중 가장 자주 보인 [피아노 건반 계이름](https://ddirori.com/score/guides/piano-notes/)은 현재 제목에 이미 직접 연주와 A4 건반표를 안내한다. 운영 문구는 바꾸지 않았다.

**12/11~24 PT 확정분**　국내 Google 웹 검색 668노출·0클릭. [기존 55개 URL](#score-ctr-crawl-dec29) 중 43개에 행이 있고 12개에는 없었다. 페이지·검색어·기기·날짜별 528행을 URL별로 합쳐 기준선과 대조했다. 검색어는 공백만 제거했다. 310개 조합 중 앞뒤 7일에 각각 하루 이상 일평균 10위 이내이고 기간 전체 클릭이 0건인 조합은 31개였다. 그중 기존 네 묶음 밖이 22개다.

| 검색어 한 가지 | 기기 | 10위 이내 일수 · 앞 7일 / 뒤 7일 | 전체 노출 | 하루 최다 | 평균 순위 |
| --- | --- | ---: | ---: | ---: | ---: |
| 젓가락 행진곡 계이름 | 컴퓨터 | 6 / 3 | 23 | 5 | 7.48 |
| 고향의 봄 계이름 | 모바일 | 4 / 5 | 12 | 2 | 8.42 |
| 고향의 봄 악보 계이름 | 모바일 | 3 / 4 | 12 | 5 | 9.08 |
| 피아노 건반 계이름 | 모바일 | 4 / 4 | 10 | 2 | 7.50 |
| finger numbering | 컴퓨터 | 2 / 4 | 16 | 4 | 4.69 |

각 날짜의 순위는 띄어쓰기별 노출 수로 가중 평균했다. 표의 두 ‘고향의 봄’ 행은 노출일이 겹친다. 모바일 ‘생일축하합니다 악보’는 24노출 중 14회가 하루에 집중되고 첫 주에는 행이 없었다. 이번 기준은 후보를 좁히는 용도이며 클릭이 적은 원인을 확정할 수 없다.

**건반 가이드 추가 대조**　[기존 조회 조건](piano-black-keys-acquisition-requests.json)에서 12/6~12 → 12/15~21 PT 페이지 노출은 1→15회, ‘피아노 건반 계이름’ 노출은 모든 기기 합계 1→11회였다. 페이지 클릭은 각각 0건이었다. 같은 날짜 KST의 국내 GA4 조회와 뒤 7일의 검은 건반 연주 세션은 행이 없었다. 12/29 검사 기록상 마지막 크롤링은 12/8 KST로, 노출 증가를 새 제목 효과로 해석하지 않는다.

**재사용**　저장소 루트에서 `uv run scripts/score-title-ctr.py --opportunities`를 실행한다. [조회 코드](../scripts/score-title-ctr.py)는 두 주에 걸친 10위 이내 일수, 노출 수 순으로 정렬한다. `priority: false`가 새 후보다. 첫 미확정일은 12/28 PT였다. 실험 첫날부터 확정분이 생기면 `experiment.confirmed`에 누적치를 표시하고 전체는 `pending`으로 둔다. 둘째 주 전에는 반복 후보를 판단할 수 없다. [Search Console API](https://developers.google.com/webmaster-tools/v1/searchanalytics/query?hl=ko)의 검색어별 행에는 누락이 가능해 목표 판정에는 검색어 필터 없는 전체 합계를 쓴다. 기본 조회 결과와 기존 네 묶음은 변경 전과 일치했다.

<details>
<summary>다음 목표모드 프롬프트 · 12/30 KST부터 재수집과 첫 확정분 점검</summary>

최신 main에서 [12/29 점검](#score-ctr-crawl-dec29)과 이번 기록을 읽고 네 슬라이스를 연속 처리해줘.

1. 12/30 KST에 생일 악보와 젓가락 행진곡부터 배포 후 재수집 여부를 확인해줘. 다카포·달세뇨, 무료 악보 목록, 고향의 봄, 엘리제를 위하여도 각 배포 시각과 대조해줘. 재수집이 있으면 55개로 넓혀 해당 URL들의 기준선 노출 합계를 668회와 비교하고 실제 표시 제목과 구분해줘.
2. `uv run scripts/score-title-ctr.py --opportunities`로 확정 경계를 확인해줘. 12/28 PT가 확정됐다면 해당 하루의 전체·다카포 가이드·무료 목록 잠정 60·35·3노출과 각각 0클릭을 대조해줘. 여러 날 누적치는 따로 봐줘. 기존 네 묶음을 유지하고 알 피네, 목록의 한손·PDF, 건반 계이름은 같은 URL·기기에서만 비교해줘. 12/27 클릭은 제외해줘.
3. [GA4 조건](#score-ctr-crosscheck)으로 목록·가이드 진입 후 행동과 엘리제를 위하여의 PDF 클릭 세션·스토어 이동을 구분해줘. 빈 행·0건·집계 대기·미조회를 구분하고 검색 클릭과 연결하지 않아.
4. 결과와 다음 결정 하나를 백로그에 남겨줘. 2026-12-28~2027-01-10 PT 전체가 확정된 뒤 1/14 KST에 국내 웹 총 클릭 ÷ 총 노출로 목표 0.5%를 판정할 계획이야. 미달하면 고향의 봄의 적용 조건부터 검토해줘. 운영 변경·외부 게시·예약은 하지 않아.

</details>

<a id="score-ctr-chopsticks"></a>

### 12/29 젓가락 행진곡과 고향의 봄의 계이름 검색 비교

**결정**　제목 실험 후 검색 설명을 한 곳만 시험한다면 [고향의 봄](#hometown-ctr-description)을 먼저 검토한다. 계이름 검색에서 젓가락 행진곡은 평균 순위가 더 높았지만 두 주의 노출은 22→9회, 고향의 봄은 11→19회였다. 고향의 봄은 뒤 7일 내내 모바일에서 10위 이내에 보였다. 두 곡 모두 클릭이 없어 문구별 효과는 판단할 수 없다.

**대한민국 Google 웹 검색 확정분**　[기존 요청](score-title-ctr-requests.json)의 두 묶음은 각각 곡명 뒤에 ‘계이름’ 또는 ‘악보 계이름’을 붙인 검색어다. 공백만 제거하고 같은 기기에서 같은 날에 노출된 두 표현은 날짜를 한 번만 셌다. 순위는 노출 수로 가중 평균했다. [기준선](#score-ctr-opportunities) 668노출 중 두 묶음의 결과는 다음과 같다.

| 곡 | 기기 | 12/11~17 PT 노출 | 12/18~24 PT 노출 | 14일 노출 / 클릭 | 일평균 10위 이내 일수 | 평균 순위 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 젓가락 행진곡 | 데스크톱 | 20 | 6 | 26 / 0 | 9 | 7.65 |
| 고향의 봄 | 데스크톱 | 2 | 3 | 5 / 0 | 4 | 9.20 |
| 젓가락 행진곡 | 모바일 | 2 | 2 | 4 / 0 | 4 | 5.75 |
| 고향의 봄 | 모바일 | 8 | 16 | 24 / 0 | 12 | 8.75 |

- 각 곡의 태블릿 노출은 1회씩, 클릭은 0건이었다. **배포 직전 12/25~26 PT** 고향의 봄은 모바일 ‘고향의 봄 악보 계이름’으로 12/25 하루 4노출·0클릭, 평균 9위였다. 젓가락 행진곡의 계이름 검색 행은 없었다. 해당 곡의 전체 1노출·0클릭은 다른 검색어에서 나왔다.
- 12/11~26 PT의 페이지·검색어·기기·날짜별 조회에서 페이지 필터를 뺀 도메인 전체 617행과 스코어 609행을 대조했다. 두 묶음의 20행과 24행은 각각 해당 곡 URL에서만 확인됐다. 반환된 행에서 다른 페이지로 노출이 나뉜 흔적은 없었다. 12/27 PT는 제외했다. 첫 미확정일은 12/28 PT였다.
- **[GA4](#score-ctr-crosscheck)**　같은 PT 구간을 한국 시각 17시 경계로 맞추고 국내 운영 호스트·Google 자연 검색·기존 QA 제외 조건을 유지했다. 기준선에서 두 곡으로 시작한 세션은 데스크톱에서 각 1건이었다. 진입 페이지와 재생 페이지를 대조하니 젓가락 행진곡에서 시작한 방문은 같은 곡의 연습 음원을 1회 재생했고 고향의 봄에서 시작한 방문은 징글벨 음원을 1회 재생했다. 두 진입 조건에서 PDF 버튼·App Store 클릭 행은 없었다. 엘리제를 위하여에서 시작한 방문의 두 곡 조회 각 1회는 진입에서 제외했다. 12/25~26 PT에는 두 곡 진입 행이 없었다. GA4 기록을 특정 검색어나 Search Console 클릭에 귀속하지 않는다.

**[젓가락 행진곡](https://ddirori.com/score/sheet-music/chopsticks/) 설명 검토안 · 미적용**　관련 한국어 검색 결과에서 [오뮤지션](https://omusician.com/column/chopsticks-sheet-music/)은 첫 구간 계이름과 손가락 순서를, [마피아](https://www.mapianist.com/sheet/90834)는 재즈 편곡 계이름 악보의 미리보기를 제공한다. 한국 Google에서 기기별로 표시되는 순위와 문구는 미확인이다. 현재 띠로리 설명은 왼손 PDF로 시작한다. 계이름을 찾는 사람이 파일을 받기 전에 화면에서 바로 읽을 수 있는 분량을 먼저 안내하는 안을 준비했다.

> 젓가락 행진곡 첫 16마디의 양손 계이름을 한 박씩 확인하세요. 왼손만 연습할 땐 첫 8마디를 60 BPM으로 듣고 무료 PDF도 받아 보세요.

`ea6ea4e`의 임시 사본에서 `src/score-sheets.json`의 `score-chopsticks.description`만 변경했다. 운영 HTML은 변경 전 빌드와 동일했다. 두 빌드 모두 62페이지·2,290개 참조 검증을 통과했고 후보에서 테스트 25개가 통과했다. 양손 16마디와 왼손 8마디의 박별 표기, 두 PDF 링크와 왼손 60 BPM 음원 연결을 확인했다. 산출물 398개 중 대표·별칭 HTML의 검색 설명과 공유 설명만 바뀌었다. 운영 변경·배포·예약은 없었다.

<details>
<summary>이번 목표모드 프롬프트 · 다섯 슬라이스</summary>

띠로리 스코어의 국내 Google 웹 CTR을 높이기 위해 ‘젓가락 행진곡 계이름’을 고향의 봄보다 먼저 개선할 근거가 있는지 다음 다섯 슬라이스로 연속 검증한다.

1. ddirori 최신 main과 백로그, 12/29에 저장한 55개 URL의 기준선과 크롤링 기록을 재사용한다. 12/30 예정 점검은 앞당기지 않는다.

2. 확정된 국내 웹 검색에서 두 곡의 같은 검색어·기기별 반복 노출, 순위, 클릭과 다른 띠로리 URL로 분산되는지 비교한다. 12/11~24 PT 기준선과 직후 배포 전 12/25~26 PT를 구분하고, 기존 GA4 조건으로 실제 악보 이용 신호를 대조한다.

3. 젓가락 행진곡 계이름의 공개 한국어 검색 결과 표본과 실제 띠로리 페이지를 대조한다. 검색자가 다운로드 전에 바로 확인할 수 있는 내용과 한계를 파악한다.

4. 차별점이 확인되면 검색 설명 한 줄을 격리된 사본에서만 시험한다. 기존 빌드와 검증, 산출물 차이 확인으로 문구가 실제 제공 범위를 지키는지 확인한다. 운영·앱 변경, 배포·예약·외부 게시 없이 다음 우선순위 한 가지를 결정한다.

5. 판단 근거, 사용한 목표모드 프롬프트와 12/30 이후 이어갈 지침을 `docs/acquisition-backlog.md`에 남기고 해당 문서만 원격 main에 반영한다. 기존 CTR 0.5% 목표와 최종 판정일을 유지한다.

</details>

<details>
<summary>다음 목표모드 프롬프트 · 12/30 KST부터</summary>

최신 main과 [앞선 점검 기준](#score-ctr-opportunities)을 읽고 네 슬라이스를 연속 처리해줘. 이미 확인한 기록은 재사용해줘.

1. 12/30 KST부터 생일 악보와 젓가락 행진곡을 먼저 검사하고 [나머지 주요 URL](#score-ctr-crawl-dec29)도 배포 시각과 대조해줘. 재수집이 확인되면 55개로 넓혀 해당 URL들의 기준선 노출 합계를 668회와 비교해줘. 실제 검색 제목 확인 여부를 따로 기록해줘.
2. `uv run scripts/score-title-ctr.py --opportunities`로 확정 경계를 확인해줘. 12/28 PT가 확정됐다면 그날 전체·다카포 가이드·무료 목록의 잠정 60·35·3노출과 각 0클릭을 대조해줘. 12/27은 제외하고 기존 네 묶음과 이번 두 곡의 기기별 노출·순위·클릭을 비교해줘.
3. [국내 GA4 조건](#score-ctr-crosscheck)에서 진입 페이지와 실제 이벤트 페이지를 나눠 확인해줘. 두 곡의 연습 음원·PDF·스토어 클릭과 앞선 목록·가이드·엘리제 점검을 이어가고 행 없음·0건·집계 대기·미조회를 구분해줘.
4. 관찰값과 다음 결정 하나만 백로그에 남겨줘. 2026-12-28~2027-01-10 PT 전체가 확정되면 1/14 KST에 검색어 필터 없는 국내 웹 총 클릭 ÷ 총 노출로 0.5% 달성 여부를 판정해줘. 미달하면 [고향의 봄 적용 조건](#hometown-ctr-description)을 먼저 검토해줘. 운영 변경·배포·외부 게시·예약은 하지 않아.

</details>

<a id="score-ctr-coverage"></a>

### 12/29 검색 제목 재수집 점검 범위

**결정**　12/30 KST에는 우선 6개에서 배포 후 재수집이 보이지 않아도 나머지 49개를 이어서 한 번 확인한다. 나머지 페이지에 [기준선](#score-title-ctr-check) 노출의 55.7%가 있다. 조표 가이드 하나만 해도 47회로 무료 악보 목록과 같았다.

| 범위 | URL | 12/11~24 PT 국내 Google 웹 노출 | 노출 비중 | 기준선 행 없음 |
| --- | ---: | ---: | ---: | ---: |
| 생일 악보·젓가락 행진곡·다카포와 달세뇨·무료 악보 목록·고향의 봄·엘리제를 위하여 | 6 | 296 | 44.3% | 0 |
| 나머지 | 49 | 372 | 55.7% | 12 |
| 전체 | 55 | 668 | 100% | 12 |

[12/29 검사 기록](#score-ctr-crawl-dec29)을 재생했다. 48개는 배포 전 크롤링이 마지막이었고, 7개는 시각이 없었다. 재수집을 확인한 페이지의 기준선 노출 합계는 0/668회였다. 이 비중은 과거 노출이 많았던 페이지까지 재수집했는지 보여준다. 새 제목이 실제 표시된 횟수나 제목 변경 후의 CTR은 알 수 없다. 새 URL 검사와 실적 조회, 배포, 예약은 하지 않았다.

**[읽기 전용 명령](../scripts/score-title-crawl.py)**　`crawl.after`는 [각 배포 시각](#score-titles-ctr)보다 마지막 크롤링이 늦은 페이지다. 그중 색인·Google 대표 URL 일치·가져오기 성공·수집 및 색인 허용을 모두 확인한 범위가 `eligible`이다. 합계는 각 범위에 속한 URL의 기준선 노출을 사용한다. `unchecked`는 미조회, `failed`는 요청 실패, `missing_time`은 시각 미확인, `same_time`은 배포와 같은 시각이다.

`firstObservedAt`은 배포 후 크롤링을 처음 확인한 **조회 시각**이다. `earliestEligibleCrawl`은 조건을 충족한 [Google 검사 응답](https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult)에서 본 가장 이른 크롤링 시각이다. 실제 최초 재수집 시각은 미확인이다. 현재도 조건을 충족하면 그 크롤링의 PT 다음 날을 페이지별 관찰 시작 후보 `observeFromPT`로 표시한다. [검색에 표시된 제목](https://developers.google.com/search/docs/appearance/title-link?hl=ko)은 별도 근거가 필요하다. 전체 CTR 판정 기간은 유지한다.

**검증**　실제 저장 응답 55개를 기존 CSV와 대조했다. 모의 응답으로 우선 6개 검사 뒤 49개만 추가 조회하는 동작과 저장 결과 재생을 확인했다. [신규 테스트](../scripts/test-score-title-crawl.py) 4개와 기존 CTR 테스트 3개가 통과했다.

<details>
<summary>12/30 KST부터 실행할 목표모드 프롬프트</summary>

최신 main과 [이전 비교](#score-ctr-chopsticks)를 읽고 다음 네 슬라이스를 연속 실행해줘.

1. 12/30 KST부터 아래 명령으로 6개를 먼저 확인한 뒤 55개까지 이어서 검사해줘. `baseline`은 로컬 `in-c/deployment/output/clef/score-ctr-crawl-20261229.*/title-crawl.csv`이고 `out`은 새 QA 증거 폴더의 절대 경로야. 공통 QA 실행기 안에서 ddirori 루트로 이동해 실행해줘. 이후 점검에는 직전 전체 보고서를 첫 명령의 `--previous`에도 넘겨줘.

```sh
uv run scripts/score-title-crawl.py --baseline "$baseline" --live focus > "$out/focus-report.json"
uv run scripts/score-title-crawl.py --baseline "$baseline" --live all --previous "$out/focus-report.json" > "$out/full-report.json"
```

2. `crawl.after`와 `eligible`의 URL 수와 기준선 노출 합계를 각각 55개·668회와 비교해줘. [제목 표시 여부](#score-ctr-crawl-dec29)는 따로 기록해줘. 미조회·실패·시각 미확인과 기준선 행 없음은 구분해줘.
3. `uv run scripts/score-title-ctr.py --opportunities`로 확정 경계를 확인하고 [기존 비교 조건](#score-ctr-opportunities)을 이어가 줘. 12/28 PT가 확정됐으면 당일 전체·다카포 가이드·무료 목록을 잠정 60·35·3노출과 각각 0클릭에 대조해줘. 12/27은 제외하고 [GA4](#score-ctr-crosscheck)는 진입 페이지와 실제 음원·PDF·스토어 클릭 페이지를 구별해줘.
4. 관찰값과 다음 결정 하나를 백로그에 남겨줘. 2026-12-28~2027-01-10 PT 전체가 확정되면 1/14 KST에 국내 웹 총 클릭 ÷ 총 노출로 0.5% 달성 여부를 판정해줘. 미달하면 [고향의 봄 적용 조건](#hometown-ctr-description)을 먼저 확인해줘. 운영 변경·배포·예약·외부 게시 없이 진행해줘.

</details>

<a id="score-ctr-dec30"></a>

### 12/30 제목 재수집과 ‘엘리제를 위하여’ 검색 클릭

**결정**　55개 제목과 검색 설명을 유지한다. **12/31 KST에 12/28 PT의 엘리제 클릭이 확정분에도 남는지** 먼저 확인한다. 이 페이지의 마지막 크롤링은 12/14 03:00 KST로 [제목 배포](#score-titles-ctr) 전이었다. 새 제목의 효과는 판단을 보류한다.

**[Google 재수집](#score-ctr-coverage)**　12/30 07:40~07:47 KST에 우선 6개를 검사하고 그 응답을 재사용해 나머지 49개를 확인했다. 사이트맵 최종 읽기는 12/24 13:24에서 **12/30 00:46 KST**로 갱신됐다. 개별 URL의 마지막 크롤링 시각과 색인 상태는 전날 기록과 같았다.

- 배포 후 크롤링 확인(`crawl.after`)은 **0/55개**, 해당 URL의 기준선 노출은 **0/668회**다. 색인·대표 URL·가져오기와 수집 허용까지 확인한 범위(`eligible`)도 **0/55개·0/668회**다.
- 48개는 마지막 수집이 배포 전이고 모두 색인 및 Google 대표 URL 일치를 확인했다. 7개는 크롤링 시각과 Google 대표 URL이 없었다. 미조회·검사 실패·배포와 같은 시각은 각각 0개다. 기준선 노출 행이 없는 12개는 배포 전 수집 5개와 시각 미확인 7개다.
- 우선 6개는 분석 태그를 실행하지 않고 운영 HTML을 확인했다. 모두 HTTP 200이고 대표 주소·제목·파일 해시가 전날과 일치했다. 엘리제 검색어와 사이트 한정 공개 검색 표본에서 띠로리 결과를 찾지 못했다. 한국 Google에서 실제로 표시된 제목은 미확인이다. 운영 변경·배포·예약·외부 게시는 없었다.

**[Search Console](score-title-ctr-requests.json)**　대한민국 웹 검색의 첫 미확정일은 12/28 PT다. [기준선](#score-ctr-opportunities) 12/11~24 PT는 668노출·0클릭으로 같았다. 12/28 PT 하루의 잠정 CTR은 1/67 = 1.49%다. 실험 기간에 확정된 날짜는 아직 없다. 12/27 PT는 제외했다.

| 12/28 PT · 노출 / 클릭 | [12/29 조회](#score-ctr-crawl-dec29) 잠정 | 12/30 07:41 KST 조회 잠정 |
| --- | ---: | ---: |
| 스코어 전체 | 60 / 0 | 67 / 1 |
| 다카포·달세뇨 가이드 | 35 / 0 | 37 / 0 |
| 무료 악보 목록 | 3 / 0 | 4 / 0 |
| [엘리제를 위하여](https://ddirori.com/score/sheet-music/fur-elise/) | 행 없음 | 1 / 1 |

- 데스크톱 ‘엘리제를 위하여 피아노 쉬운 악보’가 평균 7위에서 1노출·1클릭을 기록했다. 이 검색어는 12/11~24 PT 모바일 2노출·0클릭, 12/25~26 PT 모바일 3노출·데스크톱 1노출에 각각 0클릭이었다. 12/28 PT URL별 15행과 페이지·검색어·기기별 33행은 각각 전체 67노출·1클릭과 일치했다.
- 기존 네 묶음에서 생일 악보는 행이 없었다. 젓가락 행진곡 계이름은 데스크톱 1노출·평균 9위, 고향의 봄 계이름은 모바일 2노출·9위와 데스크톱 1노출·7위였다. 달세뇨 뜻·다카포 뜻은 모바일 10노출·9.3위, 데스크톱 1노출·1위였다. 반환된 묶음의 클릭은 모두 0건이다. 별도 모바일 검색어 ‘달 세뇨 알 피네’는 23노출·0클릭·20위, ‘한손 피아노 악보’는 1노출·0클릭·10위였다.
- 12/29 PT는 조회 시점에 하루가 끝나지 않았다. 부분 집계 14노출·0클릭은 별도로 두었다.

**[GA4 국내 Google 자연 검색](#score-ctr-crosscheck)**　12/28 PT는 KST 12/28 17시부터 12/29 17시 직전까지다. 운영 호스트와 기존 QA 제외 조건을 적용했다. 엘리제 악보로 진입한 데스크톱 세션은 1건이었다. 같은 악보 페이지에서 PDF 버튼 클릭 2회가 1세션에 잡혔다. 추천 호스트는 `www.google.com`이었다. `file_download` 2회는 더하지 않았다. 무료 목록·가이드·젓가락 행진곡·고향의 봄 진입과 음원 재생·스토어 이동 이벤트는 행이 없었다. 12/29 PT 진행 중 구간도 스코어 진입 행이 없었다. 표식 없는 자체 접속은 구분할 수 없다. Search Console 클릭과 GA4 세션은 같은 날짜·페이지·기기에 잡혔지만 동일한 방문인지 확인할 수 없다. PDF 저장 완료와 앱 설치는 미조회다.

<details>
<summary>다음 목표모드 프롬프트 · 12/31 KST부터</summary>

최신 main과 [12/30 점검](#score-ctr-dec30)을 읽고 아래 네 슬라이스를 연속 처리해줘.

1. 공통 QA 실행기 안에서 `uv run scripts/score-title-ctr.py --opportunities`로 첫 미확정일을 읽어줘. 12/28 PT가 확정되면 국내 웹 스코어 전체·다카포 가이드·무료 목록·엘리제의 노출/클릭을 잠정 67/1·37/0·4/0·1/1과 대조해줘. ‘엘리제를 위하여 피아노 쉬운 악보’ 데스크톱 클릭과 기존 네 묶음을 구별해줘. 12/27 PT는 제외하고, 집계 중인 날은 확정 합계에 더하지 않아.
2. [재수집 명령](#score-ctr-coverage)의 첫 단계에 12/30 전체 보고서 `in-c/deployment/output/clef/score-ctr-dec30-20261230.*/full-report.json`을 절대 경로로 `--previous`에 넘겨줘. 6개 검사 후 그 결과를 넘겨 55개까지 이어가 줘. 재수집과 색인 등 요건을 충족한 범위를 각각 55개·기준선 668노출과 비교해줘. 엘리제의 재수집 전후와 실제 검색 결과 제목은 구별해줘.
3. [GA4](#score-ctr-crosscheck)는 확정된 PT 날짜에 맞춰 진입 페이지와 이벤트 페이지를 나눠줘. 엘리제 PDF 클릭 세션과 스토어 이동이 다른 날짜에도 나타나는지 확인하고, 미조회·집계 대기·행 없음·0건을 구분해줘.
4. 결과와 결정 하나를 백로그에 남겨줘. 2026-12-28~2027-01-10 PT 전 기간이 확정되면 1/14 KST에 검색어 필터 없는 국내 스코어 웹 총 클릭 ÷ 총 노출로 목표 0.5%를 판정해줘. 미달하면 [고향의 봄 적용 조건](#hometown-ctr-description)을 먼저 확인해줘. 운영 변경·배포·예약·외부 게시 없이 진행해줘.

</details>

<a id="score-ctr-easy"></a>

### 12/30 ‘쉬운 악보’ 검색과 첫날 확정치 비교 준비

**결정**　현재 제목을 유지하고, [엘리제의 첫 잠정 클릭](#score-ctr-dec30)이 확정된 뒤 다른 날에도 같은 검색어에서 클릭이 나오는지 본다. 12/30 07:50 KST 재조회에서도 첫 미확정일은 12/28 PT였다. 직전 55개 URL 검사 결과를 재사용했다. 해당 검사에서 배포 후 재수집이 확인된 페이지는 0개였다.

[기준선](#score-title-ctr-check)의 대한민국 Google 웹 검색 확정 응답에서 공백을 제거한 검색어에 ‘쉬운’과 ‘악보’가 모두 있는 행을 모았다. 12/11~24 PT에 네 곡과 무료 목록에서 **23노출·0클릭**이었다. 순위는 노출 수로 가중 평균했다.

| 대상 | 노출 | 노출일 | 평균 순위 | 모바일 / 데스크톱 / 태블릿 노출 |
| --- | ---: | ---: | ---: | ---: |
| 엘리제를 위하여 | 4 | 4 | 9.75 | 2 / 1 / 1 |
| 생일 축하합니다 | 4 | 3 | 9.25 | 1 / 2 / 1 |
| 젓가락 행진곡 | 3 | 3 | 5.67 | 1 / 2 / — |
| 징글벨 | 2 | 2 | 6.50 | 2 / — / — |
| 네 곡 합계 | 13 | 8 | 8.15 | 6 / 5 / 2 |
| 무료 악보 목록 | 10 | 3 | 21.20 | 2 / 7 / 1 |

- 기기별 ‘—’는 반환 행이 없다는 뜻이다. 합계 노출일은 날짜 중복을 뺐다. 곡별 검색어 7개와 목록 검색어 10개는 겹치지 않았다. 순위 차이를 페이지 형식의 효과로 해석하기 어렵다. 별도 12/25~26 PT에는 엘리제 5노출과 목록 1노출에 각각 0클릭이었다.
- [GA4](#score-ctr-crosscheck)의 같은 14일 국내 Google 자연 검색에서 네 곡으로 시작한 세션은 징글벨 2건, 엘리제와 젓가락 행진곡 각 1건이었다. 생일 악보와 무료 목록 진입 행은 없었다. 이 진입 조건에서 젓가락 행진곡 페이지의 연습 음원 재생은 1회였고 PDF·스토어 클릭 행은 없었다. 12/28 PT 엘리제의 PDF 클릭 2회는 잠정 1세션이다. GA4 세션을 검색어에 귀속하지 않는다.

**[첫날 비교](../scripts/score-title-ctr.py)**　`uv run scripts/score-title-ctr.py --opportunities --first-day`를 실행한다. `firstDay`는 12/28 PT 확정 전까지 `pending`이다. 확정되면 [12/30 잠정치](score-title-ctr-requests.json)와 전체·가이드·목록·엘리제·엘리제 데스크톱 검색어의 차이를 보여준다. 반환 행이 없으면 차이는 `null`이다. 실제 0클릭은 차이를 계산한다. 기존 네 검색어 묶음은 별도로 표시한다. 기존 CTR·재수집 테스트와 신규 테스트 총 10개가 통과했다. 저장 응답으로 확정 경계를 모의한 비교도 검증했다. 운영 변경·배포·게시·예약은 없었다.

<details>
<summary>다음 목표모드 프롬프트 · 12/31 KST부터</summary>

최신 main과 [12/30 점검](#score-ctr-dec30)에서 이어서 아래 네 슬라이스를 실행해줘. 하루에 이미 끝낸 검사는 재사용해줘.

1. 공통 QA 실행기 안에서 `uv run scripts/score-title-ctr.py --opportunities --first-day`를 실행해줘. 12/28 PT가 확정되면 `firstDay`의 잠정치 대비 차이와 ‘엘리제를 위하여 피아노 쉬운 악보’ 데스크톱 클릭을 확인해줘. 그 뒤 확정일이 있으면 같은 검색어의 날짜별 클릭을 별도로 보고, 12/27 PT와 미확정일은 빼줘.
2. [재수집 명령](#score-ctr-coverage)에 12/30의 `score-ctr-dec30-20261230.*/full-report.json`을 첫 `--previous`로 넘겨 6개와 나머지 49개를 확인해줘. 엘리제와 [바흐](#score-titles-ctr)를 각각 확인하고 배포 후 수집·색인 요건 충족 범위를 55개·668노출 기준으로 비교해줘. 실제 표시 제목과는 구분해줘.
3. [GA4 조건](#score-ctr-crosscheck)으로 확정일과 같은 PT 구간의 진입 페이지와 PDF·스토어 클릭 페이지를 나눠줘. 엘리제의 PDF 사용이 다른 날에도 나타나는지 보고 미조회·집계 중·행 없음·0건을 구분해줘.
4. 결정 하나를 백로그에 남겨줘. 2026-12-28~2027-01-10 PT가 모두 확정되면 1/14 KST에 국내 스코어 웹 총 클릭 ÷ 총 노출로 0.5%를 판정해줘. 미달 시 [고향의 봄 조건](#hometown-ctr-description)을 우선 확인해줘. 운영 변경·배포·외부 게시·예약은 하지 않아.

</details>

<a id="score-ctr-chopsticks-week"></a>

### 12/30 젓가락 행진곡 · 왼손 PDF 추가 후 Google 재수집 다음 7일

**결정**　[현재 제목과 설명을 유지한다](#score-titles-ctr). 재수집 뒤 일주일간 계이름 노출이 한 번뿐이어서 문구를 다시 바꿀 근거가 부족하다. 왼손 PDF 추가가 노출 감소를 일으켰는지도 알 수 없다.

**변경 시점**　[왼손 PDF](https://ddirori.com/score/sheet-music/chopsticks/) 공개는 12/14 12:20:04 KST, Google 마지막 크롤링은 12/20 23:59:04 KST, 제목 배포는 12/27 22:45 KST다. [오늘 검사](#score-ctr-dec30)와 재조회에서 모두 색인 통과와 대표 URL 일치를 확인했다. 새 제목을 Google이 다시 읽었거나 검색에 표시했다는 근거는 없다.

| 대한민국 Google 웹 확정분 · PT | 노출 / 클릭 | 평균 순위 | 데스크톱 / 모바일 / 태블릿 노출 | 계이름 노출 / 클릭 |
| --- | ---: | ---: | ---: | ---: |
| 12/14~20 | 30 / 0 | 7.67 | 23 / 5 / 2 | 22 / 0 |
| 12/21~27 | 3 / 0 | 9.33 | 2 / 1 / — | 1 / 0 |

- [계이름 두 표현](#score-ctr-chopsticks)의 노출 가중 평균 순위는 6.86위에서 5위로 변했다. 뒤 주에는 데스크톱 한 건만 남았다. 나머지 두 노출은 ‘어린이 젓가락 행진곡 악보’였다. —는 반환 행이 없는 경우다.
- 재수집일 12/20 PT는 4노출·0클릭, 제목 배포일 12/27 PT는 0노출·0클릭이었다. 두 일요일을 뺀 12/14~19와 12/21~26은 26→3노출, 계이름 19→1노출, 클릭은 모두 0건이다. 이 비교는 [55개 제목 실험](#score-title-ctr-follow-up)의 집계에 넣지 않는다.

**[GA4 저장 조건](chopsticks-left-hand-pdf-acquisition-requests.json)**　국내 운영 호스트에서 QA를 제외했다. 12/15~21 KST에는 12/16에 이 곡으로 진입한 Google 자연 검색 1세션에서 곡 조회와 연습 음원 재생이 각 1회였다. 12/22~28 KST에는 곡 조회와 재생 행이 없었다. 두 주 모두 왼손 PDF 주소로 구분한 버튼 클릭, 이 곡에서 시작한 Google 자연 검색 세션의 iPad 가이드 조회와 곡·가이드의 App Store 클릭 행이 없었다.

- 두 번째 주에 스코어 조회는 6일, 빠진 12/25에는 사이트 전체에서 국내 조회 1회가 잡혔다. 12/26에는 다른 PDF의 클릭과 파일 주소도 수집됐다. 젓가락 행진곡의 개별 누락 가능성은 남아 빈 행을 0건으로 바꾸지 않았다.
- [같은 PT 기간](#score-ctr-crosscheck)으로 맞추면 12/14 엘리제에서 넘어온 곡 조회 1회가 추가된다. GA4의 자연 검색 진입을 Search Console 클릭에 합산하거나 특정 검색어에 귀속하지 않는다. 운영 변경·배포·예약·외부 게시 없음.

<details>
<summary>다음 목표모드 프롬프트 · 12/31 KST부터</summary>

최신 main에서 아래 네 슬라이스를 연속 실행해줘. 같은 날 끝낸 검사는 재사용하고 집계가 늦어지면 독립적인 작업부터 계속해줘.

1. [첫날 확정치 비교](#score-ctr-easy) 절차로 12/28 PT 국내 Google 웹 잠정 67노출·1클릭과 확정분을 대조해줘. 엘리제 ‘쉬운 악보’ 데스크톱 클릭이 남았는지, 그 뒤 확정된 다른 날에도 반복됐는지 확인해줘.
2. [12/30 검사](#score-ctr-dec30)를 기준으로 [재수집 절차](#score-ctr-coverage)에 따라 엘리제와 바흐 BWV 846의 마지막 크롤링을 제목 배포 시각과 비교해줘. 검색 결과에 실제로 표시된 제목과 구분해줘.
3. 엘리제는 확정일과 같은 PT 구간의 Google 자연 검색 진입, PDF와 스토어 클릭을 확인해줘. 바흐는 별도로 [저장한 요청](bach-pdf-click-ga4.json)으로 12/22~28 KST 국내 상세 페이지의 조회·PDF 클릭 세션·스토어 클릭을 확인해줘. 12/21 첫 클릭 수집 방식 변경을 고려하고, 행이 없으면 수집 상태부터 확인해줘.
4. 확인한 값과 공백, 다음 결정 하나를 백로그에 기록해줘. 12/28~1/10 PT 전체가 확정되면 1/14 KST에 국내 스코어 웹 총 클릭 ÷ 총 노출로 CTR 0.5%를 판정해줘. 운영 변경·배포·게시·예약은 하지 않아.

</details>
