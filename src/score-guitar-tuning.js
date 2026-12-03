import { trackEvent } from './analytics.js';

let activeTone;
for (const tone of document.querySelectorAll('audio[data-guitar-tone]')) {
  let counted = false;
  tone.addEventListener('play', () => {
    if (tone.paused) return;
    if (activeTone && activeTone !== tone) activeTone.pause();
    activeTone = tone;
    counted = false;
  });
  tone.addEventListener('playing', () => {
    if (counted || tone.paused) return;
    counted = true;
    trackEvent('score_guitar_reference_play', {
      location: 'guitar_tuning_guide',
      key: tone.dataset.guitarTone,
    });
  });
}
