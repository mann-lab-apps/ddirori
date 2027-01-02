# /// script
# requires-python = ">=3.11"
# dependencies = ["google-auth[requests]>=2.30,<3"]
# ///
"""Private, read-only program usage and search report. Run with uv run."""
import argparse
import datetime as dt
import html
import json
import os
from pathlib import Path
import re
import sys
from urllib.parse import quote
from zoneinfo import ZoneInfo

KST, PT = ZoneInfo('Asia/Seoul'), ZoneInfo('America/Los_Angeles')
ROOT = Path(__file__).resolve().parents[1]
ORIGIN = 'https://ddirori.com'
PATHS = ['/program/', '/program/excel/', '/program/editor/']
SITE = 'sc-domain:ddirori.com'
GSC = 'https://www.googleapis.com/webmasters/v3/sites/' + quote(SITE, safe='')
SECTIONS = {
    '방문과 자료 이용': {
        'view':'소개 페이지', 'guide':'엑셀 양식과 작성법', 'editor':'편집기 열림',
        'open':'편집기 링크 클릭', 'try':'예시 시작 링크 클릭', 'guide_link':'양식 안내 링크 클릭',
        'turn':'예시 쪽 넘김', 'sample_excel':'예시 엑셀 요청', 'sample_pdf':'예시 PDF 요청',
        'copy_table':'예시 표 복사 성공'},
    '가져온 표로 제작': {
        'xlsx':'엑셀 가져오기', 'paste':'표 붙여넣어 가져오기', 'ready':'첫 PDF 준비',
        'reorder':'순서 또는 부 변경', 'download':'PDF 다운로드 요청', 'reexport':'수정 후 다시 요청'},
    '예시와 오류': {
        'demo':'예시 편집 시작', 'demo_download':'예시에서 PDF 요청',
        'input_error':'파일 읽기 또는 표 해석 오류', 'pdf_error':'PDF 생성 또는 열기 오류'},
    '프로그램 외부에서 들어온 경로': {
        'via_site':'띠로리 다른 화면', 'via_google':'Google', 'via_naver':'네이버',
        'via_ai':'AI 서비스 링크', 'via_other':'기타 외부 링크', 'via_direct':'직접 또는 출처 미상'}
}
ACTIONS = ['program_'+n for group in SECTIONS.values() for n in group]
VIEWS = ['program_view','program_guide','program_editor']
METRICS = ['totalUsers','sessions','eventCount']


def ga_body(days, dimensions, events):
    def include(field, values):
        return {'filter': {'fieldName':field,'inListFilter':{'values':values,'caseSensitive':True}}}
    filters = [include('hostName',['ddirori.com','www.ddirori.com']),include('pagePath',PATHS),include('eventName',events)]
    filters.extend({'notExpression':include(k,[v])} for k,v in [('sessionSource','codex_setup'),('sessionMedium','qa')])
    return {'dateRanges':[days], 'metrics':[{'name':m} for m in METRICS],
            'dimensions':[{'name':d} for d in dimensions],
            'dimensionFilter':{'andGroup':{'expressions':filters}}}


def read(session, url, body=None):
    response = session.request('GET' if body is None else 'POST', url, json=body,
                               timeout=20, allow_redirects=False)
    if response.status_code != 200:
        return {'error':'HTTP '+str(response.status_code)}
    return response.json()


def ga_rows(data):
    if data.get('error'): return {'error':data['error']}
    rows = {}
    for row in data.get('rows',[]):
        key = (row.get('dimensionValues') or [{'value':'all'}])[0]['value']
        rows[key] = dict(zip([m['name'] for m in data['metricHeaders']],
                            [int(v.get('value',0)) for v in row['metricValues']],strict=True))
    meta=data.get('metadata',{})
    flags=[k for k in ['subjectToThresholding','samplingMetadatas','dataLossFromOtherRow'] if meta.get(k)]
    if meta.get('timeZone','Asia/Seoul')!='Asia/Seoul': flags.append('property timezone')
    return {'rows':rows, 'flags':flags}


def google_report(session, prop, now, days):
    end=now.date()
    interval={'startDate':str(end-dt.timedelta(days=days-1)),'endDate':str(end)}
    base='https://analyticsdata.googleapis.com/v1beta/properties/'+prop
    queries=[('visits',[],VIEWS),('events',['eventName'],ACTIONS),('daily',['date'],VIEWS),
             ('devices',['deviceCategory'],VIEWS),('imported',[],['program_xlsx','program_paste'])]
    result={'range':interval}
    batch=read(session,base+':batchRunReports',{'requests':[ga_body(interval,d,e) for _,d,e in queries]})
    if 'error' in batch: result['error']=batch['error']
    else:
        for (name,_,_),report in zip(queries,batch['reports'],strict=True):
            result[name]=ga_rows(report)
    result['now']=ga_rows(read(session,base+':runRealtimeReport',{
        'dimensions':[{'name':'eventName'}], 'metrics':[{'name':'eventCount'}],
        'dimensionFilter':{'filter':{'fieldName':'eventName',
            'stringFilter':{'matchType':'BEGINS_WITH','value':'program_','caseSensitive':True}}}}))
    return result


def search_report(session, now, days):
    end=now.astimezone(PT).date()
    interval={'startDate':str(end-dt.timedelta(days=days-1)),'endDate':str(end)}
    result={'range':interval,'pages':{}}
    sitemap=read(session,GSC+'/sitemaps/'+quote(ORIGIN+'/sitemap.xml',safe=''))
    result['sitemap']={k:sitemap[k] for k in ('lastDownloaded','errors','warnings','error') if k in sitemap}
    for path in PATHS[:2]:
        url=ORIGIN+path
        inspection=read(session,'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',
                        {'inspectionUrl':url,'siteUrl':SITE,'languageCode':'ko-KR'})
        status=inspection.get('inspectionResult',{}).get('indexStatusResult',{})
        entry={k:status.get(k) for k in ('coverageState','lastCrawlTime','verdict','googleCanonical')}
        entry['error']=inspection.get('error')
        body={**interval,'type':'web','dataState':'final','dimensionFilterGroups':[{'filters':[
            {'dimension':'page','operator':'equals','expression':url},
            {'dimension':'country','operator':'equals','expression':'kor'}]}]}
        for key,extra in [('totals',{}),('queries',{'dimensions':['query'],'rowLimit':10})]:
            response=read(session,GSC+'/searchAnalytics/query',{**body,**extra})
            entry[key]=response.get('rows',[])
            if 'error' in response: entry[key+'_error']=response['error']
        result['pages'][path]=entry
    return result


def esc(x):
    return html.escape(str(x), quote=True)


def fmt(x):
    return f'{x:,}' if isinstance(x,int) else '—'


def table(head, lines):
    return '<div class="table"><table><thead><tr>'+''.join('<th>'+esc(c)+'</th>' for c in head)+'</tr></thead><tbody>'+''.join(
        '<tr>'+''.join('<td>'+esc(cell)+'</td>' for cell in row)+'</tr>' for row in lines)+'</tbody></table></div>'


def render(report):
    ga=report['ga']
    search=report['search']
    rows=ga.get('events',{}).get('rows',{})
    visits=ga.get('visits',{}).get('rows',{}).get('all',{})
    now=ga.get('now',{}).get('rows',{})
    cards=[('방문 사용자',visits.get('totalUsers')),('방문 세션',visits.get('sessions')),
           ('편집기 사용자',rows.get('program_editor',{}).get('totalUsers')),
           ('표 가져온 사용자',ga.get('imported',{}).get('rows',{}).get('all',{}).get('totalUsers')),
           ('PDF 요청 사용자',rows.get('program_download',{}).get('totalUsers')),
           ('수정 후 재요청 사용자',rows.get('program_reexport',{}).get('totalUsers'))]
    period=lambda data:esc(data['range']['startDate']+' ~ '+data['range']['endDate']) if 'range' in data else ''
    parts=['''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';base-uri 'none';form-action 'none'"><title>띠로리 프로그램 · 이용 현황</title>
<style>*{box-sizing:border-box}body{background:#f4f8fc;color:#182e51;font:16px/1.65 system-ui,sans-serif;margin:0;word-break:keep-all;letter-spacing:-.02em}
main{max-width:1120px;margin:auto;padding:44px 24px}h1,h2,h3{line-height:1.3;letter-spacing:-.04em}h1{font-size:clamp(30px,5vw,43px);margin:10px 0}h2{font-size:24px}h3{margin-top:28px}
p{color:#526478;margin:8px 0}strong,a{color:#1864ab}nav{display:flex;gap:18px;flex-wrap:wrap;margin-top:18px}
section,.stat{background:white;padding:24px;border-radius:20px;border:1px solid #dce6f2;margin-top:22px}section h2{margin-top:0}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:24px}.stat{margin:0;color:#526478}.stat b{display:block;font-size:34px;line-height:1.4;color:#175f9b}.note{border-left:4px solid #1971c2;background:#e2f2ff;color:#164878;padding:14px 16px;margin:18px 0}
.table{overflow:auto}table{border-collapse:collapse;font-variant-numeric:tabular-nums;width:100%;font-size:15px}td,th{text-align:right;border-bottom:1px solid #e7eef5;padding:10px 12px;white-space:nowrap}th{background:#f2f7fc;color:#45617c}td:first-child,th:first-child{text-align:left}summary{cursor:pointer;color:#1864ab;font-weight:650;margin:20px 0}
@media(max-width:680px){main{padding:24px 14px}.grid{grid-template-columns:1fr 1fr;gap:8px}section,.stat{padding:14px;font-size:14px}td,th{font-size:13px;padding:8px}}</style></head><body><main>''',
     '<strong>띠로리 프로그램　/　비공개 운영 보고서</strong><h1>방문과 프로그램북 제작 현황</h1>',
     f'<p>{period(ga)} KST · {esc(report["at"])} 조회</p>',
     '<nav><a href="#activity">사용 단계</a><a href="#traffic">날짜와 기기</a><a href="#search">검색 노출과 색인</a></nav>']
    warnings=[ga.get('error'),ga.get('now',{}).get('error')]
    if any(warnings): parts.append('<p class="note">GA4 일부 조회 실패 · '+esc(str([x for x in warnings if x]))+'</p>')
    if not rows and not ga.get('error'): parts.append('<p class="note">아직 집계된 사용 기록이 없습니다. 빈칸(—)은 보고된 값이 없다는 뜻입니다. 방문자 0명으로 해석하지 마세요.</p>')
    if any(isinstance(v,dict) and v.get('flags') for v in ga.values()): parts.append('<p>표본 추출, 임계값 또는 시간대 주의가 필요합니다. 원본 집계 JSON을 확인하세요.</p>')
    parts.append('<div class="grid">'+''.join('<div class="stat">'+title+'<b>'+fmt(n)+'</b></div>' for title,n in cards)+'</div>')
    parts.append('<p>GA4 집계 시작은 2027년 1월 3일입니다. 최근 48시간은 바뀔 수 있어요. 차단된 방문은 제외되며 사용자 수는 GA4 기준입니다.</p>')
    parts.append('<section id="activity"><h2>사용 단계</h2><p>실시간 열은 최근 30분간의 요청 횟수입니다. 다른 열은 조회 기간 전체 기준입니다.</p>')
    for group,names in SECTIONS.items():
        values=[]
        for k,title in names.items():
            name='program_'+k
            values.append([title]+[fmt(rows.get(name,{}).get(m)) for m in METRICS]+[fmt(now.get(name,{}).get('eventCount'))])
        parts.append('<h3>'+group+'</h3>'+table(['행동','사용자','세션','횟수','실시간'],values))
    parts.append('<p>가져온 표에는 샘플 파일을 다시 연 경우도 포함됩니다. ‘예시로 시작’에서 요청한 PDF는 따로 셉니다. 재요청은 다운로드 뒤 수정하고 다시 요청한 횟수로 전체 요청에도 포함됩니다. 실제로 파일을 저장하거나 인쇄했는지는 알 수 없습니다.</p><p>단계별 사용자는 중복될 수 있습니다. AI 서비스 링크는 식별 가능한 추천 도메인과 일부 출처 표지만 집계하며 검색 답변에 인용된 전체 횟수는 알 수 없습니다.</p></section>')
    parts.append('<section id="traffic"><h2>날짜와 기기</h2>')
    for key,label in [('devices','기기'),('daily','날짜')]:
        items=ga.get(key,{}).get('rows',{})
        if items: parts.append(table([label,'사용자','세션','화면 열림'],[[k]+[fmt(items[k].get(m)) for m in METRICS] for k in sorted(items,reverse=True)]))
        else: parts.append('<p>'+label+'별 집계 행 없음</p>')
    parts.append('</section><section id="search"><h2>Google 검색 노출과 색인</h2><p>한국 웹 검색 확정분 · '+period(search)+' PT</p>')
    state=search.get('sitemap',{})
    parts.append('<p>사이트맵 마지막 읽기　'+esc(state.get('lastDownloaded') or state.get('error') or search.get('error') or '—')+'</p>')
    for page,data in search.get('pages',{}).items():
        parts.append('<h3>'+esc(page)+'</h3><p>'+esc(data.get('coverageState') or data.get('error') or '색인 상태 미보고')+' · 최근 크롤링 '+esc(data.get('lastCrawlTime') or '—')+'</p>')
        if not data.get('totals'): parts.append('<p>'+esc(data.get('totals_error') or '확정 검색 실적 행 없음')+'</p>')
        if data.get('queries_error'): parts.append('<p>검색어 조회 실패 '+esc(data['queries_error'])+'</p>')
        line=lambda label,r:[label,fmt(r.get('impressions')),fmt(r.get('clicks')),f"{r['ctr']:.1%}" if r['impressions'] else '—',f"{r['position']:.1f}" if r['impressions'] else '—']
        values=[line('전체',r) for r in data.get('totals',[])]+[line(r['keys'][0],r) for r in data.get('queries',[])]
        if values: parts.append(table(['검색어','노출','클릭','클릭률','평균 순위'],values))
    return ''.join(parts)+'</section><p>로컬 전용 · 이 보고서와 검색어는 공개 사이트에 올리지 마세요.</p></main></body></html>'


def main():
    import google.auth
    from google.auth.transport.requests import AuthorizedSession
    import webbrowser
    parser=argparse.ArgumentParser()
    parser.add_argument('--property',default=os.getenv('DDIRORI_GA4_PROPERTY_ID','563700721'))
    parser.add_argument('--days',type=int,choices=range(1,91),default=28,metavar='1..90')
    parser.add_argument('--open',action='store_true')
    parser.add_argument('--output',type=Path,default=ROOT/'out/program-report')
    args=parser.parse_args()
    if not re.fullmatch('[1-9][0-9]*',args.property): parser.error('GA4 property ID')
    output=args.output.resolve()
    if any(output.is_relative_to(ROOT/p) for p in ('src','dist')): parser.error('Choose a private directory')
    os.umask(0o077)
    now=dt.datetime.now(KST)
    report={'at':now.strftime('%Y-%m-%d %H:%M KST')}
    for key,scope,run in [('ga','analytics.readonly',lambda s:google_report(s,args.property,now,args.days)),
                          ('search','webmasters.readonly',lambda s:search_report(s,now,args.days))]:
        try:
            file=os.environ.get('GOOGLE_APPLICATION_CREDENTIALS') or str(Path.home()/'.config/ddirori/ga4/credentials.json')
            if key=='search': file=os.environ.get('DDIRORI_SEARCH_CREDENTIALS',file)
            auth,_=google.auth.load_credentials_from_file(file,scopes=['https://www.googleapis.com/auth/'+scope])
            with AuthorizedSession(auth,refresh_timeout=15) as session: report[key]=run(session)
        except Exception as e:
            report[key]={'error':type(e).__name__}
        print(key,report[key].get('error','read'),report[key].get('now',{}).get('error',''))
    output.mkdir(parents=True,exist_ok=True)
    for filename,content in [('report.json',json.dumps(report,ensure_ascii=False,indent=2)),('index.html',render(report))]:
        (output/filename).write_text(content+'\n',encoding='utf8')
    print(output/'index.html')
    if args.open:webbrowser.open((output/'index.html').as_uri())
    search=report['search']
    errors=any(p.get(key) for p in search.get('pages',{}).values() for key in ('error','totals_error','queries_error'))
    return int(any('error' in report[k] for k in ('ga','search')) or 'error' in report['ga'].get('now',{})
               or errors or 'error' in search.get('sitemap',{}))

if __name__=='__main__':
    sys.exit(main())
