import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { verifyLessonAudio } from './verify-lesson-audio.mjs';
const root=path.resolve(import.meta.dirname,'..');const dist=path.join(root,'dist');
let checked=0;
const index=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const base=(index.match(/href="([^\"]*)\/score\//)?.[1]??'');
const sheetPath = 'score/sheet-music/bach-bwv-846/';
const catalogPath = 'score/sheet-music/';
const staffPaperPath = 'score/sheet-music/staff-paper/';
const chordsPath = 'score/guides/piano-chords/';
const notesPath = 'score/guides/piano-notes/';
const bassPath = 'score/guides/bass-clef/';
const signaturesPath = 'score/guides/key-signatures/';
const scaleComparisonPath = 'score/guides/major-minor-scales/';
const pianoFingeringPath = 'score/guides/piano-scale-fingering/';
const noteLengthPath = 'score/guides/note-length/';
const dottedNotesPath = 'score/guides/dotted-notes/';
const pickupPath = 'score/guides/pickup-measure/';
const tripletsPath = 'score/guides/triplets/';
const compoundMeterPath = 'score/guides/compound-meter/';
const timeSignaturesPath = 'score/guides/time-signatures/';
const restsPath = 'score/guides/rests/';
const dynamicsPath = 'score/guides/dynamics/';
const expressionPath = 'score/guides/expression-marks/';
const articulationPath = 'score/guides/articulation/';
const trillPath = 'score/guides/trill/';
const tiesAndSlursPath = 'score/guides/ties-and-slurs/';
const repeatPath = 'score/guides/repeat-signs/';
const jumpPath = 'score/guides/jump-signs/';
const pedalPath = 'score/guides/piano-pedal/';
const guitarPath = 'score/guides/guitar-tuning/';
const guitarChordsPath = 'score/guides/guitar-chords/';
const guitarTabPath = 'score/guides/guitar-tab/';
const violinPath = 'score/guides/violin-tuning/';
const ukulelePath = 'score/guides/ukulele-tuning/';
const ukuleleChordsPath = 'score/guides/ukulele-chords/';
const violinFingeringPath = 'score/guides/violin-fingering/';
const recorderFingeringPath = 'score/guides/recorder-fingering/';
const bpmPath = 'score/guides/bpm/';
const tempoPath = 'score/guides/tempo-markings/';
const carolPath = 'score/sheet-music/christmas-carols/';
const metronomePath = 'score/tools/metronome/';
assert(index.includes(`href="${base}/${catalogPath}"`), 'Home links directly to the free sheet catalog');
const sheetMusic = Object.entries(JSON.parse(fs.readFileSync(path.join(root,'src/score-sheets.json'),'utf8')));
const indexedPaths = sheetMusic.map(([,sheet])=>`score/sheet-music/${sheet.slug}`);
const checkedPages = ['index','program','program/excel','score','score/privacy','score/guides/ipad-pdf',chordsPath.slice(0,-1),notesPath.slice(0,-1),bassPath.slice(0,-1),signaturesPath.slice(0,-1),scaleComparisonPath.slice(0,-1),pianoFingeringPath.slice(0,-1),noteLengthPath.slice(0,-1),dottedNotesPath.slice(0,-1),pickupPath.slice(0,-1),tripletsPath.slice(0,-1),compoundMeterPath.slice(0,-1),timeSignaturesPath.slice(0,-1),restsPath.slice(0,-1),dynamicsPath.slice(0,-1),expressionPath.slice(0,-1),articulationPath.slice(0,-1),trillPath.slice(0,-1),tiesAndSlursPath.slice(0,-1),repeatPath.slice(0,-1),jumpPath.slice(0,-1),pedalPath.slice(0,-1),guitarPath.slice(0,-1),guitarChordsPath.slice(0,-1),guitarTabPath.slice(0,-1),violinPath.slice(0,-1),ukulelePath.slice(0,-1),ukuleleChordsPath.slice(0,-1),violinFingeringPath.slice(0,-1),recorderFingeringPath.slice(0,-1),bpmPath.slice(0,-1),tempoPath.slice(0,-1),metronomePath.slice(0,-1),catalogPath.slice(0,-1),staffPaperPath.slice(0,-1),carolPath.slice(0,-1),sheetPath.slice(0,-1),...indexedPaths,'play','play/beta','studio','support','privacy'];
for(const name of checkedPages){
 const html=fs.readFileSync(path.join(dist,name==='index'?'index.html':name+'/index.html'),'utf8');
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1,`${name}: one heading`);
 assert(html.includes(`https://ddirori.com${name==='index'?'/':'/'+name+'/'}`),`${name}: canonical`);
 assert(html.includes(`name="robots" content="${base||name==='play/beta'?'noindex,nofollow':'index,follow'}"`),`${name}: production indexing / staging exclusion`);
 assert(!/href="https:\/\/in-c\.mannlab\.app\/(?:clef-and-staff\/)?(?:support|privacy)\.html/.test(html),
   `${name}: no legacy support links`);
 assert(html.includes('© 2026 MannLab. All rights reserved.'),`${name}: operator copyright`);
 if (html.includes('class="service-dropdown"')) {
  const nav=html.match(/<div class="service-dropdown">(.*?)<\/div>/s)[1];
  assert(nav.includes('href="'+base+'/program/"'),name+': program navigation');
 }
 if (html.includes('class="footer-links"')) {
  assert(html.slice(html.indexOf('class="footer-links"')).includes('href="'+base+'/program/"'),name+': program footer');
 }
 assert(html.includes('assets/font-subset.woff2" as="font"'),`${name}: preload the small font`);
 for(const [,attribute,value]of html.matchAll(/(href|src)="([^\"]+)"/g)){
  if(!value.startsWith('/'))continue;
  const url=new URL(value,'https://ddirori.com');
  const local=url.pathname.slice(base.length).replace(/^\//,'');
  const file=path.join(dist,local.endsWith('/')?local+'index.html':local);
  assert(fs.existsSync(file),`${name}: missing ${attribute} ${value}`);checked++;
 }
}
const programHome=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const program=fs.readFileSync(path.join(dist,'program/index.html'),'utf8');
const editorDir=path.join(dist,'program/editor');
const editorHtml=fs.readFileSync(path.join(editorDir,'index.html'),'utf8');
assert(fs.existsSync(path.join(dist,'assets/program-preview.png')));
const programIcon=fs.readFileSync(path.join(dist,'assets/program-icon.svg'),'utf8');
assert(programIcon.includes('data-rhythm="64-64-dotted32"') && programIcon.includes('aria-label="띠로리 프로그램"'));
const touch=fs.readFileSync(path.join(dist,'assets/program-touch.png'));
assert.deepEqual([touch.readUInt32BE(16),touch.readUInt32BE(20)],[180,180]);
for (const html of [program,fs.readFileSync(path.join(dist,'program/excel/index.html'),'utf8'),editorHtml]){
  const root=html===editorHtml?'../..':base;
  assert(html.includes('rel="icon" href="'+root+'/assets/program-icon.svg"'));
  assert(html.includes('rel="apple-touch-icon" sizes="180x180" href="'+root+'/assets/program-touch.png"'));
}
assert(program.includes('content="https://ddirori.com/assets/program-preview.png"'));
assert(programHome.includes('class="program-tile" href="'+base+'/program/"'));
assert(program.includes('href="'+base+'/program/editor/#sample"'));
assert(program.includes('href="'+base+'/program/sample/recital.pdf"'));
assert(program.includes('href="'+base+'/program/sample/recital.xlsx"'));
assert(fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8').includes('<loc>https://ddirori.com/program/</loc>'));
for(let n=1;n<=5;n++) assert(fs.existsSync(path.join(dist,'program/sample/page-'+n+'.webp')));
for(const design of ['garden','moon','rhythm','forest','strings','woodwind','brass','percussion','guitar']){
 assert(program.includes('data-design="'+design+'"'));
 for(const file of ['recital.pdf',...Array.from({length:5},(_,i)=>'page-'+(i+1)+'.webp')])
   assert(fs.existsSync(path.join(dist,'program/sample',design,file)));
}
assert(editorHtml.includes("connect-src 'self'") && editorHtml.includes("script-src 'self';"));
assert(!/analytics|googletag|main\.js|https?:\/\//i.test(editorHtml));
for (const [,file] of editorHtml.matchAll(/(?:src|href)="([^"]+)"/g)) {
  assert(fs.existsSync(path.join(editorDir,file)), 'Missing editor resource '+file);
}
for(const [route,entity,cover] of [['program','WebApplication',1],['program/excel','Article',2]]){
 const page = fs.readFileSync(path.join(dist,route,'index.html'),'utf8');
 const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'];
 const app = graph.find(node=>node['@type']===entity);
 assert.equal(app.url,'https://ddirori.com/'+route+'/');
 assert(page.includes('name="description" content="'+app.description+'"'));
 assert(!app.review && !app.aggregateRating);
 if(entity==='WebApplication')assert(app.offers.price===0 && page.includes('무료'));
 assert(page.includes('src="'+base+'/program/sample/page-'+cover+'.webp"'));
 assert(fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8').includes('<image:loc>https://ddirori.com/program/sample/page-'+cover+'.webp</image:loc>'));
}
assert(editorHtml.includes('src="../../program-events.js"'));
assert(editorHtml.indexOf('program-events.js') < editorHtml.indexOf('<script type="module"'),
       'Register the listener before the editor module runs');
assert(!fs.readFileSync(path.join(dist,'program/usage.html'),'utf8').includes('{{programMeasurement}}'));
const score=fs.readFileSync(path.join(dist,'score/index.html'),'utf8');
const scorePolicy=fs.readFileSync(path.join(dist,'score/privacy/index.html'),'utf8');
assert(score.includes(`href="${base}/score/privacy/"`), 'Score links to its app privacy policy');
assert(scorePolicy.includes('<h1>띠로리 스코어 개인정보 처리방침</h1>'));
assert(scorePolicy.includes('음성 검색') && scorePolicy.includes('마이크 권한'));
assert(scorePolicy.includes('문의와 삭제 요청') && scorePolicy.includes('href="mailto:'));
assert(scorePolicy.includes(`href="${base}/privacy/"`), 'Website privacy notice remains separate');
const catalog=fs.readFileSync(path.join(dist,catalogPath,'index.html'),'utf8');
assert(score.includes(`href="${base}/${catalogPath}"`), 'Score links to the free sheet catalog');
const expression = fs.readFileSync(path.join(dist,expressionPath,'index.html'),'utf8');
assert(score.includes(`href="${base}/${expressionPath}" data-track-event="score_expression_marks_open"`));
assert.equal([...expression.matchAll(/<th scope="row">/g)].length, 10);
assert.deepEqual(
  [...expression.matchAll(/href="([^"]+)" data-track-event="score_expression_detail_click"/g)].map(([,url])=>url),
  [`${base}/${dynamicsPath}#dynamics-listen`,`${base}/${tempoPath}#tempo-compare`,`${base}/${articulationPath}#articulation-listen`],
);
assert(expression.includes(`href="${base}/${catalogPath}twinkle-twinkle/#score-practice" data-track-event="score_expression_sheet_click"`));
assert(catalog.includes('<title>무료 피아노 악보 PDF 모음 · 초보 연습곡과 한글 계이름 | 띠로리 스코어</title>'));
const twoHandPractice=catalog.match(/<section aria-labelledby="two-hand-practice">[\s\S]*?<\/section>/)?.[0]??'';
const catalogPdfs=[...catalog.replace(twoHandPractice,'').matchAll(/href="([^"]+\.pdf)" download data-track-early-download/g)].map(([,href])=>href);
assert.deepEqual(catalogPdfs.sort(), [
  ...sheetMusic.map(([,sheet])=>`${base}/assets/${sheet.slug}.pdf`),
  `${base}/assets/bach-bwv-846-prelude.pdf`,
  `${base}/assets/beginner-piano-three-songs-a4.pdf`,
].sort(), 'The main list and its bundle link each published PDF exactly once');
assert(catalog.includes('href="#two-hand-practice" data-track-event="score_two_hand_practice_open"'));
assert.deepEqual([...twoHandPractice.matchAll(/href="([^"]+)" data-track-event="score_two_hand_practice_pick"/g)].map(([,href])=>href),
  [`${base}/${notesPath}#grand-staff-practice`,`${base}/${catalogPath}chopsticks/#score-practice-audio`,`${base}/${sheetPath}#practice-tip`]);
assert.deepEqual([...twoHandPractice.matchAll(/href="([^"]+)" download data-track-early-download/g)].map(([,href])=>href),
  [`${base}/assets/chopsticks.pdf`,`${base}/assets/bach-bwv-846-prelude.pdf`]);
assert(twoHandPractice.includes(`href="${base}/score/guides/ipad-pdf/#import-pdf" data-track-event="score_two_hand_ipad_guide_open"`));
assert(catalog.includes('data-track-location="catalog_beginner_bundle"'));
assert(catalog.includes('초보 연습곡 3곡 PDF 받기'));
const beginnerBundle=fs.readFileSync(path.join(dist,'assets','beginner-piano-three-songs-a4.pdf'));
assert.equal(beginnerBundle.subarray(0,5).toString(),'%PDF-');
assert.equal((beginnerBundle.toString('latin1').match(/\/Type \/Page\b/g) || []).length,3);
const catalogNotes=[...catalog.matchAll(/class="score-catalog-notes" href="([^"]+)"\s+data-track-event="score_sheet_note_names_click" data-track-location="catalog_notes"/g)].map(([,href])=>href);
const catalogPracticeSheets=sheetMusic.filter(([,sheet])=>sheet.showPracticeNotes);
assert.deepEqual(catalogNotes.sort(),catalogPracticeSheets.map(([,sheet])=>`${base}/${catalogPath}${sheet.slug}/#score-practice`).sort());
for (const [,sheet] of catalogPracticeSheets) {
 const detail=fs.readFileSync(path.join(dist,catalogPath,sheet.slug,'index.html'),'utf8');
 assert(detail.includes('id="score-practice"') && detail.includes('class="score-practice-measures"'), `${sheet.slug} has the practice destination`);
}
assert(catalog.includes('aria-label="징글벨 후렴 계이름 보기"'));
const beginner = catalog.match(/<section[^>]+aria-labelledby="beginner-scores"[\s\S]*?<\/section>/)?.[0] ?? '';
const starterLinks=[...beginner.matchAll(/href="([^"]+)"[^>]*data-track-event="score_beginner_pick_click"[^>]*data-track-content-slug="([^"]+)"/g)]
  .map(([,href,slug])=>[href,slug]);
assert.deepEqual(starterLinks,['nabiya','twinkle-twinkle','jingle-bells','gohyangui-bom']
  .map(slug=>[`${base}/${catalogPath}${slug}/#score-practice`,slug]));
assert(catalog.indexOf('id="beginner-scores"')<catalog.indexOf('id="one-hand"'));
assert(catalog.includes('href="#beginner-scores"') && catalog.includes('href="#one-hand"'));
const catalogTools=catalog.match(/<section[^>]+aria-labelledby="catalog-practice-tools"[\s\S]*?<\/section>/)?.[0] ?? '';
assert(catalogTools.includes(`href="${base}/${metronomePath}"`));
assert(score.includes(`href="${base}/${metronomePath}"`));
assert(catalogTools.includes(`href="${base}/${chordsPath}"`));
assert(score.includes(`href="${base}/${chordsPath}"`));
const chords = fs.readFileSync(path.join(dist,chordsPath,'index.html'),'utf8');
assert.equal((chords.match(/class="score-chord-card"/g) || []).length, 10);
const seventhComparison = chords.match(/data-chord-comparison>([\s\S]*?)<\/section>/)?.[1] ?? '';
assert(chords.includes('href="#seventh-chords"'));
assert.deepEqual([...seventhComparison.matchAll(/data-chord="([^"]+)" data-midi="([^"]+)"/g)]
  .map(([,symbol,midi])=>[symbol,midi]),[['C','60 64 67'],['C7','60 64 67 70'],['Cmaj7','60 64 67 71']]);
assert.match(seventhComparison, /style="--key-position:6" data-selected/);
assert(chords.includes(`href="${base}/assets/piano-chords-c-major-a4.pdf" download data-track-early-download`));
assert(chords.includes('data-track-location="chord_guide_pdf"'));
assert.equal(fs.readFileSync(path.join(dist,'assets/piano-chords-c-major-a4.pdf')).subarray(0,5).toString(),'%PDF-');
assert.match(chords, /href="#chord-accompaniment" data-track-event="score_chord_accompaniment_open"/);
assert.match(chords, /href="#chord-transpose" data-track-event="score_chord_transpose_open"/);
assert(chords.includes('href="#c-major-chords"'));
const transposed = [...chords.matchAll(/data-transpose-key="([^"]+)"><th[^>]*>[^<]+<\/th>((?:<td>[^<]+<\/td>){4})<\/tr>/g)]
  .map(([,key,cells])=>[key,...Array.from(cells.matchAll(/<td>([^<]+)<\/td>/g), ([,chord])=>chord)]);
assert.deepEqual(transposed, [
  ['C','C','G','Am','F'], ['D♭','D♭','A♭','B♭m','G♭'], ['D','D','A','Bm','G'],
  ['E♭','E♭','B♭','Cm','A♭'], ['E','E','B','C♯m','A'], ['F','F','C','Dm','B♭'],
  ['F♯','F♯','C♯','D♯m','B'], ['G','G','D','Em','C'], ['A♭','A♭','E♭','Fm','D♭'],
  ['A','A','E','F♯m','D'], ['B♭','B♭','F','Gm','E♭'], ['B','B','F♯','G♯m','E'],
]);
assert(chords.includes(`href="${base}/${metronomePath}?bpm=60"`));
const accompaniment = chords.match(/aria-labelledby="chord-accompaniment"\s+data-sample-event="score_chord_accompaniment_play"([\s\S]*?)<\/section>/)?.[1] ?? '';
assert.deepEqual([...accompaniment.matchAll(/<tr><th scope="row">([^<]+)<\/th><td>([^<]+)<\/td><td>([^<]+)<\/td><\/tr>/g)]
  .map(([,bar,keys,beats])=>[bar,keys,beats]),[
  ['1. C','도(C3) · 미(E3) · 솔(G3)','도 → 미 → 솔 → 미'],
  ['2. F','파(F3) · 라(A3) · 도(C4)','파 → 라 → 도 → 라'],
]);
for (const sample of ['block','broken']) {
  const audio = `piano-accompaniment-${sample}-60.wav`;
  assert(accompaniment.includes(`data-guide-sample="${sample}"`));
  assert(accompaniment.includes(`src="${base}/assets/${audio}"`));
  const wave = fs.readFileSync(path.join(dist,'assets',audio));
  assert.equal(wave.subarray(0,4).toString(),'RIFF');
  assert.equal(wave.readUInt32LE(40) / wave.readUInt32LE(28),8);
}

assert(chords.includes(`href="${base}/${catalogPath}twinkle-twinkle/"`));
assert(chords.includes('data-track-event="score_chord_sheet_click"'));
assert(chords.includes('data-track-event="score_store_click"'));
assert(catalogTools.includes(`href="${base}/${notesPath}"`));
const pianoNotes = fs.readFileSync(path.join(dist,notesPath,'index.html'),'utf8');
assert(pianoNotes.includes('href="'+base+'/assets/piano-keyboard-notes-a4.pdf" download data-track-early-download'));
assert(pianoNotes.includes('data-track-location="piano_keyboard_pdf"'));
assert.equal(fs.readFileSync(path.join(dist,'assets/piano-keyboard-notes-a4.pdf')).subarray(0,5).toString(),'%PDF-');
const noteButtons = [...pianoNotes.matchAll(/data-midi="(\d+)" data-piano-note="([A-G][45])"/g)]
  .map(([,midi,pitch]) => [Number(midi),pitch]);
assert.deepEqual(noteButtons,[[60,'C4'],[62,'D4'],[64,'E4'],[65,'F4'],[67,'G4'],[69,'A4'],[71,'B4'],[72,'C5']]);
assert(pianoNotes.includes('href="#piano-key-guide"'));
assert(pianoNotes.includes('tabindex="0" data-piano-shortcuts'));
const pianoShortcuts = [...pianoNotes.matchAll(/data-piano-note="([A-G][45])" aria-keyshortcuts="([A-Z])" data-piano-shortcut="Key\2"/g)]
  .map(([,pitch,key]) => [pitch,key]);
assert.deepEqual(pianoShortcuts,noteButtons.map(([,pitch],index) => [pitch,'ASDFGHJK'[index]]));
const staffNotes = [...pianoNotes.matchAll(/data-staff-note="([A-G][45])" style="--staff-step:(\d+)"/g)]
  .map(([,pitch,step])=>[pitch,Number(step)]);
assert.deepEqual(staffNotes,noteButtons.map(([,pitch],index)=>[pitch,index]));
assert(pianoNotes.includes(`src="${base}/assets/treble-clef.png"`));
assert(pianoNotes.includes('아래 첫 덧줄') && pianoNotes.includes('솔·미·미'));
assert(pianoNotes.includes('href="#first-measure"') && pianoNotes.includes('id="first-measure"'));
assert(pianoNotes.includes(`src="${base}/assets/dynamics-steady.wav"`));
const firstMeasure = pianoNotes.match(/<section[^>]+id="first-measure"[\s\S]*?<\/section>/)?.[0] ?? '';
const grandStaff = pianoNotes.match(/<section[^>]+id="grand-staff-practice"[\s\S]*?<\/section>/)?.[0] ?? '';
for (const measure of [firstMeasure, grandStaff]) {
  assert.deepEqual([...measure.matchAll(/data-example-note="([CG]4)" style="--staff-step:(\d+)"/g)]
    .map(([, pitch, step])=>[pitch,Number(step)]),[['C4',0],['C4',0],['G4',4],['G4',4]]);
}
assert(grandStaff.includes('data-bass-note="C3" style="--staff-step:3"'));
assert(grandStaff.includes(`href="${base}/${catalogPath}twinkle-twinkle/#score-practice"`));
assert(grandStaff.includes(`src="${base}/assets/twinkle-grand-staff-80.wav"`));
const grandStaffWave=fs.readFileSync(path.join(dist,'assets','twinkle-grand-staff-80.wav'));
assert.equal(grandStaffWave.subarray(8,12).toString(),'WAVE');
assert.equal(grandStaffWave.readUInt32LE(40) / grandStaffWave.readUInt32LE(28),3);
assert.deepEqual([...pianoNotes.matchAll(/data-midi="(\d+)" data-piano-note="([A-G]♯4)" data-piano-alias="([A-G]♭4)"\s+data-piano-staff-base="([A-G]4)" aria-keyshortcuts="([A-Z])"/g)]
  .map(([,midi,sharp,flat,staff,key]) => [Number(midi),sharp,flat,staff,key]),
  [[61,'C♯4','D♭4','C4','W'],[63,'D♯4','E♭4','D4','E'],[66,'F♯4','G♭4','F4','T'],[68,'G♯4','A♭4','G4','Y'],[70,'A♯4','B♭4','A4','U']]);
assert.deepEqual([...pianoNotes.matchAll(/class="score-note-black-key" type="button" style="--key-position:(\d+)"/g)]
  .map(([,position]) => Number(position)),[1,2,4,5,6]);
for (const slug of ['twinkle-twinkle','nabiya']) {
  assert(pianoNotes.includes(`href="${base}/${catalogPath}${slug}/"`));
  assert(pianoNotes.includes(`data-track-content-slug="${slug}"`));
}
assert(pianoNotes.includes(`href="${base}/${bassPath}"`));
const bass = fs.readFileSync(path.join(dist,bassPath,'index.html'),'utf8');
assert(!bass.includes('data-piano-shortcut'));
assert(bass.includes(`href="${base}/${notesPath}#grand-staff-practice"`));
assert(bass.includes(`<link rel="canonical" href="https://ddirori.com/${bassPath}">`));
const bassButtons = [...bass.matchAll(/data-midi="(\d+)" data-piano-note="([A-G][234])"/g)]
  .map(([,midi,pitch])=>[Number(midi),pitch]);
assert.deepEqual(bassButtons,[[43,'G2'],[45,'A2'],[47,'B2'],[48,'C3'],[50,'D3'],[52,'E3'],[53,'F3'],[55,'G3'],[57,'A3'],
  [59,'B3'],[60,'C4'],[62,'D4'],[64,'E4']]);
const bassStaff = [...bass.matchAll(/data-staff-note="([A-G][234])" style="--staff-step:(\d+)"/g)]
  .map(([,pitch,step])=>[pitch,Number(step)]);
assert.deepEqual(bassStaff.map(([pitch])=>pitch),bassButtons.map(([,pitch])=>pitch));
assert.deepEqual(bassStaff.map(([,step])=>step),[0,1,2,3,4,5,6,7,8,0,1,2,3]);
assert(bass.includes(`src="${base}/assets/bass-clef.png"`));
assert(bass.includes(`href="${base}/${sheetPath}"`));
assert(bass.includes('data-note-location="bass_clef_guide"'));
assert(bass.includes('data-note-event="score_bass_ledger_note_play"'));
assert(bass.includes('href="#bass-note-quiz" data-track-event="score_bass_quiz_open"'));
const quiz=bass.match(/<ol class="score-bass-quiz-cards"[^>]*>([\s\S]*?)<\/ol>/)?.[1]??'';
assert.deepEqual([...quiz.matchAll(/--staff-step:(\d+)"[^]*?data-bass-quiz-note="([A-G][23])"/g)]
  .map(([,step,pitch])=>[Number(step),pitch]),[[0,'G2'],[3,'C3'],[6,'F3']]);
assert(!quiz.includes('<details open') && !quiz.includes('score-staff-label'));
assert(pianoNotes.includes(`href="${base}/${signaturesPath}"`));
const signatures = fs.readFileSync(path.join(dist,signaturesPath,'index.html'),'utf8');
const scaleComparison=fs.readFileSync(path.join(dist,scaleComparisonPath,'index.html'),'utf8');
for (const page of [signatures,pianoNotes]) {
  assert(page.includes(`href="${base}/${scaleComparisonPath}" data-track-event="score_scale_compare_open"`));
}
assert(scaleComparison.includes(`href="${base}/${signaturesPath}#key-lookup"`));
assert(scaleComparison.includes(`href="${base}/${notesPath}#piano-key-guide"`));
assert.deepEqual([...scaleComparison.matchAll(/data-scale-midi="(\d+)"/g)].map(([,midi])=>Number(midi)),
  [60,62,64,65,67,69,71,72,60,62,63,65,67,68,70,72]);
assert(scaleComparison.includes('반음</strong> 미–파, 시–높은 도'));
assert(scaleComparison.includes('반음</strong> 레–미♭, 솔–라♭'));
const pianoFingering=fs.readFileSync(path.join(dist,pianoFingeringPath,'index.html'),'utf8');
assert.deepEqual([...pianoFingering.matchAll(/data-fingering-midi="(\d+)"/g)].map(([,midi])=>Number(midi)),
  [60,62,64,65,67,69,71,72]);
assert.deepEqual([...pianoFingering.matchAll(/<td(?: class="score-scale-crossing")?>([1-5])<\/td>/g)].map(([,finger])=>Number(finger)),
  [1,2,3,1,2,3,4,5,5,4,3,2,1,3,2,1]);
assert.equal((pianoFingering.match(/class="score-scale-crossing"/g) || []).length,2);
assert(pianoFingering.includes(`src="${base}/assets/piano-scale-major-80.wav"`));
assert(pianoFingering.includes(`href="${base}/${metronomePath}?bpm=60"`));
assert(pianoFingering.includes(`href="${base}/${scaleComparisonPath}"`));
for (const page of [pianoNotes,scaleComparison]) {
  assert(page.includes(`href="${base}/${pianoFingeringPath}" data-track-event="score_piano_scale_fingering_open"`));
}
for (const mode of ['major','natural-minor']) {
  const file=`assets/piano-scale-${mode}-80.wav`;
  assert(scaleComparison.includes(`data-guide-sample="${mode}" src="${base}/${file}"`));
  const wave=fs.readFileSync(path.join(dist,file));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(40),wave.readUInt32LE(24)*6*2);
}
assert(signatures.includes(`href="${base}/${catalogPath}fur-elise/" data-track-event="score_piano_notes_sheet_click"`));
assert(signatures.includes('data-note-location="key_signature_guide"'));
assert(signatures.includes(`src="${base}/score-key-signatures.js"`));
assert.deepEqual([...signatures.matchAll(/data-key-signature="(-?\d+)"/g)].map(([,count])=>Number(count)),
  [0,1,2,3,4,5,6,7,-1,-2,-3,-4,-5,-6,-7]);
assert.deepEqual([...signatures.matchAll(/data-midi="(\d+)"/g)].map(([,midi])=>Number(midi)),[65,66,71,70,75,74,66,67,73,70,75,69]);
assert(signatures.includes('href="#signature-note-practice" data-track-event="score_key_signature_practice_open"'));
const signaturePractice=signatures.match(/aria-labelledby="signature-note-practice"[^>]*>([\s\S]*?)<\/section>/)?.[1]??'';
assert.deepEqual([...signaturePractice.matchAll(/<details data-signature-answer="([^"]+)">/g)].map(([,id])=>id),
  ['two-sharps','two-flats']);
assert.deepEqual([...signaturePractice.matchAll(/--staff-step:(\d+);--signature-index:\d">([♯♭])<\/span>/g)]
  .map(([,step,glyph])=>[Number(step),glyph]),[[10,'♯'],[7,'♯'],[6,'♭'],[9,'♭']]);
assert.deepEqual([...signaturePractice.matchAll(/class="score-staff-note" style="--staff-step:(\d+)"/g)]
  .map(([,step])=>Number(step)),[3,4,7,6,9,5]);
assert(signatures.includes('href="#accidental-practice" data-track-event="score_accidental_jump"'));
assert(signatures.includes('data-sample-event="score_accidental_sample_play"'));
assert.deepEqual([...signatures.matchAll(/data-example-midi="(\d+)"/g)].map(([,midi])=>Number(midi)),
  [65,65,66,66,66,65]);
for (const sample of ['natural','sharp']) {
  const file=`assets/accidental-${sample}-two-bars-80.wav`;
  assert(signatures.includes(`data-guide-sample="${sample}"\n                 src="${base}/${file}"`));
  const wave=fs.readFileSync(path.join(dist,file));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(40),wave.readUInt32LE(24)*3*2);
}
for (const kind of ['sharp','flat']) {
  assert(signatures.includes(`src="${base}/assets/key-signature-${kind}.png"`));
}
const noteLength = fs.readFileSync(path.join(dist,noteLengthPath,'index.html'),'utf8');
assert(noteLength.includes(`<link rel="canonical" href="https://ddirori.com/${noteLengthPath}">`));
assert(noteLength.includes('href="#quarter-pattern" data-track-event="score_quarter_pattern_open"'));
const quarterPattern=noteLength.match(/aria-labelledby="quarter-pattern"[^>]*>([\s\S]*?)<\/section>/)?.[1]??'';
assert(quarterPattern.includes('data-quarter-pattern-choices hidden'));
assert.deepEqual([...quarterPattern.matchAll(/<input type="checkbox"[^>]*( checked)?>/g)]
  .map(([input])=>input.endsWith(' checked>')),[true,false,true,false]);
assert(quarterPattern.includes(`data-quarter-pattern-audio src="${base}/assets/quarter-pattern-1010-80.wav"`));
for (let index=0;index<16;index+=1) {
  const pattern=index.toString(2).padStart(4,'0');
  const wave=fs.readFileSync(path.join(dist,'assets',`quarter-pattern-${pattern}-80.wav`));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(40),wave.readUInt32LE(24)*3*2);
}
assert(noteLength.includes(`data-rhythm-example src="${base}/assets/hometown-spring-rhythm.wav"`));
assert(noteLength.includes(`href="${base}/${catalogPath}gohyangui-bom/" data-track-event="score_rhythm_sheet_click"`));
assert(noteLength.includes(`href="${base}/${metronomePath}?bpm=80"`));
const rhythmWave = fs.readFileSync(path.join(dist,'assets/hometown-spring-rhythm.wav'));
assert.equal(rhythmWave.subarray(8,12).toString(),'WAVE');
assert.equal(rhythmWave.readUInt32LE(40),rhythmWave.readUInt32LE(24)*3*2);
assert(noteLength.includes(`data-note-duration-comparison src="${base}/assets/note-duration-comparison-80.wav"`));
for(const icon of ['whole','half','quarter','eighth','sixteenth']){
  assert(noteLength.includes(`src="${base}/assets/${icon}-note.png"`));
}
const durationWave=fs.readFileSync(path.join(dist,'assets/note-duration-comparison-80.wav'));
const durationRate=durationWave.readUInt32LE(24);
assert.equal(durationRate,22050);
assert.equal(durationWave.readUInt32LE(40),durationRate*15*2);
function peakInDurationSample(from,to){
  let peak=0;
  for(let i=Math.ceil(from*durationRate);i<Math.floor(to*durationRate);i++){
    peak=Math.max(peak,Math.abs(durationWave.readInt16LE(44+i*2)));
  }
  return peak;
}
for(const [index,length] of [3,1.5,0.75,0.375,0.1875].entries()){
  const end=index*3+length;
  assert(peakInDurationSample(end-.048,end-.032)>500,'The tone reaches its note length');
  if(index>0){
    assert.equal(peakInDurationSample(end+.035,end+.065),0,'The tone ends at the expected boundary');
  }
}
assert(peakInDurationSample(12.754,12.763)>300,'The metronome clicks after the sixteenth note ends');
const pickup = fs.readFileSync(path.join(dist,pickupPath,'index.html'),'utf8');
assert(noteLength.includes(`href="${base}/${pickupPath}"`));
assert(pickup.includes(`src="${base}/assets/fur-elise.png"`));
assert(pickup.includes(`src="${base}/assets/fur-elise-pickup-80.wav"`));
assert(pickup.includes(`href="${base}/${catalogPath}fur-elise/" data-track-event="score_pickup_sheet_click"`));
const pickupWave = fs.readFileSync(path.join(dist,'assets/fur-elise-pickup-80.wav'));
assert.equal(pickupWave.subarray(8,12).toString(),'WAVE');
assert.equal(pickupWave.readUInt32LE(24),22050);
assert.equal(pickupWave.readUInt32LE(40),22050*3*2);
const triplets = fs.readFileSync(path.join(dist,tripletsPath,'index.html'),'utf8');
assert(noteLength.includes(`href="${base}/${tripletsPath}"`));
assert(triplets.includes(`href="${base}/${metronomePath}?bpm=80" data-track-event="score_triplet_practice_click"`));
assert(triplets.includes(`href="${base}/${staffPaperPath}" data-track-event="score_triplet_practice_click"`));
assert(triplets.includes('<div class="score-triplets-bracket"><span>3</span></div>'));
for (const count of ['two','three']) {
  const asset = `beat-divided-${count}-80.wav`;
  assert(triplets.includes(`src="${base}/assets/${asset}"`));
  const wave = fs.readFileSync(path.join(dist,'assets',asset));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(24),22050);
  assert.equal(wave.readUInt32LE(40),22050*3*2);
}
const compoundMeter = fs.readFileSync(path.join(dist,compoundMeterPath,'index.html'),'utf8');
const timeSignatures = fs.readFileSync(path.join(dist,timeSignaturesPath,'index.html'),'utf8');
assert(compoundMeter.includes(`href="${base}/${timeSignaturesPath}"`));
assert(fs.readFileSync(path.join(dist,noteLengthPath,'index.html'),'utf8').includes(`href="${base}/${timeSignaturesPath}"`));
assert.deepEqual([...timeSignatures.matchAll(/<tr><th scope="row">([^<]+)<\/th><td>([^<]+)<\/td><td>([^<]+)<\/td><\/tr>/g)]
  .map(([,meter,length,beats])=>[meter,length,beats]),
  [['2/4','4분음표 2개','두 박'],['3/4','4분음표 3개','세 박'],['4/4','4분음표 4개','네 박'],['6/8','8분음표 6개','셋씩 묶어 두 박']]);
for (const [key,slug,beats,beatType,eighthsPerBar] of [
  ['two-four','nabiya',2,4,4],['three-four','chopsticks',3,4,6],
  ['four-four','twinkle-twinkle',4,4,8],['six-eight','silent-night',6,8,6],
]) {
  const {score: studioScore} = JSON.parse(fs.readFileSync(path.join(dist,'assets/studio-scores',slug+'.json'),'utf8'));
  assert.deepEqual(studioScore.parts[0].staves[0].measures[0].timeSignature,{beats,beatType});
  assert(timeSignatures.includes(`href="${base}/${catalogPath}${slug}/#score-practice" data-track-event="score_time_signature_sheet_click"`));
  assert(timeSignatures.includes(`data-guide-sample="${key}" src="${base}/assets/meter-${key}-click.wav"`));
  const wave=fs.readFileSync(path.join(dist,'assets',`meter-${key}-click.wav`));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(40), 2 * eighthsPerBar * 7350 * 2);
}
assert(triplets.includes(`href="${base}/${compoundMeterPath}"`));
assert(compoundMeter.includes(`src="${base}/assets/silent-night.png"`));
assert(compoundMeter.includes(`href="${base}/${catalogPath}silent-night/" data-track-event="score_compound_meter_sheet_click"`));
for (const name of ['six-eight-click','three-four-click','silent-night-60']) {
  const asset = `meter-${name}.wav`;
  assert(compoundMeter.includes(`src="${base}/assets/${asset}"`));
  const wave = fs.readFileSync(path.join(dist,'assets',asset));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(24),22050);
  assert.equal(wave.readUInt32LE(40),22050*4*2);
}
const rests = fs.readFileSync(path.join(dist,restsPath,'index.html'),'utf8');
assert(noteLength.includes(`href="${base}/${restsPath}"`));
assert(rests.includes(`href="${base}/${catalogPath}gohyangui-bom/" data-track-event="score_rest_sheet_click"`));
for (const type of ['whole','half','quarter','eighth']) {
  assert(rests.includes(`src="${base}/assets/${type}-rest.png" width="160" height="108"`));
}
for (const file of ['rest-practice-80.wav','hometown-spring-rest-80.wav']) {
  assert(rests.includes(`src="${base}/assets/${file}"`));
  const wave = fs.readFileSync(path.join(dist,'assets',file));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(24),22050);
  assert.equal(wave.readUInt32LE(40),22050*3*2);
}
const dynamics = fs.readFileSync(path.join(dist,dynamicsPath,'index.html'),'utf8');
assert(noteLength.includes(`href="${base}/${dynamicsPath}"`));
assert.equal((dynamics.match(/<audio controls preload="none"/g) || []).length,3);
assert(dynamics.includes(`href="${base}/${catalogPath}twinkle-twinkle/" data-track-event="score_dynamics_sheet_click"`));
for (const name of ['steady','crescendo','diminuendo']) {
  assert(dynamics.includes(`src="${base}/assets/dynamics-${name}.wav"`));
  const wave = fs.readFileSync(path.join(dist,'assets',`dynamics-${name}.wav`));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(40),wave.readUInt32LE(24)*3*2);
}
const articulation = fs.readFileSync(path.join(dist,articulationPath,'index.html'),'utf8');
assert(dynamics.includes(`href="${base}/${articulationPath}"`));
const trill = fs.readFileSync(path.join(dist,trillPath,'index.html'),'utf8');
assert(articulation.includes(`href="${base}/${trillPath}"`) && pianoNotes.includes(`href="${base}/${trillPath}"`));
assert(trill.includes(`href="${base}/${notesPath}"`) && trill.includes(`href="${base}/${articulationPath}"`));
assert.equal((trill.match(/<audio controls preload="none"/g) || []).length,2);
assert.equal((trill.match(/class="score-trill-symbol"/g) || []).length,1);
for (const kind of ['held','alternating']) {
  const file = `trill-${kind}-80.wav`;
  assert(trill.includes(`src="${base}/assets/${file}"`));
  const wave = fs.readFileSync(path.join(dist,'assets',file));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(24),22050);
  assert.equal(wave.readUInt32LE(40),33075*2);
}
assert.equal((articulation.match(/<audio controls preload="none"/g) || []).length,2);
assert(articulation.includes(`href="${base}/${catalogPath}canon-in-d/" data-track-event="score_articulation_sheet_click"`));
const [shortNotes, joinedNotes] = ['staccato','legato'].map(name=>{
  assert(articulation.includes(`src="${base}/assets/articulation-${name}.wav"`));
  const wave=fs.readFileSync(path.join(dist,'assets',`articulation-${name}.wav`));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(24),22050);
  assert.equal(wave.readUInt32LE(40),22050*3*2);
  return wave;
});
const frameUntil = seconds=>44 + Math.round(22050*seconds)*2;
assert(shortNotes.subarray(44,frameUntil(.24)).equals(joinedNotes.subarray(44,frameUntil(.24))));
assert(shortNotes.subarray(frameUntil(.3),frameUntil(.72)).every(value=>value===0));
assert(joinedNotes.subarray(frameUntil(.3),frameUntil(.72)).some(value=>value!==0));
const tiesAndSlurs = fs.readFileSync(path.join(dist,tiesAndSlursPath,'index.html'),'utf8');
assert(articulation.includes(`href="${base}/${tiesAndSlursPath}"`));
assert(tiesAndSlurs.includes(`href="${base}/${staffPaperPath}" data-track-event="score_ties_slurs_practice_click"`));
const dottedNotes = fs.readFileSync(path.join(dist,dottedNotesPath,'index.html'),'utf8');
assert(noteLength.includes(`href="${base}/${dottedNotesPath}"`));
assert(dottedNotes.includes(`src="${base}/assets/gohyangui-bom.png"`));
assert(dottedNotes.includes(`href="${base}/${catalogPath}gohyangui-bom/" data-track-event="score_dotted_notes_sheet_click"`));
const [twoBeats, threeBeats] = ['hometown-spring-half-note-80.wav','hometown-spring-rest-80.wav'].map(asset=>{
  assert(dottedNotes.includes(`src="${base}/assets/${asset}"`));
  const wave=fs.readFileSync(path.join(dist,'assets',asset));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(24),22050);
  assert.equal(wave.readUInt32LE(40),22050*3*2);
  return wave;
});
assert(twoBeats.subarray(44,frameUntil(1.45)).equals(threeBeats.subarray(44,frameUntil(1.45))));
assert(twoBeats.subarray(frameUntil(1.55),frameUntil(2.22)).every(value=>value===0));
assert(threeBeats.subarray(frameUntil(1.55),frameUntil(2.22)).some(value=>value!==0));
assert(twoBeats.subarray(frameUntil(2.25)).equals(threeBeats.subarray(frameUntil(2.25))));
const [tie, repeatedNote, slur] = ['tie','repeat','slur'].map(name=>{
  const asset = `ties-slurs-${name}-80.wav`;
  assert(tiesAndSlurs.includes(`data-guide-sample="${name}"\n                 src="${base}/assets/${asset}"`));
  const wave = fs.readFileSync(path.join(dist,'assets',asset));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(24),22050);
  assert.equal(wave.readUInt32LE(40),22050*1.5*2);
  return wave;
});
assert(tie.subarray(44,frameUntil(.65)).equals(repeatedNote.subarray(44,frameUntil(.65))));
assert(tie.subarray(44,frameUntil(.65)).equals(slur.subarray(44,frameUntil(.65))));
assert(repeatedNote.subarray(frameUntil(.72),frameUntil(.749)).every(value=>value===0));
assert(tie.subarray(frameUntil(.72),frameUntil(.749)).some(value=>value!==0));
assert(!repeatedNote.subarray(frameUntil(.9)).equals(slur.subarray(frameUntil(.9))));
const repeat = fs.readFileSync(path.join(dist,repeatPath,'index.html'),'utf8');
assert(articulation.includes(`href="${base}/${repeatPath}"`));
assert(repeat.includes(`src="${base}/score-repeat-signs.js"`));
assert(repeat.includes(`href="${base}/${catalogPath}fur-elise/" data-track-event="score_repeat_sheet_click"`));
assert.deepEqual([...repeat.matchAll(/data-repeat-step="(\d+)"/g)].map(match=>match[1]),['1','2','3','4','2','3','5']);
assert(repeat.includes(`src="${base}/assets/fur-elise-repeat-nohl.png" width="660" height="561"`));
const jumps = fs.readFileSync(path.join(dist,jumpPath,'index.html'),'utf8');
assert(repeat.includes(`href="${base}/${jumpPath}"`));
assert(jumps.includes(`href="${base}/${catalogPath}chopsticks/" data-track-event="score_jump_sheet_click"`));
assert(jumps.includes(`src="${base}/assets/segno-mark.png" width="60" height="72"`));
assert.deepEqual([...jumps.matchAll(/data-repeat-key="(\w+)"[\s\S]*?<\/ol>/g)].map(([example,key])=>
  [key,[...example.matchAll(/data-repeat-step="(\d+)"/g)].map(match=>match[1]).join(' ')]),
  [['dc','1 2 3 4 5 1 2 3'],['ds','1 2 3 4 5 2 3']]);
const pedal = fs.readFileSync(path.join(dist,pedalPath,'index.html'),'utf8');
assert(pedal.includes('href="#pedal-types" data-track-event="score_pedal_types_click"'));
assert(pedal.includes('id="pedal-types" tabindex="-1"'));
assert.equal((pedal.match(/<audio controls preload="none"/g) || []).length, 2);
assert(pedal.includes('src="' + base + '/assets/piano-pedal-off.wav"'));
assert(pedal.includes('src="' + base + '/assets/piano-pedal-on.wav"'));
assert(pedal.includes('href="' + base + '/' + catalogPath + 'twinkle-twinkle/" data-track-event="score_pedal_sheet_click"'));
assert(fs.readFileSync(path.join(dist,chordsPath,'index.html'),'utf8').includes('href="' + base + '/' + pedalPath + '"'));
const [pedalOff, pedalOn] = ['off','on'].map(name=>fs.readFileSync(path.join(dist,'assets','piano-pedal-'+name+'.wav')));
for (const wave of [pedalOff, pedalOn]) {
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(24),22050);
  assert.equal(wave.readUInt32LE(40),22050 * 2.5 * 2);
}
const firstRelease = 44 + 22050 * 0.16 * 2;
assert(pedalOff.subarray(0,firstRelease).equals(pedalOn.subarray(0,firstRelease)));
const gapBeforeSecondChord = 44 + 22050 * 2;
const segmentBytes = 2205 * 2;
assert(pedalOff.subarray(gapBeforeSecondChord,gapBeforeSecondChord+segmentBytes).every(sample=>sample===0));
assert(pedalOn.subarray(gapBeforeSecondChord,gapBeforeSecondChord+segmentBytes).some(sample=>sample!==0));
assert(score.includes(`href="${base}/${guitarPath}"`));
const guitar = fs.readFileSync(path.join(dist,guitarPath,'index.html'),'utf8');
assert(guitar.includes(`src="${base}/assets/guitar-tuning/six-strings.wav" data-guitar-sequence="3"`));
assert(guitar.includes('data-guitar-sequence-status>여섯 줄 이어 듣기 · 한 줄당 3초</p>'));
const guitarSequence=fs.readFileSync(path.join(dist,'assets/guitar-tuning/six-strings.wav'));
assert.equal(guitarSequence.subarray(8,12).toString(),'WAVE');
assert.equal(guitarSequence.readUInt32LE(40),guitarSequence.readUInt32LE(28)*18);
assert.equal((guitar.match(/<audio controls preload="none"/g) || []).length, 6);
assert(guitar.includes('data-track-location="guitar_tuning_guide"'));
assert(guitar.includes(`href="${base}/${violinPath}"`));
assert(guitar.includes(`href="${base}/${guitarChordsPath}" data-track-event="score_guitar_chord_open"`));
assert(guitar.includes('href="#guitar-fret-comparison" data-track-event="score_guitar_relative_open"'));
const relativeTable=guitar.match(/<table class="score-guitar-relative-table"[^>]*>([\s\S]*?)<\/table>/)?.[1]??'';
assert.deepEqual([...relativeTable.matchAll(/scope="row">(\d)번 줄<\/th>\s+<td>(\d)번 줄 (\d)프렛<\/td>\s+<td><a[^>]+href="#string-(\d)"[^>]*>([^<]+)<\/a>/g)]
  .map(([,target,reference,fret,destination,name])=>[target,reference,fret,destination,name]),[
  ['5','6','5','5','라 A2'],['4','5','5','4','레 D3'],['3','4','5','3','솔 G3'],
  ['2','3','4','2','시 B3'],['1','2','5','1','높은 미 E4'],
]);
const guitarChords=fs.readFileSync(path.join(dist,guitarChordsPath,'index.html'),'utf8');
assert(guitarChords.includes(`href="${base}/${guitarPath}"`));
assert(guitarChords.includes(`href="${base}/${metronomePath}?bpm=60"`));
assert(guitarChords.includes(`href="${base}/${guitarTabPath}" data-track-event="score_guitar_tab_open"`));
assert(guitarChords.includes('href="#guitar-capo" data-track-event="score_guitar_capo_open"'));
assert(guitarChords.includes('href="#guitar-f-chord" data-track-event="score_guitar_f_open"'));
const easyF = guitarChords.match(/aria-labelledby="guitar-f-chord"\s+data-sample-event="score_guitar_f_play"([\s\S]*?)<\/section>/)?.[1] ?? '';
assert(easyF.includes('data-chord-pattern="xx3211"'));
assert(easyF.includes('4번 줄 3프렛 약지, 3번 줄 2프렛 중지, 2번 줄 1프렛 검지, 1번 줄 1프렛 검지'));
assert(easyF.includes('href="#chord-c"'));
assert(easyF.includes(`href="${base}/${metronomePath}?bpm=60"`));
assert(easyF.includes('data-track-event="score_guitar_f_practice"'));
const capo = guitarChords.match(/aria-labelledby="guitar-capo"\s+data-sample-event="score_guitar_capo_play"([\s\S]*?)<\/section>/)?.[1] ?? '';
assert(guitarChords.includes(`src="${base}/score-guitar-capo.js"`));
assert(capo.includes('data-capo-picker hidden'));
assert.deepEqual([...capo.matchAll(/<option value="(\d)"( selected)?>/g)].map(([,fret,selected])=>[fret,Boolean(selected)]),
  ['0','1','2','3','4','5'].map(fret=>[fret,fret==='2']));
const capoRows = [...capo.matchAll(/<tbody data-capo-fret="(\d)"( hidden)?>([\s\S]*?)<\/tbody>/g)]
  .map(([,fret,hidden,body])=>({
    fret, hidden:Boolean(hidden),
    rows:[...body.matchAll(/<tr><th scope="row">([^<]+)<\/th><td>([^<]+)<\/td><\/tr>/g)],
  }));
assert.deepEqual(capoRows.map(({fret,hidden})=>[fret,hidden]),
  ['0','1','2','3','4','5'].map(fret=>[fret,fret!=='2']));
assert.deepEqual(capoRows.map(({rows})=>rows.map(([,shape])=>shape)),
  Array.from({length:6},()=>['G','Em','C','D','F']));
assert.deepEqual(capoRows.map(({rows})=>rows.map(([, ,sounding])=>sounding)),[
  ['G','Em','C','D','F'], ['A♭','Fm','D♭','E♭','F♯'], ['A','F♯m','D','E','G'],
  ['B♭','Gm','E♭','F','A♭'], ['B','A♭m','E','F♯','A'], ['C','Am','F','G','B♭'],
]);
assert(capo.includes(`data-guide-sample="without_capo" src="${base}/assets/guitar-chord-g.wav"`));
assert(capo.includes(`data-guide-sample="capo_2" src="${base}/assets/guitar-chord-g-capo-2.wav"`));
const capoWave=fs.readFileSync(path.join(dist,'assets','guitar-chord-g-capo-2.wav'));
assert.equal(capoWave.subarray(8,12).toString(),'WAVE');
assert.equal(capoWave.readUInt32LE(40),6*8820*2);
const guitarTab=fs.readFileSync(path.join(dist,guitarTabPath,'index.html'),'utf8');
assert.deepEqual([...guitarTab.matchAll(/data-tab-string="(\d)" data-tab-beat="(\d)" data-tab-fret="(\d)"/g)]
  .map(([,string,beat,fret])=>[Number(string),Number(beat),Number(fret)]),
  [[1,1,0],[1,2,3],[1,4,0],[2,3,1],[2,4,1]]);
for (const destination of [guitarChordsPath,guitarPath,metronomePath+'?bpm=60']) {
  assert(guitarTab.includes(`href="${base}/${destination}"`));
}
const tabFile='assets/guitar-tab-four-beats-60.wav';
assert(guitarTab.includes(`src="${base}/${tabFile}"`));
const tabWave=fs.readFileSync(path.join(dist,tabFile));
assert.equal(tabWave.subarray(8,12).toString(),'WAVE');
assert.equal(tabWave.readUInt32LE(40),tabWave.readUInt32LE(24)*4*2);
assert.deepEqual([...guitarChords.matchAll(/data-chord-pattern="([^"]+)"/g)].map(([,pattern])=>pattern),
  ['320003','022000','x32010','xx0232','xx3211']);
for (const [name,stringsPlayed] of [['g',6],['em',6],['c',5],['d',4],['f',4]]) {
  const asset=`assets/guitar-chord-${name}.wav`;
  assert(guitarChords.includes(`data-guide-sample="${name}" src="${base}/${asset}"`));
  const wave=fs.readFileSync(path.join(dist,asset));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(40),stringsPlayed*8820*2);
}
const guitarLinks=[...guitar.matchAll(/href="#string-(\d)" data-track-event="score_guitar_string_jump"[^]*?<strong>([^<]+)<\/strong>/g)]
  .map(([,number,label])=>[number,label]);
assert.deepEqual(guitarLinks,[['6','낮은 미 E2'],['5','라 A2'],['4','레 D3'],['3','솔 G3'],['2','시 B3'],['1','높은 미 E4']]);
for (const [number] of guitarLinks) {
  assert(guitar.includes('id="string-'+number+'" tabindex="-1"'));
}
const violin = fs.readFileSync(path.join(dist,violinPath,'index.html'),'utf8');
assert.equal((violin.match(/<audio controls preload="none"/g) || []).length, 4);
assert(violin.includes('data-track-location="violin_tuning_guide"'));
assert(violin.includes(`href="${base}/score/#practice-tools"`));
const violinFingering = fs.readFileSync(path.join(dist,violinFingeringPath,'index.html'),'utf8');
for (const source of [violin,signatures]) {
  assert(source.includes(`href="${base}/${violinFingeringPath}" data-track-event="score_violin_scale_open"`));
}
for (const destination of [violinPath,signaturesPath]) {
  assert(violinFingering.includes(`href="${base}/${destination}"`));
}
assert.deepEqual([...violinFingering.matchAll(/data-finger="(\d)" data-scale-pitch="([^"]+)"/g)]
  .map(([,finger,note])=>[Number(finger),note]),
  [[0,'D4'],[1,'E4'],[2,'F#4'],[3,'G4'],[0,'A4'],[1,'B4'],[2,'C#5'],[3,'D5']]);
const violinScaleFile='assets/violin-d-major-ascending-80.wav';
assert(violinFingering.includes(`src="${base}/${violinScaleFile}"`));
const violinScale=fs.readFileSync(path.join(dist,violinScaleFile));
assert.equal(violinScale.subarray(8,12).toString(),'WAVE');
assert.equal(violinScale.readUInt32LE(40),violinScale.readUInt32LE(24)*6*2);
function verifyReferenceWave(file,hertz) {
  const wave = fs.readFileSync(path.join(dist,file));
  const sampleRate = wave.readUInt32LE(24);
  assert.equal(wave.subarray(8,12).toString(), 'WAVE');
  assert.equal(wave.readUInt16LE(22), 1);
  assert.equal(wave.readUInt16LE(34), 16);
  assert.equal(wave.readUInt32LE(40), sampleRate * 4 * 2);
  const crossings = [];
  for (let i=sampleRate; i<3*sampleRate; i++) {
    const before = wave.readInt16LE(42 + i*2);
    const after = wave.readInt16LE(44 + i*2);
    if (before < 0 && after >= 0) crossings.push(i-1 - before/(after-before));
  }
  const measured = (crossings.length-1)*sampleRate/(crossings.at(-1)-crossings[0]);
  assert(Math.abs(measured-hertz)<0.02, `${file}: WAV frequency ${measured} vs ${hertz}`);
}
function verifyReferenceTones(page,instrument,expected){
  const notes=Object.entries(expected);
  const playback=instrument==='ukulele'?'data-guide-sample':`data-${instrument}-tone`;
  for (const [index, [note, hertz]] of notes.entries()) {
    const file = `assets/${instrument}-tuning/${note.toLowerCase()}.wav`;
    assert(page.includes(`src="${base}/${file}"\n                 aria-labelledby="string-${notes.length-index}" ${playback}="${note}"`));
    assert(page.includes(`${hertz.toFixed(2)} Hz`));
    verifyReferenceWave(file,hertz);
  }
}
verifyReferenceTones(guitar,'guitar',{ E2:82.41, A2:110, D3:146.83, G3:196, B3:246.94, E4:329.63 });
verifyReferenceTones(violin,'violin',{ G3:196, D4:293.66, A4:440, E5:659.26 });
const ukulele=fs.readFileSync(path.join(dist,ukulelePath,'index.html'),'utf8');
verifyReferenceTones(ukulele,'ukulele',{ G4:392, C4:261.63, E4:329.63, A4:440 });
assert(ukulele.includes('aria-labelledby="ukulele-low-g-tone" data-guide-sample="G3"'));
assert(ukulele.includes('196.00 Hz'));
verifyReferenceWave('assets/ukulele-tuning/g3.wav',196);
assert(guitar.includes(`href="${base}/${ukulelePath}" data-track-event="score_ukulele_guide_open"`));
assert(ukulele.includes(`href="${base}/${guitarPath}"`));
assert(ukulele.includes(`href="${base}/score/#practice-tools"`));
assert(ukulele.includes(`href="${base}/${ukuleleChordsPath}" data-track-event="score_ukulele_chord_open"`));
const ukuleleChords=fs.readFileSync(path.join(dist,ukuleleChordsPath,'index.html'),'utf8');
assert(ukuleleChords.includes(`href="${base}/assets/ukulele-chords-a4.pdf" download data-track-early-download`));
assert(ukuleleChords.includes('data-track-event="score_pdf_download_click" data-track-location="ukulele_chord_guide_pdf"'));
assert.equal(fs.readFileSync(path.join(dist,'assets/ukulele-chords-a4.pdf')).subarray(0,5).toString(),'%PDF-');
assert(ukuleleChords.includes(`href="${base}/${ukulelePath}"`));
assert(ukuleleChords.includes(`href="${base}/${metronomePath}?bpm=60"`));
assert.deepEqual([...ukuleleChords.matchAll(/data-chord-pattern="([^"]+)"/g)].map(([,pattern])=>pattern),
  ['0003','2000','2010','0212']);
for (const chord of ['c','am','f','g7']) {
  const file=`assets/ukulele-chord-${chord}.wav`;
  assert(ukuleleChords.includes(`data-guide-sample="${chord}" src="${base}/${file}"`));
  const wave=fs.readFileSync(path.join(dist,file));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(40),4*8820*2);
}
const metronome = fs.readFileSync(path.join(dist,metronomePath,'index.html'),'utf8');
const recorder = fs.readFileSync(path.join(dist,recorderFingeringPath,'index.html'),'utf8');
for (const guide of [pianoNotes,metronome]) {
  assert(guide.includes(`href="${base}/${recorderFingeringPath}" data-track-event="score_recorder_guide_open"`));
}
assert(recorder.includes(`href="${base}/${metronomePath}?bpm=80"`));
assert(recorder.includes(`href="${base}/${notesPath}#piano-key-guide"`));
assert.deepEqual([...recorder.matchAll(/data-recorder-pitch="([^"]+)" data-covered-holes="([^"]+)"/g)]
  .map(([,note,holes])=>[note,holes]),
  [['C5','01234567'],['D5','0123456'],['E5','012345'],['F5','01234'],['F5','0123467'],
    ['G5','0123'],['A5','012'],['B5','01'],['C6','02']]);
const recorderScaleFile='assets/recorder-c-major-ascending-80.wav';
assert(recorder.includes(`src="${base}/${recorderScaleFile}"`));
const recorderScale=fs.readFileSync(path.join(dist,recorderScaleFile));
assert.equal(recorderScale.subarray(8,12).toString(),'WAVE');
assert.equal(recorderScale.readUInt32LE(40),recorderScale.readUInt32LE(24)*6*2);
const recorderTuneFile='assets/recorder-sol-la-si-80.wav';
assert(recorder.includes(`src="${base}/${recorderTuneFile}"`));
assert(recorder.includes('href="#recorder-first-tune" data-track-event="score_recorder_first_tune_open"'));
assert(recorder.includes('data-sample-event="score_recorder_first_tune_play"'));
assert.deepEqual([...recorder.matchAll(/data-practice-pitch="([^"]+)" data-practice-beats="(\d+)"/g)]
  .map(([,pitch,beats])=>[pitch,Number(beats)]),
  [['G5',1],['A5',1],['B5',1],['rest',1],['B5',1],['A5',1],['G5',2]]);
assert(recorder.includes('colspan="2" data-practice-pitch="G5"'));
const recorderTune=fs.readFileSync(path.join(dist,recorderTuneFile));
assert.equal(recorderTune.subarray(8,12).toString(),'WAVE');
assert.equal(recorderTune.readUInt32LE(40),recorderTune.readUInt32LE(24)*6*2);
assert(metronome.includes(`src="${base}/score-metronome.js"`));
assert(metronome.includes(`href="${base}/${catalogPath}nabiya/"`));
assert(metronome.includes(`href="${base}/${bpmPath}"`));
assert.deepEqual([...metronome.matchAll(/data-metronome-preset="([^"]+)"/g)].map(match=>match[1]),['3','4','six-eight']);
assert(metronome.includes('href="#metronome-piano-practice" data-track-event="score_metronome_piano_open"'));
assert(metronome.includes('href="#metronome-gap-practice" data-track-event="score_metronome_gap_open"'));
assert(metronome.includes('data-metronome-gap-controls hidden'));
assert(metronome.includes('<input type="checkbox" id="metronome-gap">'));
assert(metronome.includes('data-metronome-gap-presets hidden'));
assert.deepEqual([...metronome.matchAll(/data-metronome-piano-tempo="([^"]+)"/g)].map(match=>match[1]),['60','80']);
assert(metronome.includes(`href="${base}/${pianoFingeringPath}#scale-finger-numbers"`));
assert(metronome.includes('data-track-event="score_piano_scale_fingering_open" data-track-location="metronome_piano_practice"'));
assert(metronome.includes('<option value="6">6박</option>') && metronome.includes('<option value="six-eight">6/8 · 큰 두 박</option>'));
for (const from of [compoundMeter,timeSignatures]) {
  assert(from.includes(`href="${base}/${metronomePath}?bpm=60&amp;meter=6%2F8" data-track-event="score_metronome_six_eight_open"`));
}
const metronomeExamples=[...metronome.matchAll(/href="([^"]+)"\s+data-track-event="score_metronome_sheet_click"/g)].map(([,href])=>href);
assert.deepEqual(metronomeExamples,['chopsticks','twinkle-twinkle','silent-night'].map(slug=>base+'/'+catalogPath+slug+'/'));
const bpmGuide = fs.readFileSync(path.join(dist,bpmPath,'index.html'),'utf8');
const tempoGuide = fs.readFileSync(path.join(dist,tempoPath,'index.html'),'utf8');
for (const entry of [bpmGuide, metronome]) {
  assert(entry.includes(`href="${base}/${tempoPath}" data-track-event="score_tempo_guide_open"`));
}
assert(tempoGuide.includes('data-sample-event="score_tempo_sample_play"'));
assert.deepEqual([...tempoGuide.matchAll(/data-tempo-bpm="(\d+)"/g)].map(([,bpm])=>Number(bpm)),[80,112,144]);
for (const [slug,bpm] of [['andante',80],['moderato',112],['allegro',144]]) {
  const file=`assets/tempo-${slug}.wav`;
  assert(tempoGuide.includes(`data-guide-sample="${slug}" src="${base}/${file}"`));
  assert(tempoGuide.includes(`href="${base}/${metronomePath}?bpm=${bpm}" data-track-event="score_tempo_metronome_open"`));
  const wave=fs.readFileSync(path.join(dist,file));
  assert.equal(wave.subarray(8,12).toString(),'WAVE');
  assert.equal(wave.readUInt32LE(40),wave.readUInt32LE(24)*2*240/bpm);
}
assert(bpmGuide.includes(`href="${base}/${noteLengthPath}"`));
assert(bpmGuide.includes(`src="${base}/score-bpm.js"`));
assert(bpmGuide.includes(`src="${base}/score-guide-audio.js"`));
assert(bpmGuide.includes('data-sample-event="score_bpm_reference_play" data-sample-location="bpm_guide"'));
assert(bpmGuide.includes(`data-guide-sample="90_bpm" src="${base}/assets/bpm-reference-90.wav"`));
const bpmReference=fs.readFileSync(path.join(dist,'assets','bpm-reference-90.wav'));
assert.equal(bpmReference.subarray(8,12).toString(),'WAVE');
assert.equal(bpmReference.readUInt32LE(40),bpmReference.readUInt32LE(24)*8*60/90*2);
assert(bpmGuide.includes(`href="${base}/${metronomePath}" data-bpm-practice`));
assert(bpmGuide.includes(`href="${base}/${catalogPath}twinkle-twinkle/"`));
assert(catalog.includes(`href="${base}/${sheetPath}"`));
const elisePath = `${catalogPath}fur-elise/`;
const classical = catalog.match(/<section[^>]+aria-labelledby="classical"[\s\S]*?<\/section>/)?.[0] ?? '';
assert(classical.includes(`href="${base}/${elisePath}"`), 'The classical catalog links to the Für Elise excerpt');
const elise = fs.readFileSync(path.join(dist,elisePath,'index.html'),'utf8');
assert(elise.includes('오른손 선율 · 가단조 · 3/8박자'));
assert(elise.includes('레♯′') && elise.includes('제자리표'));
assert(catalog.includes(`href="${base}/${carolPath}"`));
const staffPaper = fs.readFileSync(path.join(dist,staffPaperPath,'index.html'),'utf8');
assert(catalog.includes(`href="${base}/${staffPaperPath}"`));
assert(bass.includes(`href="${base}/${staffPaperPath}"`));
assert(staffPaper.includes(`<link rel="canonical" href="https://ddirori.com/${staffPaperPath}">`));
assert(staffPaper.includes(`href="${base}/assets/staff-paper-a4.pdf" download data-track-early-download`));
assert(staffPaper.includes('data-track-location="staff_paper"')&&staffPaper.includes('data-track-content-slug="staff-paper"'));
assert.equal(fs.readFileSync(path.join(dist,'assets/staff-paper-a4.pdf')).subarray(0,5).toString(),'%PDF-');
assert(staffPaper.includes(`href="${base}/assets/wide-staff-paper-a4.pdf" download data-track-early-download`));
assert(staffPaper.includes('data-track-event="score_pdf_download_click" data-track-location="wide_staff_paper"'));
assert(staffPaper.includes('data-track-content-slug="wide-staff-paper"'));
assert(staffPaper.includes('data-track-file="wide-staff-paper-a4.pdf"'));
assert(staffPaper.includes(`src="${base}/assets/wide-staff-paper-a4.png" width="1075" height="1521"`));
assert.equal(fs.readFileSync(path.join(dist,'assets/wide-staff-paper-a4.pdf')).subarray(0,5).toString(),'%PDF-');
assert(staffPaper.includes('href="'+base+'/assets/grand-staff-paper-a4.pdf" download data-track-early-download'));
assert(staffPaper.includes('data-track-location="grand_staff_paper"'));
assert(staffPaper.includes('src="'+base+'/assets/grand-staff-paper-a4.png"'));
assert.equal(fs.readFileSync(path.join(dist,'assets/grand-staff-paper-a4.pdf')).subarray(0,5).toString(),'%PDF-');
const guitarTabPaper = 'guitar-tab-paper-a4.pdf';
for (const [page, location] of [[staffPaper, 'staff_paper_guitar_tab'], [guitarTab, 'guitar_tab_guide']]) {
  assert(page.includes(`href="${base}/assets/${guitarTabPaper}" download data-track-early-download`));
  assert(page.includes(`data-track-event="score_pdf_download_click" data-track-location="${location}"`));
  assert(page.includes(`data-track-file="${guitarTabPaper}"`));
}
assert(guitarTab.includes(`href="${base}/${staffPaperPath}#guitar-tab-paper"`));
assert.equal(fs.readFileSync(path.join(dist,'assets',guitarTabPaper)).subarray(0,5).toString(),'%PDF-');
const carols = fs.readFileSync(path.join(dist,carolPath,'index.html'),'utf8');
assert(carols.includes(`href="${base}/${catalogPath}"`));
assert(carols.includes(`href="${base}/assets/christmas-carols-piano-collection.pdf" download data-track-early-download`));
assert(carols.includes('data-track-event="score_pdf_download_click" data-track-location="carol_collection"'));
assert(carols.includes('data-track-content-slug="christmas-carols"'));
assert(carols.includes('캐럴 5곡 PDF 한 번에 받기') && carols.includes('A4 6쪽'));
assert(carols.includes('data-sample-event="score_carol_preview_play" data-sample-location="carol_previews"'));
assert(carols.includes(`data-guide-sample="jingle-bells" src="${base}/assets/jingle-bells-practice-72.wav"`));
assert(carols.includes(`data-guide-sample="silent-night" src="${base}/assets/meter-silent-night-60.wav"`));
for (const slug of ['jingle-bells','silent-night']) {
  assert(carols.includes(`href="${base}/${catalogPath}${slug}/#score-practice" data-track-event="score_carol_preview_sheet_click"`));
}
const jingleForCarols=fs.readFileSync(path.join(dist,catalogPath,'jingle-bells','index.html'),'utf8');
assert(jingleForCarols.includes(`href="${base}/${carolPath}#carol-previews"`));
assert(jingleForCarols.includes('data-track-event="score_carol_hub_open"'));
const carolBundle = fs.readFileSync(path.join(dist,'assets','christmas-carols-piano-collection.pdf'));
assert.equal(carolBundle.subarray(0,5).toString(),'%PDF-');
assert.equal((carolBundle.toString('latin1').match(/\/Type \/Page\b/g) || []).length,6);
for (const slug of ['jingle-bells', 'silent-night', 'angels-we-have-heard-on-high', 'joy-to-the-world', 'o-holy-night']) {
  assert(carols.includes(`href="${base}/${catalogPath}${slug}/"`), `Carols link to ${slug}`);
  assert(carols.includes(`src="${base}/assets/${slug}.png"`), `Carols preview ${slug}`);
}
assert.equal((score.match(/data-track-event="score_store_click"/g)||[]).length,3);
assert.equal((score.match(/href="https:\/\/apps.apple.com\/kr\/app\/id6808164371"/g)||[]).length,3);
assert(!score.includes('공개 준비 중'));
const guidePath = 'score/guides/ipad-pdf/';
const guide = fs.readFileSync(path.join(dist, guidePath, 'index.html'), 'utf8');
assert(score.includes(`href="${base}/${guidePath}"`), 'Score links to the iPad PDF guide');
assert(guide.includes(`<link rel="canonical" href="https://ddirori.com/${guidePath}">`));
assert(guide.includes(`<meta property="og:url" content="https://ddirori.com/${guidePath}">`));
assert(guide.includes(`href="${base}/score/#practice-tools"`));
assert(guide.includes(`href="${base}/assets/nabiya.pdf" download data-track-early-download data-track-event="score_pdf_download_click" data-track-location="guide_sample" data-track-content-type="score" data-track-content-slug="nabiya" data-track-file="nabiya.pdf"`));
assert(guide.includes(`href="${base}/score/sheet-music/nabiya/"`));
assert.match(guide, /href="#share-pdf" data-track-event="score_ipad_pdf_format_open"/);
const pdfSharing=guide.match(/<section[^>]+aria-labelledby="share-pdf"[\s\S]*?<\/section>/)?.[0]??'';
for (const label of ['필기 포함 PDF 공유/인쇄','필기 포함 PDF 형식','일반 PDF 사본','편집 가능한 PDF 주석','파일에 저장']) {
  assert(pdfSharing.includes(`<strong>${label}</strong>`),`iPad guide shows the published app label: ${label}`);
}
assert.match(guide, /href="https:\/\/apps.apple.com\/kr\/app\/id6808164371" data-track-event="score_store_click" data-track-location="guide" data-track-content-type="score"/);
const sheet = fs.readFileSync(path.join(dist, sheetPath, 'index.html'), 'utf8');
const viewer = fs.readFileSync(path.join(dist,'studio-viewer/index.html'),'utf8');
assert(viewer.includes('name="robots" content="noindex,follow"'));
const checkStudioScore = (page, slug, measures) => {
  assert(page.includes(`src="${base}/studio-viewer/index.html?score=${slug}"`), `Studio viewer route for ${slug}`);
  const payload=JSON.parse(fs.readFileSync(path.join(dist,'assets/studio-scores',slug+'.json'),'utf8'));
  const staves=payload.score.parts.flatMap(part=>part.staves);
  assert(staves.length && staves.every(staff=>staff.measures.length===measures), `Complete Studio model for ${slug}`);
};
checkStudioScore(sheet,'bach-bwv-846',35);
assert(sheet.includes(`<link rel="canonical" href="https://ddirori.com/${sheetPath}">`));
assert(sheet.includes(`href="${base}/${guidePath}#import-pdf"`));
assert(sheet.includes(`href="${base}/assets/bach-bwv-846-prelude.pdf" download data-track-early-download`));
assert(sheet.includes('data-track-file="bach-bwv-846-prelude.pdf"'));
assert.equal(fs.readFileSync(path.join(dist,'assets/bach-bwv-846-prelude.pdf')).subarray(0,5).toString(), '%PDF-');
for(const [, {slug,width,height,measures}] of sheetMusic){
 const urlPath = `score/sheet-music/${slug}/`;
 const page = fs.readFileSync(path.join(dist,urlPath,'index.html'),'utf8');
 assert(score.includes(`href="${base}/${urlPath}"`), `Score links to ${slug}`);
 assert(catalog.includes(`href="${base}/${urlPath}"`), `The catalog links to ${slug}`);
 assert(page.includes(`<link rel="canonical" href="https://ddirori.com/${urlPath}">`));
 assert(page.includes(`href="${base}/${guidePath}#import-pdf"`));
 checkStudioScore(page,slug,measures);
 assert(page.includes(`href="${base}/assets/${slug}.pdf" download data-track-early-download`));
 assert(page.includes('data-track-event="score_pdf_download_click"') && page.includes(`data-track-content-slug="${slug}"`));
 assert(page.includes(`data-track-file="${slug}.pdf"`));
 assert.equal(fs.readFileSync(path.join(dist,'assets',slug+'.pdf')).subarray(0,5).toString(),'%PDF-');
 const preview = fs.readFileSync(path.join(dist,'assets',slug+'.png'));
 assert.deepEqual([preview.readUInt32BE(16),preview.readUInt32BE(20)],[width,height],`${slug} image dimensions`);
 if (slug === 'fur-elise') {
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '미′ 레♯′','미′ 레♯′ 미′ 시 레′ 도′','라 쉼 도 미 라','시 쉼 미 솔♯ 시',
     '도′ 쉼 미 미′ 레♯′','미′ 레♯′ 미′ 시 레′ 도′','라 쉼 도 미 라','시 쉼 미 도′ 시','라',
   ]);
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
   assert(page.includes('첫 구절 천천히 듣기 · 8분음표 80 BPM 합성음'));
   assert(page.includes('href="#score-practice-audio" data-track-event="score_sheet_practice_audio_open"'));
   assert(page.includes(`data-guide-sample="opening" src="${base}/assets/fur-elise-practice-80.wav"`));
   const wave = fs.readFileSync(path.join(dist,'assets/fur-elise-practice-80.wav'));
   assert.equal(wave.readUInt32LE(40), Math.round(22050 * 20.25) * 2);
 }
 if (slug === 'ode-to-joy') {
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '미 파 솔','솔 파 미 레','도 레 미','미 레 레','미 파 솔','솔 파 미 레','도 레 미','레 도 도',
     '레 미 도','레 미 파 미 도','레 미 파 미 레','도 레 솔↓ 미','앞 음 유지 미 파 솔','솔 파 미 레','도 레 미','레 도 도',
   ]);
   assert(page.includes('<meta property="og:image" content="https://ddirori.com/assets/ode-to-joy.png">'));
 }
 if (slug === 'joy-to-the-world') {
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '도′ 시 라','솔 파','미 레','도 솔','라 라','시 시','도′ 도′','도′ 시 라 솔','솔 파 미 도′',
     '도′ 시 라 솔','솔 파 미 미','미 미 미 미 파','솔 파 미','레 레 레 레 미','파 미 레',
     '도 도′ 라','솔 파 미 파','미 레','도',
   ]);
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
 }
 if (slug === 'happy-birthday') {
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '솔 솔','라 솔 도′','시 솔 솔','라 솔 레′','도′ 솔 솔','솔′ 미′ 도′','시 라 파′ 파′','미′ 도′ 레′','도′',
   ]);
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
   assert(page.includes('href="#score-practice-audio" data-track-event="score_sheet_practice_audio_open"'));
   assert(page.includes('data-sample-content-type="score" data-sample-slug="happy-birthday"'));
   assert(page.includes(`data-guide-sample="pickup" src="${base}/assets/happy-birthday-practice-80.wav"`));
   const practiceAudio=fs.readFileSync(path.join(dist,'assets','happy-birthday-practice-80.wav'));
   assert.equal(practiceAudio.subarray(8,12).toString(),'WAVE');
   assert.equal(practiceAudio.readUInt32LE(40),practiceAudio.readUInt32LE(24)*26*60/80*2);
 }
 if (slug === 'silent-night') {
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '솔 라 솔 미','솔 라 솔 미','레′ 레′ 시','도′ 도′ 솔',
     '라 라 도′ 시 라','솔 라 솔 미','라 라 도′ 시 라','솔 라 솔 미',
     '레′ 레′ 파′ 레′ 시','도′ 미′','도′ 솔 미 솔 파 레','도 도 쉼',
   ]);
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
 }
 if (slug === 'arirang') {
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '솔 솔 라 솔 라','도 도 레 도 레','미 레 미 도 라','솔 솔 라 솔 라',
     '도 도 레 도 레','미 레 도 라 솔 라','도 도 레 도','도',
     '솔′ 솔′ 솔′','솔′ 미 레','미 레 미 도 라','솔 솔 라 솔 라',
     '도 도 레 도 레','미 레 도 라 솔 라','도 도 레 도','도',
   ]);
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
   assert(page.includes('href="#score-practice-audio" data-track-event="score_sheet_practice_audio_open"'));
   assert(page.includes('data-sample-content-type="score" data-sample-slug="arirang"'));
   assert(page.includes(`data-guide-sample="refrain" src="${base}/assets/arirang-practice-60.wav"`));
   const practiceAudio=fs.readFileSync(path.join(dist,'assets','arirang-practice-60.wav'));
   assert.equal(practiceAudio.subarray(8,12).toString(),'WAVE');
   assert.equal(practiceAudio.readUInt32LE(40),practiceAudio.readUInt32LE(24)*27*2);
 }
 if (slug === 'twinkle-twinkle') {
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   const rows=[...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]);
   assert.deepEqual(rows,[
     '도 도 솔 솔','라 라 솔','파 파 미 미','레 레 도',
     '솔 솔 파 파','미 미 레','솔 솔 파 파','미 미 레',
     '도 도 솔 솔','라 라 솔','파 파 미 미','레 레 도',
   ]);
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
 }
 if (slug === 'nabiya') {
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '솔 미 미','파 레 레','도 레 미 파','솔 솔 솔','솔 미 미','파 레 레','도 미 솔 솔','도 쉼',
     '레 레 레 레','레 미 파','미 미 미 미','미 파 솔','솔 미 미','파 레 레','도 미 솔 솔','도',
   ]);
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
 }
 if (slug === 'gohyangui-bom') {
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.equal((notes.match(/<li>/g)||[]).length,measures);
   assert(notes.includes('<li>솔 솔 미 파 솔</li>') && notes.trimEnd().endsWith('<li>도 쉼</li>'));
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
   assert(page.includes('id="score-practice"'));
   assert(page.includes('href="#score-practice-audio" data-track-event="score_sheet_practice_audio_open"'));
   assert(page.includes(`data-guide-sample="opening" src="${base}/assets/gohyangui-bom-practice-60.wav"`));
   assert(page.includes('준비 클릭 네 박 뒤'));
   const audio=fs.readFileSync(path.join(dist,'assets','gohyangui-bom-practice-60.wav'));
   assert.equal(audio.subarray(8,12).toString(),'WAVE');
   assert.equal(audio.readUInt32LE(40),audio.readUInt32LE(24)*36*2);
 }
 if (slug === 'chopsticks') {
   const {score,pages}=JSON.parse(fs.readFileSync(path.join(dist,'assets/studio-scores/chopsticks.json'),'utf8'));
   const staff=score.parts[0].staves[0].measures;
   assert.equal(pages,1);
   assert.deepEqual(staff[0].timeSignature,{beats:3,beatType:4});
   assert.deepEqual(staff[0].voices[0].events[0].pitches,[{step:'F',octave:4},{step:'G',octave:4}]);
   assert(page.includes('두 손 연습 · 첫 16마디'));
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '파·솔 파·솔 파·솔','파·솔 파·솔 파·솔','미·솔 미·솔 미·솔','미·솔 미·솔 미·솔',
     '레·시 레·시 레·시','레·시 레·시 레·시','도·도′ 도·도′ 도·도′','도·도′ 레·시 미·라',
     '파·솔 파·솔 파·솔','파·솔 파·솔 파·솔','미·솔 미·솔 미·솔','미·솔 미·솔 미·솔',
     '레·시 레·시 레·시','레·시 레·시 레·시','도·도′ 솔 미','도 쉼 도′·미′',
   ]);
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
   assert(page.includes('href="#score-practice-audio" data-track-event="score_sheet_practice_audio_open"'));
   assert(page.includes('data-sample-content-type="score" data-sample-slug="chopsticks"'));
   assert(page.includes(`data-guide-sample="left_hand" src="${base}/assets/chopsticks-practice-60.wav"`));
   const leftHand=page.match(/<ol class="score-practice-audio-measures"[^>]*>([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...leftHand.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '파 파 파','파 파 파','미 미 미','미 미 미','레 레 레','레 레 레','도 도 도','도 레 미',
   ]);
   const leftHandPdf='chopsticks-left-hand.pdf';
   assert(page.includes(`href="${base}/assets/${leftHandPdf}" download data-track-early-download`));
   assert(page.includes('data-track-event="score_pdf_download_click" data-track-location="sheet_left_hand_download"'));
   assert.equal(fs.readFileSync(path.join(dist,'assets',leftHandPdf)).subarray(0,5).toString(),'%PDF-');
   const audio=fs.readFileSync(path.join(dist,'assets','chopsticks-practice-60.wav'));
   assert.equal(audio.subarray(8,12).toString(),'WAVE');
   assert.equal(audio.readUInt32LE(40),audio.readUInt32LE(24)*27*2);
 }
 if (slug === 'canon-in-d') {
   const {score,pages}=JSON.parse(fs.readFileSync(path.join(dist,'assets/studio-scores/canon-in-d.json'),'utf8'));
   const opening=score.parts[0].staves[0].measures[0];
   assert.equal(pages,1);
   assert.deepEqual(opening.timeSignature,{beats:4,beatType:4});
   assert.deepEqual(opening.voices[0].events.map(event=>event.pitch),
     [{step:'F',alter:1,octave:5},{step:'E',octave:5},{step:'D',octave:5},{step:'C',alter:1,octave:5}]);
   assert(page.includes('<meta property="og:image" content="https://ddirori.com/assets/canon-in-d.png">'));
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),
     ['파♯′ 미′ 레′ 도♯′', '시 라 시 도♯′', '레′ 도♯′ 시 라', '솔 파♯ 솔 미']);
   assert(page.includes('레·라·시·파♯, 솔·레·솔·라'));
   assert(page.includes('첫 네 마디 천천히 듣기 · 72 BPM 합성음'));
   assert(page.includes('href="#score-practice-audio" data-track-event="score_sheet_practice_audio_open"'));
   assert(page.includes(`data-guide-sample="opening" src="${base}/assets/canon-in-d-practice-72.wav"`));
   const wave = fs.readFileSync(path.join(dist,'assets/canon-in-d-practice-72.wav'));
   assert.equal(wave.readUInt32LE(40), Math.round(22050 * 20 * 60 / 72) * 2);
 }
 if (slug === 'angels-we-have-heard-on-high') {
   const notes=page.match(/<ol class="score-practice-measures">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...notes.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '미 미 미 솔','솔 파 미','미 레 미 솔','미 레 도',
     '미 미 미 솔','솔 파 미','미 레 미 솔','미 레 도',
     '솔 라 솔 파 미','파 솔 파 미 레','미 파 미 레 도','레 솔↓ 솔↓',
     '도 레 미 파','미 레','도','앞 음 유지 쉼',
   ]);
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
 }
 if (slug === 'jingle-bells') {
   const refrain=page.match(/<ol class="score-practice-measures" start="17">([\s\S]+?)<\/ol>/)?.[1]??'';
   assert.deepEqual([...refrain.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1]),[
     '미 미 미','미 미 미','미 솔 도 레','미','파 파 파 파','파 미 미 미 미','미 레 레 미','레 솔',
     '미 미 미','미 미 미','미 솔 도 레','미','파 파 파 파','파 미 미 미 미','솔 솔 파 레','도',
   ]);
   assert(page.includes('href="#score-practice" data-track-event="score_sheet_note_names_click"'));
   assert(page.includes('>후렴 계이름 보기 <span'));
   assert(page.includes('href="#score-practice-audio" data-track-event="score_sheet_practice_audio_open"'));
   assert(page.includes('data-sample-event="score_sheet_practice_audio_play"'));
   assert(page.includes('data-sample-content-type="score" data-sample-slug="jingle-bells"'));
   assert(page.includes(`data-guide-sample="refrain" src="${base}/assets/jingle-bells-practice-72.wav"`));
   const practiceAudio=fs.readFileSync(path.join(dist,'assets','jingle-bells-practice-72.wav'));
   assert.equal(practiceAudio.subarray(8,12).toString(),'WAVE');
   assert.equal(practiceAudio.readUInt32LE(40),practiceAudio.readUInt32LE(24)*34*60/72*2);
   assert(page.includes('<meta property="og:image" content="https://ddirori.com/assets/jingle-bells.png">'));
   assert(page.includes(`<img src="${base}/assets/jingle-bells.png"`), 'The preferred image is visible on the page');
 }
}
const recruitment=score.match(/<section id="android-test"[\s\S]*?<\/section>/)?.[0]??'';
const applicationUrl=new URL(recruitment.match(/href="(mailto:[^"]+)"/)?.[1]?.replaceAll('&amp;','&')??'about:blank');
assert.equal(applicationUrl.protocol,'mailto:','Score has an Android application draft');
assert.equal(applicationUrl.searchParams.get('subject'),'[띠로리 스코어] 안드로이드 테스트 신청');
assert.equal(recruitment.match(/<strong id="android-test-email">([^<]+)<\/strong>/)?.[1],applicationUrl.pathname,'Show the same address for applicants without a mail handler');
const appSchemas=[...score.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match=>JSON.parse(match[1]));
assert.equal(appSchemas.length,1,'Score has one app schema');
const appSchema=appSchemas[0];
assert.equal(appSchema['@type'],'SoftwareApplication');
assert.equal(appSchema.name,'띠로리 스코어','Use the current public app name');
assert.equal(appSchema.alternateName,'Clef & Staff');
assert(!score.includes('이름을 바꿀 예정'), 'Score reflects the published rename');
assert.equal(appSchema.url,'https://ddirori.com/score/');
assert.equal(appSchema.downloadUrl,'https://apps.apple.com/kr/app/id6808164371');
assert.equal(appSchema.offers.price,0);
assert.equal(appSchema.offers.priceCurrency,'KRW');
assert(!appSchema.aggregateRating&&!appSchema.review,'Do not invent reviews');
assert(score.includes(`<meta name="description" content="${appSchema.description}"`),'Description agrees with the app schema');
assert(score.includes('<title>아이패드·아이폰 무료 PDF 악보 뷰어와 필기 앱 | 띠로리 스코어</title>'));
assert(fs.statSync(path.join(dist,'assets/font-extra.woff2')).size<20*1024,'Supplemental glyphs stay below 20 KiB');
const smallFont=fs.statSync(path.join(dist,'assets/font-subset.woff2')).size;
assert(smallFont<150*1024,'The primary web font stays below 150 KiB');
assert(fs.readFileSync(path.join(dist,'styles.css'),'utf8').includes('font-family:DdiroriWeb,DdiroriExtra,Pretendard,system-ui,sans-serif'),'Keep the complete font as a missing-character fallback');
const ga=JSON.parse(fs.readFileSync(path.join(dist,'analytics-config.json'),'utf8'));
assert.notEqual(ga.measurementId,'G-1BY2PWFWXR');assert.equal(ga.enabled,!!ga.measurementId);
if(ga.enabled)assert(/^G-[A-Z0-9]+$/.test(ga.measurementId));
const script=fs.readFileSync(path.join(dist,'main.js'),'utf8');assert(script.includes("['ddirori.com','www.ddirori.com'].includes(location.hostname)"));
const sources = JSON.parse(fs.readFileSync(path.join(dist,'assets/sources.json'),'utf8'));
for (const scene of ['library', 'annotation']) {
 const asset = `score-guide-ipad-${scene}.jpg`;
 const source = sources.find(item => item.asset === asset);
 assert(source && source.appId === 6808164371 && source.version);
 assert(guide.includes(`src="${base}/assets/${asset}"`));
}
for (const image of sources) {
 if (!/^(score-public-|score-guide-ipad-)/.test(image.asset)) continue;
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(dist,'assets',image.asset))).digest('hex'),image.sha256);
}
const studio=fs.readFileSync(path.join(dist,'studio/index.html'),'utf8');
const manifest=JSON.parse(fs.readFileSync(path.join(dist,'download-manifest.json'),'utf8'));
assert.equal(manifest.releaseTag,`v${manifest.version}`);
assert(studio.includes(`data-version>공개 프리릴리즈 · ${manifest.version}</p>`),'Studio shows the current public version without JavaScript');
assert(studio.includes(`href="${manifest.releaseUrl}"`)&&studio.includes(`href="${manifest.checksumsUrl}"`));
const installers=studio.match(/id="studio-platform-downloads"[\s\S]*?<\/div>/)?.[0]??'';
assert.equal((installers.match(/data-track-event="download_platform"/g)||[]).length,manifest.downloads.length);
for(const item of manifest.downloads){
 const link=installers.match(new RegExp(`<a [^>]*data-track-platform="${item.id}"[^>]*>`))?.[0]??'';
 assert(item.available&&manifest.releasePublished,`${item.id}: a public installer is available`);
 assert.equal(new URL(item.url).origin,'https://github.com');
 assert.equal(new URL(item.url).pathname,`/mann-lab-apps/in-c/releases/download/${manifest.releaseTag}/${item.fileName}`);
 assert(link.includes(`href="${item.url}"`),`${item.id}: static and runtime links agree`);
 assert(link.includes(`data-track-file="${item.fileName}"`)&&link.includes(`data-track-version="${manifest.version}"`));
}
assert(studio.includes('id="musicxml"')&&studio.includes('href="#download">Studio 설치 파일 보기</a>'));
const sharing=studio.match(/<section id="sharing"[\s\S]*?<\/section>/)?.[0]??'';
assert(sharing.includes('href="https://in-c.mannlab.app/studio/part-pdf.html"'),
  'Studio sharing section links directly to the part PDF guide');
const sitemap=fs.readFileSync(path.join(dist,'sitemap.xml'),'utf8');
assert(sitemap.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'));
const datedSitemapUrls = new Set(Array.from(
  sitemap.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g),
  ([, url]) => url,
));
for (const route of [guidePath, chordsPath, notesPath, bassPath, signaturesPath, scaleComparisonPath, pianoFingeringPath, noteLengthPath, dottedNotesPath, pickupPath, tripletsPath, compoundMeterPath, timeSignaturesPath, restsPath, dynamicsPath, articulationPath, trillPath, tiesAndSlursPath, repeatPath, jumpPath, pedalPath, guitarPath, guitarChordsPath, guitarTabPath, violinPath, ukulelePath, ukuleleChordsPath, violinFingeringPath, recorderFingeringPath, bpmPath, tempoPath, metronomePath, catalogPath, staffPaperPath, carolPath, sheetPath, ...indexedPaths.map(page => page + '/')]) {
  assert(datedSitemapUrls.has(`https://ddirori.com/${route}`), `${route}: sitemap has a content modification date`);
}
const sitemapPreviews = {};
for (const [,route,entry] of sitemap.matchAll(/<url><loc>https:\/\/ddirori\.com\/([^<]+)<\/loc>([^]*?)<\/url>/g)) {
  const images = Array.from(entry.matchAll(/<image:loc>https:\/\/ddirori\.com\/assets\/([^<]+)<\/image:loc>/g), ([,image]) => image);
  if (images.length) sitemapPreviews[route] = images;
}
assert.deepEqual(sitemapPreviews, {
  [sheetPath]: ['bach-bwv-846-preview.png'],
  [staffPaperPath]: ['staff-paper-a4.png', 'wide-staff-paper-a4.png', 'grand-staff-paper-a4.png', 'guitar-tab-paper-a4.png'],
  ...Object.fromEntries(sheetMusic.map(([, {slug}]) => [`score/sheet-music/${slug}/`, [`${slug}.png`]])),
});
for (const [route, images] of Object.entries(sitemapPreviews)) {
  const page = fs.readFileSync(path.join(dist, route, 'index.html'), 'utf8');
  for (const image of images) {
    assert(page.includes(`<img src="${base}/assets/${image}"`), `${route}: sitemap image is shown on its page`);
  }
}
assert(sitemap.includes(`<loc>https://ddirori.com/${expressionPath}</loc><lastmod>2026-12-15</lastmod>`));
assert(!sitemap.includes('/score-expression-marks.html'));
assert(!sitemap.includes('/score-catalog.html'));
const studioArchiveUrl = '/studio/releases/';
const studioArchive = fs.readFileSync(path.join(dist, 'studio/releases/index.html'), 'utf8');
const studioReleases = JSON.parse(fs.readFileSync(path.join(dist, 'studio-releases.json'), 'utf8'));
assert(studio.includes(`href="${base}${studioArchiveUrl}"`));
assert(studio.includes(`data-studio-release-notes href="${base}${studioArchiveUrl}${manifest.version}/"`));
assert(studioArchive.includes(`rel="canonical" href="https://ddirori.com${studioArchiveUrl}"`));
for (const route of ['/studio/', studioArchiveUrl]) {
 assert(sitemap.includes(`<loc>https://ddirori.com${route}</loc><lastmod>${manifest.releaseDate}</lastmod>`));
}
for (const { version, date } of studioReleases) {
 const route = studioArchiveUrl + version + '/';
 const release = fs.readFileSync(path.join(dist, route, 'index.html'), 'utf8');
 assert(studioArchive.includes(`href="${base}${route}"`));
 assert(release.includes(`rel="canonical" href="https://ddirori.com${route}"`));
 assert(release.includes(`name="robots" content="${base ? 'noindex,nofollow' : 'index,follow'}"`));
 assert(release.includes(`href="${base}/studio/#download"`));
 assert(release.includes(`href="https://github.com/mann-lab-apps/in-c/releases/tag/v${version}"`));
 assert.equal(release.match(/<meta property="og:title" content="([^"]+)"/)?.[1],
   release.match(/<title>([^<]+)<\/title>/)?.[1], `${version}: social title matches the page`);
 assert.equal(release.match(/<meta property="og:description" content="([^"]+)"/)?.[1],
   release.match(/<meta name="description" content="([^"]+)"/)?.[1], `${version}: social description matches the page`);
 assert(release.includes(`<time datetime="${date}">${date}</time>`));
 assert(sitemap.includes(`<loc>https://ddirori.com${route}</loc><lastmod>${date}</lastmod>`));
}
assert(!fs.existsSync(path.join(dist, 'studio-release.template.html')));
const indexNowVerificationKey = (process.env.SCORE_INDEXNOW_KEY ?? '').trim();
if (indexNowVerificationKey) {
 const keyFile = path.join(dist, 'studio', indexNowVerificationKey + '.txt');
 if (base) assert(!fs.existsSync(keyFile));
 else assert.equal(fs.readFileSync(keyFile, 'utf8'), indexNowVerificationKey);
}
assert(!sitemap.includes('/score-ipad-pdf.html'));
assert(!sitemap.includes('/score-bach-prelude.html'));
for(const [name] of sheetMusic){
 assert(!sitemap.includes(`/${name}.html`));
}
const lessons = fs.readFileSync(path.join(dist, 'lessons/index.html'), 'utf8');
assert(lessons.includes('href="https://ddirori.com/lessons/"'));
assert.equal(lessons.includes('name="robots" content="noindex,nofollow"'), Boolean(base));
assert(sitemap.includes('<loc>https://ddirori.com/lessons/</loc>'));
assert(!/29,000원|구매 관심|판매 준비/.test(lessons));
for (const activity of ['dynamics', 'melody', 'echo']) {
  assert(lessons.includes('data-activity="' + activity + '"'));
  assert(fs.statSync(path.join(dist, 'lessons/audio', activity + '.wav')).size > 44);
}
assert(fs.existsSync(path.join(dist, 'lessons/share.jpg')));
assert(fs.existsSync(path.join(dist, 'lessons/home/index.html')));
const play=fs.readFileSync(path.join(dist,'play/index.html'),'utf8');
const playBeta=fs.readFileSync(path.join(dist,'play/beta/index.html'),'utf8');
assert.equal((play.match(/href="https:\/\/apps\.apple\.com\/kr\/app\/id6828809673"/g)||[]).length,2,
 'Play download links point to its Korean App Store listing');
assert(play.includes('iOS 15 또는 iPadOS 15')&&!play.includes('공개 준비 중'));
assert(play.includes(`href="${base}/play/beta/"`),'Play links to its Android beta page');
assert(!sitemap.includes('/play/beta/'),'Keep the temporary recruitment route out of the sitemap');
assert(!/<form\b|<script\b|<iframe\b/i.test(playBeta),'No intake, embedded form, or analytics on the website');
const playBetaApplication=new URL(playBeta.match(/data-play-beta-apply href="([^"]+)"/)[1].replaceAll('&amp;','&'));
if(playBetaApplication.protocol==='mailto:'){
 assert.equal(playBetaApplication.pathname,'daga4242@gmail.com');
 assert.equal(playBetaApplication.searchParams.get('subject'),'[띠로리 플레이] 안드로이드 베타 신청');
 assert(playBetaApplication.searchParams.get('body').includes('Play 스토어 계정 이메일'));
 assert(playBeta.includes('data-play-beta-email-help'));
}else{
 assert(['https://docs.google.com','https://forms.gle'].includes(playBetaApplication.origin));
 assert(!playBetaApplication.search&&!playBetaApplication.hash&&!playBeta.includes('data-play-beta-email-help'));
}
verifyLessonAudio(dist);
console.log(`Verified 3 lesson tracks, ${checkedPages.length} pages, ${checked} local references, store CTAs, score PDFs, Play beta intake, screenshot hashes and GA configuration`);
