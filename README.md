# 띠로리 / Ddirori

띠로리 스코어·플레이·스튜디오를 소개하는 하나의 공식 웹사이트입니다. 운영: Mannlab.

- 대표 도메인: https://ddirori.com (대표 주소 HTTPS 공개 완료)
- 경로: `/score/`, `/play/`, `/play/beta/`, `/studio/`, `/support/`, `/privacy/`
- 기존 in-c 웹사이트와 앱 배포는 이 저장소에서 변경하지 않습니다.

유입 개선 작업과 SEO·AI 검색 후보는 [띠로리 스코어 유입 개선 백로그](docs/acquisition-backlog.md)에서 관리합니다.

## 수정과 배포

`src/`의 HTML·CSS·JS를 수정합니다. Node 22만 필요합니다.

```sh
node scripts/build.mjs
node scripts/verify.mjs
python3 -m http.server 8117 --bind 127.0.0.1 --directory dist
```

main push는 GitHub Actions에서 검사 후 GitHub Pages로 배포합니다. Pages의 기본 경로를 자동 적용하므로 도메인 연결 전 GitHub 프로젝트 URL에서도 열립니다. GitHub 임시 주소는 검색 색인을 요청하지 않습니다.

## 플레이 Android 테스트 모집

`/play/beta/`는 기본적으로 기존 지원 메일의 신청 초안을 엽니다. Google Forms로 접수하려면 저장소 Actions 변수 `PLAY_BETA_FORM_URL`에 공개 응답자용 HTTPS 링크를 넣고 Pages 빌드를 실행합니다. 비공개 응답 시트는 운영 계정에서 관리합니다. 모집 페이지에는 직접 입력 폼이나 분석 스크립트를 추가하지 않습니다.

## 검색 정보와 웹 글꼴

Score의 검색 제목·설명·앱 구조화 데이터는 `src/score.html`에서 함께 관리합니다. 공개 앱 이름은 `띠로리 스코어`이며 이전 이름은 `Clef & Staff`입니다. 가격·지원 기기 등은 공개 App Store 정보와 본문에 맞춥니다. 홈페이지의 Naver 소유확인 태그는 유지합니다.

`font-subset.woff2`는 공통 화면과 ASCII 문자를 담은 작은 가변 글꼴입니다. 프로그램 소개, 개인정보 안내와 Studio 변경 이력에만 쓰이는 글자는 필요할 때 `font-extra.woff2`에서 불러옵니다. 프로그램 편집기는 자체 글꼴을 사용합니다. CSS에서 먼저 사용하고, 빠진 문자는 원본 `font.woff2`로 표시합니다. 원본을 미리 다운로드하지 않으며 라이선스는 `src/assets/FONT-LICENSE.txt`에 보존합니다. 파생 글꼴의 이름은 `Ddirori Web`입니다.

새 문자가 많이 추가되면 아래 명령으로 작은 글꼴을 다시 생성하고 파일을 커밋합니다. 일반 웹 빌드에는 Python 설치가 필요하지 않습니다.

```sh
python3 -m venv /tmp/ddirori-font-tools
/tmp/ddirori-font-tools/bin/pip install -r scripts/font-requirements.txt
/tmp/ddirori-font-tools/bin/python scripts/subset-font.py
```

## 공개 악보와 스튜디오 웹 열람

공개 악보의 MusicXML 원본은 `docs/scores/`에 있고, PDF와 첫 페이지 미리보기의 제작 출처는 `src/assets/sources.json`에 있다. 곡별 페이지는 스튜디오의 악보 렌더러와 저장된 악보 모델을 읽기 전용으로 연다. PDF는 같은 스튜디오 버전의 **PDF 변환**에서 출력한다. 브라우저 열람이 지연되면 PDF의 첫 페이지를 먼저 보여준다.

뷰어 소스는 `scripts/studio-viewer/`에 있다. 스크립트에 고정된 스튜디오 소스 체크아웃에서 `npm ci`를 끝낸 뒤 다음 명령으로 정적 번들을 갱신한다. GitHub Pages는 저장소에 포함된 번들로 배포한다.

```sh
node scripts/build-studio-viewer.mjs /path/to/studio-checkout
node scripts/build.mjs
node scripts/verify.mjs
```

## 새 GA4 연결

GA4 속성 `Ddirori`, 웹 스트림 `Ddirori Web`, 시간대 대한민국, 통화 KRW를 생성합니다. 웹 URL은 https://ddirori.com 입니다. 기존 계정을 사용해도 되며 하위 서비스별 앱/Firebase 프로젝트는 지금 생성하지 않습니다.

생성된 측정 ID를 저장소 Actions variable `GA4_MEASUREMENT_ID`에 넣고 Deploy Ddirori를 다시 실행합니다. ID가 없으면 분석은 비활성화되며 기존 in-c ID 사용은 빌드에서 차단합니다. Google 스크립트는 `ddirori.com`과 `www.ddirori.com`에서만 초기화합니다. GitHub 임시 주소·로컬 QA는 운영 통계에 섞지 않습니다.

방문·유입 경로와 `score_store_click`을 먼저 봅니다. 클릭은 실제 설치가 아니며 최초 다운로드는 App Store Connect에서 따로 확인합니다. 콘솔 생성과 Realtime 수신은 코드 검사와 별도로 확인해야 합니다.

## 도메인 연결

도메인 등록 완료 후 Repository Settings → Pages에서 `ddirori.com`을 설정하고 DNS를 연결합니다. Actions 배포에서는 CNAME 파일로 설정하지 않습니다.

- `@` A: 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
- `www` CNAME: mann-lab-apps.github.io

GitHub DNS 검사·HTTPS 인증서 완료 후 다시 배포해 루트 경로를 적용합니다. 구매나 DNS 변경이 확인되지 않은 상태를 연결 완료로 기록하지 않습니다.

## 화면과 다운로드 출처

Score의 세 화면은 한국 App Store의 띠로리 스코어 1.1.0에서 받은 악보함·필기·메트로놈 화면입니다. 출처·실제 hash는 `src/assets/sources.json`에 있습니다. Studio·Play 이미지는 개발 화면이며 공개 빌드와의 차이를 본문에 표시합니다. 글꼴 라이선스는 `src/assets/FONT-LICENSE.txt`입니다. 웹 화면 검사는 네이티브 앱 QA나 스토어 캡처 검수를 대신하지 않습니다.

## 2026-11-11 배포 확인

- GitHub Pages의 custom domain: `ddirori.com`. 기존 in-c Pages 설정은 변경하지 않았습니다.
- 사용자가 생성한 새 웹 스트림 ID `G-KFJBY01RKT`를 Actions variable에 등록했습니다. 웹 방문·클릭 측정이며 앱 내부 계측이 아닙니다.
- 첫 배포: https://github.com/mann-lab-apps/ddirori/actions/runs/42954392575 — 성공. GitHub 원본 서버에 Host를 지정한 HTTP 확인에서 `/score/` 200과 배포된 새 측정 ID를 확인했습니다. 이 검사는 공개 DNS·HTTPS·GA 콘솔 수신 확인을 대신하지 않습니다.
- 브라우저 QA는 Google 스크립트를 대체해 실제 분석 트래픽을 보내지 않았으며 24개 표시 조합·175개 검사를 통과했습니다.

## 공개 연결 검증

`deployment-status.json`은 확인 당시의 결과입니다. `ddirori.com`의 HTTPS와 HTTP→HTTPS 강제 전환을 확인했고 여섯 페이지가 200으로 응답했습니다. 새 GA 속성의 `page_view`와 `score_store_click`이 Google 수집 서버에서 204를 받았습니다. 콘솔 집계는 별도이며, 설정 테스트는 `codex_setup / qa`, 캠페인 `launch_verification`으로 구분합니다.

`www` CNAME도 Route 53에서 확인했지만 GitHub 측 이전 NXDOMAIN 캐시와 별칭 인증서 반영은 당시 대기 상태였습니다. 대표 주소의 정상 접속과 별개로 확인합니다.

## 띠로리 프로그램

- 인쇄 규격은 A5, B5(JIS), A4 세로와 A4 3단 리플렛이다. 예시 링크 끝에 규격을 붙일 수 있다. `/program/editor/#sample-piano-leaflet`은 피아노 3단, `/program/editor/#sample-garden-b5`는 꽃의 정원 B5 예시다.
- A4 3단은 겉면과 안쪽 두 쪽을 짧은 쪽 넘김으로 양면 인쇄한다. 안쪽을 보면서 오른쪽 97 mm, 왼쪽 100 mm 순서로 접는다. 분량이 넘치면 세로 규격으로 바꿀 수 있다.

연주회를 준비하는 사람이 띠로리를 찾고 다시 이용할 수 있는 무료 제작 도구다. 검색·내부 유입, 첫 제작, 수정 후 재출력 요청을 구분해 본다.

- 푸른 건반, 꽃의 정원, 달빛 무대, 리듬 포스터, 숲속 음악회와 현악·목관·금관·타악·기타 테마 중 하나를 고르면 샘플 5쪽과 PDF, 편집기 시작 디자인이 함께 바뀐다. 예를 들어 `/program/editor/#sample-moon`은 15분 휴식이 있는 달빛 무대 예시를, `/program/editor/#style-moon`은 같은 디자인으로 표를 불러올 수 있는 빈 화면을 연다.
- 악기 시리즈 링크에는 `strings`, `woodwind`, `brass`, `percussion`, `guitar`를 쓴다. 예를 들어 `/program/editor/#sample-woodwind`는 클라리넷 표지를 연다. 편집기에서 테마별 색 세 가지와 명조·고딕을 고른다. 악기 시리즈의 먹빛은 흑백 인쇄용이다.
- 1부와 2부를 나누거나 합치고 각 부에 이름을 붙인다. 부 사이의 휴식은 1~60분이며 앞 부의 마지막 곡 아래에 표시한다. 부별 번호, 부 제목과 악기·연주 시간 표시를 바꿀 수 있다.

- 소개 페이지는 `/program/`, 편집기는 `/program/editor/`에서 열린다. `/program/editor/#sample`은 가상 정기연주회로 바로 시작한다. [엑셀 양식과 작성법](https://ddirori.com/program/excel/)은 표 복사와 예시 파일을 제공한다.
- `src/program.html`, `src/program.css`, `src/program.js`가 소개 페이지다. 편집기 번들과 샘플은 각각 `src/program/editor`와 `src/program/sample`에 둔다. 독립 앱의 소스와 QA 기록은 이 사이트의 배포 대상에 포함하지 않는다.
- 편집기를 갱신할 때는 앱 저장소에서 의존성을 설치하고 QA를 완료한다. 앱 저장소 루트에서 `SITE`를 이 저장소의 절대 경로로, `RUN`을 검증 결과 디렉터리로 두고 다음 명령을 실행한다. Node.js 22와 cwebp, shasum이 필요하다. 두 생성 폴더는 매번 교체한다.

```sh
python3 scripts/with-qa-runtime.py node "$SITE/scripts/sync-program.mjs" experiments/ddirori-program "$RUN"
```

- 사이트 빌드 후 로컬 서버로 `dist`를 제공하고 `DDIRORI_LANDING_URL`에 끝이 /인 주소를 설정한다. `node scripts/render-program-card.mjs`는 로컬 화면으로 공유 이미지를 만든다. 다시 빌드하고 `node scripts/verify.mjs`와 `node scripts/verify-program.mjs`를 실행한다. 브라우저 검증에는 Playwright의 Chromium과 WebKit, Poppler가 필요하다. 결과는 `DDIRORI_LANDING_EVIDENCE`에 저장한다.

### 프로그램 이용 현황과 검색 노출

운영자 컴퓨터에서 `uv run scripts/program-report.py --days 28 --open`을 실행하면 GA4와 Search Console을 다시 읽고 로컬 보고서를 연다. 기간은 1~90일이다. 결과는 Git에서 제외한 `out/program-report`에 저장한다. 공유 호스팅에는 계정 파일과 보고서를 올리지 않는다. 계정은 `GOOGLE_APPLICATION_CREDENTIALS` 또는 기존 `~/.config/ddirori/ga4/credentials.json`에서 읽으며 다른 검색 계정은 `DDIRORI_SEARCH_CREDENTIALS`로 지정한다. Analytics Data API와 Search Console API 읽기 권한을 사용한다.

- 웹 GA4 속성은 `DDIRORI_GA4_PROPERTY_ID`로 변경할 수 있다. 방문은 세 화면을 연 사용자와 세션을 중복 제거한 수치다. 단계별 사용자는 합산하지 않는다. 최근 30분은 이벤트 횟수, 날짜별 집계는 한국 시간이다. 조회 행이 없으면 —로 표시한다. 버튼 이벤트는 브라우저의 이동 속도나 통계 차단으로 누락될 수 있다.
- Google 검색은 두 공개 페이지의 한국 웹 검색 확정분, 색인 상태와 사이트맵을 읽는다. 날짜는 미국 태평양 시간이다. AI 유입은 확인 가능한 도메인과 일부 출처 표지만 세며 AI 답변 전체의 노출 수는 제공하지 않는다.
- `program-events.js`는 대표 도메인에서만 동작한다. 명단과 편집 내용을 받지 않으며 피드백은 사전에 정한 행동 코드로 제한한다. 태그는 별도 빈 문서에서 실행한다. `/privacy/#program` 설정과 DNT, GPC, `?qa=1`을 적용한다. 독립 앱에는 수집기가 포함되지 않는다.
- `scripts/verify-program-events.mjs`는 GA4를 설정한 로컬 빌드 또는 운영 사이트에서 실제 태그의 전송 요청을 가로채고 테스트 수치를 보내지 않는다. `DDIRORI_LANDING_URL`과 `DDIRORI_LANDING_EVIDENCE`를 사용한다.
