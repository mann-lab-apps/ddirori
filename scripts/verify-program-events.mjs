// Exercise the real tag in the browser. All measurement endpoints are intercepted.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {setTimeout as wait} from 'node:timers/promises';
import fs from 'node:fs';
import path from 'node:path';

const {chromium,webkit}=createRequire(import.meta.url)(process.env.DDIRORI_PLAYWRIGHT ?? 'playwright');
const origin='https://ddirori.com';
const base=process.env.DDIRORI_LANDING_URL ?? 'http://127.0.0.1:8110/';
const out=process.env.DDIRORI_LANDING_EVIDENCE ?? 'out/program-events';
fs.mkdirSync(out,{recursive:true});
const prefix=origin+'/program/';
const report={base,engines:[]};
const privateMarker='QA_PRIVATE_291';
const log=name=>console.log(name);
for (const engine of [chromium,webkit]) {
 const browser=await engine.launch();
 const isMobile=engine===webkit;
 const context=await browser.newContext({serviceWorkers:'block',locale:'ko-KR',
   viewport:isMobile?{width:390,height:844}:{width:1440,height:900},isMobile,hasTouch:isMobile});
 const page=await context.newPage();
 const results={engine:engine.name(),version:browser.version(),events:[],errors:[]};
 const events=results.events;
 let tags=0;
 let copied;
 let target;
 const save=()=>fs.writeFileSync(path.join(out,engine.name()+'.json'),JSON.stringify(results,null,2)+'\n');
 const shot=async name=>{
   await page.evaluate(()=>document.fonts.ready);
   await page.screenshot({path:path.join(out,engine.name()+'-'+name+'.png'),animations:'disabled',fullPage:true});
 };
 page.on('pageerror',e=>results.errors.push(e.name));
 page.on('console',msg=>{if(msg.type()==='error' && /content security policy|violates/i.test(msg.text()))results.errors.push('CSP '+msg.text().split('?')[0].slice(0,110))});
 await context.route('**/*',async route=>{
   const request=route.request(),url=new URL(request.url());
   if(url.origin===origin){
     if(!['GET','HEAD'].includes(request.method())) {results.errors.push('write request');return route.abort();}
     if(url.pathname==='/program-events.js') await wait(700); // Cached app bundle, slower listener.
     if(base===origin+'/') return route.continue();
     const response=await route.fetch({url:new URL(url.pathname.slice(1),base).href});
     return route.fulfill({response});
   }
   if([request.url(),request.postData(),JSON.stringify(request.headers())].some(value=>value?.includes(privateMarker))){
     results.errors.push('unexpected private marker'); return route.abort();
   }
   if(url.origin==='https://www.googletagmanager.com' && url.pathname==='/gtag/js'){
     tags++;
     target=url.searchParams.get('id');
     return route.continue();
   }
   if(url.pathname.endsWith('/collect')){
     for(const line of (request.postData()||'').split('\n')){
       const row=new URLSearchParams(url.search);
       for(const [k,v] of new URLSearchParams(line)) row.set(k,v);
       if(!row.get('en'))continue;
       const name=row.get('en');
       if (row.get('tid')!==target) results.errors.push('target');
       if (!['/program/','/program/excel/','/program/editor/'].some(p=>row.get('dl')===origin+p)) results.errors.push('unexpected location');
       if (row.get('dr') || row.has('ep.file_name') || row.has('ep.link_url')) results.errors.push('unexpected referral or file');
       events.push({name,path:new URL(row.get('dl')).pathname});
     }
     return route.fulfill({status:204});
   }
   return route.abort();
 });
 const go=route=>page.goto(prefix+route);
 const click=name=>page.getByRole('button',{name,exact:true}).click();
 const until=async name=>{
   for(let i=0;i<55;i++){
     if(events.some(e=>e.name===name))return;
     await wait(200);
   }
   throw Error('Missing '+name+' '+JSON.stringify(results));
 };
 try {
   await go('?qa=1');
   await go('editor/');
   await page.locator('.welcome').waitFor();
   assert.equal(tags,0);
   await go('?qa=0&utm_source=chatgpt.com');
   await click('다음 쪽');
   await until('program_turn');
   await until('program_via_ai');
   await until('program_view');
   await page.locator('[data-program-event="guide_link"]').click();
   await page.waitForURL(prefix+'excel/');
   await until('program_guide');
   await shot('guide');
   await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async x=>window.copyResult=x}}));
   await page.locator('[data-copy-table]').click();
   copied=await page.evaluate(()=>window.copyResult);
   assert.equal(copied.trim().split('\n').length,4);
   await until('program_copy_table');
   await go('editor/');
   await until('program_editor');
   assert(await page.evaluate(()=>!window.gtag && !window.dataLayer));
   await click('표 붙여넣기');
   await page.getByLabel('복사한 표').fill(copied.replace('한지우',privateMarker));
   await click('열 확인');
   await click('가져오기 (3개)');
   const download=async()=>{await Promise.all([page.waitForEvent('download'),click('PDF 다운로드')]);};
   await download();
   await click('1번 아래로');
   await download();
   await until('program_reexport');
   const count=name=>events.filter(e=>e.name===name).length;
   for(const name of ['editor','view','guide','ready','paste','reorder','reexport','copy_table'])assert.equal(count('program_'+name),1,name);
   assert.equal(count('program_download'),2);
   assert.equal(count('page_view'),3);
   if(!isMobile){
     await page.goto('about:blank');
     await go('editor/#sample');
     await download();
     await until('program_demo_download');
     await until('program_demo');
     assert.equal(count('program_editor'),2);
     assert.equal(count('program_demo'),1);
     assert.equal(count('program_download'),2);
     await go('editor/');
     await page.locator('input[type=file]').setInputFiles({name:privateMarker+'.xlsx',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:fs.readFileSync('src/program/sample/recital.xlsx')});
     await click('가져오기 (29개)');
     await until('program_xlsx');
     await page.goto(origin+'/privacy/?qa=1#program');
     await click('프로그램 사용 통계 끄기');
     assert.equal(await page.evaluate(()=>localStorage.getItem('ddirori-program-optout')),'1');
     const before=tags;
     await page.goto('about:blank');
     await go('editor/?qa=0#sample');
     await download();
     assert.equal(tags,before);
   }
   assert.equal(count('scroll'),0);
   assert.deepEqual(results.errors,[]);
   log(engine.name()+' verified '+events.length+' intercepted GA4 events');
   report.engines.push(results);
 } finally {
   await browser.close();
   save();
 }
}
fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify(report,null,2)+'\n');
