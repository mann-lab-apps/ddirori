import { trackEvent } from './analytics.js';
import { createTapTempo } from './tap-tempo.js';

const tap = document.querySelector('[data-bpm-tap]');
const reset = document.querySelector('[data-bpm-reset]');
const result = document.querySelector('[data-bpm-value]');
const interval = document.querySelector('[data-bpm-interval]');
const help = document.querySelector('[data-bpm-help]');
const practice = document.querySelector('[data-bpm-practice]');
const initialHelp = help.textContent;
const practiceUrl = new URL(practice.href);
const tempo = createTapTempo();
let measured = false;

function showResult(bpm, message) {
  result.textContent = bpm ?? '—';
  interval.hidden = bpm === null;
  interval.textContent = bpm === null ? '' : `한 박 약 ${(60 / bpm).toFixed(2)}초`;
  help.textContent = message;
  const destination = new URL(practiceUrl);
  if (bpm !== null) {
    destination.searchParams.set('bpm', bpm);
    practice.dataset.trackEvent = 'score_bpm_metronome_click';
  } else {
    delete practice.dataset.trackEvent;
  }
  practice.href = destination.href;
}

tap.disabled = false;
tap.addEventListener('click', () => {
  const { bpm, count } = tempo.tap();
  reset.disabled = false;
  if (count === 1) measured = false;
  if (bpm === null) {
    showResult(null, '같은 간격으로 한 번 더 누르세요.');
    return;
  }
  const rounded = Math.round(bpm);
  if (rounded < 40 || rounded > 220) {
    showResult(null, '40~220 BPM 범위에서 박의 간격을 다시 맞춰 보세요.');
    return;
  }
  showResult(rounded, count < 4 ? '같은 박으로 더 누르면 평균이 안정돼요.' : '아래 링크로 이 속도를 메트로놈에 적용할 수 있어요.');
  if (!measured) {
    measured = true;
    trackEvent('score_bpm_measure', { location: 'bpm_guide' });
  }
});

reset.addEventListener('click', () => {
  tempo.reset();
  measured = false;
  showResult(null, initialHelp);
  reset.disabled = true;
  tap.focus();
});
