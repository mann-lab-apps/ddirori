const root='https://ddirori.com/';
const url=root+'program/';
const guide=url+'excel/';
const operator={'@type':'Organization',name:'띠로리',url:root};
const book=url+'sample/';
const image=root+'assets/program-preview.png';

export function programMetadata(html, isGuide){
  const page=isGuide ? guide : url;
  const description=html.match(/<meta name="description" content="([^"]+)"/)[1];
  const title=html.match(/<title>([^<]+)<\/title>/)[1];
  const crumbs=[['띠로리',root],['띠로리 프로그램',url]];
  if (isGuide) crumbs.push(['엑셀 양식',guide]);
  const main=isGuide ? {
    '@type':'Article',headline:'연주회 순서지 엑셀 양식과 작성법',author:operator,
    datePublished:'2027-01-03',dateModified:'2027-01-03',image:book+'page-2.webp',
    about:{'@id':url+'#app'}
  } : {
    '@type':'WebApplication',name:'띠로리 프로그램',alternateName:'Ddirori Program',
    applicationCategory:'DesignApplication',operatingSystem:'웹 브라우저',isAccessibleForFree:true,
    offers:{'@type':'Offer',price:0,priceCurrency:'KRW',url: url+'editor/'},
    screenshot:book+'page-1.webp',featureList:['엑셀 파일 열기','구글 시트 표 붙여넣기','연주 순서 변경','열 가지 디자인과 색상·글꼴 조합','현악·목관·금관·타악·기타 프로그램북','부별 인터미션과 번호 설정','A5·B5(JIS)·A4 한글 PDF 내려받기','A4·B4·A3 반접지 2단 리플렛','A4·A3 말아접기 3단 리플렛','면별 연주 순서 편집과 접는 선 미리보기']
  };
  const entity=page+(isGuide?'#article':'#app');
  const graph=[
    {'@type':'WebPage','@id':page+'#page',url:page,name:title,description,inLanguage:'ko-KR',publisher:operator,
      mainEntity:{'@id':entity},breadcrumb:{'@id':page+'#crumbs'},image,
      relatedLink:isGuide?url:guide,associatedMedia:[
        {'@type':'MediaObject',name:'정기연주회 연주 순서표 엑셀 양식',contentUrl:book+'recital.xlsx',encodingFormat:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'},
        {'@type':'MediaObject',name:'봄을 연주하다 A5 프로그램북',contentUrl:book+'recital.pdf',encodingFormat:'application/pdf'}
      ]},
    {...main,'@id':entity,url:page,description,inLanguage:'ko-KR',publisher:operator,mainEntityOfPage:{'@id':page+'#page'}},
    {'@type':'BreadcrumbList','@id':page+'#crumbs',itemListElement:crumbs.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
  ];
  const json=JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c');
  return html.replace('</head>', `  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="띠로리 프로그램으로 만든 봄을 연주하다 피아노학원 정기연주회 프로그램북">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${json}</script>
</head>`);
}
