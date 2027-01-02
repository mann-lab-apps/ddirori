const stage = document.querySelector('.recital-stage');
const page = stage.querySelector('.recital-page');
const back = stage.querySelector('.recital-back');
const label = document.querySelector('.recital-label');
const controls = stage.querySelector('.recital-controls');
const names = ['표지', '1부', '1부', '2부', '2부'];
const cover = page.alt;
const source = index => page.src.replace(/page-\d+\.webp$/, 'page-' + (index + 1) + '.webp');
let index = 0;
function turn(by) {
  window.dispatchEvent(new CustomEvent('program-action',{detail:'turn'}));
  index = (index + by + names.length) % names.length;
  page.src = source(index);
  page.alt = index ? '봄을 연주하다 ' + names[index] + ' 연주 순서, ' + (index + 1) + '쪽' : cover;
  back.src = source((index + 1) % names.length);
  label.textContent = names[index] + ' · ' + (index + 1) + ' / ' + names.length;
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
