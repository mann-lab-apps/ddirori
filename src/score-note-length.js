import { trackEvent } from './analytics.js';

const examples = [
  [document.querySelector('[data-rhythm-example]'), 'score_rhythm_example_play', 'gohyangui-bom'],
  [document.querySelector('[data-note-duration-comparison]'), 'score_note_duration_play', 'note-length'],
];

for (const [audio, eventName, slug] of examples) {
  let counted = false;
  audio.addEventListener('play', () => {
    counted = false;
    for (const [other] of examples) {
      if (other !== audio) other.pause();
    }
  });
  audio.addEventListener('playing', () => {
    if (counted || audio.paused) return;
    counted = true;
    trackEvent(eventName, {
      location: 'note_length_guide',
      content_type: 'score',
      content_slug: slug,
    });
  });
}
