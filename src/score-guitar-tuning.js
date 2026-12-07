import { trackEvent } from './analytics.js';

let activeTone;
for (const tone of document.querySelectorAll('audio[data-guitar-tone], audio[data-violin-tone]')) {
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
    const instrument = tone.hasAttribute('data-violin-tone') ? 'violin' : 'guitar';
    trackEvent(`score_${instrument}_reference_play`, {
      location: `${instrument}_tuning_guide`,
      key: tone.dataset.violinTone ?? tone.dataset.guitarTone,
    });
  });
}
