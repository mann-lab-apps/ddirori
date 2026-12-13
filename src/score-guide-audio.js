import { trackEvent } from './analytics.js';

let activeSample;
for (const sample of document.querySelectorAll('audio[data-guide-sample]')) {
  const { sampleEvent, sampleLocation, sampleSlug, sampleContentType = 'guide' } = sample.closest('[data-sample-event]').dataset;
  let counted = false;
  sample.addEventListener('play', () => { counted = false; });
  sample.addEventListener('playing', () => {
    if (counted || sample.paused) return;
    if (activeSample && activeSample !== sample) activeSample.pause();
    activeSample = sample;
    counted = true;
    trackEvent(sampleEvent, {
      location: sampleLocation,
      content_type: sampleContentType,
      content_slug: sampleSlug,
      key: sample.dataset.guideSample,
    });
  });
}
