// Run against the built site or the deployed Pages origin. Never send test analytics.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';

const {chromium,webkit}=createRequire(import.meta.url)(process.env.DDIRORI_PLAYWRIGHT ?? 'playwright');
const base=new URL(process.env.DDIRORI_LANDING_URL ?? 'http://127.0.0.1:8110/');
const output=path.resolve(process.env.DDIRORI_LANDING_EVIDENCE ?? 'out/program');
fs.mkdirSync(output,{recursive:true});
const file=name=>path.join(output,name);
const site=route=>new URL(route,base).href;
const issues=[];
const report={base:base.href, time:new Date().toISOString(), checks:[], issues};
const check=(name,pass)=>{assert(pass,name); report.checks.push(name);};
const click=(page,name)=>page.getByRole('button',{name,exact:true}).click();
async function shot(page,name,fullPage=false){
  await page.evaluate(()=>document.fonts.ready);
  await page.screenshot({path:file(name+'.png'),fullPage,animations:'disabled'});
}
async function fits(page,label){
  check(label+' fits viewport',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
}
async function open(browser,mobile=false){
  const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:900},
    isMobile:mobile,hasTouch:mobile,locale:'ko-KR',colorScheme:'light',serviceWorkers:'block'});
  // This functional suite must remain fully offline with respect to analytics.
  await page.addInitScript(()=>{ if (location.hostname==='ddirori.com') sessionStorage.setItem('ddirori-analytics-qa','1'); });
  page.setDefaultTimeout(45000);
  page.on('pageerror',e=>issues.push(e.message));
  page.on('response',r=>{if(r.status()>=400)issues.push([r.status(),new URL(r.url()).pathname]);});
  page.on('console',msg=>{if(msg.type()==='error')issues.push(msg.text().slice(0,240));});
  await page.route('**/*',route=>{
    const request=route.request();
    const url=new URL(request.url());
    const inProgram=page.url().startsWith(site('program/'));
    if(!inProgram && /(^|\.)(googletagmanager|google-analytics)\.com$/.test(url.hostname)){
      return route.fulfill({contentType:'application/javascript',body:'/* test */'});
    }
    if(url.origin!==base.origin || !['GET','HEAD'].includes(request.method()) ||
       (inProgram && (/analytics/.test(url.pathname) || url.search))){
      issues.push([request.method(),url.origin,url.pathname]);
      return route.abort();
    }
    return route.continue();
  });
  return page;
}
async function download(page,action,name){
  const [download]=await Promise.all([page.waitForEvent('download'),action()]);
  await download.saveAs(file(name));
}
async function ready(page,n=1){
  await page.locator('canvas[data-page="'+n+'"]').first().waitFor();
}
function checkPDF(name,pattern){
  const text=execFileSync('pdftotext',['-layout',file(name),'-'],{encoding:'utf8'}).normalize('NFC');
  check(name+' Korean performance order',pattern.test(text));
  check(name+' A5', /Page size:\s+419\.\d+ x 595\.\d+ pts/.test(execFileSync('pdfinfo',[file(name)],{encoding:'utf8'})));
  if(name!=='paste.pdf') check(name+' 29 entries', (text.match(/^\s*\d\d\s/gm)??[]).length===29);
}
async function desktop(browser){
  const page=await open(browser);
  await page.goto(site(''));
  await shot(page,'home');
  const tile=page.locator('.program-tile');
  await tile.scrollIntoViewIfNeeded();
  await tile.locator('img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())));
  await tile.screenshot({path:file('home-feature.png')});
  await page.locator('.hero-home-actions a[href$="/program/"]').click();
  await page.waitForURL(site('program/'));
  const img=page.locator('.recital-page');
  await img.evaluate(i=>i.decode());
  await shot(page,'program');
  await shot(page,'program-full',true);
  for (const width of [320,390,768,915,1024,1440]) {
    await page.setViewportSize({width,height:900});
    await fits(page,'program '+width);
    check('preview at '+width,await img.isVisible());
  }
  for (const n of [2,3,4,5,1]){
    await click(page,'다음 쪽');
    await img.evaluate(i=>i.decode());
    check('turn to '+n,(await img.getAttribute('src')).endsWith('page-'+n+'.webp'));
    if(n===2)await shot(page,'inside');
  }
  await page.keyboard.press('ArrowLeft');
  check('keyboard', (await img.getAttribute('src')).endsWith('page-5.webp'));
  for (const ext of ['pdf','xlsx']){
    const name='recital.'+ext;
    await download(page,()=>page.locator('a[download][href$=".'+ext+'"]').click(),name);
    check('published '+ext+' matches source',fs.readFileSync(file(name)).equals(fs.readFileSync('src/program/sample/'+name)));
  }
  checkPDF('recital.pdf',/01\s+작은 별 변주곡 중 주제\s+한지우/);
  for (const theme of ['garden','rhythm','forest','strings','woodwind','brass','percussion','guitar','moon']) {
    await page.locator('button[data-design="'+theme+'"]').first().click();
    await img.evaluate(i=>i.decode());
    const folder='program/sample/'+theme+'/';
    check(theme+' selected cover',await img.evaluate(i=>i.currentSrc)===site(folder+'page-1.webp'));
    check(theme+' example',await page.locator('.program-actions .outline').evaluate(a=>a.href)===site('program/editor/#sample-'+theme));
    check(theme+' half fold',await page.locator('.half-example').evaluate(a=>a.href)===site('program/editor/#sample-'+theme+'-b4half'));
    check(theme+' folded example',await page.locator('.leaflet-example').evaluate(a=>a.href)===site('program/editor/#sample-'+theme+'-leaflet'));
    check(theme+' editor',await page.locator('[data-program-event="open"]').evaluateAll((links,href)=>links.every(a=>a.href===href),site('program/editor/#style-'+theme)));
    await click(page,'다음 쪽');
    await click(page,'다음 쪽');
    await img.evaluate(i=>i.decode());
    check(theme+' intermission page',await img.evaluate(i=>i.currentSrc)===site(folder+'page-3.webp'));
    const filename='sample-'+theme+'.pdf';
    // Exercise native downloads for the instrument series. Read the other
    // gallery targets directly to avoid a burst of automatic PDF downloads.
    const link=page.locator('[data-program-event="sample_pdf"]');
    if (['strings','woodwind','brass','percussion','guitar'].includes(theme)){
      await download(page,()=>link.click(),filename);
    } else {
      const target=await link.evaluate(a=>a.href);
      assert.equal(target,site(folder+'recital.pdf'));
      const response=await page.request.get(target);
      assert(response.ok());
      fs.writeFileSync(file(filename),await response.body());
    }
    check(theme+' published PDF matches gallery',fs.readFileSync(file(filename)).equals(fs.readFileSync('src/'+folder+'recital.pdf')));
  }
  await page.locator('.program-actions .primary').click();
  await page.waitForURL(site('program/editor/#style-moon'));
  await page.locator('.welcome').waitFor();
  await shot(page,'start');
  check('deferred print fonts',!await page.evaluate(()=>performance.getEntriesByType('resource').some(r=>r.name.endsWith('.ttf'))));
  await page.locator('input[type=file]').setInputFiles(file('recital.xlsx'));
  await click(page,'가져오기 (29개)');
  await ready(page);
  check('chosen design kept on XLSX import',await page.getByRole('button',{name:'달빛 무대'}).getAttribute('aria-pressed')==='true');
  check('loaded 29 from Excel',await page.locator('.entry').count()===29);
  await click(page,'1번 아래로');
  await download(page,()=>click(page,'PDF 다운로드'),'reordered.pdf');
  checkPDF('reordered.pdf',/01\s+뻐꾸기\s+김서아[\s\S]*02\s+작은 별 변주곡 중 주제\s+한지우/);
  await page.close();
  const paste=await open(browser);
  await paste.goto(site('program/'));
  await click(paste,'리듬 포스터');
  await paste.locator('.program-actions .primary').click();
  await paste.waitForURL(site('program/editor/#style-rhythm'));
  await click(paste,'표 붙여넣기');
  await paste.getByLabel('복사한 표').fill('연주자\t곡명\n조이안 · 조이솔\t봄의 노래\n한지우\t작은 별');
  await click(paste,'열 확인');
  await click(paste,'가져오기 (2개)');
  await ready(paste);
  check('chosen design kept on paste',await paste.getByRole('button',{name:'리듬 포스터'}).getAttribute('aria-pressed')==='true');
  await download(paste,()=>click(paste,'PDF 다운로드'),'paste.pdf');
  checkPDF('paste.pdf',/01\s+봄의 노래\s+조이안 · 조이솔/);
  await paste.close();
  const demo=await open(browser);
  await demo.goto(site('program/'));
  await demo.locator('.program-actions .outline').click();
  await ready(demo);
  await shot(demo,'editor');
  await click(demo,'다음 쪽');
  await ready(demo,2);
  await shot(demo,'editor-preview');
  await download(demo,()=>click(demo,'PDF 다운로드'),'editor.pdf');
  checkPDF('editor.pdf',/봄을 연주하다[\s\S]*01\s+작은 별 변주곡 중 주제\s+한지우/);
  for(const [name,button,w,h] of [['b5','B5 (JIS)',182,257],['a4','A4',210,297]]){
    await click(demo,button);
    await ready(demo,2);
    const path=name+'.pdf';
    await download(demo,()=>click(demo,'PDF 다운로드'),path);
    const info=execFileSync('pdfinfo',[file(path)],{encoding:'utf8'});
    const [,x,y]=info.match(/Page size:\s+([\d.]+) x ([\d.]+) pts/);
    check(name+' dimensions',Math.abs(+x*25.4/72-w)<0.01 && Math.abs(+y*25.4/72-h)<0.01);
    check(name+' complete',execFileSync('pdftotext',['-raw',file(path),'-'],{encoding:'utf8'}).includes('서연우'));
  }
  await demo.close();
  const fold=await open(browser);
  await fold.goto(site('program/'));
  await fold.locator('.leaflet-example').click();
  await ready(fold);
  check('A4 three-panel entry',await fold.getByRole('button',{name:'A4 3단'}).getAttribute('aria-pressed')==='true');
  await shot(fold,'leaflet-outside');
  await click(fold,'다음 쪽');
  await ready(fold,2);
  await shot(fold,'leaflet-inside');
  await download(fold,()=>click(fold,'PDF 다운로드'),'leaflet.pdf');
  const sheet=execFileSync('pdfinfo',[file('leaflet.pdf')],{encoding:'utf8'});
  check('one A4 duplex sheet',/Pages:\s+2\b/.test(sheet) && /Page size:\s+841\.89\d* x 595\.27\d* pts/.test(sheet));
  const sides=execFileSync('pdftotext',['-raw',file('leaflet.pdf'),'-'],{encoding:'utf8'}).trim().split('\f');
  // A wrapped opus number can also start a line. Compare all entries to the verified A5 sample.
  const recital=execFileSync('pdftotext',['-raw',file('editor.pdf'),'-'],{encoding:'utf8'})
    .split('\f').slice(1).join('').replace(/\s/g,'').replace(/ConcertProgram\d+\/05|Program[12]부/g,'');
  const pieces=sides[1].replace(/\s/g,'').replace(/Program[12]부|Intermission인터미션·15분2부/g,'');
  check('cover, 29 pieces and pause',sides[0].includes('봄을 연주하다') && pieces===recital &&
    /조이솔[\s\S]*인터미션[\s\S]*15분[\s\S]*서연우/.test(sides[1]));
  await fold.close();
  const half=await open(browser);
  await half.goto(site('program/'));
  await half.locator('.half-example').click();
  await ready(half);
  await shot(half,'half-outside');
  await click(half,'2면 순서 1');
  await ready(half,2);
  check('B4 first half',await half.locator('.row-open').count()===14);
  await half.locator('.guide-toggle input').check();
  await shot(half,'half-inside');
  await download(half,()=>click(half,'PDF 다운로드'),'b4half.pdf');
  const spread=execFileSync('pdfinfo',[file('b4half.pdf')],{encoding:'utf8'});
  const [,bw,bh]=spread.match(/Page size:\s+([\d.]+) x ([\d.]+) pts/);
  check('B4 duplex',/Pages:\s+2\b/.test(spread)&&Math.abs(+bw*25.4/72-364)<0.01&&Math.abs(+bh*25.4/72-257)<0.01);
  const inside=execFileSync('pdftotext',['-raw',file('b4half.pdf'),'-'],{encoding:'utf8'}).split('\f')[1].replace(/\s/g,'');
  check('B4 29 pieces and break',inside.replace(/Program[12]부|Intermission인터미션·15분/g,'')===recital&&inside.includes('15분Program2부'));
  await click(half,'3면 순서 2 편집');
  check('B4 second half',await half.locator('.row-open').count()===15);
  await half.getByLabel('첫 곡',{exact:true}).selectOption('13');
  await ready(half,2);
  check('manual first song',await half.locator('.row-open').count()===16);
  await click(half,'자동 배치로 복원');
  await ready(half,2);
  check('restore balance',await half.locator('.row-open').count()===15);
  await half.close();
}
async function mobile(browser){
  const page=await open(browser,true);
  await page.goto(site(''));
  await click(page,'메뉴 열기');
  await page.locator('.service-menu summary').click();
  await page.waitForFunction(()=>[...document.querySelectorAll('.service-dropdown img')].every(i=>i.complete && i.naturalWidth>0));
  await shot(page,'mobile-menu');
  await page.locator('.service-dropdown a[href$="/program/"]').click();
  await page.waitForURL(site('program/'));
  await page.locator('.recital-page').evaluate(i=>i.decode());
  await shot(page,'mobile');
  await fits(page,'mobile program');
  await page.locator('.program-actions .outline').click();
  await click(page,'미리보기');
  await ready(page);
  await click(page,'다음 쪽');
  await ready(page,2);
  await fits(page,'mobile editor');
  await shot(page,'mobile-editor');
  check('mobile preview no analytics',await page.evaluate(()=>!window.gtag));
  await click(page,'편집');
  await click(page,'3단 리플렛');
  await click(page,'미리보기');
  await ready(page,2);
  await fits(page,'mobile three-panel program');
  await click(page,'가운데');
  await ready(page,2);
  const cropped=await page.locator('canvas.paper').boundingBox();
  check('middle panel 100 mm',Math.abs(cropped.width/cropped.height-100/210)<0.002);
  await shot(page,'mobile-leaflet-panel');
  await click(page,'이전 쪽');
  await ready(page);
  await shot(page,'mobile-leaflet');
  await page.close();
}
for (const [engine,run] of [[chromium,desktop],[webkit,mobile]]){
  const browser=await engine.launch();
  report[engine.name()]=browser.version();
  try { await run(browser); }
  finally {
    await browser.close();
    fs.writeFileSync(file('web-check.json'),JSON.stringify(report,null,2)+'\n');
    if (issues.length) console.error(issues.slice(0,6));
  }
}
assert.deepEqual(issues,[]);
console.log(base.href,report.checks.length+' program checks passed in Chromium and mobile WebKit');
