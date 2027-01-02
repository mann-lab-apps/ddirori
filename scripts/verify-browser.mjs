import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium,devices}=require(process.env.DDIRORI_PLAYWRIGHT??'playwright');
const base=process.env.DDIRORI_LANDING_URL??'http://127.0.0.1:8110/';
const out=path.resolve(process.env.DDIRORI_LANDING_EVIDENCE??'out/ddirori-landing-review');
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true,...(process.env.DDIRORI_BROWSER?{executablePath:process.env.DDIRORI_BROWSER}:{})});
const scoreGuidePath='score/guides/ipad-pdf/';
const guideSampleLabel='연습용 나비야 PDF 받기';
const chordsPath='score/guides/piano-chords/';
const chordPdfLabel='다장조 A4 코드표 PDF 받기';
const notesPath='score/guides/piano-notes/';
const keyboardPdfLabel='A4 건반표 PDF 받기';
const keyboardPdfFile='piano-keyboard-notes-a4.pdf';
const bassPath='score/guides/bass-clef/';
const signaturesPath='score/guides/key-signatures/';
const scaleComparisonPath='score/guides/major-minor-scales/';
const pianoFingeringPath='score/guides/piano-scale-fingering/';
const noteLengthPath='score/guides/note-length/';
const dottedNotesPath='score/guides/dotted-notes/';
const pickupPath='score/guides/pickup-measure/';
const tripletsPath='score/guides/triplets/';
const compoundMeterPath='score/guides/compound-meter/';
const timeSignaturesPath='score/guides/time-signatures/';
const restsPath='score/guides/rests/';
const dynamicsPath='score/guides/dynamics/';
const articulationPath='score/guides/articulation/';
const trillPath='score/guides/trill/';
const tiesAndSlursPath='score/guides/ties-and-slurs/';
const repeatPath='score/guides/repeat-signs/';
const jumpPath='score/guides/jump-signs/';
const pedalPath='score/guides/piano-pedal/';
const guitarPath='score/guides/guitar-tuning/';
const guitarChordsPath='score/guides/guitar-chords/';
const guitarTabPath='score/guides/guitar-tab/';
const violinPath='score/guides/violin-tuning/';
const ukulelePath='score/guides/ukulele-tuning/';
const ukuleleChordsPath='score/guides/ukulele-chords/';
const violinFingeringPath='score/guides/violin-fingering/';
const recorderFingeringPath='score/guides/recorder-fingering/';
const bpmPath='score/guides/bpm/';
const catalogPath='score/sheet-music/';
const staffPaperPath='score/sheet-music/staff-paper/';
const staffPaperLabel='A4 오선지 PDF 받기';
const grandStaffLabel='피아노 큰보표 PDF 받기';
const grandStaffFile='grand-staff-paper-a4.pdf';
const carolPath='score/sheet-music/christmas-carols/';
const carolBundleFile='christmas-carols-piano-collection.pdf';
const carolBundleLabel='캐럴 5곡 PDF 한 번에 받기';
const joyPath='score/sheet-music/joy-to-the-world/';
const odePath='score/sheet-music/ode-to-joy/';
const holyNightPath='score/sheet-music/o-holy-night/';
const amazingGracePath='score/sheet-music/amazing-grace/';
const salutDamourPath='score/sheet-music/salut-damour/';
const auldLangSynePath='score/sheet-music/auld-lang-syne/';
const angelsPath='score/sheet-music/angels-we-have-heard-on-high/';
const metronomePath='score/tools/metronome/';
const sheetPath='score/sheet-music/bach-bwv-846/';
const hometownPath='score/sheet-music/gohyangui-bom/';
const jinglePath='score/sheet-music/jingle-bells/';
const silentNightPath='score/sheet-music/silent-night/';
const nabiyaPath='score/sheet-music/nabiya/';
const arirangPath='score/sheet-music/arirang/';
const twinklePath='score/sheet-music/twinkle-twinkle/';
const elisePath='score/sheet-music/fur-elise/';
const chopsticksPath='score/sheet-music/chopsticks/';
const canonPath='score/sheet-music/canon-in-d/';
const birthdayPath='score/sheet-music/happy-birthday/';
const sheetMusic=JSON.parse(fs.readFileSync(new URL('../src/score-sheets.json',import.meta.url),'utf8'));
const pages=['index','program','program-excel','studio','score','score-ipad-pdf','score-piano-chords','score-piano-notes','score-bass-clef','score-key-signatures','score-major-minor-scales','score-piano-scale-fingering','score-note-length','score-dotted-notes','score-pickup-measure','score-triplets','score-compound-meter','score-time-signatures','score-rests','score-dynamics','score-articulation','score-trill','score-ties-and-slurs','score-repeat-signs','score-jump-signs','score-piano-pedal','score-guitar-tuning','score-guitar-chords','score-guitar-tab','score-violin-tuning','score-ukulele-tuning','score-ukulele-chords','score-violin-fingering','score-recorder-fingering','score-bpm','score-metronome','score-catalog','score-staff-paper','score-christmas-carols','score-bach-prelude',...Object.keys(sheetMusic),'play','support','privacy'];
const studioManifest=await fetch(new URL('download-manifest.json',base)).then(response=>response.json());
const studioDownloads=Object.fromEntries(studioManifest.downloads.map(item=>[item.id,item]));
const expectedMeasurementId=process.env.GA4_MEASUREMENT_ID??'G-DDIRORIQA';
const result={scope:'Presentation and download routing; not installer execution or native app QA',at:new Date().toISOString(),layouts:[],checks:[],errors:[]};
function check(name,condition){assert(condition,name);result.checks.push(name);}
try{
 const context=await browser.newContext({permissions:['clipboard-read','clipboard-write']});
 const page=await context.newPage();
 page.on('pageerror',e=>result.errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))result.errors.push(`${r.status()} ${r.url()}`);});
 for(const name of pages)for(const width of [320,390,768,1440]){
  await page.setViewportSize({width,height:1000});
  const route = sheetMusic[name]?`score/sheet-music/${sheetMusic[name].slug}/`:
    {'program-excel':'program/excel/','score-ipad-pdf':scoreGuidePath,'score-piano-chords':chordsPath,'score-piano-notes':notesPath,'score-bass-clef':bassPath,'score-key-signatures':signaturesPath,'score-major-minor-scales':scaleComparisonPath,'score-piano-scale-fingering':pianoFingeringPath,'score-note-length':noteLengthPath,'score-dotted-notes':dottedNotesPath,'score-pickup-measure':pickupPath,'score-triplets':tripletsPath,'score-compound-meter':compoundMeterPath,'score-time-signatures':timeSignaturesPath,'score-rests':restsPath,'score-dynamics':dynamicsPath,'score-articulation':articulationPath,'score-trill':trillPath,'score-ties-and-slurs':tiesAndSlursPath,'score-repeat-signs':repeatPath,'score-jump-signs':jumpPath,'score-piano-pedal':pedalPath,'score-guitar-tuning':guitarPath,'score-guitar-chords':guitarChordsPath,'score-guitar-tab':guitarTabPath,'score-violin-tuning':violinPath,'score-ukulele-tuning':ukulelePath,'score-ukulele-chords':ukuleleChordsPath,'score-violin-fingering':violinFingeringPath,'score-recorder-fingering':recorderFingeringPath,'score-bpm':bpmPath,'score-metronome':metronomePath,'score-catalog':catalogPath,'score-staff-paper':staffPaperPath,'score-christmas-carols':carolPath,'score-bach-prelude':sheetPath}[name] ?? name+'.html';
  await page.goto(new URL(route,base).href);
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>Promise.all([...document.images].map(image=>{image.loading='eager';return image.decode().catch(()=>{});})));
  const id=`${name}-${width}`;
  check(`${id} single heading`,await page.locator('h1').count()===1);
  check(`${id} page fits`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  check(`${id} local images resolve`,await page.locator('img').evaluateAll(images=>images.every(img=>img.complete&&img.naturalWidth>0)));
  check(`${id} unified action`,await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--action').trim()==='#1971C2'));
  check(`${id} only active apps in service menu`,await page.locator('.service-dropdown a').count()===4 && await page.locator('.service-dropdown a[href$="/program/"]').count()===1);
  check(`${id} no deferred-service routes`,await page.locator('a[href*="stage.html"],a[href*="talk.html"],a[href*="practice.html"]').count()===0);
  result.layouts.push(id);
  if([390,1440].includes(width)&&(sheetMusic[name]||['index','studio','score','score-ipad-pdf','score-piano-chords','score-piano-notes','score-bass-clef','score-key-signatures','score-major-minor-scales','score-piano-scale-fingering','score-note-length','score-dotted-notes','score-pickup-measure','score-triplets','score-compound-meter','score-time-signatures','score-rests','score-dynamics','score-articulation','score-trill','score-ties-and-slurs','score-repeat-signs','score-jump-signs','score-piano-pedal','score-guitar-tuning','score-guitar-chords','score-guitar-tab','score-violin-tuning','score-ukulele-tuning','score-ukulele-chords','score-violin-fingering','score-recorder-fingering','score-bpm','score-metronome','score-catalog','score-staff-paper','score-christmas-carols','score-bach-prelude','play'].includes(name)))await page.screenshot({path:path.join(out,id+'.png'),fullPage:true});
 }
 await page.setViewportSize({width:390,height:844});await page.goto(base);
 const homeScores=page.locator('.hero-score-action').getByRole('link',{name:'무료 피아노 악보 모아보기'});
 await homeScores.click();
 await page.waitForURL(new URL(catalogPath,base).href);
 check('Home opens the free sheet catalog without tracking parameters',new URL(page.url()).search==='');
 await page.goto(base);
 const menu=page.locator('.mobile-toggle');await menu.click();
 check('mobile menu expanded',await menu.getAttribute('aria-expanded')==='true');
 await page.getByText('서비스',{exact:true}).first().click();
 await page.locator('.service-dropdown').getByRole('link',{name:/띠로리 스코어/}).click();
 check('service menu navigates to Score',new URL(page.url()).pathname.endsWith('/score/'));
 await page.getByRole('button',{name:'메뉴 열기'}).click();await page.keyboard.press('Escape');
 check('escape closes menu and returns focus',await page.getByRole('button',{name:'메뉴 열기'}).evaluate(n=>document.activeElement===n&&n.getAttribute('aria-expanded')==='false'));
 await page.goto(new URL('studio.html#download',base).href);
 await page.getByRole('button',{name:'Windows',exact:true}).click();
 check('Windows file uses manifest',/windows-x64-setup\.exe$/.test(await page.locator('[data-download-link]').getAttribute('href')));
 check('unsigned warning visible',(await page.locator('[data-signing]').textContent()).includes('미서명'));
 await page.getByRole('button',{name:'Linux',exact:true}).click();
 check('Linux development artifact matches the published manifest',/linux-x86_64\.AppImage$/.test(await page.locator('[data-download-link]').getAttribute('href')));
 check('Linux distribution is described as a prerelease',(await page.locator('[data-signing]').textContent()).includes('프리릴리즈'));
 await page.getByRole('button',{name:'macOS',exact:true}).click();
 check('macOS restores valid link',/mac-universal\.dmg$/.test(await page.locator('[data-download-link]').getAttribute('href')));
 await page.locator('.faq summary').first().click();
 check('native FAQ expands',await page.locator('.faq details').first().getAttribute('open')!==null);
 await page.locator('[data-copy-email]').click();
 await page.waitForFunction(()=>document.querySelector('.copy-status')?.textContent);
 check('contact copy reports success',(await page.locator('.copy-status').textContent()).includes('복사했어요'));
 await page.goto(new URL('play.html',base).href);
 check('Play leads back to Studio',(await page.locator('.next-service a').getAttribute('href')).endsWith('/studio/'));
 const playDownloads=page.getByRole('link',{name:'App Store에서 다운로드',exact:true});
 check('Play offers two visible download links to its Korean App Store listing',
  await playDownloads.count()===2&&await playDownloads.first().isVisible()&&await playDownloads.last().isVisible()&&
  await playDownloads.evaluateAll(links=>links.every(link=>link.href==='https://apps.apple.com/kr/app/id6828809673')));
 await page.getByRole('link',{name:'안드로이드 베타 참여'}).click();
 check('Play beta link opens the recruitment page',new URL(page.url()).pathname.endsWith('/play/beta/'));
 for(const width of [320,390,768,1440]){
  await page.setViewportSize({width,height:1000});
  check(`play-beta-${width} fits the viewport`,await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  check(`play-beta-${width} application is visible`,await page.locator('[data-play-beta-apply]').isVisible());
  if([390,1440].includes(width))await page.screenshot({path:path.join(out,`play-beta-${width}.png`),fullPage:true});
 }
 await page.locator('[data-play-beta-apply]').focus();
 check('Play beta application is keyboard focusable',
  await page.locator('[data-play-beta-apply]').evaluate(link=>document.activeElement===link));
 await page.goto(new URL('score.html#practice-tools',base).href);
 check('practice tools belong to Score',await page.locator('#practice-tools').count()===1 && await page.getByRole('heading',{level:1}).count()===1);
 const storeLinks=page.locator('a[href*="apps.apple.com/"]');
 check('Score install links target the existing app',await storeLinks.count()===3 && await storeLinks.evaluateAll(links=>links.every(link=>new URL(link.href).pathname.endsWith('/id6808164371'))));
 check('Score explains the free iPhone and iPad availability',/iPhone · iPad.*무료/.test(await page.locator('.score-store-note').textContent()));
 check('Score does not claim an unreleased app',!(await page.locator('main').textContent()).includes('공개 준비 중'));
 const scoreImages=page.locator('img[src*="score-public-"]');
 check('Score presents three public reference images',await scoreImages.count()===3);
 await scoreImages.evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
 check('Score screenshot dimensions match the shipped files',await scoreImages.evaluateAll(images=>images.every(image=>image.naturalWidth===Number(image.getAttribute('width'))&&image.naturalHeight===Number(image.getAttribute('height')))));
 const recruitmentLink=page.getByRole('link',{name:'안드로이드 테스트 참여',exact:true});
 await recruitmentLink.focus();
 await page.keyboard.press('Enter');
 await page.waitForURL(url=>url.hash==='#android-test');
 const recruitment=page.getByRole('region',{name:'안드로이드 테스터를 모집합니다.'});
 const applyByEmail=recruitment.getByRole('link',{name:'이메일로 테스트 신청하기'});
 const applicationUrl=new URL(await applyByEmail.getAttribute('href'));
 check('mobile Android recruitment offers a draft and the same visible email address',await applyByEmail.isVisible()&&applicationUrl.protocol==='mailto:'&&(await recruitment.locator('#android-test-email').textContent())===applicationUrl.pathname);
 check('private and local Score previews do not load GA',await page.evaluate(()=>!window.gtag&&!document.querySelector('script[src*="googletagmanager.com"]')));
 await page.getByText('Clef & Staff를 쓰고 있었어요. 어떻게 업데이트하나요?',{exact:true}).click();
 check('Score rename FAQ opens',await page.locator('.faq details').first().getAttribute('open')!==null);
 await page.emulateMedia({reducedMotion:'reduce'});
 check('reduced motion disables smooth scrolling',await page.locator('html').evaluate(n=>getComputedStyle(n).scrollBehavior==='auto'));
 const ipadGuide=page.getByRole('link',{name:'아이패드에서 PDF 악보를 열고 필기하는 방법'});
 await ipadGuide.focus();
 await page.keyboard.press('Enter');
 await page.waitForURL(new URL(scoreGuidePath,base).href);
 check('Score practice guide opens from the keyboard without an internal campaign',new URL(page.url()).search==='');
 check('The iPad guide sample is visible above the fold on mobile',
   await page.getByRole('link',{name:guideSampleLabel,exact:true}).evaluate(link=>{
     const {bottom,height}=link.getBoundingClientRect();
     return bottom<=innerHeight && height>=44 && link.hasAttribute('download');
   }));
 const guideImages=page.locator('.score-guide img');
 await guideImages.evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
 check('Guide renders the two original iPad screenshots',await guideImages.count()===2&&await guideImages.evaluateAll(images=>images.every(image=>image.naturalWidth===900&&image.naturalHeight===1200)));
 check('Guide links to the current Score app',(await page.locator('[data-track-location="guide"]').getAttribute('href'))==='https://apps.apple.com/kr/app/id6808164371');
 await page.getByRole('link',{name:'악보에서 쓰는 연습 도구 보기'}).click();
 await page.waitForURL(new URL('score/#practice-tools',base).href);
 check('Guide leads back to the Score practice tools',await page.locator('#practice-tools').isVisible());
 await page.getByRole('link',{name:'무료 피아노 악보 모아보기'}).click();
 await page.waitForURL(new URL(catalogPath,base).href);
 const catalogScores=page.locator('.score-catalog-item');
 check('All published scores have distinct sheet and PDF links',
   await catalogScores.count()===Object.keys(sheetMusic).length+1 &&
   await catalogScores.evaluateAll(rows=>rows.every(row=>
     row.querySelector('.score-catalog-score') && row.querySelector('a.score-catalog-download[download]'))));
 const noteLinks=page.locator('.score-catalog-notes');
 check('Only scores with a practice section get a separate catalog note link',
   await noteLinks.count()===Object.values(sheetMusic).filter(sheet=>sheet.showPracticeNotes).length &&
   await noteLinks.evaluateAll(links=>links.every(link=>link.getBoundingClientRect().height>=44)) &&
   await page.getByRole('link',{name:'바흐 평균율 1권 1번 전주곡 계이름 보기',exact:true}).count()===0);
 check('The first download is visible on mobile and all PDF targets are at least 44 px high',
   await page.getByRole('link',{name:'초보 연습곡 3곡 PDF 받기'}).evaluate(link=>link.getBoundingClientRect().bottom<=innerHeight) &&
   await page.locator('main a[download]').evaluateAll(links=>links.every(link=>link.getBoundingClientRect().height>=44)));
 await page.getByRole('link',{name:/젓가락 행진곡 다장조/}).click();
 await page.waitForURL(new URL(chopsticksPath,base).href);
 await page.locator('.studio-sheet-view[data-viewer-ready]').waitFor();
 const chopsticksLabels=await page.frameLocator('.studio-sheet-frame').locator('.notation-lyric').allTextContents();
 check('Chopsticks opens in the Studio viewer with correct opening dyads and Korean labels',
   chopsticksLabels.length===47 && chopsticksLabels.slice(0,6).every(label=>label==='파·솔') &&
   chopsticksLabels.at(-1)==='도′·미′');
 await page.goto(new URL(catalogPath,base).href);
 await page.getByRole('link',{name:/파헬벨 캐논 라장조 첫 구절 라장조/}).click();
 await page.waitForURL(new URL(canonPath,base).href);
 await page.locator('.studio-sheet-view[data-viewer-ready]').waitFor();
 const canonLabels=await page.frameLocator('.studio-sheet-frame').locator('.notation-lyric').allTextContents();
 check('Canon opens in the Studio viewer with all 16 right-hand pitches labeled in Korean',
   canonLabels.join(' ') === '파♯′ 미′ 레′ 도♯′ 시 라 시 도♯′ 레′ 도♯′ 시 라 솔 파♯ 솔 미');
 await page.goto(new URL(catalogPath,base).href);
 await page.getByRole('link',{name:'크리스마스 캐럴 악보'}).click();
 await page.waitForURL(new URL(carolPath,base).href);
 check('Carols show all five sheet previews',await page.locator('.score-carol-list img').count()===5);
 check('The four-song PDF action is visible on the opening mobile screen',
   await page.getByRole('link',{name:carolBundleLabel,exact:true}).evaluate(link=>{
     const bounds=link.getBoundingClientRect();
     return bounds.height>=44 && bounds.bottom<=innerHeight && link.hasAttribute('download');
   }));
 await page.getByRole('link',{name:/고요한 밤 거룩한 밤/}).click();
 await page.waitForURL(new URL(catalogPath+'silent-night/',base).href);
 check('Silent Night has its PDF download',await page.getByRole('link',{name:'무료 PDF 받기'}).getAttribute('href')==='/assets/silent-night.pdf');
 await page.goto(new URL(carolPath,base).href);
 await page.getByRole('link',{name:/천사들의 노래가/}).click();
 await page.waitForURL(new URL(angelsPath,base).href);
 await page.locator('.studio-sheet-view[data-viewer-ready]').waitFor();
 const angelsNotes=await page.frameLocator('.studio-sheet-frame').locator('.notation-lyric').allTextContents();
 check('Angels We Have Heard on High opens from Carols with all 53 Korean labels',
   angelsNotes.length===53 && angelsNotes.slice(0,4).join(' ')==='미 미 미 솔' &&
   angelsNotes.slice(28,33).join(' ')==='솔 라 솔 파 미' && angelsNotes.includes('솔↓'));
 await page.goto(new URL(carolPath,base).href);
 await page.getByRole('link',{name:/기쁘다 구주 오셨네/}).click();
 await page.waitForURL(new URL(joyPath,base).href);
 await page.locator('.studio-sheet-view[data-viewer-ready]').waitFor();
 const joyNotes=await page.frameLocator('.studio-sheet-frame').locator('.notation-lyric').allTextContents();
 check('Joy to the World opens from Carols with 57 labels and the descending scale',
   joyNotes.length===57 && joyNotes.slice(0,8).join(' ')==='도′ 시 라 솔 파 미 레 도' && joyNotes.at(-1)==='도');
 await page.goto(new URL(carolPath,base).href);
 await page.getByRole('link',{name:/^오 거룩한 밤/}).click();
 await page.waitForURL(new URL(holyNightPath,base).href);
 await page.locator('.studio-sheet-view[data-viewer-ready]').waitFor();
 const holyNightNotes=await page.frameLocator('.studio-sheet-frame').locator('.notation-lyric').allTextContents();
 const holyNightBars=await page.locator('.score-practice-measures li').allTextContents();
 check('O Holy Night opens the complete verse with Korean note names and the chromatic note',
   holyNightNotes.length===96 && holyNightNotes.slice(0,3).join(' ')==='미 미 솔' &&
   holyNightBars.length===26 && holyNightBars[7].includes('파♯') && holyNightBars[25]==='도′ 쉼');
 await page.goto(new URL(carolPath,base).href);
 await page.locator('.score-carol-list').getByRole('link',{name:/징글벨/}).click();
 await page.waitForURL(new URL(catalogPath+'jingle-bells/',base).href);
 check('Carols open the Jingle Bells PDF and Studio viewer',await page.getByRole('link',{name:'무료 PDF 받기'}).getAttribute('href')==='/assets/jingle-bells.pdf' &&
   await page.locator('.studio-sheet-frame').getAttribute('src')==='/studio-viewer/index.html?score=jingle-bells');
 await page.goto(new URL(catalogPath,base).href);
 await page.locator('.score-catalog-score').filter({hasText:'징글벨'}).focus();
 await page.keyboard.press('Enter');
 await page.waitForURL(new URL(catalogPath+'jingle-bells/',base).href);
 check('Catalog opens Jingle Bells by keyboard without tracking parameters',new URL(page.url()).search==='');
 const viewerFrame=page.frameLocator('.studio-sheet-frame');
 await page.locator('.studio-sheet-view[data-viewer-ready]').waitFor();
 check('The embedded Studio viewer renders actual notation',await viewerFrame.locator('.notation-preview svg .vf-notehead').count()===98);
 check('Studio renders the Korean note names',await viewerFrame.locator('.notation-lyric').count()===97);
 await viewerFrame.getByRole('button',{name:'원본 크기'}).click();
 check('The embedded score can return to fit width',await viewerFrame.getByRole('button',{name:'폭 맞춤'}).isVisible());
 await page.goto(new URL(catalogPath,base).href);
 await page.locator(`[aria-labelledby="one-hand"] .score-catalog-score[href="/${twinklePath}"]`).click();
 await page.waitForURL(new URL(twinklePath,base).href);
 await page.locator('.studio-sheet-view[data-viewer-ready]').waitFor();
 check('Twinkle Twinkle renders all 42 notes and Korean labels in the Studio viewer',
   await viewerFrame.locator('.notation-preview svg .vf-notehead').count()===42 &&
   await viewerFrame.locator('.notation-lyric').count()===42);
 await page.goto(new URL(catalogPath,base).href);
 await page.locator('[aria-labelledby="classical"] .score-catalog-score').filter({hasText:'엘리제를 위하여 첫 구절'}).click();
 await page.waitForURL(new URL(elisePath,base).href);
 await page.locator('.studio-sheet-view[data-viewer-ready]').waitFor();
 check('Für Elise renders all 40 rhythmic marks and 35 note labels',
   await viewerFrame.locator('.notation-preview svg .vf-notehead').count()===40 &&
   await viewerFrame.locator('.notation-lyric').count()===35);
 check('Für Elise labels the first sharp and the final A',
   (await viewerFrame.locator('.notation-lyric').allTextContents())[1]==='레♯′' &&
   (await viewerFrame.locator('.notation-lyric').last().textContent())==='라');
 await page.goto(new URL(catalogPath,base).href);
 const [birthdayPdf]=await Promise.all([
   page.waitForEvent('download'), page.getByRole('link',{name:'생일 축하합니다 PDF 받기'}).click()
 ]);
 check('The catalog downloads the birthday practice PDF directly',
   birthdayPdf.suggestedFilename()==='happy-birthday.pdf' && await birthdayPdf.failure()===null);
 await page.locator('.score-catalog-score').filter({hasText:'환희의 송가'}).click();
 await page.waitForURL(new URL(odePath,base).href);
 await page.frameLocator('.studio-sheet-frame').locator('.vf-notehead').first().waitFor();
 const odeViewerNotes=await page.frameLocator('.studio-sheet-frame').locator('.notation-lyric').allTextContents();
 check('Ode to Joy opens with 56 Korean note attacks in the Studio viewer',
   odeViewerNotes.length===56 && odeViewerNotes.slice(0,3).join(' ')==='미 파 솔' &&
   odeViewerNotes.includes('솔↓') && odeViewerNotes.slice(-3).join(' ')==='레 도 도');
 await page.goto(new URL(catalogPath,base).href);
 await page.locator('.score-catalog-score').filter({hasText:'어메이징 그레이스'}).click();
 await page.waitForURL(new URL(amazingGracePath,base).href);
 await viewerFrame.locator('.vf-notehead').first().waitFor();
 const amazingGraceNotes=await viewerFrame.locator('.notation-lyric').allTextContents();
 check('Amazing Grace renders 36 Korean note labels and starts on G',
   amazingGraceNotes.length===36 && amazingGraceNotes.slice(0,4).join(' ')==='솔 도′ 미′ 도′' &&
   amazingGraceNotes.at(-1)==='도′');
 check('Amazing Grace carries the 15 measures into the text practice notes',
   await page.locator('.score-practice-measures li').count()===15 &&
   await page.locator('.score-practice-measures li').first().textContent()==='쉼 솔');
 await page.goto(new URL(catalogPath,base).href);
 await page.locator('[aria-labelledby="classical"] .score-catalog-score').filter({hasText:'사랑의 인사'}).click();
 await page.waitForURL(new URL(salutDamourPath,base).href);
 await viewerFrame.locator('.vf-notehead').first().waitFor();
 const salutDamourNotes=await viewerFrame.locator('.notation-lyric').allTextContents();
 check("Salut d'Amour renders the 40 attacks and two transposed sharps",
   salutDamourNotes.length===40 && salutDamourNotes.slice(0,3).join(' ')==='미′ 솔 미′' &&
   salutDamourNotes.includes('솔♯') && salutDamourNotes.includes('레♯′') && salutDamourNotes.at(-1)==='도′');
 check("Salut d'Amour keeps the held final note in the text practice notes",
   await page.locator('.score-practice-measures li').count()===16 &&
   await page.locator('.score-practice-measures li').last().textContent()==='앞 음 유지');
 await page.goto(new URL(catalogPath,base).href);
 await page.locator('.score-catalog-score').filter({hasText:'올드 랭 사인'}).click();
 await page.waitForURL(new URL(auldLangSynePath,base).href);
 await viewerFrame.locator('.vf-notehead').first().waitFor();
 const auldLangSyneNotes=await viewerFrame.locator('.notation-lyric').allTextContents();
 check('Auld Lang Syne renders all 56 attacks including the highest C',
   auldLangSyneNotes.length===56 && auldLangSyneNotes.slice(0,3).join(' ')==='솔 도′ 도′' &&
   auldLangSyneNotes.includes('도″') && auldLangSyneNotes.at(-1)==='도′');
 const auldLangSyneRows=await page.locator('.score-practice-measures li').allTextContents();
 check('Auld Lang Syne includes the pickup note before each section in the practice notes',
   auldLangSyneRows.length===18 && auldLangSyneRows[0]==='솔' && auldLangSyneRows[9]==='라′');
 await page.goto(new URL(catalogPath,base).href);
 await page.locator('.score-catalog-score').filter({hasText:'생일 축하합니다'}).click();
 await page.waitForURL(new URL(birthdayPath,base).href);
 await page.locator('.studio-sheet-view[data-viewer-ready]').waitFor();
 const birthdayNotes=await viewerFrame.locator('.notation-lyric').allTextContents();
 check('The birthday score shows all 25 labels and the octave shift',
   birthdayNotes.length===25 && birthdayNotes.slice(0,4).join(' ')==='솔 솔 라 솔' &&
   birthdayNotes.slice(14,17).join(' ')==='솔′ 미′ 도′' && birthdayNotes.at(-1)==='도′');
 await page.addInitScript(()=>{
   window.scheduledClicks=[];
   const makeOscillator=AudioContext.prototype.createOscillator;
   AudioContext.prototype.createOscillator=function(){
     const tone=makeOscillator.call(this);
     const start=tone.start.bind(tone);
     tone.start=at=>{window.scheduledClicks.push({at,frequency:tone.frequency.value});start(at);};
     return tone;
   };
 });
 await page.goto(new URL(catalogPath,base).href);
 await page.getByRole('link',{name:'메트로놈으로 박자 맞추기'}).click();
 await page.waitForURL(new URL(metronomePath,base).href);
 await page.locator('#metronome-meter').selectOption('3');
 const bpm=page.locator('#metronome-bpm');
 await bpm.fill('180');
 await bpm.press('Tab');
 check('Metronome syncs numeric BPM and beat count',await page.locator('#metronome-range').inputValue()==='180' &&
   await page.locator('[data-metronome-pulse] span').count()===3);
 await page.getByRole('button',{name:'시작',exact:true}).click();
 await page.waitForFunction(()=>window.scheduledClicks.length>=4);
 check('Metronome schedules 180 BPM and accents the first beat in each group of three',await page.evaluate(()=>{
   const [first,second,third,fourth]=window.scheduledClicks;
   return first.frequency>second.frequency && second.frequency===third.frequency && first.frequency===fourth.frequency &&
     Math.abs(second.at-first.at-1/3)<0.001;
 }));
 await page.getByRole('button',{name:'정지',exact:true}).click();
 const scheduledCount=await page.evaluate(()=>window.scheduledClicks.length);
 await page.waitForTimeout(380);
 check('Stopping the metronome clears its clock and indicator',await page.evaluate(()=>window.scheduledClicks.length)===scheduledCount &&
   await page.locator('[data-metronome-pulse] [data-active]').count()===0);
 await page.evaluate(async ()=>{
   const tap=document.querySelector('[data-metronome-tap]');
   tap.click();
   await new Promise(resolve=>setTimeout(resolve,500));
   tap.click();
 });
 const tapped=Number(await bpm.inputValue());
 check('Tapping sets a tempo near 120 BPM',tapped>=100&&tapped<=130);
 const guide=page.getByRole('link',{name:'MusicXML 예제',exact:true});
 await page.goto(new URL('studio/',base).href);
 await guide.click();
 await page.waitForURL(url=>url.hash==='#musicxml');
 await page.getByRole('link',{name:'Studio 설치 파일 보기'}).click();
 await page.waitForURL(url=>url.hash==='#download');
 check('MusicXML guide reaches the installer section on the same domain',await page.locator('#studio-platform-downloads a').count()===3);
 // Failed manifests retain verified static links; unsafe runtime URLs stay unavailable.
 const broken=await browser.newPage();
 await broken.route('**/download-manifest.json',route=>route.fulfill({status:503,body:'unavailable'}));
 await broken.goto(new URL('studio.html',base).href);
 await broken.waitForFunction(()=>document.querySelector('[data-download-status]')?.textContent.includes('불러오지 못했어요'));
 check('manifest failure offers the static installer list',await broken.locator('[data-download-link]').getAttribute('href')==='#studio-platform-downloads');
 check('manifest failure retains the checked installer URLs',await broken.locator('#studio-platform-downloads a').evaluateAll(links=>links.map(link=>link.href)).then(urls=>studioManifest.downloads.every(item=>urls.includes(item.url))));
 const unsafe=await browser.newPage();
 await unsafe.route('**/download-manifest.json',route=>route.fulfill({json:{version:studioManifest.version,releasePublished:true,downloads:[{id:'macos',platform:'macOS',available:true,url:'javascript:alert(1)'}]}}));
 await unsafe.goto(new URL('studio.html',base).href);
 await unsafe.getByRole('button',{name:'macOS',exact:true}).click();
 check('unsafe installer URL blocked',await unsafe.locator('[data-download-link]').isDisabled());
 // Keep fragment scrolling from competing with Playwright's click on the guide link.
 const noJs=await browser.newPage({javaScriptEnabled:false,reducedMotion:'reduce'});
 await noJs.goto(new URL('studio.html',base).href);
 check('without JavaScript all three installers are reachable',await noJs.locator('#studio-platform-downloads a').evaluateAll(links=>links.map(link=>link.href)).then(urls=>studioManifest.downloads.every(item=>urls.includes(item.url))));
 check('no-JS visitors can access all service links',await noJs.locator('.footer-links').getByRole('link',{name:/^띠로리 (스튜디오|스코어|플레이)$/}).count()===3);
 await noJs.goto(new URL('score.html#android-test',base).href);
 check('Android applicants can read the address without a mail handler or JavaScript',await noJs.locator('#android-test-email').isVisible());
 await noJs.getByRole('link',{name:'아이패드에서 PDF 악보를 열고 필기하는 방법'}).click();
 await noJs.waitForURL(new URL(scoreGuidePath,base).href);
 check('Guide directions and install link work without JavaScript',await noJs.locator('#import-pdf').isVisible()&&await noJs.locator('#annotate-pdf').isVisible()&&await noJs.locator('[data-track-location="guide"]').isVisible());
 // Give each download its own context so Chromium's repeated-download limit cannot block an unrelated score.
 for(const {slug,title,width,height} of Object.values(sheetMusic)){
   const sheetPage=await browser.newPage({javaScriptEnabled:false,reducedMotion:'reduce',acceptDownloads:true});
   try {
     await sheetPage.goto(new URL('score/',base).href);
     await sheetPage.getByRole('link',{name:title+' 쉬운 피아노 악보'}).click();
     await sheetPage.waitForURL(new URL(`score/sheet-music/${slug}/`,base).href);
     const pdfLink = sheetPage.getByRole('link',{name:'무료 PDF 받기'});
     const notation = sheetPage.locator('.score-reader-notation img');
     check(`${slug} opens before the PDF action without JavaScript`,await notation.evaluate((image,size)=>
       image.naturalWidth===size.width && image.naturalHeight===size.height &&
       image.getBoundingClientRect().top < Math.min(innerHeight, document.querySelector('a[download]').getBoundingClientRect().top),
     {width,height}));
     const [pdfDownload] = await Promise.all([sheetPage.waitForEvent('download'),pdfLink.click()]);
     check(`${slug} downloads without JavaScript`,pdfDownload.suggestedFilename()===slug+'.pdf' && (await pdfDownload.failure())===null);
   } finally {
     await sheetPage.close();
   }
 }
 const lastSheet=Object.values(sheetMusic).at(-1);
 await noJs.goto(new URL('score/sheet-music/'+lastSheet.slug+'/',base).href);
 await noJs.getByRole('link',{name:'아이패드에서 PDF 가져오는 법'}).click();
 await noJs.waitForURL(new URL(scoreGuidePath+'#import-pdf',base).href);
 // Validate keyboard downloads in a context with its own download history.
 const keyboardDownloads=await browser.newPage({javaScriptEnabled:false,reducedMotion:'reduce',acceptDownloads:true});
 await keyboardDownloads.goto(new URL(catalogPath,base).href);
 await keyboardDownloads.bringToFront();
 const bachPdf=keyboardDownloads.getByRole('link',{name:'바흐 평균율 1권 1번 전주곡 PDF 받기'});
 const [catalogPdf]=await Promise.all([keyboardDownloads.waitForEvent('download'),bachPdf.press('Enter')]);
 check('The catalog downloads the existing Bach PDF by keyboard without JavaScript',
   catalogPdf.suggestedFilename()==='bach-bwv-846-prelude.pdf' &&
   await catalogPdf.failure()===null && new URL(keyboardDownloads.url()).pathname.endsWith('/'+catalogPath));
 await keyboardDownloads.getByRole('link',{name:'징글벨 후렴 계이름 보기',exact:true}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(jinglePath+'#score-practice',base).href);
 check('Catalog keyboard shortcut opens the existing Jingle Bells refrain without JavaScript',
   await keyboardDownloads.locator('.score-practice-measures[start="17"] li').first().textContent()==='미 미 미');
 await keyboardDownloads.goto(new URL(carolPath,base).href);
 const bundleLink=keyboardDownloads.getByRole('link',{name:carolBundleLabel,exact:true});
 const [bundleWithoutJs]=await Promise.all([keyboardDownloads.waitForEvent('download'),bundleLink.press('Enter')]);
 check('The carol collection downloads by keyboard without JavaScript',
   bundleWithoutJs.suggestedFilename()===carolBundleFile && await bundleWithoutJs.failure()===null);
 await keyboardDownloads.goto(new URL(scoreGuidePath,base).href);
 const sampleLink=keyboardDownloads.getByRole('link',{name:guideSampleLabel,exact:true});
 const [guideSample]=await Promise.all([keyboardDownloads.waitForEvent('download'),sampleLink.press('Enter')]);
 check('The iPad guide downloads the Nabiya PDF by keyboard without JavaScript',
   guideSample.suggestedFilename()==='nabiya.pdf' && await guideSample.failure()===null);
 await keyboardDownloads.goto(new URL(hometownPath,base).href);
 await keyboardDownloads.getByRole('link',{name:'계이름 16마디 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(hometownPath+'#score-practice',base).href);
 const hometownNotes=keyboardDownloads.locator('.score-practice-measures li');
 check('Hometown Spring shows 16 measures from the keyboard without JavaScript',
   await hometownNotes.count()===16 && await hometownNotes.first().textContent()==='솔 솔 미 파 솔' &&
     await hometownNotes.last().textContent()==='도 쉼' &&
     await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(jinglePath,base).href);
 await keyboardDownloads.getByRole('link',{name:'후렴 계이름 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(jinglePath+'#score-practice',base).href);
 const chorus=keyboardDownloads.locator('.score-practice-measures[start="17"] li');
 check('Jingle Bells shows its sixteen chorus measures in score order without JavaScript',
   await chorus.count()===16 && await chorus.first().textContent()==='미 미 미' &&
   await chorus.last().textContent()==='도' && await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(nabiyaPath,base).href);
 await keyboardDownloads.getByRole('link',{name:'계이름 16마디 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(nabiyaPath+'#score-practice',base).href);
 const nabiyaNotes=keyboardDownloads.locator('.score-practice-measures li');
 check('Nabiya shows the first notes, eighth-measure rest and last note without JavaScript',
   await nabiyaNotes.count()===16 && await nabiyaNotes.first().textContent()==='솔 미 미' &&
   await nabiyaNotes.nth(7).textContent()==='도 쉼' && await nabiyaNotes.last().textContent()==='도' &&
   await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(twinklePath,base).href);
 await keyboardDownloads.getByRole('link',{name:'계이름 12마디 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(twinklePath+'#score-practice',base).href);
 const twinkleNotes=await keyboardDownloads.locator('.score-practice-measures li').allTextContents();
 check('Twinkle Twinkle shows all twelve measures and the returning first phrase without JavaScript',
   twinkleNotes.length===12 && twinkleNotes[0]==='도 도 솔 솔' &&
   twinkleNotes.slice(0,4).every((text,i)=>text===twinkleNotes[i+8]) &&
   await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(arirangPath,base).href);
 await keyboardDownloads.getByRole('link',{name:'계이름 16마디 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(arirangPath+'#score-practice',base).href);
 const arirangNotes=keyboardDownloads.locator('.score-practice-measures li');
 check('Arirang shows sixteen measures and the higher octave without JavaScript',
   await arirangNotes.count()===16 && await arirangNotes.first().textContent()==='솔 솔 라 솔 라' &&
   await arirangNotes.nth(8).textContent()==='솔′ 솔′ 솔′' && await arirangNotes.last().textContent()==='도' &&
   await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(silentNightPath,base).href);
 await keyboardDownloads.getByRole('link',{name:'계이름 12마디 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(silentNightPath+'#score-practice',base).href);
 const carolNotes=keyboardDownloads.locator('.score-practice-measures li');
 check('Silent Night shows twelve measures, octave marks and the final rest without JavaScript',
   await carolNotes.count()===12 && await carolNotes.first().textContent()==='솔 라 솔 미' &&
   await carolNotes.nth(2).textContent()==='레′ 레′ 시' && await carolNotes.last().textContent()==='도 도 쉼' &&
   await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(birthdayPath,base).href);
 await keyboardDownloads.getByRole('link',{name:'계이름 9마디 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(birthdayPath+'#score-practice',base).href);
 const birthdayPracticeNotes=keyboardDownloads.locator('.score-practice-measures li');
 check('Happy Birthday shows its pickup, higher octave and last note without JavaScript',
   await birthdayPracticeNotes.count()===9 && await birthdayPracticeNotes.first().textContent()==='솔 솔' &&
   await birthdayPracticeNotes.nth(5).textContent()==='솔′ 미′ 도′' && await birthdayPracticeNotes.last().textContent()==='도′' &&
   await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(chopsticksPath,base).href);
 await keyboardDownloads.getByRole('link',{name:'계이름 16마디 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(chopsticksPath+'#score-practice',base).href);
 const chopsticksPracticeNotes=keyboardDownloads.locator('.score-practice-measures li');
 check('Chopsticks shows the note pairs and final rest without JavaScript',
   await chopsticksPracticeNotes.count()===16 && await chopsticksPracticeNotes.first().textContent()==='파·솔 파·솔 파·솔' &&
   await chopsticksPracticeNotes.nth(7).textContent()==='도·도′ 레·시 미·라' &&
   await chopsticksPracticeNotes.last().textContent()==='도 쉼 도′·미′' &&
   await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(joyPath,base).href);
 await keyboardDownloads.getByRole('link',{name:'계이름 19마디 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(joyPath+'#score-practice',base).href);
 const joyPracticeNotes=await keyboardDownloads.locator('.score-practice-measures li').allTextContents();
 check('Joy to the World shows all nineteen measures and its descending melody without JavaScript',
   joyPracticeNotes.length===19 && joyPracticeNotes.slice(0,3).join(' ')==='도′ 시 라 솔 파 미 레' &&
   joyPracticeNotes.at(-1)==='도' && await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(elisePath,base).href);
 await keyboardDownloads.getByRole('link',{name:'계이름 9마디 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(elisePath+'#score-practice',base).href);
 const elisePracticeNotes=await keyboardDownloads.locator('.score-practice-measures li').allTextContents();
 check('Für Elise shows the pickup, changed pitches and rests without JavaScript',
   elisePracticeNotes.length===9 && elisePracticeNotes[0]==='미′ 레♯′' &&
   elisePracticeNotes[1]==='미′ 레♯′ 미′ 시 레′ 도′' && elisePracticeNotes[2]==='라 쉼 도 미 라' &&
   elisePracticeNotes.at(-1)==='라' && await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(angelsPath,base).href);
 await keyboardDownloads.getByRole('link',{name:'계이름 16마디 보기'}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(angelsPath+'#score-practice',base).href);
 const angelsPracticeNotes=await keyboardDownloads.locator('.score-practice-measures li').allTextContents();
 check('Angels practice notes reach the Gloria and sustain the tied final note without JavaScript',
   angelsPracticeNotes.length===16 && angelsPracticeNotes[0]==='미 미 미 솔' &&
   angelsPracticeNotes[8]==='솔 라 솔 파 미' && angelsPracticeNotes[11]==='레 솔↓ 솔↓' &&
   angelsPracticeNotes[14]==='도' && angelsPracticeNotes[15]==='앞 음 유지 쉼' &&
   await keyboardDownloads.getByRole('link',{name:'무료 PDF 받기'}).isVisible());
 await keyboardDownloads.goto(new URL(catalogPath,base).href);
 await keyboardDownloads.getByRole('link',{name:'환희의 송가 계이름 보기',exact:true}).press('Enter');
 await keyboardDownloads.waitForURL(new URL(odePath+'#score-practice',base).href);
 const odeNotes=await keyboardDownloads.locator('.score-practice-measures li').allTextContents();
 check('Ode to Joy displays the original phrasing and tied note from the catalog shortcut',
   odeNotes.length===16 && odeNotes[0]==='미 파 솔' && odeNotes[11]==='도 레 솔↓ 미' &&
   odeNotes[12]==='앞 음 유지 미 파 솔' && odeNotes.at(-1)==='레 도 도');
 await keyboardDownloads.goto(new URL(staffPaperPath,base).href);
 const paperLink=keyboardDownloads.getByRole('link',{name:staffPaperLabel,exact:true});
 const [staffPaper]=await Promise.all([keyboardDownloads.waitForEvent('download'),paperLink.press('Enter')]);
 check('A4 staff paper downloads by keyboard without JavaScript',
   staffPaper.suggestedFilename()==='staff-paper-a4.pdf' && await staffPaper.failure()===null);
 const grandStaffLink=keyboardDownloads.getByRole('link',{name:grandStaffLabel,exact:true});
 const [grandStaff]=await Promise.all([keyboardDownloads.waitForEvent('download'),grandStaffLink.press('Enter')]);
 const paperPreviews=await keyboardDownloads.locator('.score-paper-previews img').evaluateAll(
   images=>images.map(image=>image.getAttribute('src')).sort());
 check('All four staff paper previews and the grand staff download work without JavaScript',
   JSON.stringify(paperPreviews)===JSON.stringify([
     '/assets/grand-staff-paper-a4.png', '/assets/guitar-tab-paper-a4.png',
     '/assets/staff-paper-a4.png', '/assets/wide-staff-paper-a4.png',
   ]) && grandStaff.suggestedFilename()===grandStaffFile && await grandStaff.failure()===null);
 await keyboardDownloads.goto(new URL(notesPath,base).href);
 const keyboardPdfLink=keyboardDownloads.getByRole('link',{name:keyboardPdfLabel,exact:true});
 const [keyboardChart]=await Promise.all([keyboardDownloads.waitForEvent('download'),keyboardPdfLink.press('Enter')]);
 check('The piano keyboard chart downloads by keyboard without JavaScript',
   keyboardChart.suggestedFilename()===keyboardPdfFile && await keyboardChart.failure()===null);
 await keyboardDownloads.goto(new URL(chordsPath,base).href);
 const chordPdfLink=keyboardDownloads.getByRole('link',{name:chordPdfLabel,exact:true});
 const [chordChart]=await Promise.all([keyboardDownloads.waitForEvent('download'),chordPdfLink.press('Enter')]);
 check('The A4 chord chart downloads by keyboard without JavaScript',
   chordChart.suggestedFilename()==='piano-chords-c-major-a4.pdf' && await chordChart.failure()===null);
 await keyboardDownloads.close();
 await noJs.goto(new URL(chordsPath,base).href);
 check('All ten chord diagrams and note names can be read without JavaScript',
   await noJs.locator('.score-chord-card').count()===10 &&
   await noJs.locator('.score-chord-keyboard [data-selected]').count()===32 &&
   await noJs.getByText('시 · 높은 레 · 높은 파',{exact:true}).isVisible() &&
   await noJs.getByText('도 · 미 · 솔 · 시♭',{exact:true}).isVisible());
 await noJs.getByRole('link',{name:'작은별 악보·무료 PDF 열기'}).click();
 await noJs.waitForURL(new URL(twinklePath,base).href);
 await noJs.goto(new URL(notesPath,base).href);
 check('The piano and treble staff diagrams and score links are readable without JavaScript',
   await noJs.locator('button[data-piano-note]:disabled:not([data-piano-staff-base])').count()===8 &&
   await noJs.locator('button[data-piano-staff-base]:disabled').count()===5 &&
   await noJs.locator('[data-staff-note] .score-staff-head').count()===8 &&
   await noJs.getByRole('img',{name:/높은음자리표에서 가운데 도/}).isVisible() &&
   await noJs.getByRole('link',{name:'나비야 악보와 무료 PDF'}).isVisible());
 await noJs.goto(new URL(signaturesPath,base).href);
 await noJs.getByText('조표 전체 표 보기',{exact:true}).click();
 check('All fifteen key signatures are readable without JavaScript',
   await noJs.getByRole('combobox',{name:'샵 또는 플랫 개수'}).count()===0 &&
   await noJs.locator('tr[data-key-signature]').count()===15 &&
   await noJs.getByRole('cell',{name:'내림가단조 (A♭m)',exact:true}).isVisible());
 await noJs.goto(new URL(noteLengthPath,base).href);
 await noJs.getByRole('link',{name:'못갖춘마디에서 첫 박 찾기'}).click();
 await noJs.waitForURL(new URL(pickupPath,base).href);
 check('The Studio score, pulse count and audio render without JavaScript',
   await noJs.locator('figure img[src$="fur-elise.png"]').evaluate(img=>img.complete && img.naturalWidth>0) &&
   (await noJs.locator('.score-pickup-count strong').allTextContents()).join(' ')==='셋 하나 둘 셋' &&
   await noJs.locator('audio[data-guide-sample][controls]:not([autoplay])').isVisible());
 await noJs.getByRole('link',{name:'음표 길이와 박자 읽기'}).click();
 await noJs.getByRole('link',{name:'점음표 박자 비교하기'}).click();
 await noJs.waitForURL(new URL(dottedNotesPath,base).href);
 check('Dotted note values, Studio excerpt and comparison audio work without JavaScript',
   (await noJs.locator('.score-dotted-table tbody td:last-child').allTextContents()).join(' ')==='3박 1박 반 ¾박' &&
   await noJs.locator('.score-dotted-excerpt img').evaluate(img=>img.complete && img.naturalWidth>0) &&
   await noJs.locator('audio[data-guide-sample][controls]:not([autoplay])').count()===2);
 await noJs.goto(new URL(tripletsPath,base).href);
 check('Triplet notation, audio and practice links are present without JavaScript',
   await noJs.locator('.score-triplets-bracket').textContent()==='3' &&
   await noJs.locator('audio[data-guide-sample][controls]:not([autoplay])').count()===2 &&
   await noJs.locator('a[data-track-event="score_triplet_practice_click"]').count()===2);
 await noJs.getByRole('link',{name:'6/8박자에서 8분음표 셋씩 묶기'}).click();
 await noJs.waitForURL(new URL(compoundMeterPath,base).href);
 check('Compound meter shows both groupings, the printed score and audio without JavaScript',
   (await noJs.locator('.score-meter-card').nth(0).locator('.score-meter-beats b').allTextContents()).join(' ')==='1 4' &&
   (await noJs.locator('.score-meter-card').nth(1).locator('.score-meter-beats b').allTextContents()).join(' ')==='1 3 5' &&
   await noJs.locator('.score-meter-excerpt img').evaluate(img=>img.complete && img.naturalWidth>0) &&
   await noJs.locator('audio[data-guide-sample][controls]:not([autoplay])').count()===3);
 await noJs.goto(new URL(restsPath,base).href);
 check('The rest lengths, four beats and both audio controls are available without script',
   await noJs.locator('.score-rests-table tbody tr').count()===4 &&
   await noJs.locator('.score-rests-beats > li').count()===4 &&
   await noJs.locator('audio[data-guide-sample][controls]:not([autoplay])').count()===2);
 await noJs.goto(new URL(jumpPath,base).href);
 check('Both score jump examples expose their orders without JavaScript',
   await noJs.locator('[data-repeat-example] ol').count()===2 &&
   (await noJs.locator('[data-repeat-step]').allTextContents()).join(' ')==='1 2 3 4 5 1 2 3 1 2 3 4 5 2 3' &&
   await noJs.locator('[data-repeat-controls]:visible').count()===0);
 await noJs.goto(new URL(repeatPath,base).href);
 check('Repeat order remains readable without JavaScript',
   (await noJs.locator('[data-repeat-step]').allTextContents()).join(' ')==='1 2 3 4 2 3 5' &&
   !await noJs.locator('[data-repeat-controls]').isVisible());
 await noJs.goto(new URL(articulationPath,base).href);
 check('Both articulation examples expose native audio controls without JavaScript',
   await noJs.locator('audio[data-guide-sample][controls]:not([autoplay])').count()===2);
 await noJs.getByRole('link',{name:'붙임줄과 이음줄 차이 듣기'}).click();
 await noJs.waitForURL(new URL(tiesAndSlursPath,base).href);
 check('The three reading examples expose labelled staves and native audio without JavaScript',
   await noJs.locator('.score-tie-staff[role=img][aria-label]').count()===3 &&
   await noJs.locator('audio[data-guide-sample][controls]:not([autoplay])').count()===3);
 await noJs.goto(new URL(dynamicsPath,base).href);
 check('All dynamics examples offer native controls without JavaScript',
   await noJs.locator('audio[data-guide-sample][controls]:not([autoplay])').count()===3);
 await noJs.goto(new URL(pedalPath,base).href);
 check('Both pedal examples offer native audio controls without JavaScript',
   await noJs.locator('audio[data-guide-sample][controls]:not([autoplay])').count()===2);
 await noJs.getByRole('link',{name:'왼쪽·가운데·오른쪽 페달 역할 보기'}).press('Enter');
 await noJs.waitForURL(new URL(pedalPath+'#pedal-types',base).href);
 check('The pedal guide reaches the three descriptions by keyboard without JavaScript',
   await noJs.locator('#pedal-types').evaluate(heading=>heading===document.activeElement) &&
   (await noJs.locator('[aria-labelledby="pedal-types"] dt').allTextContents()).length===3);
 await noJs.goto(new URL(guitarPath,base).href);
 check('The guitar sequence and six individual pitches have native, non-autoplay controls without JavaScript',
   await noJs.locator('audio[controls][preload="none"]:not([autoplay])').count()===7);
 await noJs.getByRole('link',{name:'1번 줄 높은 미 E4',exact:true}).press('Enter');
 await noJs.waitForURL(new URL(guitarPath+'#string-1',base).href);
 check('The high E shortcut focuses its own audio heading without JavaScript',
   await noJs.locator('#string-1').evaluate(heading=>heading===document.activeElement) &&
   await noJs.locator('audio[data-guitar-tone="E4"]').evaluate(audio=>audio.paused));
 await noJs.goto(new URL(bpmPath,base).href);
 check('Without JavaScript the BPM instructions and metronome link remain available',
   await noJs.getByRole('button',{name:'박에 맞춰 누르기'}).isDisabled() &&
   await noJs.getByRole('link',{name:'메트로놈에서 연습하기'}).isVisible());
 // Exercise the real production-host gate without sending any QA hits to Google.
 const measured=await browser.newPage();
 await measured.route('https://ddirori.com/**',async route=>{
   const requested=new URL(route.request().url());
   // Test config response; the Google tag below is stubbed and sends no data.
   if(requested.pathname.endsWith('/analytics-config.json'))return route.fulfill({json:{provider:'ga4',enabled:true,measurementId:expectedMeasurementId}});
   const local=new URL(requested.pathname.slice(1)+requested.search,base);
   const response=await route.fetch({url:local.href});
   await route.fulfill({response});
 });
 await measured.route('https://www.googletagmanager.com/**',route=>route.fulfill({contentType:'application/javascript',body:'/* QA stub: no analytics sent */'}));
 await measured.goto('https://ddirori.com/');
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('.hero-score-action a')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'PDF 악보 앱 살펴보기'}).click();
 await measured.getByRole('link',{name:'무료 피아노 악보 모아보기'}).click();
 check('each home Score link records one event for its own destination',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command,name])=>command==='event'&&name.startsWith('score_home_'));
   return events.length===2 &&
     events[0][1]==='score_home_intro_click' && events[0][2].link_url==='https://ddirori.com/score/' &&
     events[1][1]==='score_home_catalog_click' && events[1][2].link_url==='https://ddirori.com/score/sheet-music/' &&
     events.every(([, , params])=>params.location==='hero'&&params.content_type==='score');
 }));
 await measured.goto('https://ddirori.com/score.html?utm_source=qa&utm_medium=test&utm_campaign=score_acquisition');
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 check('Score uses its independently configured GA4 property once',await measured.evaluate(id=>window.dataLayer.filter(args=>args[0]==='config'&&args[1]===id).length===1,expectedMeasurementId));
 check('automatic page views stay enabled without a manual duplicate',await measured.evaluate(()=>window.dataLayer.some(args=>args[0]==='config'&&args[2]?.send_page_view===true)&&!window.dataLayer.some(args=>args[0]==='event'&&args[1]==='page_view')));
 check('campaign parameters survive page initialization',new URL(measured.url()).searchParams.get('utm_campaign')==='score_acquisition');
 await measured.evaluate(()=>document.addEventListener('click',event=>{if(event.target.closest('a[href*="apps.apple.com"]'))event.preventDefault();}));
 await measured.locator('.score-hero a[data-track-event]').click();
 check('one store click sends one event with its position',await measured.evaluate(()=>{const events=window.dataLayer.filter(args=>args[0]==='event'&&args[1]==='score_store_click');return events.length===1&&events[0][2].location==='hero'&&events[0][2].content_type==='score'&&events[0][2].app_name==='Ddirori'&&events[0][2].link_url.endsWith('/id6808164371');}));
 await measured.goto(new URL(scoreGuidePath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.evaluate(()=>document.addEventListener('click',event=>{if(event.target.closest('a[href*="apps.apple.com"]'))event.preventDefault();}));
 await measured.locator('[data-track-location="guide"]').click();
 check('Guide uses the existing Score store click with its own location',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(args=>args[0]==='event'&&args[1]==='score_store_click');
   return events.length===1&&events[0][2].location==='guide'&&events[0][2].content_type==='score'&&events[0][2].link_url==='https://apps.apple.com/kr/app/id6808164371';
 }));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-location="guide_sample"]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:guideSampleLabel,exact:true}).click();
 check('One iPad practice sample click emits one existing PDF event with the guide location',
   await measured.evaluate(()=>{
     const events=window.dataLayer.filter(([command,name])=>command==='event'&&name==='score_pdf_download_click');
     const params=events[0]?.[2];
     return events.length===1 && params.location==='guide_sample' && params.content_slug==='nabiya' &&
       params.file_name==='nabiya.pdf' && params.link_url==='https://ddirori.com/assets/nabiya.pdf';
   }));
 await measured.goto(new URL(metronomePath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.evaluate(()=>{
   window.metronomeTones=[];
   const start=OscillatorNode.prototype.start;
   OscillatorNode.prototype.start=function(time){
     window.metronomeTones.push({frequency:this.frequency.value,time});
     return start.call(this,time);
   };
   document.addEventListener('click',event=>{
     if(event.target.closest('[data-track-event="score_metronome_sheet_click"]'))event.preventDefault();
   });
 });
 const startMetronome=measured.getByRole('button',{name:'시작',exact:true});
 for(const beats of [3,4]){
   const preset=measured.locator('[data-metronome-preset="'+beats+'"]');
   await preset.press('Enter');
   check('Selecting the '+beats+'/4 preset stops playback, sets both tempos and focuses Start',
     await measured.locator('#metronome-bpm').inputValue()==='60' &&
     await measured.locator('#metronome-range').inputValue()==='60' &&
     await measured.locator('#metronome-meter').inputValue()===String(beats) &&
     await measured.locator('[data-metronome-pulse] span').count()===beats &&
     await startMetronome.evaluate(button=>button===document.activeElement));
   await measured.evaluate(()=>{window.metronomeTones=[];});
   await startMetronome.press('Enter');
   await measured.waitForFunction(count=>window.metronomeTones.length>=count,beats+1);
   check('The '+beats+'/4 preset repeats its first beat and schedules each beat one second apart',
     await measured.evaluate(count=>window.metronomeTones.slice(0,count+1).every(({frequency,time},index,tones)=>
       frequency===(index%count===0?1320:880) &&
       (index===0||Math.abs(time-tones[index-1].time-1)<0.001)),beats));
 }
 await measured.getByRole('button',{name:'정지',exact:true}).click();
 await measured.getByRole('link',{name:'3/4 젓가락 행진곡 악보'}).click();
 await measured.getByRole('link',{name:'4/4 작은별 악보'}).click();
 check('Metronome tracks both practice presets, playback starts and matching score links separately',
   await measured.evaluate(()=>{
     const events=window.dataLayer.filter(([command])=>command==='event');
     const presets=events.filter(([,name])=>name==='score_metronome_preset_select').map(([, ,params])=>params);
     const starts=events.filter(([,name])=>name==='score_metronome_start').map(([, ,params])=>params);
     const sheets=events.filter(([,name])=>name==='score_metronome_sheet_click').map(([, ,params])=>params);
     return presets.map(params=>params.meter).join(',')==='3/4,4/4' &&
       presets.every(params=>params.location==='meter_practice') &&
       starts.length===2 && starts.every(params=>params.location==='web_metronome') &&
       sheets.map(params=>params.content_slug).join(',')==='chopsticks,twinkle-twinkle' &&
       sheets.every(params=>params.location==='meter_practice');
   }));
 await measured.goto(new URL(chordsPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.evaluate(()=>{
   window.chordFrequencies=[];
   const start=OscillatorNode.prototype.start;
   OscillatorNode.prototype.start=function(time){
     window.chordFrequencies.push(this.frequency.value);
     return start.call(this,time);
   };
   document.addEventListener('click',event=>{
     if(event.target.closest('a[data-track-event]'))event.preventDefault();
   });
 });
 await measured.getByRole('button',{name:'C 코드 듣기',exact:true}).focus();
 await measured.keyboard.press('Enter');
 await measured.waitForFunction(()=>window.chordFrequencies.length===3);
 check('C chord plays C4, E4 and G4 from the keyboard control', await measured.evaluate(()=>
   window.chordFrequencies.every((frequency,index)=>Math.abs(frequency-[261.63,329.63,392.00][index])<0.02)));
 await measured.getByRole('link',{name:'작은별 악보·무료 PDF 열기'}).click();
 await measured.getByRole('link',{name:'App Store에서 무료로 받기'}).click();
 check('Chord listening, sheet selection and store click emit one event each',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===3 &&
     events[0][1]==='score_chord_play' && events[0][2].key==='C' &&
     events[1][1]==='score_chord_sheet_click' && events[1][2].content_slug==='twinkle-twinkle' &&
     events[2][1]==='score_store_click' && events[2][2].link_url.endsWith('/id6808164371') &&
     events.every(([, , params])=>params.location==='chord_guide');
 }));
 await measured.getByRole('link',{name:chordPdfLabel,exact:true}).click();
 check('The chord chart download emits one existing PDF event with its own location',
   await measured.evaluate(()=>{
     const events=window.dataLayer.filter(([command,name])=>command==='event'&&name==='score_pdf_download_click');
     const params=events[0]?.[2];
     return events.length===1 && params.location==='chord_guide_pdf' && params.content_slug==='piano-chords' &&
       params.file_name==='piano-chords-c-major-a4.pdf' && params.link_url.endsWith('/assets/piano-chords-c-major-a4.pdf');
   }));
 await measured.getByRole('link',{name:'C7·Cmaj7 비교 보기'}).click();
 check('The chord guide jumps to the seventh-chord comparison',new URL(measured.url()).hash==='#seventh-chords');
 const comparedChords=[['C',[60,64,67]],['C7',[60,64,67,70]],['Cmaj7',[60,64,67,71]]];
 let comparedNotes=3;
 for(const [symbol,midi] of comparedChords){
   await measured.getByRole('button',{name:`비교에서 ${symbol} 코드 듣기`,exact:true}).press('Enter');
   comparedNotes+=midi.length;
   await measured.waitForFunction(count=>window.chordFrequencies.length===count,comparedNotes);
 }
 check('The chord comparison plays and tracks the three voicings separately',await measured.evaluate(roles=>{
   const midi=window.chordFrequencies.slice(3).map(frequency=>Math.round(69+12*Math.log2(frequency/440)));
   const events=window.dataLayer.filter(([command,name])=>command==='event'&&name==='score_chord_compare_play');
   return midi.join(',')===roles.flatMap(([,notes])=>notes).join(',') &&
     events.map(([, , params])=>params.key).join(',')===roles.map(([symbol])=>symbol).join(',') &&
     events.every(([, , params])=>params.location==='chord_comparison');
 },comparedChords));
 await measured.goto(new URL(notesPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.evaluate(()=>{
   window.playedMidi=[];
   const start=OscillatorNode.prototype.start;
   OscillatorNode.prototype.start=function(time){
     window.playedMidi.push(Math.round(69+12*Math.log2(this.frequency.value/440)));
     return start.call(this,time);
   };
   document.addEventListener('click',event=>{
     if(event.target.closest('[data-track-event]'))event.preventDefault();
   });
 });
 await measured.getByRole('button',{name:'도 C4 소리 듣기',exact:true}).focus();
 await measured.keyboard.press('Enter');
 await measured.waitForFunction(()=>window.playedMidi.length===1);
 const staffSelection=measured.locator('[data-staff-selected]');
 const highlighted=[await staffSelection.getAttribute('data-staff-note')];
 for(const note of ['D4','E4','F4','G4','A4','B4','C5']){
   await measured.locator(`[data-piano-note="${note}"]`).click();
   highlighted.push(await staffSelection.getAttribute('data-staff-note'));
 }
 check('Every white key highlights only its corresponding staff position',highlighted.join(',')==='C4,D4,E4,F4,G4,A4,B4,C5');
 check('The staff rises by half a staff space per note and aligns with the keys',await measured.evaluate(()=>{
   const marks=[...document.querySelectorAll('[data-staff-note] .score-staff-head')];
   const keys=[...document.querySelectorAll('[data-piano-note]:not([data-piano-staff-base])')];
   const centers=marks.map(mark=>mark.getBoundingClientRect());
   return centers.length===8 && centers.every((rect,index)=>{
     const key=keys[index].getBoundingClientRect();
     const previous=centers[index-1];
     const offset=Math.abs(rect.left+rect.width/2-key.left-key.width/2);
     return offset<2 && (!previous || Math.abs(previous.top-rect.top-6)<1);
   });
 })); check('Piano keys play the eight notes from middle C to high C',
   await measured.evaluate(()=>window.playedMidi.join(',')==='60,62,64,65,67,69,71,72'));
 await measured.getByRole('link',{name:'작은별 악보와 무료 PDF'}).click();
 await measured.getByRole('link',{name:'나비야 악보와 무료 PDF'}).click();
 check('Each played note and both piano guide destinations are tracked',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   const played=events.filter(([,name])=>name==='score_piano_note_play');
   const sheets=events.filter(([,name])=>name==='score_piano_notes_sheet_click');
   return played.map(([, , params])=>params.key).join(',')==='C4,D4,E4,F4,G4,A4,B4,C5' &&
     sheets.map(([, , params])=>params.content_slug).join(',')==='twinkle-twinkle,nabiya' &&
     events.every(([, , params])=>params.location==='piano_notes_guide');
 }));
 await measured.getByRole('link',{name:keyboardPdfLabel,exact:true}).click();
 check('The keyboard chart emits one PDF event with its own location',
   await measured.evaluate(filename=>{
     const events=window.dataLayer.filter(([command,name])=>command==='event'&&name==='score_pdf_download_click');
     const params=events[0]?.[2];
     return events.length===1 && params.location==='piano_keyboard_pdf' && params.content_slug==='piano-notes' &&
       params.file_name===filename && params.link_url.endsWith('/assets/'+filename);
   },keyboardPdfFile));
 await measured.getByRole('link',{name:'작은별 첫 마디 따라 읽기'}).click();
 check('The piano guide jumps to the four beats in the Twinkle Twinkle example',
   new URL(measured.url()).hash==='#first-measure' &&
   (await measured.locator('#first-measure .score-staff-label').allTextContents()).join('|')==='1박 · 도|2박 · 도|3박 · 솔|4박 · 솔');
 const firstMeasureAudio=measured.locator('audio[data-guide-sample="twinkle_opening"]');
 await firstMeasureAudio.click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>{
   const audio=document.querySelector('audio[data-guide-sample="twinkle_opening"]');
   return audio.currentTime>0 && audio.duration===3 && !audio.paused;
 });
 await firstMeasureAudio.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 check('The first measure tracks one playback separately from the keyboard PDF',await measured.evaluate(()=>{
   const plays=window.dataLayer.filter(([command,name])=>command==='event'&&name==='score_piano_first_measure_play');
   const params=plays[0]?.[2];
   return plays.length===1 && params.location==='piano_first_measure' &&
     params.content_slug==='piano-notes' && params.key==='twinkle_opening';
 }));
 await measured.goto(new URL(bassPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.evaluate(()=>{
   window.bassMidi=[];
   const start=OscillatorNode.prototype.start;
   OscillatorNode.prototype.start=function(time){
     window.bassMidi.push(Math.round(69+12*Math.log2(this.frequency.value/440)));
     return start.call(this,time);
   };
   document.addEventListener('click',event=>{
     if(event.target.closest('a[data-track-event]'))event.preventDefault();
   });
 });
 await measured.locator('[data-piano-note="F3"]').press('Enter');
 await measured.waitForFunction(()=>window.bassMidi.length===1);
 check('F3 plays the reference note on the fourth line from the bottom',
   await measured.evaluate(()=>{
     const staff=document.querySelector('.score-note-staff').getBoundingClientRect();
     const mark=document.querySelector('[data-staff-note="F3"] .score-staff-head').getBoundingClientRect();
     return window.bassMidi[0]===53 && Math.abs(mark.top+mark.height/2-staff.top-36)<1 &&
       document.querySelector('[data-staff-selected]').dataset.staffNote==='F3';
   }));
 await measured.getByRole('link',{name:'가운데 도와 미의 덧줄 보기'}).click();
 check('The bass guide jumps to the ledger line example',
   new URL(measured.url()).hash==='#bass-sheet-practice');
 const ledger=measured.locator('.score-note-board-ledger');
 for(const pitch of ['B3','C4','D4','E4']){
   await ledger.locator(`[data-piano-note="${pitch}"]`).press('Enter');
   await measured.waitForFunction(pitch=>document.querySelector('[data-note-location="bass_clef_ledger"]').textContent.endsWith(`(${pitch})`),pitch);
 }
 check('The bass ledger example shows two ledger lines and plays the correct keys',
   await ledger.evaluate(board=>{
     const staff=board.querySelector('.score-note-staff');
     const top=staff.getBoundingClientRect().top;
     const marks=Array.from(staff.querySelectorAll('.score-staff-head'),head=>{
       const rect=head.getBoundingClientRect();
       return Math.round(rect.top+rect.height/2-top);
     });
     const firstLedgerLines=['C4','D4','E4'].map(pitch=>
       getComputedStyle(staff.querySelector(`[data-staff-note="${pitch}"]`),'::before').top);
     const eLines=getComputedStyle(staff.querySelector('[data-staff-note="E4"]'),'::before');
     return marks.join(',')==='42,36,30,24' && firstLedgerLines.every(top=>top==='36px') &&
       eLines.boxShadow.includes('-12px') &&
       window.bassMidi.join(',')==='53,59,60,62,64' &&
       staff.querySelector('[data-staff-selected]').dataset.staffNote==='E4';
   }));
 await measured.getByRole('link',{name:'바흐 전주곡 악보와 무료 PDF'}).click();
 check('The bass guide records staff and ledger plays separately and one sheet click',
   await measured.evaluate(()=>{
     const events=window.dataLayer.filter(([command])=>command==='event');
     return events.length===6 && events[0][1]==='score_piano_note_play' && events[0][2].key==='F3' &&
       events[0][2].location==='bass_clef_guide' &&
       events.slice(1,5).every(([,name,params])=>name==='score_bass_ledger_note_play' && params.location==='bass_clef_ledger') &&
       events.slice(1,5).map(([, , params])=>params.key).join(',')==='B3,C4,D4,E4' &&
       events[5][1]==='score_piano_notes_sheet_click' && events[5][2].content_slug==='bach-bwv-846' &&
       events[5][2].location==='bass_clef_guide';
   }));
 await measured.goto(new URL(signaturesPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.evaluate(()=>{
   window.signatureMidi=[];
   const start=OscillatorNode.prototype.start;
   OscillatorNode.prototype.start=function(time){
     window.signatureMidi.push(Math.round(69+12*Math.log2(this.frequency.value/440)));
     return start.call(this,time);
   };
   document.addEventListener('click',event=>{
     if(event.target.closest('a[data-track-event]'))event.preventDefault();
   });
 });
 await measured.getByRole('button',{name:'파 듣기',exact:true}).press('Enter');
 for (const label of ['파♯ 듣기','시 듣기','시♭ 듣기','레♯ 듣기','레♮ 듣기']) {
   await measured.getByRole('button',{name:label,exact:true}).click();
 }
 await measured.waitForFunction(()=>window.signatureMidi.length===6);
 check('Key-signature and accidental guide plays six correct notes',
   await measured.evaluate(()=>window.signatureMidi.join(',')==='65,66,71,70,75,74'));
 await measured.getByRole('link',{name:'엘리제를 위하여 악보와 무료 PDF'}).click();
 check('The key-signature guide records its note examples and sheet click',
   await measured.evaluate(()=>{
     const events=window.dataLayer.filter(([command])=>command==='event');
     return events.length===7 &&
       events.slice(0,6).map(([,name,params])=>name==='score_piano_note_play'&&params.key).join(',')==='F4,F♯4,B4,B♭4,D♯5,D5' &&
       events[6][1]==='score_piano_notes_sheet_click' && events[6][2].content_slug==='fur-elise' &&
       events.every(([, , params])=>params.location==='key_signature_guide');
   }));
 await measured.getByRole('link',{name:'샵·플랫 개수로 조 찾기'}).click();
 check('The signature link jumps to the lookup',new URL(measured.url()).hash==='#key-lookup');
 const signaturePicker=measured.getByRole('combobox',{name:'샵 또는 플랫 개수'});
 const signatureOutput=measured.locator('[data-signature-picker] output');
 const signatureCases=[
   ['0','C','Am'],['1','G','Em'],['2','D','Bm'],['3','A','F♯m'],['4','E','C♯m'],
   ['5','B','G♯m'],['6','F♯','D♯m'],['7','C♯','A♯m'],['-1','F','Dm'],['-2','B♭','Gm'],
   ['-3','E♭','Cm'],['-4','A♭','Fm'],['-5','D♭','B♭m'],['-6','G♭','E♭m'],['-7','C♭','A♭m'],
 ];
 const signatureNames=[];
 for(const [count,major,minor] of signatureCases){
   await signaturePicker.selectOption(count);
   const reading=await signatureOutput.textContent();
   const notes=Number(count)<0?'시 미 라 레 솔 도 파'.split(' '):'파 도 솔 레 라 미 시'.split(' ');
   const symbol=Number(count)<0?'♭':'♯';
   const changes=Number(count)===0?'없음':notes.slice(0,Math.abs(Number(count))).map(note=>note+symbol).join(' · ');
   signatureNames.push(reading.includes(`(${major})`) && reading.includes(`(${minor})`) && reading.endsWith(changes));
 }
 check('The lookup shows the correct key pair and affected notes for all fifteen signatures',signatureNames.every(Boolean));
 await signaturePicker.selectOption('');
 check('The signature picker records each choice once and leaves the placeholder untracked',
   await measured.evaluate(keys=>{
     const events=window.dataLayer.filter(([command,name])=>command==='event'&&name==='score_key_signature_select');
     return events.length===keys.length && events.every(([, , params],index)=>
       params.key===keys[index] && params.location==='key_signature_guide');
   },signatureCases.map(([count])=>count)));
 await measured.goto(new URL(noteLengthPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 const rhythmExample=measured.locator('[data-rhythm-example]');
 await rhythmExample.click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>document.querySelector('[data-rhythm-example]').currentTime>0);
 check('The four-beat example loads, plays and lasts three seconds at 80 BPM',
   await rhythmExample.evaluate(audio=>audio.duration===3 && !audio.paused));
 await rhythmExample.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]'))event.preventDefault();
 }));
 await measured.getByRole('link',{name:'고향의 봄 악보와 무료 PDF'}).click();
 check('The rhythm guide records one audio start and one sheet click',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===2 && events[0][1]==='score_rhythm_example_play' &&
     events[1][1]==='score_rhythm_sheet_click' &&
     events.every(([, , params])=>params.content_slug==='gohyangui-bom' && params.location==='note_length_guide');
 }));
 await measured.getByRole('link',{name:'다섯 음표 길이 듣기'}).click();
 check('The duration link jumps to the comparison and the chart has the five exact lengths',
   new URL(measured.url()).hash==='#note-duration-listen' &&
   (await measured.locator('[data-note-duration-table] tbody tr td:last-child').allTextContents()).join(',')==='3초,1.5초,0.75초,0.375초,0.1875초');
 const durationComparison=measured.locator('[data-note-duration-comparison]');
 await durationComparison.click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>document.querySelector('[data-note-duration-comparison]').currentTime>0);
 await durationComparison.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 check('The 15-second comparison pauses the piece and records one separate start',
   await durationComparison.evaluate(audio=>audio.duration===15 && !audio.paused) &&
   await rhythmExample.evaluate(audio=>audio.paused) && await measured.evaluate(()=>{
     const events=window.dataLayer.filter(([command])=>command==='event');
     return events.length===3 && events[2][1]==='score_note_duration_play' && events[2][2].content_slug==='note-length';
   }));
 await measured.goto(new URL(pickupPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 const pickupAudio=measured.locator('audio[data-guide-sample="fur-elise"]');
 await pickupAudio.click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>{
   const audio=document.querySelector('audio[data-guide-sample="fur-elise"]');
   return audio.currentTime>0 && audio.duration===3 && !audio.paused;
 });
 await pickupAudio.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'엘리제를 위하여 악보와 무료 PDF'}).click();
 check('Pickup guide records playback once and the sheet link',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===2 &&
     events[0][1]==='score_pickup_sample_play' && events[0][2].key==='fur-elise' &&
     events[1][1]==='score_pickup_sheet_click' && events[1][2].content_slug==='fur-elise' &&
     events.every(([, , params])=>params.location==='pickup_guide');
 }));
 await measured.goto(new URL(dottedNotesPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 for(const name of ['half','dotted-half']){
   const example=measured.locator('audio[data-guide-sample="'+name+'"]');
   await example.click({position:{x:18,y:24}});
   await measured.waitForFunction(key=>{
     const audio=document.querySelector('audio[data-guide-sample="'+key+'"]');
     return audio.currentTime>0 && audio.duration===3 && !audio.paused;
   },name);
   await example.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 }
 check('Dotted note comparison pauses the previous example',
   await measured.locator('[data-guide-sample="half"]').evaluate(audio=>audio.paused));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'고향의 봄 악보와 무료 PDF'}).click();
 check('Dotted guide records each playback once and the song page link',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===3 &&
     events.slice(0,2).map(([,name,params])=>name==='score_dotted_notes_sample_play' && params.key).join(',')==='half,dotted-half' &&
     events[2][1]==='score_dotted_notes_sheet_click' && events[2][2].content_slug==='gohyangui-bom' &&
     events.every(([, , params])=>params.location==='dotted_notes_guide');
 }));
 await measured.goto(new URL(tripletsPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 for(const name of ['two','three']){
   const example=measured.locator('audio[data-guide-sample="'+name+'"]');
   await example.click({position:{x:18,y:24}});
   await measured.waitForFunction(name=>{
     const audio=document.querySelector('audio[data-guide-sample="'+name+'"]');
     return audio.currentTime>0 && audio.duration===3 && !audio.paused;
   },name);
   await example.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 }
 check('The triplet audio pauses the example with two subdivisions',
   await measured.locator('[data-guide-sample="two"]').evaluate(audio=>audio.paused));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'메트로놈 80 BPM으로 열기'}).click();
 await measured.getByRole('link',{name:'인쇄용 A4 오선지 열기'}).click();
 check('Triplets guide records both examples and both practice links',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===4 &&
     events.slice(0,2).map(([,name,params])=>name==='score_triplet_sample_play' && params.key).join(',')==='two,three' &&
     events.slice(2).map(([,name,params])=>name==='score_triplet_practice_click' && params.content_slug).join(',')==='metronome,staff-paper' &&
     events.every(([, , params])=>params.location==='triplets_guide');
 }));
 await measured.goto(new URL(compoundMeterPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 for(const name of ['six-eight','three-four','silent-night']){
   const example=measured.locator('audio[data-guide-sample="'+name+'"]');
   await example.click({position:{x:18,y:24}});
   await measured.waitForFunction(key=>{
     const audio=document.querySelector('audio[data-guide-sample="'+key+'"]');
     return audio.currentTime>0 && audio.duration===4 && !audio.paused;
   },name);
   await example.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 }
 check('Starting the Silent Night example pauses the last beat sample',
   await measured.locator('[data-guide-sample="three-four"]').evaluate(audio=>audio.paused));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'고요한 밤 거룩한 밤 악보와 무료 PDF'}).click();
 check('Compound meter records each example once and the sheet link',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===4 &&
     events.slice(0,3).map(([,name,params])=>name==='score_compound_meter_sample_play' && params.key).join(',')==='six-eight,three-four,silent-night' &&
     events[3][1]==='score_compound_meter_sheet_click' && events[3][2].content_slug==='silent-night' &&
     events.every(([, , params])=>params.location==='compound_meter_guide');
 }));
 await measured.goto(new URL(tiesAndSlursPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 for(const name of ['tie','repeat','slur']){
   const example=measured.locator('audio[data-guide-sample="'+name+'"]');
   await example.click({position:{x:18,y:24}});
   await measured.waitForFunction(key=>{
     const audio=document.querySelector('audio[data-guide-sample="'+key+'"]');
     return audio.currentTime>0 && audio.duration===1.5 && !audio.paused;
   },name);
   await example.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 }
 check('Starting a new tie or slur example pauses the previous example',
   await measured.locator('[data-guide-sample="repeat"]').evaluate(audio=>audio.paused));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'인쇄용 A4 오선지 열기'}).click();
 check('Tie and slur guide records each playback once and the staff paper link',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===4 &&
     events.slice(0,3).map(([,name,params])=>name==='score_ties_slurs_sample_play' && params.key).join(',')==='tie,repeat,slur' &&
     events[3][1]==='score_ties_slurs_practice_click' && events[3][2].content_slug==='staff-paper' &&
     events.every(([, ,params])=>params.location==='ties_and_slurs_guide');
 }));
 await measured.goto(new URL(restsPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 for (const name of ['comparison','hometown-spring']) {
   const example=measured.locator('audio[data-guide-sample="'+name+'"]');
   await example.click({position:{x:18,y:24}});
   await measured.waitForFunction(name=>{
     const audio=document.querySelector('audio[data-guide-sample="'+name+'"]');
     return audio.currentTime>0 && audio.duration===3 && !audio.paused;
   },name);
   await example.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 }
 check('Rest audio stops the previous sample',await measured.locator('audio[data-guide-sample="comparison"]').evaluate(audio=>audio.paused));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'고향의 봄 악보와 무료 PDF'}).click();
 check('Rests guide records both samples and its sheet link',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===3 &&
     events.slice(0,2).map(([,name,params])=>name==='score_rest_sample_play' && params.key).join(',')==='comparison,hometown-spring' &&
     events[2][1]==='score_rest_sheet_click' && events[2][2].content_slug==='gohyangui-bom' &&
     events.every(([, , params])=>params.location==='rests_guide');
 }));
 await measured.goto(new URL(jumpPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 for(const [key,expected] of [['dc','1 2 3 4 5 1 2 3'],['ds','1 2 3 4 5 2 3']]){
   const example=measured.locator('[data-repeat-key="'+key+'"]');
   const next=example.locator('[data-repeat-next]');
   const active=example.locator('[data-repeat-measure][data-active]');
   const visited=[await active.getAttribute('data-repeat-measure')];
   for(let step=1;step<expected.split(' ').length;step++){
     await next.press('Enter');
     visited.push(await active.getAttribute('data-repeat-measure'));
   }
   check(key+' follows its jump destination and then ends at Fine',
     visited.join(' ')===expected &&
     (await example.locator('[data-repeat-status]').textContent()).includes('Fine에서 마쳐요'));
 }
 const dcExample=measured.locator('[data-repeat-key="dc"]');
 const dsExample=measured.locator('[data-repeat-key="ds"]');
 await dcExample.locator('[data-repeat-reset]').click();
 check('Resetting the Da Capo example preserves the Dal Segno example state',
   await dcExample.locator('[data-active]').getAttribute('data-repeat-measure')==='1' &&
   await dsExample.locator('[data-active]').getAttribute('data-repeat-measure')==='3');
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'젓가락 행진곡 악보와 무료 PDF'}).click();
 check('Jump guide records each example and its score link',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===3 &&
     events.slice(0,2).map(([,name,params])=>name==='score_jump_example_complete' && params.key).join(',')==='dc,ds' &&
     events[2][1]==='score_jump_sheet_click' && events[2][2].content_slug==='chopsticks' &&
     events.every(([, , params])=>params.location==='jump_signs_guide');
 }));
 await measured.goto(new URL(repeatPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 const nextMeasure=measured.locator('[data-repeat-next]');
 const resetMeasure=measured.locator('[data-repeat-reset]');
 const repeatStatus=measured.locator('[data-repeat-status]');
 const activeMeasure=measured.locator('[data-repeat-measure][data-active]');
 await nextMeasure.press('Enter');
 check('Repeat example accepts a keyboard step',await activeMeasure.getAttribute('data-repeat-measure')==='2');
 await resetMeasure.press('Enter');
 check('Repeat example resets to its introduction',await activeMeasure.getAttribute('data-repeat-measure')==='1');
 const measureOrder=[await activeMeasure.getAttribute('data-repeat-measure')];
 for (let step=1; step<7; step++) {
   await nextMeasure.press('Space');
   measureOrder.push(await activeMeasure.getAttribute('data-repeat-measure'));
 }
 check('Repeat jumps to the start sign and skips the first ending on pass two',
   measureOrder.join(' ')==='1 2 3 4 2 3 5' &&
   (await repeatStatus.textContent()).includes('2번 괄호') &&
   await measured.locator('[data-repeat-step][aria-current="step"]').count()===1);
 await nextMeasure.click();
 check('Completed example can be restarted',await activeMeasure.getAttribute('data-repeat-measure')==='1');
 for (let step=1; step<7; step++) await nextMeasure.click();
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'엘리제를 위하여 첫 구절 악보와 무료 PDF'}).click();
 check('Repeat guide records one completion and one sheet link',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===2 &&
     events[0][1]==='score_repeat_example_complete' && events[0][2].content_slug==='repeat-signs' &&
     events[1][1]==='score_repeat_sheet_click' && events[1][2].content_slug==='fur-elise' &&
     events.every(([, , params])=>params.location==='repeat_signs_guide');
 }));
 await measured.goto(new URL(trillPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 for (const name of ['held','alternating']) {
   const audio=measured.locator('audio[data-guide-sample="'+name+'"]');
   await audio.click({position:{x:18,y:24}});
   await measured.waitForFunction(name=>{
     const audio=document.querySelector('audio[data-guide-sample="'+name+'"]');
     return audio.currentTime>0 && audio.duration===1.5 && !audio.paused;
   },name);
   await audio.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 }
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'높은음자리표와 건반 계이름'}).click();
 check('The trill guide records both played examples and the next guide separately',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===3 &&
     events.slice(0,2).every(([,name,params])=>name==='score_trill_sample_play' && params.content_slug==='trill') &&
     events.slice(0,2).map(([, ,params])=>params.key).join(',')==='held,alternating' &&
     events[2][1]==='score_trill_guide_click' && events[2][2].content_slug==='piano-notes' &&
     events.every(([, ,params])=>params.location==='trill_guide');
 }));
 await measured.goto(new URL(articulationPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 for (const name of ['staccato','legato']) {
   const example=measured.locator('audio[data-guide-sample="'+name+'"]');
   await example.click({position:{x:18,y:24}});
   await measured.waitForFunction(name=>{
     const audio=document.querySelector('audio[data-guide-sample="'+name+'"]');
     return audio.currentTime>0 && audio.duration===3 && !audio.paused;
   },name);
   await example.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 }
 check('Articulation audio switches between both examples',
   await measured.locator('audio[data-guide-sample="staccato"]').evaluate(audio=>audio.paused));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'캐논 첫 구절 악보와 무료 PDF'}).click();
 check('Articulation guide records both samples and its sheet link',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===3 &&
     events.slice(0,2).map(([,name,params])=>name==='score_articulation_sample_play' && params.key).join(',')==='staccato,legato' &&
     events[2][1]==='score_articulation_sheet_click' && events[2][2].content_slug==='canon-in-d' &&
     events.every(([, , params])=>params.location==='articulation_guide');
 }));
 await measured.goto(new URL(dynamicsPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 for (const name of ['steady','crescendo','diminuendo']) {
   const example=measured.locator('audio[data-guide-sample="'+name+'"]');
   await example.click({position:{x:18,y:24}});
   await measured.waitForFunction(name=>{
     const audio=document.querySelector('audio[data-guide-sample="'+name+'"]');
     return audio.currentTime>0 && audio.duration===3 && !audio.paused;
   },name);
   await example.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 }
 check('The dynamics guide plays three samples and stops the previous sample',
   await measured.locator('audio[data-guide-sample]').evaluateAll(samples=>
     samples.length===3 && samples.slice(0,2).every(audio=>audio.paused) && !samples[2].paused));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'작은별 악보와 무료 PDF'}).click();
 check('Dynamics guide records its sample plays and sheet link',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===4 &&
     events.slice(0,3).map(([,name,params])=>name==='score_dynamics_sample_play' && params.key).join(',')==='steady,crescendo,diminuendo' &&
     events[3][1]==='score_dynamics_sheet_click' && events[3][2].content_slug==='twinkle-twinkle' &&
     events.every(([, , params])=>params.location==='dynamics_guide');
 }));
 await measured.goto(new URL(pedalPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.getByRole('link',{name:'왼쪽·가운데·오른쪽 페달 역할 보기'}).click();
 await measured.waitForURL(new URL(pedalPath+'#pedal-types','https://ddirori.com/').href);
 const pedalOff=measured.locator('[data-guide-sample="off"]');
 const pedalOn=measured.locator('[data-guide-sample="on"]');
 await pedalOff.click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>document.querySelector('[data-guide-sample="off"]').currentTime>0);
 await pedalOn.click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>document.querySelector('[data-guide-sample="on"]').currentTime>0);
 check('Both pedal samples play and the second pauses the first',
   await pedalOff.evaluate(audio=>audio.duration===2.5 && audio.paused) &&
   await pedalOn.evaluate(audio=>audio.duration===2.5 && !audio.paused));
 await pedalOn.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'작은별 악보와 무료 PDF'}).click();
 check('Pedal guide records the role link, one play per example and the sheet link',
   await measured.evaluate(()=>{
     const events=window.dataLayer.filter(([command])=>command==='event');
     return events.length===4 && events[0][1]==='score_pedal_types_click' &&
       events[0][2].link_url.endsWith('/piano-pedal/#pedal-types') &&
       events.slice(1,3).map(([,name,params])=>name==='score_pedal_sample_play' && params.key).join(',')==='off,on' &&
       events[3][1]==='score_pedal_sheet_click' && events[3][2].content_slug==='twinkle-twinkle' &&
       events.every(([, , params])=>params.location==='piano_pedal_guide');
   }));
 await measured.goto(new URL(guitarPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.getByRole('link',{name:'6번 줄 낮은 미 E2',exact:true}).click();
 await measured.waitForURL(new URL(guitarPath+'#string-6','https://ddirori.com/').href);
 check('A string shortcut reaches the low E player and leaves playback paused',
   await measured.locator('audio[data-guitar-tone="E2"]').evaluate(audio=>audio.paused));
 await measured.locator('[data-guitar-tone="E2"]').click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>document.querySelector('[data-guitar-tone="E2"]').currentTime>0);
 await measured.locator('[data-guitar-tone="A2"]').click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>document.querySelector('[data-guitar-tone="A2"]').currentTime>0);
 check('Playing the next tuning tone pauses the previous tone',await measured.locator('[data-guitar-tone="E2"]').evaluate(element=>element.paused));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]'))event.preventDefault();
 }));
 await measured.getByRole('link',{name:'App Store에서 띠로리 스코어 받기'}).click();
 check('Guitar shortcuts, listening and App Store clicks emit one event per action',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===4 &&
     events[0][1]==='score_guitar_string_jump' && events[0][2].location==='guitar_string_summary' &&
     events[0][2].content_slug==='guitar-string-6' && events[0][2].link_url.endsWith('/guitar-tuning/#string-6') &&
     events[1][1]==='score_guitar_reference_play' && events[1][2].key==='E2' &&
     events[2][1]==='score_guitar_reference_play' && events[2][2].key==='A2' &&
     events[3][1]==='score_store_click' && events[3][2].link_url.endsWith('/id6808164371') &&
     events.slice(1).every(([, , params])=>params.location==='guitar_tuning_guide');
 }));
 await measured.goto(new URL(violinPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 const violinA=measured.locator('[data-violin-tone="A4"]');
 await violinA.click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>document.querySelector('[data-violin-tone="A4"]').currentTime>0);
 await measured.locator('[data-violin-tone="E5"]').click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>document.querySelector('[data-violin-tone="E5"]').currentTime>0);
 check('Starting the violin E string pauses the A string',await violinA.evaluate(audio=>audio.paused));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]'))event.preventDefault();
 }));
 await measured.getByRole('link',{name:'App Store에서 띠로리 스코어 받기'}).click();
 check('Violin listening and Score store click emit one event per action',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===3 && events[0][1]==='score_violin_reference_play' && events[0][2].key==='A4' &&
     events[1][1]==='score_violin_reference_play' && events[1][2].key==='E5' &&
     events[2][1]==='score_store_click' && events[2][2].link_url.endsWith('/id6808164371') &&
     events.every(([, , params])=>params.location==='violin_tuning_guide');
 }));
 await measured.getByRole('link',{name:'바이올린 라장조 음계 운지표'}).click();
 check('The tuning guide tracks opening the fingering guide',await measured.evaluate(()=>{
   const entry=window.dataLayer.filter(([command])=>command==='event').at(-1);
   return entry[1]==='score_violin_scale_open' && entry[2].content_slug==='violin-fingering' &&
     entry[2].location==='violin_tuning_guide' && entry[2].link_url.endsWith('/violin-fingering/');
 }));
 await measured.goto(new URL(violinFingeringPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 const violinScale=measured.locator('audio[data-guide-sample="d_major_ascending"]');
 await violinScale.click({position:{x:18,y:24}});
 await measured.waitForFunction(()=>{
   const audio=document.querySelector('audio[data-guide-sample="d_major_ascending"]');
   return audio.currentTime>0 && audio.duration===6;
 });
 await violinScale.evaluate(audio=>audio.dispatchEvent(new Event('playing')));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-event]'))event.preventDefault();
 }));
 await measured.getByRole('link',{name:'라장조의 샵 두 개 확인하기'}).click();
 check('Violin scale playback and the key signature guide record separate events',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===2 &&
     events[0][1]==='score_violin_scale_play' && events[0][2].key==='d_major_ascending' &&
     events[0][2].content_slug==='violin-fingering' && events[1][1]==='score_violin_scale_guide_click' &&
     events[1][2].content_slug==='key-signatures' && events.every(([, ,params])=>params.location==='violin_fingering_guide');
 }));
 await measured.goto(new URL(bpmPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.evaluate(()=>{
   window.bpmTapTime=0;
   performance.now=()=>window.bpmTapTime;
   document.addEventListener('click',event=>{
     if(event.target.closest('[data-bpm-practice]'))event.preventDefault();
   });
 });
 const tapBpm=measured.getByRole('button',{name:'박에 맞춰 누르기'});
 const bpmValue=measured.locator('[data-bpm-value]');
 const beatInterval=measured.locator('[data-bpm-interval]');
 const practiceBpm=measured.getByRole('link',{name:'메트로놈에서 연습하기'});
 await tapBpm.focus(); await measured.keyboard.press('Enter');
 check('First tap leaves BPM and beat interval blank and the practice link untracked',await bpmValue.textContent()==='—' &&
   await beatInterval.isHidden() &&
   await practiceBpm.getAttribute('data-track-event')===null);
 for(const time of [500,1000,1500]){
   await measured.evaluate(time=>{window.bpmTapTime=time;},time);
   await measured.keyboard.press('Enter');
 }
 const practiceHref=await practiceBpm.getAttribute('href');
 check('Repeated half-second keyboard taps measure 120 BPM and display a half-second beat',await bpmValue.textContent()==='120' &&
   await beatInterval.isVisible() && await beatInterval.textContent()==='한 박 약 0.50초');
 check('The measured tempo is carried in the metronome URL',practiceHref==='https://ddirori.com/score/tools/metronome/?bpm=120');
 await practiceBpm.click();
 check('One reading per sequence and one practice link click are tracked',await measured.evaluate(()=>{
   const events=window.dataLayer.filter(([command])=>command==='event');
   return events.length===2 && events[0][1]==='score_bpm_measure' &&
     events[1][1]==='score_bpm_metronome_click' && events[1][2].link_url.endsWith('/metronome/?bpm=120') &&
     events.every(([, , params])=>params.location==='bpm_guide');
 }));
 await measured.evaluate(()=>{window.bpmTapTime=3201;});
 await tapBpm.click();
 check('A gap beyond 1.6 seconds begins a new sequence',await bpmValue.textContent()==='—' &&
   await beatInterval.isHidden() &&
   !(await practiceBpm.getAttribute('href')).includes('?bpm=') && await practiceBpm.getAttribute('data-track-event')===null);
 await measured.evaluate(()=>{window.bpmTapTime=3301;});
 await tapBpm.click();
 check('An out-of-range tempo is explained without forwarding it',await bpmValue.textContent()==='—' &&
   await beatInterval.isHidden() &&
   (await measured.locator('[data-bpm-help]').textContent()).includes('40~220'));
 await measured.getByRole('button',{name:'다시 재기'}).click();
 await tapBpm.click();
 await measured.evaluate(()=>{window.bpmTapTime=4301;});
 await tapBpm.click();
 check('Taps one second apart display 60 BPM and a one-second beat',await bpmValue.textContent()==='60' &&
   await beatInterval.isVisible() && await beatInterval.textContent()==='한 박 약 1.00초');
 await measured.getByRole('button',{name:'다시 재기'}).click();
 check('Reset clears both values and returns keyboard focus',await bpmValue.textContent()==='—' &&
   await beatInterval.isHidden() &&
   await tapBpm.evaluate(element=>document.activeElement===element));
 await measured.goto(practiceHref);
 check('Metronome applies the passed 120 BPM in both controls',await measured.locator('#metronome-bpm').inputValue()==='120' &&
   await measured.locator('#metronome-range').inputValue()==='120');
 await measured.goto(new URL(catalogPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 const [trackedPdf]=await Promise.all([
   measured.waitForEvent('download'), measured.getByRole('link',{name:'나비야 PDF 받기'}).click()
 ]);
 check('Catalog PDF downloads count exactly one existing event with the catalog location',
   trackedPdf.suggestedFilename()==='nabiya.pdf' && await trackedPdf.failure()===null &&
   await measured.evaluate(()=>{
     const events=window.dataLayer.filter(([command])=>command==='event');
     const params=events[0]?.[2];
     return events.length===1 && events[0][1]==='score_pdf_download_click' &&
       params.location==='catalog_download' && params.content_slug==='nabiya' &&
       params.file_name==='nabiya.pdf' && params.link_url.endsWith('/assets/nabiya.pdf');
   }));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('.score-catalog-notes')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:'징글벨 후렴 계이름 보기',exact:true}).click();
 check('Catalog practice navigation sends the note event with the catalog location',
   await measured.evaluate(()=>{
     const events=window.dataLayer.filter(([command])=>command==='event');
     const [first,second]=events;
     const params=second?.[2];
     return events.length===2 && first[1]==='score_pdf_download_click' &&
       second[1]==='score_sheet_note_names_click' && params.location==='catalog_notes' &&
       params.content_slug==='jingle-bells' && params.link_url.endsWith('/jingle-bells/#score-practice');
   }));
 await measured.goto(new URL(staffPaperPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-location="staff_paper"]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:staffPaperLabel,exact:true}).click();
 check('One staff paper click sends the existing PDF event once with its own location',
   await measured.evaluate(()=>{
     const events=window.dataLayer.filter(([command])=>command==='event');
     const params=events[0]?.[2];
     return events.length===1 && events[0][1]==='score_pdf_download_click' &&
       params.location==='staff_paper' && params.content_slug==='staff-paper' &&
       params.file_name==='staff-paper-a4.pdf' && params.link_url.endsWith('/assets/staff-paper-a4.pdf');
   }));
 await measured.getByRole('link',{name:grandStaffLabel,exact:true}).click();
 check('The same PDF event distinguishes staff paper choices by the file URL',
   await measured.evaluate(filename=>{
     const events=window.dataLayer.filter(([command,name])=>command==='event'&&name==='score_pdf_download_click');
     const params=events[1]?.[2];
     return events.length===2 && params.location==='grand_staff_paper' &&
       params.content_slug==='grand-staff-paper' && params.file_name===filename &&
       params.link_url.endsWith('/assets/'+filename) && events[0][2].link_url.endsWith('/assets/staff-paper-a4.pdf');
   },grandStaffFile));
 await measured.goto(new URL(carolPath,'https://ddirori.com/').href);
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[data-track-location="carol_collection"]')) event.preventDefault();
 }));
 await measured.getByRole('link',{name:carolBundleLabel,exact:true}).click();
 check('One carol bundle activation emits one PDF click with the hub location',
   await measured.evaluate(filename=>{
     const events=window.dataLayer.filter(([command])=>command==='event');
     const params=events[0]?.[2];
     return events.length===1 && events[0][1]==='score_pdf_download_click' &&
       params.location==='carol_collection' && params.content_slug==='christmas-carols' &&
       params.file_name===filename && params.link_url.endsWith('/assets/'+filename);
   },carolBundleFile));
 for (const [route, slug] of [[hometownPath,'gohyangui-bom'],[jinglePath,'jingle-bells'],[silentNightPath,'silent-night'],[nabiyaPath,'nabiya'],[arirangPath,'arirang'],[twinklePath,'twinkle-twinkle'],[elisePath,'fur-elise'],[chopsticksPath,'chopsticks'],[canonPath,'canon-in-d'],[birthdayPath,'happy-birthday'],[angelsPath,'angels-we-have-heard-on-high'],[joyPath,'joy-to-the-world'],[odePath,'ode-to-joy'],[holyNightPath,'o-holy-night'],[amazingGracePath,'amazing-grace'],[salutDamourPath,'salut-damour'],[auldLangSynePath,'auld-lang-syne']]) {
   await measured.goto(new URL(route,'https://ddirori.com/').href);
   await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
   await measured.evaluate(()=>document.addEventListener('click',event=>{
     if(event.target.closest('a[data-track-event]')) event.preventDefault();
   }));
   await measured.getByRole('link',{name:'무료 PDF 받기'}).click();
   await measured.locator('[data-track-location="sheet_practice"]').click();
   check(`${slug} tracks the PDF and app actions separately`,await measured.evaluate(slug=>{
     const events = window.dataLayer.filter(args=>args[0]==='event');
     return events.length===2 &&
       events[0][1]==='score_pdf_download_click' &&
       events[0][2].link_url.endsWith(`/${slug}.pdf`) &&
       events[1][1]==='score_store_click' &&
       events[1][2].link_url==='https://apps.apple.com/kr/app/id6808164371' &&
       events.every(args=>args[2].content_slug===slug);
   },slug));
   const sheet=Object.values(sheetMusic).find(sheet=>sheet.slug===slug);
   if(sheet?.showPracticeNotes){
     const shortcut=sheet.practiceShortcut ?? `계이름 ${sheet.measures}마디 보기`;
     await measured.getByRole('link',{name:shortcut}).click();
     check(`${slug} note shortcut sends one event with its own location`,
       await measured.evaluate(sheetSlug=>{
         const events=window.dataLayer.filter(([command,name])=>command==='event'&&name==='score_sheet_note_names_click');
         const params=events[0]?.[2];
         return events.length===1 && params.location==='sheet_intro' &&
           params.content_slug===sheetSlug && params.link_url.endsWith('/'+sheetSlug+'/#score-practice');
       },slug));
   }
 }
 await measured.goto('https://ddirori.com/?utm_source=qa&utm_medium=test&utm_campaign=studio_discovery');
 await measured.locator('.hero-home-actions a[href$="/studio/#download"]').click();
 await measured.waitForURL('https://ddirori.com/studio/#download');
 await measured.waitForFunction(()=>window.dataLayer?.some(args=>args[0]==='config'));
 check('home to Studio adds no UTM parameters',new URL(measured.url()).search==='');
 const studioEventPayloads=page=>page.evaluate(()=>window.dataLayer
   .filter(args=>args[0]==='event'&&['download_primary','download_platform'].includes(args[1]))
   .map(([,name,params])=>[name,params]));
 await measured.evaluate(()=>document.addEventListener('click',event=>{
   if(event.target.closest('a[href^="https://github.com/"]'))event.preventDefault();
 }));
 const primary=measured.locator('[data-download-link]');
 for(const id of ['windows','linux','macos']){
   await measured.locator(`[data-platform="${id}"]`).click();
   check(`${id} primary link uses the selected installer`,await primary.getAttribute('href')===studioDownloads[id].url);
 }
 check('changing platforms emits no Studio download event',(await studioEventPayloads(measured)).length===0);
 await primary.focus();
 await measured.keyboard.press('Enter');
 await measured.locator('#studio-platform-downloads').getByRole('link',{name:'Windows 설치 파일'}).click();
 const downloads=await studioEventPayloads(measured);
 check('keyboard primary and mouse platform clicks each emit one event',downloads.length===2);
 for(const [index,id,name,location] of [[0,'macos','download_primary','studio_primary'],[1,'windows','download_platform','studio_platform_list']]){
   const [event,params]=downloads[index];
   const item=studioDownloads[id];
   check(`${name} sends the current platform, URL, file and release`,event===name&&params.platform===id&&params.location===location&&params.link_url===item.url&&params.file_name===item.fileName&&params.release_version===studioManifest.version);
 }
 const mobileStudio=await browser.newPage(devices['iPhone 13']);
 await mobileStudio.goto(new URL('studio/',base).href);
 await mobileStudio.locator('[data-download-panel] .platform-tabs').waitFor();
 check('iPhone receives desktop guidance and selects no installer',await mobileStudio.locator('[data-mobile-note]').isVisible()
   && await mobileStudio.locator('[data-platform][aria-pressed="true"]').count()===0
   && await mobileStudio.locator('[data-download-link]').getAttribute('href')==='#studio-platform-downloads');
 await mobileStudio.getByRole('link',{name:'MusicXML 예제',exact:true}).click();
 await mobileStudio.getByRole('link',{name:'Studio 설치 파일 보기'}).click();
 await mobileStudio.waitForURL(url=>url.hash==='#download');
 check('mobile guide leads to desktop platform links',await mobileStudio.locator('#studio-platform-downloads a').count()===3);
 const unknownStudio=await browser.newPage({ userAgent:'Studio browser test' });
 await unknownStudio.addInitScript(()=>{
   Object.defineProperty(navigator,'userAgentData',{ value:undefined });
   Object.defineProperty(navigator,'platform',{ value:'' });
 });
 await unknownStudio.goto(new URL('studio/#download',base).href);
 await unknownStudio.locator('[data-download-panel] .platform-tabs').waitFor();
 check('unknown desktop can choose a platform without guessing the installer',await unknownStudio.locator('[data-download-link]').getAttribute('href')==='#studio-platform-downloads');
 const unconfigured=await browser.newPage();
 let unconfiguredGoogleRequests=0;
 await unconfigured.route('https://www.googletagmanager.com/**',route=>{unconfiguredGoogleRequests++;return route.abort();});
 await unconfigured.route('https://ddirori.com/**',async route=>{
   const requested=new URL(route.request().url());
   if(requested.pathname.endsWith('/analytics-config.json'))return route.fulfill({json:{provider:'ga4',enabled:false,measurementId:''}});
   const response=await route.fetch({url:new URL(requested.pathname.slice(1),base).href});
   await route.fulfill({response});
 });
 await unconfigured.goto('https://ddirori.com/score.html');
 await unconfigured.waitForLoadState('networkidle');
 check('unconfigured Ddirori sends no analytics to the legacy property',unconfiguredGoogleRequests===0&&await unconfigured.evaluate(()=>!window.gtag));
 const unavailable=await browser.newPage();
 await unavailable.route('https://ddirori.com/**',async route=>{
   if(new URL(route.request().url()).pathname.endsWith('/analytics.js'))return route.fulfill({status:503,contentType:'text/javascript',body:''});
   const requested=new URL(route.request().url());
   const response=await route.fetch({url:new URL(requested.pathname.slice(1),base).href});
   await route.fulfill({response});
 });
 await unavailable.goto('https://ddirori.com/score.html');
 check('failed analytics does not remove store links',await unavailable.locator('a[href$="/id6808164371"]').count()===3);
 await unavailable.setViewportSize({width:390,height:844});
 await unavailable.getByRole('button',{name:'메뉴 열기'}).click();
 check('failed analytics does not block the mobile menu',await unavailable.getByRole('button',{name:'메뉴 닫기'}).getAttribute('aria-expanded')==='true');
 check('no runtime or asset errors',result.errors.length===0);
 result.browser=await browser.version();
 fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(result,null,2)+'\n');
 console.log(`${result.layouts.length} layouts, ${result.checks.length} checks passed`);
}finally{await browser.close();}
