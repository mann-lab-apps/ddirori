import fs from 'node:fs';
import {programMetadata} from './program-schema.mjs';
import { buildLessonAudio } from './build-lesson-audio.mjs';
import { renderBassQuizCards, renderPianoBlackNames, renderPianoChordCards, renderPianoNoteKeys, renderPianoStaffNotes, renderTwinkleOpeningNotes } from './piano-keys.mjs';
import { renderKeySignaturePractice, renderKeySignatureRows } from './key-signatures.mjs';
import { buildReferenceAudio, renderGuitarFretComparison, renderGuitarSequence, renderGuitarStringLinks, renderReferenceTones, renderUkuleleLowG } from './guitar-reference-tones.mjs';
import path from 'node:path';
import { buildHometownRhythmAudio, buildNoteDurationAudio, buildQuarterPatternAudio } from './note-length-audio.mjs';
import { buildPianoPedalAudio } from './piano-pedal-audio.mjs';
import { buildDynamicsAudio } from './dynamics-audio.mjs';
import { buildArticulationAudio } from './articulation-audio.mjs';
import { buildRestPracticeAudio } from './rests-audio.mjs';
import { buildTripletAudio } from './triplets-audio.mjs';
import { buildTiesAndSlursAudio } from './ties-and-slurs-audio.mjs';
import { buildPickupMeasureAudio } from './pickup-measure-audio.mjs';
import { buildCompoundMeterAudio } from './compound-meter-audio.mjs';
import { buildTrillAudio } from './trill-audio.mjs';
import { buildViolinFingeringAudio, renderViolinFingeringTables } from './violin-fingering.mjs';
import { buildRecorderFirstTuneAudio, buildRecorderScaleAudio, renderRecorderFingeringTable, renderRecorderFirstTune } from './recorder-fingering.mjs';
import { buildAccidentalAudio, renderAccidentalExamples } from './accidentals.mjs';
import { buildFrettedChordAudio, renderFrettedChordCharts, renderGuitarCapoRows, renderGuitarFChord } from './fretted-chords.mjs';
import { buildGuitarTabAudio, renderGuitarTabTable } from './guitar-tab.mjs';
import { buildScaleComparisonAudio, renderScaleCards } from './scale-comparison.mjs';
import { renderPianoScaleFingering } from './piano-scale-fingering.mjs';
import { buildPianoAccompanimentAudio, renderAccompanimentRows } from './piano-accompaniment.mjs';
import { buildTempoExamples, renderTempoExamples } from './tempo-markings.mjs';
import { renderRhythmExercise } from './rhythm-audio.mjs';
import { renderChordTranspositionRows } from './chord-transposition.mjs';
import { buildSheetPracticeAudio, leftHandPracticeRows, sheetPracticeAudioFile } from './sheet-practice-audio.mjs';

const root=path.resolve(import.meta.dirname,'..');
const source=path.join(root,'src');
const dist=path.join(root,'dist');
const earlyDownloadAnalytics=fs.readFileSync(new URL('./early-download-analytics.js',import.meta.url),'utf8');
const sheetMusic=JSON.parse(fs.readFileSync(path.join(source,'score-sheets.json'),'utf8'));
const catalogScores={
  ...sheetMusic,
  'score-bach-prelude': {
    slug:'bach-bwv-846',
    pdfFile:'bach-bwv-846-prelude.pdf',
    title:'바흐 평균율 1권 1번 전주곡',
    catalogGroup:'classical',
    catalogDetails:'BWV 846 · 다장조',
  },
};
const sheetTemplate=fs.readFileSync(path.join(source,'score-sheet.template.html'),'utf8');
const rawBase=process.env.PAGES_BASE_PATH??'';
if(rawBase && !/^\/[a-zA-Z0-9_-]+\/?$/.test(rawBase))throw Error('Invalid Pages base path');
const base=rawBase.replace(/\/$/,'');
const measurementId=(process.env.GA4_MEASUREMENT_ID??'').trim();
if(measurementId && !/^G-[A-Z0-9]+$/.test(measurementId))throw Error('Invalid GA4 measurement ID');
if(measurementId==='G-1BY2PWFWXR')throw Error('Use the new Ddirori stream, not the legacy in-c ID');
const indexNowKey = (process.env.SCORE_INDEXNOW_KEY ?? '').trim();
if (indexNowKey && !/^[a-fA-F0-9-]{8,128}$/.test(indexNowKey)) throw Error('Invalid Score IndexNow key');
const rawBetaForm=(process.env.PLAY_BETA_FORM_URL??'').trim();
let betaForm='';
if(rawBetaForm){
  const url=new URL(rawBetaForm);
  const isRespondentForm=url.origin==='https://docs.google.com'&&/^\/forms\/d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform$/.test(url.pathname);
  const isFormsShortLink=url.origin==='https://forms.gle'&&/^\/[A-Za-z0-9]+$/.test(url.pathname);
  if(url.username||url.password||!(isRespondentForm||isFormsShortLink))throw Error('Use a public Google Forms responder link for Play beta');
  betaForm=url.origin+url.pathname;
}
const studioReleases = JSON.parse(fs.readFileSync(path.join(source, 'studio-releases.json'), 'utf8'));
const studioManifest = JSON.parse(fs.readFileSync(path.join(source, 'download-manifest.json'), 'utf8'));
const [latestStudioRelease] = studioReleases;
if (latestStudioRelease?.version !== studioManifest.version || latestStudioRelease.date !== studioManifest.releaseDate) {
  throw Error('The latest Studio release notes must match the download manifest');
}
const studioReleasePages = new Map();
for (const release of studioReleases) {
  const { version, date, title, summary, changes } = release;
  if (!/^\d+\.\d+\.\d+(?:-alpha\.\d+)?$/.test(version) || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      studioReleasePages.has(`studio-release-${version}`) || !title || !summary || !changes.length) {
    throw Error(`Invalid or duplicate Studio release notes for ${version}`);
  }
  studioReleasePages.set(`studio-release-${version}`, release);
}
const routes=['index','program','program-excel','score','score-ipad-pdf','score-piano-chords','score-piano-notes','score-bass-clef','score-key-signatures','score-major-minor-scales','score-piano-scale-fingering','score-note-length','score-dotted-notes','score-pickup-measure','score-triplets','score-compound-meter','score-time-signatures','score-rests','score-dynamics','score-expression-marks','score-articulation','score-trill','score-ties-and-slurs','score-repeat-signs','score-jump-signs','score-piano-pedal','score-guitar-tuning','score-guitar-chords','score-guitar-tab','score-violin-tuning','score-ukulele-tuning','score-ukulele-chords','score-violin-fingering','score-recorder-fingering','score-bpm','score-tempo-markings','score-metronome','score-catalog','score-staff-paper','score-christmas-carols','score-bach-prelude',...Object.keys(sheetMusic),'play','play-beta','studio','studio-releases',...studioReleasePages.keys(),'support','privacy','play-privacy','score-privacy'];
const nestedRoutes={
  'program-excel':'program/excel',
  'studio-releases': 'studio/releases',
  ...Object.fromEntries([...studioReleasePages].map(([name, { version }]) => [name, `studio/releases/${version}`])),
  'play-privacy':'play/privacy',
  'score-privacy':'score/privacy',
  'play-beta':'play/beta',
  'score-ipad-pdf':'score/guides/ipad-pdf',
  'score-piano-chords':'score/guides/piano-chords',
  'score-piano-notes':'score/guides/piano-notes',
  'score-bass-clef':'score/guides/bass-clef',
  'score-key-signatures':'score/guides/key-signatures',
  'score-major-minor-scales':'score/guides/major-minor-scales',
  'score-piano-scale-fingering':'score/guides/piano-scale-fingering',
  'score-note-length':'score/guides/note-length',
  'score-dotted-notes':'score/guides/dotted-notes',
  'score-pickup-measure':'score/guides/pickup-measure',
  'score-triplets':'score/guides/triplets',
  'score-compound-meter':'score/guides/compound-meter',
  'score-time-signatures':'score/guides/time-signatures',
  'score-rests':'score/guides/rests',
  'score-dynamics':'score/guides/dynamics',
  'score-expression-marks':'score/guides/expression-marks',
  'score-articulation':'score/guides/articulation',
  'score-trill':'score/guides/trill',
  'score-ties-and-slurs':'score/guides/ties-and-slurs',
  'score-repeat-signs':'score/guides/repeat-signs',
  'score-jump-signs':'score/guides/jump-signs',
  'score-piano-pedal':'score/guides/piano-pedal',
  'score-guitar-tuning':'score/guides/guitar-tuning',
  'score-guitar-chords':'score/guides/guitar-chords',
  'score-guitar-tab':'score/guides/guitar-tab',
  'score-violin-tuning':'score/guides/violin-tuning',
  'score-ukulele-tuning':'score/guides/ukulele-tuning',
  'score-ukulele-chords':'score/guides/ukulele-chords',
  'score-violin-fingering':'score/guides/violin-fingering',
  'score-recorder-fingering':'score/guides/recorder-fingering',
  'score-bpm':'score/guides/bpm',
  'score-tempo-markings':'score/guides/tempo-markings',
  'score-metronome':'score/tools/metronome',
  'score-catalog':'score/sheet-music',
  'score-staff-paper':'score/sheet-music/staff-paper',
  'score-christmas-carols':'score/sheet-music/christmas-carols',
  'score-bach-prelude':'score/sheet-music/bach-bwv-846',
  ...Object.fromEntries(Object.entries(sheetMusic).map(([name,sheet])=>[name,`score/sheet-music/${sheet.slug}`])),
};
// Update a route's date when its main content changes, independently of deploys.
const sitemapLastModified = {
  'index': '2027-01-02',
  'program': '2027-01-03',
  'program-excel': '2027-01-03',
  'privacy': '2027-01-03',
  'score-privacy': '2026-12-27',
  'studio': latestStudioRelease.date,
  'studio-releases': latestStudioRelease.date,
  ...Object.fromEntries([...studioReleasePages].map(([name, { date }]) => [name, date])),
  'score-ipad-pdf': '2026-12-13',
  'score-piano-chords': '2026-12-13',
  'score-piano-notes': '2026-12-14',
  'score-key-signatures': '2026-12-14',
  'score-major-minor-scales': '2026-12-13',
  'score-piano-scale-fingering': '2026-12-13',
  'score-bass-clef': '2026-12-14',
  'score-note-length': '2026-12-14',
  'score-dotted-notes': '2026-12-11',
  'score-pickup-measure': '2026-12-11',
  'score-triplets': '2026-12-11',
  'score-compound-meter': '2026-12-13',
  'score-time-signatures': '2026-12-13',
  'score-rests': '2026-12-11',
  'score-dynamics': '2026-12-08',
  'score-expression-marks': '2026-12-15',
  'score-articulation': '2026-12-12',
  'score-trill': '2026-12-12',
  'score-ties-and-slurs': '2026-12-11',
  'score-repeat-signs': '2026-12-10',
  'score-jump-signs': '2026-12-11',
  'score-piano-pedal': '2026-12-12',
  'score-guitar-tuning': '2026-12-14',
  'score-guitar-chords': '2026-12-14',
  'score-guitar-tab': '2026-12-13',
  'score-violin-tuning': '2026-12-12',
  'score-ukulele-tuning': '2026-12-12',
  'score-ukulele-chords': '2026-12-14',
  'score-violin-fingering': '2026-12-12',
  'score-recorder-fingering': '2026-12-13',
  'score-bpm': '2026-12-13',
  'score-tempo-markings': '2026-12-13',
  'score-metronome': '2026-12-14',
  'score-catalog': '2026-12-14',
  'score-chopsticks': '2026-12-14',
  'score-canon-in-d': '2026-12-15',
  'score-ode-to-joy': '2026-12-11',
  'score-o-holy-night': '2026-12-12',
  'score-amazing-grace': '2026-12-12',
  'score-salut-damour': '2026-12-12',
  'score-auld-lang-syne': '2026-12-12',
  'score-staff-paper': '2026-12-13',
  'score-christmas-carols': '2026-12-14',
  'score-bach-prelude': '2026-11-29',
  'score-jingle-bells': '2026-12-14',
  'score-nabiya': '2026-12-11',
  'score-twinkle-twinkle': '2026-12-11',
  'score-fur-elise': '2026-12-15',
  'score-happy-birthday': '2026-12-13',
  'score-silent-night': '2026-12-11',
  'score-angels-we-have-heard-on-high': '2026-12-11',
  'score-joy-to-the-world': '2026-12-11',
  'score-hometown-spring': '2026-12-14',
  'score-arirang': '2026-12-13',
};
const routePath=name=>nestedRoutes[name]??name;
const destination=name=>name==='index'?`${base}/`:`${base}/${routePath(name)}/`;
const escapeHtml=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const studioReleaseTemplate = fs.readFileSync(path.join(source, 'studio-release.template.html'), 'utf8');
function renderStudioReleases(name) {
  const release = studioReleasePages.get(name);
  const title = release ? `${release.title} | 띠로리 Studio ${release.version}` : '띠로리 Studio 업데이트 내역';
  const description = release?.summary ?? '띠로리 Studio 버전별 변경 내역과 최신 설치 파일을 확인하세요.';
  const content = release ? `
    <article>
      <h1>${escapeHtml(release.title)}</h1>
      <p>띠로리 Studio ${release.version} · <time datetime="${release.date}">${release.date}</time></p>
      <p class="lead">${escapeHtml(release.summary)}</p>
      <h2>이번 버전에서 달라진 점</h2>
      <ul>${release.changes.map(change => `<li>${escapeHtml(change)}</li>`).join('')}</ul>
      <div class="download-links">
        <a href="${destination('studio')}#download">최신 버전 다운로드</a>
        <a href="https://github.com/mann-lab-apps/in-c/releases/tag/v${release.version}">이 버전의 설치 파일과 체크섬</a>
        <a href="${destination('studio-releases')}">모든 업데이트 내역</a>
      </div>
    </article>` : `
    <h1>띠로리 Studio 업데이트 내역</h1>
    <p><a href="${destination('studio')}#download">최신 버전 다운로드</a></p>
    ${[...studioReleasePages].map(([route, entry]) => `<article>
      <h2><a href="${destination(route)}">${entry.version} · ${escapeHtml(entry.title)}</a></h2>
      <p><time datetime="${entry.date}">${entry.date}</time> · ${escapeHtml(entry.summary)}</p>
    </article>`).join('')}
    <p><a href="https://github.com/mann-lab-apps/in-c/releases">이전 배포 기록</a></p>`;
  const fields = { title: escapeHtml(title), description: escapeHtml(description), content, analyticsUrl: base + '/analytics.js' };
  return studioReleaseTemplate.replace(/{{(title|description|content|analyticsUrl)}}/g, (_, field) => fields[field]);
}
const sheetModelPath=sheet=>path.join(source,'assets','studio-scores',sheet.slug+'.json');
function renderSheet(name){
  const sheet={musicalKey:'다장조', playingPart:'오른손 선율', previewPart:'한 손', ...sheetMusic[name]};
  const searchTitle = sheet.searchTitle ?? `${sheet.title} 쉬운 피아노 악보 · 한글 계이름`;
  sheet.pageTitle = `${searchTitle} | 띠로리 스코어`;
  const practiceNotes=sheet.showPracticeNotes ? renderPracticeNotes(sheet) : '';
  const audioHelp=sheet.practiceAudio?.help ??
    `시작 전에 준비 소리가 ${sheet.practiceAudio?.countIn}박 들려요. 한 박에 4분음표 하나씩 세며 계이름을 따라가 보세요.`;
  const leftHandPdf=sheet.practiceAudio?.leftHandPdf;
  const leftHandPdfLink=leftHandPdf ? `
        <p><a class="text-link" href="./assets/${escapeHtml(leftHandPdf)}" download data-track-early-download
            data-track-event="score_pdf_download_click" data-track-location="sheet_left_hand_download"
            data-track-content-type="score" data-track-content-slug="${escapeHtml(sheet.slug)}"
            data-track-file="${escapeHtml(leftHandPdf)}">왼손 ${sheet.practiceAudio.measureCount}마디 A4 PDF 받기 <span aria-hidden="true">↓</span></a></p>` : '';
  const leftHandNotes=sheet.practiceAudio?.leftHand ? `
        <h3 id="left-hand-notes">왼손 계이름 · 첫 ${sheet.practiceAudio.measureCount}마디</h3>
        <ol class="score-practice-audio-measures" aria-labelledby="left-hand-notes">
          ${leftHandPracticeRows(sheetModelPath(sheet),sheet).map(row=>`<li>${escapeHtml(row)}</li>`).join('\n          ')}
        </ol>` : '';
  return sheetTemplate
    .replace('<!-- practice shortcut -->',practiceNotes ?
      `
      <a class="text-link score-practice-jump" href="#score-practice" data-track-event="score_sheet_note_names_click" data-track-location="sheet_intro" data-track-content-type="score" data-track-content-slug="${escapeHtml(sheet.slug)}">${escapeHtml(sheet.practiceShortcut ?? `계이름 ${sheet.measures}마디 보기`)} <span aria-hidden="true">↓</span></a>` : '')
    .replace('{{practiceTarget}}',practiceNotes ? ' id="score-practice"' : '')
    .replace('<!-- practice audio script -->',sheet.practiceAudio ? '<script type="module" src="./score-guide-audio.js"></script>' : '')
    .replace('<!-- practice audio shortcut -->',sheet.practiceAudio ? `
      <a class="text-link score-practice-jump" href="#score-practice-audio" data-track-event="score_sheet_practice_audio_open"
         data-track-location="sheet_intro" data-track-content-type="score" data-track-content-slug="${escapeHtml(sheet.slug)}">${escapeHtml(sheet.practiceAudio.shortcut ?? sheet.practiceAudio.name)} <span aria-hidden="true">↓</span></a>` : '')
    .replace('<!-- carol preview shortcut -->', sheet.slug === 'jingle-bells' ? `
      <a class="text-link score-practice-jump" href="./score-christmas-carols.html#carol-previews"
         data-track-event="score_carol_hub_open" data-track-location="sheet_intro"
         data-track-content-type="score" data-track-content-slug="christmas-carols">다른 캐럴도 미리 듣기 <span aria-hidden="true">→</span></a>` : '')
    .replace('<!-- practice audio -->',sheet.practiceAudio ? `
      <div class="score-sheet-audio" id="score-practice-audio"${leftHandPdf ? ' tabindex="-1"' : ''} data-sample-event="score_sheet_practice_audio_play"
           data-sample-location="sheet_practice" data-sample-content-type="score" data-sample-slug="${escapeHtml(sheet.slug)}">
        <p class="caption" id="practice-audio-label">${escapeHtml(sheet.practiceAudio.name)} · ${sheet.practiceAudio.beatUnit === 8 ? '8분음표 ' : ''}${sheet.practiceAudio.bpm} BPM 합성음</p>
        <p>${escapeHtml(audioHelp)}</p>
        <audio controls preload="none" aria-labelledby="practice-audio-label"
               data-guide-sample="${escapeHtml(sheet.practiceAudio.key ?? 'refrain')}" src="./assets/${escapeHtml(sheetPracticeAudioFile(sheet))}"></audio>${leftHandPdfLink}${leftHandNotes}
      </div>` : '')
    .replace('<!-- practice notes -->',practiceNotes)
    .replace(/\{\{(\w+)\}\}/g,(_,key)=>{
      if(!Object.hasOwn(sheet,key))throw Error(`Missing sheet music field: ${name}.${key}`);
      return escapeHtml(sheet[key]);
    });
}
function renderPracticeNotes(sheet){
  const model=JSON.parse(fs.readFileSync(sheetModelPath(sheet),'utf8'));
  const measures=model.score.parts[0].staves[0].measures;
  const firstMeasure=sheet.practiceNoteStart;
  const firstIndex=firstMeasure === undefined ? 0 : measures.findIndex(measure=>measure.number===firstMeasure);
  if(firstIndex<0) throw Error(`Missing practice start measure ${firstMeasure} in ${sheet.slug}`);
  const rows=measures.slice(firstIndex).map(measure=>{
    if(measure.voices.length!==1) throw Error(`Expected one voice in ${sheet.slug} measure ${measure.number}`);
    const labels=measure.voices[0].events.map(event=>{
      if(event.type==='rest') return '쉼';
      const label=event.type==='note' && event.lyrics?.[0]?.text;
      if(!label && event.type==='note' && event.ties?.stop===true) return '앞 음 유지';
      if(!label) throw Error(`Missing practice note in ${sheet.slug} measure ${measure.number}`);
      return escapeHtml(label);
    });
    return `        <li>${labels.join(' ')}</li>`;
  });
  return `
      <ol class="score-practice-measures"${firstMeasure === undefined ? '' : ` start="${firstMeasure}"`}>
${rows.join('\n')}
      </ol>`;
}
const homeTemplate=fs.readFileSync(path.join(source,'index.html'),'utf8');
function withProgramLinks(html,name){
  const current=name==='program'?' aria-current="page"':'';
  if (name==='program' || name==='program-excel') {
    const header=homeTemplate.match(/<header class="site-header">.*?<\/header>/s)[0]
      .replace(/<a class="header-cta".*?<\/a>/,'<a class="header-cta" data-program-event="open" href="./program/editor/">편집기 열기 <span aria-hidden="true">↗</span></a>');
    html=html.replace('<!-- program header -->',header)
      .replace('<!-- program footer -->',homeTemplate.match(/<footer class="site-footer">.*?<\/footer>/s)[0]);
  }
  const link='<a href="./program.html"'+current+'>';
  return html
    .replace(/(<div class="service-dropdown">.*?)(<\/div>)/s,
      '$1'+link+'<img class="service-icon" src="./assets/program-icon.svg" width="36" height="36" alt="" loading="lazy"><span>띠로리 프로그램<small>연주회 프로그램북 만들기</small></span></a>$2')
    .replace(/(<a href="\.\/play\.html"(?: aria-current="page")?>띠로리 플레이<\/a>)/,
      '$1'+link+'띠로리 프로그램</a>');
}
function rewrite(html,name){
  html=withProgramLinks(html,name);
  if (name==='program' || name==='program-excel') html=programMetadata(html,name==='program-excel');
  html=html.replace('<!-- early download analytics -->',()=>`<script>\n${earlyDownloadAnalytics}</script>`);
  html=html.replace('<!-- quarter pattern beats -->', () => ['첫째','둘째','셋째','넷째'].map((beat, index) => `
          <label class="score-quarter-beat">
            <input type="checkbox" aria-label="${beat} 박에 4분음표 넣기"${index % 2 === 0 ? ' checked' : ''}>
            <span class="score-quarter-beat-card" aria-hidden="true">
              <strong>${beat} 박</strong>
              <span class="score-quarter-symbol" data-quarter-note><img src="./assets/quarter-note.png" alt="">4분음표</span>
              <span class="score-quarter-symbol" data-quarter-rest><img src="./assets/quarter-rest.png" alt="">4분쉼표</span>
            </span>
          </label>`).join('\n'));
  html=html.replace('<!-- piano chord cards -->',()=>renderPianoChordCards('diatonic'));
  html=html.replace('<!-- piano seventh comparison -->',()=>renderPianoChordCards('comparison'));
  html=html.replace('<!-- piano accompaniment rows -->',renderAccompanimentRows);
  html=html.replace('<!-- key signature rows -->',renderKeySignatureRows);
  html=html.replace('<!-- key signature practice -->',renderKeySignaturePractice);
  html=html.replace('<!-- accidental examples -->',renderAccidentalExamples);
  html=html.replace('<!-- violin fingering scale tables -->',renderViolinFingeringTables);
  html=html.replace('<!-- recorder fingering table -->',renderRecorderFingeringTable);
  html=html.replace('<!-- recorder first tune -->',renderRecorderFirstTune);
  html=html.replace('<!-- tempo comparison examples -->',renderTempoExamples);
  html=html.replace('<!-- chord transposition rows -->',renderChordTranspositionRows);
  html=html.replace(/<!-- (guitar|ukulele) chord charts -->/g,(_,instrument)=>renderFrettedChordCharts(instrument));
  html=html.replace('<!-- guitar f chord -->',renderGuitarFChord);
  html=html.replace('<!-- guitar capo rows -->',renderGuitarCapoRows);
  html=html.replace('<!-- guitar tab practice table -->',renderGuitarTabTable);
  html=html.replace('<!-- major and minor scale cards -->',renderScaleCards);
  html=html.replace('<!-- piano scale fingering table -->',renderPianoScaleFingering);
  const noteLayout = name === 'score-bass-clef' ? 'bass' : 'treble';
  html=html.replace('<!-- piano staff notes -->',()=>renderPianoStaffNotes(noteLayout));
  html=html.replace('<!-- piano black key names -->',renderPianoBlackNames);
  html=html.replace('<!-- bass quiz cards -->',renderBassQuizCards);
  if (html.includes('<!-- twinkle opening notes -->')) {
    const { score }=JSON.parse(fs.readFileSync(path.join(source,'assets/studio-scores/twinkle-twinkle.json'),'utf8'));
    html=html.replaceAll('<!-- twinkle opening notes -->',renderTwinkleOpeningNotes(score.parts[0].staves[0].measures[0]));
  }
  html=html.replace('<!-- piano note keys -->',()=>renderPianoNoteKeys(noteLayout));
  html=html.replace('<!-- bass ledger notes -->',()=>renderPianoStaffNotes('ledger'));
  html=html.replace('<!-- bass ledger keys -->',()=>renderPianoNoteKeys('ledger'));
  html=html.replace('<!-- guitar string links -->',renderGuitarStringLinks);
  html=html.replace('<!-- guitar fret comparison -->',renderGuitarFretComparison);
  html=html.replace('<!-- guitar reference sequence -->',renderGuitarSequence);
  html=html.replace(/<!-- (guitar|violin|ukulele) reference tones -->/g,(_,instrument)=>renderReferenceTones(instrument));
  html=html.replace('<!-- ukulele low G reference tone -->', renderUkuleleLowG);
  html=html.replace('<!-- score sheet links -->',()=>Object.entries(sheetMusic)
    .filter(([route])=>route!==name)
    .map(([route,sheet])=>`<a class="text-link" href="./${route}.html">${escapeHtml(sheet.title)} 쉬운 피아노 악보 <span aria-hidden="true">→</span></a>`)
    .join('\n      '));
  html=html.replace(/<!-- score catalog (one-hand|classical) -->/g,(_,group)=>
    Object.entries(catalogScores)
      .filter(([,sheet])=>(sheet.catalogGroup??'one-hand')===group)
      .map(([route,sheet])=>{
        const title=escapeHtml(sheet.title);
        const slug=escapeHtml(sheet.slug);
        const pdfFile=escapeHtml(sheet.pdfFile??`${sheet.slug}.pdf`);
        const details=sheet.catalogDetails??`${sheet.credits} · ${sheet.measures}마디 · ${sheet.meter}박자`;
        const notesLabel=sheet.practiceShortcut??'계이름 보기';
        const notes=sheet.showPracticeNotes ? `
            <a class="score-catalog-notes" href="./${route}.html#score-practice"
               data-track-event="score_sheet_note_names_click" data-track-location="catalog_notes"
               data-track-content-type="score" data-track-content-slug="${slug}"
               aria-label="${title} ${escapeHtml(notesLabel)}">${escapeHtml(notesLabel)}</a>` : '';
        return `<li class="score-catalog-item">
          <a class="score-catalog-score" href="./${route}.html">
            <strong>${title}</strong>
            <span>${escapeHtml(details)}</span>
          </a>
          <div class="score-catalog-actions">
            <a class="score-catalog-download" href="./assets/${pdfFile}" download data-track-early-download
               data-track-event="score_pdf_download_click" data-track-location="catalog_download"
               data-track-content-type="score" data-track-content-slug="${slug}"
               data-track-file="${pdfFile}" aria-label="${title} PDF 받기">PDF 받기</a>${notes}
          </div>
        </li>`;
      })
      .join('\n        '));
  html=html.replace(/(href|src)="\.\/([^\"]+)"/g,(_,attribute,value)=>{
    const page=value.match(/^([a-z-]+)\.html(.*)$/);
    return `${attribute}="${page&&routes.includes(page[1])?destination(page[1])+page[2]:base+'/'+value}"`;
  });
  html=html.replaceAll('https://in-c.mannlab.app/clef-and-staff/support.html',destination('support'))
    .replaceAll('https://in-c.mannlab.app/support.html',destination('support'))
    .replaceAll('https://in-c.mannlab.app/privacy.html',destination('privacy'));
  if (name === 'studio') {
    const latestNotes = destination(`studio-release-${latestStudioRelease.version}`);
    const labels = { macos: 'macOS DMG', windows: 'Windows 설치 파일', linux: 'Linux AppImage' };
    const links = studioManifest.downloads.map(item =>
      `<a data-track-event="download_platform" data-track-location="studio_platform_list" data-track-platform="${escapeHtml(item.id)}" data-track-file="${escapeHtml(item.fileName)}" data-track-version="${escapeHtml(studioManifest.version)}" href="${escapeHtml(item.url)}">${escapeHtml(labels[item.id])}</a>`
    ).join('\n      ');
    html = html
      .replace('<!-- studio release version -->', () => escapeHtml(studioManifest.version))
      .replace('<!-- studio installer links -->', () => links)
      .replace('{{studioReleaseUrl}}', () => escapeHtml(studioManifest.releaseUrl))
      .replace('{{studioChecksumsUrl}}', () => escapeHtml(studioManifest.checksumsUrl))
      .replace(/(data-studio-release-notes href=")[^"]+/, (_, prefix) => prefix + latestNotes);
  }
  const canonical=`https://ddirori.com${name==='index'?'/':'/'+routePath(name)+'/'}`;
  const previewImage = ['score-jingle-bells', 'score-twinkle-twinkle', 'score-chopsticks', 'score-canon-in-d', 'score-ode-to-joy', 'score-fur-elise', 'score-happy-birthday', 'score-angels-we-have-heard-on-high', 'score-joy-to-the-world'].includes(name)
    ? sheetMusic[name].slug + '.png'
    : ['program','program-excel'].includes(name) ? 'program-preview.png' : 'social-preview.png';
  html=html.replace(/(<link rel="canonical" href=")[^"]*(")/,'$1'+canonical+'$2')
    .replace(/(<meta property="og:url" content=")[^"]*(")/,'$1'+canonical+'$2')
    .replace(/(<meta property="og:image" content=")[^"]*(")/,`$1https://ddirori.com/assets/${previewImage}$2`);
  // The GitHub project URL is a staging address while the domain is pending.
  html=html.replace(/(<meta name="robots" content=")[^"]*(")/,'$1'+(base||name==='play-beta'?'noindex,nofollow':'index,follow')+'$2');
  if(name==='play-beta'&&betaForm){
    html=html
      .replace(/(<a class="button primary" data-play-beta-apply href=")[^"]+(">)[^<]+(<\/a>)/,
        (_,start,middle,end)=>start+betaForm+middle+'Google Forms로 베타 신청하기'+end)
      .replace(/<p class="beta-apply-help" data-play-beta-email-help>[^]*?<\/p>/,
        '<p class="beta-apply-help">신청은 Google Forms에서 받습니다. Play 스토어에 로그인한 Google 계정 이메일을 적어주세요.</p>');
  }
  const title=html.match(/<title>(.*?)<\/title>/)?.[1]??'띠로리';
  const description=html.match(/<meta name="description" content="([^"]*)"/)?.[1]??'';
  html=html
    .replace(/(<meta property="og:title" content=")[^"]*(")/,(_,prefix,end)=>prefix+title+end)
    .replace(/(<meta property="og:description" content=")[^"]*(")/,(_,prefix,end)=>prefix+description+end);
  if(!html.includes('property="og:url"'))html=html.replace('</head>',`<meta property="og:url" content="${canonical}"></head>`);
  return html;
}
fs.rmSync(dist,{recursive:true,force:true});
fs.cpSync(source,dist,{recursive:true});
for(const file of ['score-sheets.json','score-sheet.template.html','studio-release.template.html'])fs.rmSync(path.join(dist,file));
buildLessonAudio(path.join(dist,'lessons'));
for(const instrument of ['guitar','violin','ukulele']) {
  buildReferenceAudio(instrument, path.join(dist,'assets',instrument+'-tuning'));
}
buildHometownRhythmAudio(path.join(source,'assets/studio-scores/gohyangui-bom.json'),
  path.join(dist,'assets/hometown-spring-rhythm.wav'));
buildNoteDurationAudio(path.join(dist,'assets/note-duration-comparison-80.wav'));
buildQuarterPatternAudio(path.join(dist,'assets'));
buildRestPracticeAudio(path.join(source,'assets/studio-scores/gohyangui-bom.json'),path.join(dist,'assets'));
buildTripletAudio(path.join(dist,'assets'));
buildCompoundMeterAudio(path.join(source,'assets','studio-scores','silent-night.json'), path.join(dist,'assets'));
buildTiesAndSlursAudio(path.join(dist,'assets'));
buildPickupMeasureAudio(path.join(source,'assets','studio-scores','fur-elise.json'), path.join(dist,'assets'));
buildPianoPedalAudio(path.join(dist,'assets'));
buildDynamicsAudio(path.join(source,'assets/studio-scores/twinkle-twinkle.json'),path.join(dist,'assets'));
buildArticulationAudio(path.join(source,'assets/studio-scores/canon-in-d.json'),path.join(dist,'assets'));
buildTrillAudio(path.join(dist,'assets'));
buildViolinFingeringAudio(path.join(dist,'assets'));
buildRecorderScaleAudio(path.join(dist,'assets'));
buildRecorderFirstTuneAudio(path.join(dist,'assets'));
buildAccidentalAudio(path.join(dist,'assets'));
for (const instrument of ['guitar','ukulele']) buildFrettedChordAudio(instrument,path.join(dist,'assets'));
buildGuitarTabAudio(path.join(dist,'assets'));
buildScaleComparisonAudio(path.join(dist,'assets'));
buildPianoAccompanimentAudio(path.join(dist,'assets'));
buildTempoExamples(path.join(dist,'assets'));
renderRhythmExercise([], path.join(dist,'assets','bpm-reference-90.wav'), 8, 90, new Set([0, 4]));
for (const sheet of Object.values(sheetMusic)) {
  if (!sheet.practiceAudio) continue;
  buildSheetPracticeAudio(sheetModelPath(sheet),path.join(dist,'assets'),sheet);
}
if (base) {
  const lesson = path.join(dist, 'lessons/index.html');
  fs.writeFileSync(lesson, fs.readFileSync(lesson, 'utf8').replace('<head>', '<head>\n  <meta name="robots" content="noindex,nofollow">'));
}
for(const name of routes){
  const sourceHtml = name === 'studio-releases' || studioReleasePages.has(name)
    ? renderStudioReleases(name)
    : sheetMusic[name] ? renderSheet(name) : fs.readFileSync(path.join(source, name + '.html'), 'utf8');
  const html=rewrite(sourceHtml,name);
  const directory=name==='index'?dist:path.join(dist,routePath(name));
  fs.mkdirSync(directory,{recursive:true});
  fs.writeFileSync(path.join(directory,'index.html'),html);
  // Existing shared links and bookmarks remain usable too.
  if (!studioReleasePages.has(name) && name !== 'studio-releases') {
    fs.writeFileSync(path.join(dist, name + '.html'), html);
  }
}
if (!base && indexNowKey) {
  for (const directory of [
    path.dirname(routePath('score-catalog')),
    routePath('score-catalog'),
    path.dirname(routePath('score-piano-chords')),
    routePath('studio'),
    routePath('program'),
  ]) {
    fs.writeFileSync(path.join(dist, directory, indexNowKey + '.txt'), indexNowKey);
  }
}
const config=JSON.parse(fs.readFileSync(path.join(dist,'site-config.json'),'utf8'));
config.origin='https://ddirori.com';config.supportUrl=destination('support');config.privacyUrl=destination('privacy');config.services.score.pageUrl='https://ddirori.com/score/';
fs.writeFileSync(path.join(dist,'site-config.json'),JSON.stringify(config,null,2)+'\n');
fs.writeFileSync(path.join(dist,'analytics-config.json'),JSON.stringify({provider:'ga4',measurementId,enabled:!!measurementId},null,2)+'\n');
const usagePage=path.join(dist,'program/usage.html');
fs.writeFileSync(usagePage,fs.readFileSync(usagePage,'utf8').replace('{{programMeasurement}}',base?'':measurementId));
const privacy=path.join(dist,'privacy/index.html');
const privacyHtml=fs.readFileSync(privacy,'utf8').replaceAll('분석 상태: 설정 준비 중',measurementId?'분석 설정: 대표 도메인에서 사용':'분석 상태: 설정 준비 중');
fs.writeFileSync(privacy,privacyHtml);fs.writeFileSync(path.join(dist,'privacy.html'),privacyHtml);
fs.writeFileSync(path.join(dist,'.nojekyll'),'');
fs.writeFileSync(path.join(dist,'robots.txt'),`User-agent: *\n${base?'Disallow: /':'Allow: /'}\nSitemap: https://ddirori.com/sitemap.xml\n`);
const scorePreviewImages = {
  'score-staff-paper': ['staff-paper-a4.png', 'wide-staff-paper-a4.png', 'grand-staff-paper-a4.png', 'guitar-tab-paper-a4.png'],
  'score-bach-prelude': ['bach-bwv-846-preview.png'],
  ...Object.fromEntries(Object.entries(sheetMusic).map(([name, {slug}]) => [name, [`${slug}.png`]])),
};
const sitemapEntries = [...routes.filter(name=>name!=='play-beta'), 'lessons'].map(name => {
  const url = `https://ddirori.com${destination(name).slice(base.length)}`;
  const modifiedDate = sitemapLastModified[name];
  const lastmod = modifiedDate ? `<lastmod>${modifiedDate}</lastmod>` : '';
  const programImage = {program:'page-1.webp','program-excel':'page-2.webp'}[name];
  const image = programImage ? `<image:image><image:loc>https://ddirori.com/program/sample/${programImage}</image:loc></image:image>` : (scorePreviewImages[name] ?? []).map(preview =>
    `<image:image><image:loc>https://ddirori.com/assets/${escapeHtml(preview)}</image:loc></image:image>`).join('');
  return `  <url><loc>${url}</loc>${lastmod}${image}</url>`;
});
fs.writeFileSync(path.join(dist, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  sitemapEntries.join('\n') + '\n</urlset>\n');
console.log(`Built ${routes.length} pages; base=${base||'/'}; GA=${measurementId?'configured':'disabled (new stream pending)'}`);
