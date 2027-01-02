// Publish only the isolated static app and verified fictional recital, never the source checkout.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';

const [app, run] = process.argv.slice(2).map(p => resolve(p));
if (!app || !run || !process.env.QA_SCRATCH_DIR) throw Error('Pass the app and its completed QA run under with-qa-runtime.py');
const read = file => readFileSync(file, 'utf8');
const runTool = (command, args, cwd) => execFileSync(command, args, { cwd, stdio:'inherit' });
const destination = resolve(import.meta.dirname, '../src/program');
const stage = join(process.env.QA_SCRATCH_DIR, 'program');
if (existsSync(stage)) throw Error('Use a fresh QA runtime');
runTool('shasum', ['-a','256','-sc','SHA256SUMS'], run);
if (!read(join(run, 'pdf-check.txt')).includes('recital | 5쪽 | 29개 순서 일치')) throw Error('Expected the 30-student sample');
const icons = ['program-icon.svg', 'program-touch.png'];
for (const file of ['index.html',...icons.map(name=>'public/'+name),'src/sample.ts','src/pdf.ts','src/layout.ts','src/paper.ts','src/Folding.tsx','src/pdf.worker.ts','src/leaflet.ts','src/preview.tsx','src/art.ts','src/fonts.ts','src/model.ts','src/themes.ts','src/colors.ts','src/instruments.ts','src/style.css','src/sections.ts','src/main.tsx','src/Editor.tsx','src/BookSettings.tsx']) {
  const sha = createHash('sha256').update(readFileSync(join(app, file))).digest('hex');
  if (!read(join(run, 'source.sha256')).includes(sha+'  '+file)) throw Error('Repeat the app QA after changing '+file);
}
const editor = join(stage,'editor');
const sample = join(stage,'sample');
runTool('npm', ['run','build','--','--mode','ddirori','--outDir', editor], app);
const html = read(join(editor,'index.html'))
  .replace('href="./program-icon.svg"','href="../../assets/program-icon.svg"')
  .replace('href="./program-touch.png"','href="../../assets/program-touch.png"')
  // Register the listener before the module can dispatch its initial editor/demo actions.
  .replace('<script type="module"', '<script defer src="../../program-events.js"></script>\n    <script type="module"')
  .replace('<title>', '<meta name="robots" content="noindex,follow"><title>')
  .replace("script-src 'self' 'unsafe-inline'", "script-src 'self'");
writeFileSync(join(editor,'index.html'),html);
const fontkit=JSON.parse(read(join(app,'node_modules/@pdf-lib/fontkit/package.json')));
if (fontkit.license!=='MIT' || fontkit.version!=='1.1.1') throw Error('Review the fontkit notices');
const fontkitNotice=read(join(app,'node_modules/pdf-lib/LICENSE.md'))
  .replace(/^Copyright .*$/m,'Copyright (c) Andrew Dillon, Devon Govett and contributors');
const workerNotices = ['pdf-lib/LICENSE.md','@pdf-lib/standard-fonts/LICENSE.md','@pdf-lib/upng/LICENSE',
  'pako/LICENSE','tslib/LICENSE.txt'].map(file => '## '+file+'\n\n'+read(join(app,'node_modules',file)));
writeFileSync(join(editor,'THIRD-PARTY-LICENSES.md'),[read(join(editor,'THIRD-PARTY-LICENSES.md')),
  '## @pdf-lib/fontkit 1.1.1 · MIT\n\nhttps://github.com/Hopding/fontkit\n\n'+fontkitNotice,...workerNotices].join('\n\n'));
for (const name of ['THIRD-PARTY-LICENSES.md','FONT-LICENSES.txt']) {
  const file=join(editor,name);
  writeFileSync(file,read(file).replace(/[ \t\r]+$/gm,'').trimEnd()+'\n');
}
mkdirSync(sample);
for(const file of ['recital.pdf','recital.xlsx']) cpSync(join(run,file),join(sample,file));
for(const theme of ['piano','garden','moon','rhythm','forest','strings','woodwind','brass','percussion','guitar']){
  const folder=theme==='piano'?sample:join(sample,theme);
  const sourcePages=theme==='piano'?'sample-pages':theme+'-pages';
  if (theme!=='piano') {
    if(!read(join(run,'pdf-check.txt')).includes(theme+' | 5쪽 | 29개 순서 일치')) throw Error('Verify '+theme);
    mkdirSync(folder);
    cpSync(join(run,theme+'.pdf'),join(folder,'recital.pdf'));
  }
  for(let i=1;i<=5;i++){
    runTool('cwebp',['-quiet','-lossless','-z','7',join(run,sourcePages,'page-'+i+'.png'),'-o',join(folder,'page-'+i+'.webp')],app);
  }
}
// Header, favicon, sharing artwork and entry points all use the editor's icon.
for (const name of icons) {
  if (!html.includes('href="../../assets/'+name+'"')) throw Error('Missing Program icon '+name);
  const file=join(editor,name);
  cpSync(file,join(destination,'../assets',name));
  rmSync(file);
}
for (const dir of ['sample','editor']) {
  const target=join(destination,dir);
  if (existsSync(target)) {
    for (const name of readdirSync(target)) {
      if (!existsSync(join(stage,dir,name))) throw Error('Unexpected file in generated directory: '+name);
    }
    rmSync(target,{recursive:true});
  }
  cpSync(join(stage,dir),target,{recursive:true});
}
