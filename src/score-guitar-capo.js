import { trackEvent } from './analytics.js';

const picker = document.querySelector('[data-capo-picker]');
const select = picker.querySelector('select');
const heading = document.querySelector('[data-capo-heading]');
const status = document.querySelector('[data-capo-status]');
const tables = document.querySelectorAll('[data-capo-fret]');

function showSelectedFret() {
  const fret = select.value;
  for (const table of tables) table.hidden = table.dataset.capoFret !== fret;
  heading.textContent = fret === '0' ? '카포 없이 들리는 코드' : `카포 ${fret}프렛에서 들리는 코드`;
}

select.addEventListener('change', () => {
  showSelectedFret();
  const codes = document.querySelectorAll('[data-capo-fret]:not([hidden]) td');
  status.textContent = `${heading.textContent} · ${Array.from(codes, code => code.textContent).join(', ')}`;
  trackEvent('score_guitar_capo_fret_select', {
    location: 'guitar_capo',
    content_type: 'guide',
    content_slug: 'guitar-chords',
    key: select.value,
  });
});

showSelectedFret();
picker.hidden = false;
