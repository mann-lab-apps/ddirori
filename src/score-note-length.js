import { trackEvent } from './analytics.js';

const example = document.querySelector('[data-rhythm-example]');
let counted = false;
example.addEventListener('play', () => { counted = false; });
example.addEventListener('playing', () => {
  if (counted || example.paused) return;
  counted = true;
  trackEvent('score_rhythm_example_play', {
    location: 'note_length_guide',
    content_type: 'score',
    content_slug: 'gohyangui-bom',
  });
});
