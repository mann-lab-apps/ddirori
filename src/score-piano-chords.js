import { trackEvent } from './analytics.js';
import { createPianoTonePlayer } from './piano-tone.js';

const pageStatus = document.querySelector('[data-chord-status]');
const buttons = document.querySelectorAll('[data-chord][data-midi]');
const playNotes = createPianoTonePlayer();

for (const button of buttons) {
  if (!window.AudioContext) break;
  const comparison = button.closest('[data-chord-comparison]');
  const status = comparison?.querySelector('[data-chord-status]') ?? pageStatus;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      if (!await playNotes(button.dataset.midi.split(' ').map(Number))) return;
      status.textContent = '';
      trackEvent(comparison ? 'score_chord_compare_play' : 'score_chord_play', {
        location: comparison ? 'chord_comparison' : 'chord_guide',
        key: button.dataset.chord,
      });
    } catch {
      status.textContent = '이 브라우저에서 소리를 재생하지 못했어요.';
    }
  });
}
