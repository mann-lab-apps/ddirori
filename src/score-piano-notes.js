import { trackEvent } from './analytics.js';
import { createPianoTonePlayer } from './piano-tone.js';

const status = document.querySelector('[data-note-status]');
const playNotes = createPianoTonePlayer();
const location = status.dataset.noteLocation ?? 'piano_notes_guide';
const staffNotes = new Map(Array.from(document.querySelectorAll('[data-staff-note]'),
  note => [note.dataset.staffNote, note]));
let selectedNote;

for (const key of document.querySelectorAll('[data-piano-note]')) {
  if (!window.AudioContext) break;
  key.disabled = false;
  key.addEventListener('click', async () => {
    const pitch = key.dataset.pianoNote;
    selectedNote?.removeAttribute('data-staff-selected');
    selectedNote = staffNotes.get(pitch);
    selectedNote?.setAttribute('data-staff-selected', '');
    try {
      if (!await playNotes([Number(key.dataset.midi)])) return;
      status.textContent = `${key.dataset.name} (${pitch})`;
      trackEvent('score_piano_note_play', { location, key: pitch });
    } catch {
      status.textContent = '이 브라우저에서 소리를 재생하지 못했어요.';
    }
  });
}
