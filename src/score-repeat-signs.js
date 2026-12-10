import { trackEvent } from './analytics.js';

const example = document.querySelector('[data-repeat-example]');
const steps = [...example.querySelectorAll('[data-repeat-step]')];
const measures = example.querySelectorAll('[data-repeat-measure]');
const controls = example.querySelector('[data-repeat-controls]');
const status = example.querySelector('[data-repeat-status]');
const next = example.querySelector('[data-repeat-next]');
let step = 0;
let completed = false;

function showStep() {
  const current = steps[step];
  for (const item of steps) {
    if (item === current) item.setAttribute('aria-current', 'step');
    else item.removeAttribute('aria-current');
  }
  for (const item of measures) {
    item.toggleAttribute('data-active', item.dataset.repeatMeasure === current.dataset.repeatStep);
  }
  status.textContent = current.dataset.repeatText;
  next.textContent = step === steps.length - 1 ? '다시 시작' : '다음 마디';
}

next.addEventListener('click', () => {
  step = (step + 1) % steps.length;
  showStep();
  if (step !== steps.length - 1 || completed) return;
  completed = true;
  trackEvent('score_repeat_example_complete', {
    location: 'repeat_signs_guide',
    content_type: 'guide',
    content_slug: 'repeat-signs',
  });
});

example.querySelector('[data-repeat-reset]').addEventListener('click', () => {
  step = 0;
  showStep();
});

showStep();
controls.hidden = false;
