import { trackEvent } from './analytics.js';
import { createPianoTonePlayer } from './piano-tone.js';

const status = document.querySelector('[data-note-status]');
const playNotes = createPianoTonePlayer();

for (const key of document.querySelectorAll('[data-piano-note]')) {
  if (!window.AudioContext) break;
  key.disabled = false;
  key.addEventListener('click', async () => {
    try {
      if (!await playNotes([Number(key.dataset.midi)])) return;
      status.textContent = `${key.dataset.name} (${key.dataset.pianoNote})`;
      trackEvent('score_piano_note_play', { location: 'piano_notes_guide', key: key.dataset.pianoNote });
    } catch {
      status.textContent = '이 브라우저에서 소리를 재생하지 못했어요.';
    }
  });
}
