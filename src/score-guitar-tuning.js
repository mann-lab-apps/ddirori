import { trackEvent } from './analytics.js';

let activeTone;
const sequence = document.querySelector('audio[data-guitar-sequence]');
for (const tone of document.querySelectorAll('audio[data-guitar-tone], audio[data-violin-tone], audio[data-guitar-sequence]')) {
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
    if (tone === sequence) {
      trackEvent('score_guitar_tuning_sequence_play', { location: 'guitar_tuning_guide' });
      return;
    }
    const instrument = tone.hasAttribute('data-violin-tone') ? 'violin' : 'guitar';
    trackEvent(`score_${instrument}_reference_play`, {
      location: `${instrument}_tuning_guide`,
      key: tone.dataset.violinTone ?? tone.dataset.guitarTone,
    });
  });
}

if (sequence) {
  const links = [...document.querySelectorAll('.score-guitar-string-links a')];
  const status = document.querySelector('[data-guitar-sequence-status]');
  const idleText = status.textContent;
  const seconds = Number(sequence.dataset.guitarSequence);
  let current = -1;

  const updateString = () => {
    const index = sequence.paused || sequence.ended
      ? -1
      : Math.min(links.length - 1, Math.floor(sequence.currentTime / seconds));
    if (index === current) return;
    links[current]?.removeAttribute('data-reference-active');
    current = index;
    const active = links[current];
    active?.setAttribute('data-reference-active', '');
    status.textContent = active
      ? `지금 듣는 줄 · ${active.querySelector('span').textContent} ${active.querySelector('strong').textContent}`
      : idleText;
  };
  for (const event of ['playing', 'pause', 'timeupdate', 'seeked', 'ended']) {
    sequence.addEventListener(event, updateString);
  }
}
