const stage = document.querySelector('.recital-stage');
const page = stage.querySelector('.recital-page');
const back = stage.querySelector('.recital-back');
const label = document.querySelector('.recital-label');
const controls = stage.querySelector('.recital-controls');
const names = ['표지', '1부', '1부', '2부', '2부'];
const cover = page.alt;
const root = new URL('./', page.src);
const picker = document.querySelector('.design-picker');
const download = document.querySelector('[data-program-event="sample_pdf"]');
const demo = document.querySelector('[data-program-event="try"]');
const half = document.querySelector('.half-example');
const leaflet = document.querySelector('.leaflet-example');
const open = document.querySelectorAll('[data-program-event="open"]');
let folder = root;
let selected = '푸른 건반';
let index = 0;
const source = n => new URL('page-' + (n + 1) + '.webp',folder).href;
function show(n) {
  index = (n + names.length) % names.length;
  page.src = source(index);
  page.alt = selected+' · '+(index ? '봄을 연주하다 ' + names[index] + ' 연주 순서, ' + (index + 1) + '쪽' : cover);
  back.src = source((index + 1) % names.length);
  label.textContent = names[index] + ' · ' + (index + 1) + ' / ' + names.length;
}
function turn(by) {
  window.dispatchEvent(new CustomEvent('program-action',{detail:'turn'}));
  show(index+by);
}
picker.hidden=false;
for(const button of picker.querySelectorAll('button')){
  button.addEventListener('click',()=>{
    const theme=button.dataset.design;
    for(const option of picker.querySelectorAll('button'))option.setAttribute('aria-pressed',String(option===button));
    selected=button.textContent.trim();
    stage.dataset.design=theme;
    folder=new URL('./',button.querySelector('img').src);
    download.href=new URL('recital.pdf',folder).href;
    download.download='봄을 연주하다 - '+selected+'.pdf';
    demo.hash=theme==='piano'?'sample':'sample-'+theme;
    half.hash='sample-'+theme+'-b4half';
    leaflet.hash='sample-'+theme+'-leaflet';
    for(const link of open)link.hash=theme==='piano'?'':'style-'+theme;
    show(0);
  });
}
controls.hidden = false;
controls.firstElementChild.addEventListener('click', () => turn(-1));
controls.lastElementChild.addEventListener('click', () => turn(1));
controls.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    turn(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
let start;
stage.addEventListener('touchstart', e => { start = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
stage.addEventListener('touchend', e => {
  if (!start || e.target.closest('button')) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) turn(dx < 0 ? 1 : -1);
  start = null;
}, {passive:true});
