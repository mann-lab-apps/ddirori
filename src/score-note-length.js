import { trackEvent } from './analytics.js';

const choices = document.querySelector('[data-quarter-pattern-choices]');
const beats = Array.from(choices.querySelectorAll('input[type="checkbox"]'));
const patternAudio = document.querySelector('[data-quarter-pattern-audio]');
const patternKey = () => beats.map(beat => beat.checked ? '1' : '0').join('');

function updatePattern() {
  const source = new URL(`./assets/quarter-pattern-${patternKey()}-80.wav`, import.meta.url).href;
  if (patternAudio.src !== source) {
    patternAudio.pause();
    patternAudio.src = source;
  }
}

choices.addEventListener('change', updatePattern);
updatePattern();
choices.hidden = false;

const examples = [
  [document.querySelector('[data-rhythm-example]'), 'score_rhythm_example_play', 'gohyangui-bom'],
  [document.querySelector('[data-note-duration-comparison]'), 'score_note_duration_play', 'note-length'],
  [patternAudio, 'score_quarter_pattern_play', 'note-length'],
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
    const isPattern = audio === patternAudio;
    trackEvent(eventName, {
      location: isPattern ? 'quarter_pattern' : 'note_length_guide',
      content_type: isPattern ? 'guide' : 'score',
      content_slug: slug,
      ...(isPattern ? { key: patternKey() } : {}),
    });
  });
}
