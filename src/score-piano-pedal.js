import { trackEvent } from './analytics.js';

let activeSample;
for (const sample of document.querySelectorAll('audio[data-pedal-sample]')) {
  let counted = false;
  sample.addEventListener('play', () => { counted = false; });
  sample.addEventListener('playing', () => {
    if (counted || sample.paused) return;
    if (activeSample && activeSample !== sample) activeSample.pause();
    activeSample = sample;
    counted = true;
    trackEvent('score_pedal_sample_play', {
      location: 'piano_pedal_guide',
      content_type: 'guide',
      content_slug: 'piano-pedal',
      key: sample.dataset.pedalSample,
    });
  });
}
