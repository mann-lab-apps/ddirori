import { trackEvent } from './analytics.js';
import { createPianoTonePlayer } from './piano-tone.js';

const pageStatus = document.querySelector('[data-note-status]');
const playNotes = createPianoTonePlayer();
const staffNotes = new Map(Array.from(document.querySelectorAll('[data-staff-note]'),
  note => [note.dataset.staffNote, note]));
let selectedNote;

for (const key of document.querySelectorAll('[data-piano-note]')) {
  if (!window.AudioContext) break;
  const status = key.closest('section')?.querySelector('[data-note-status]') ?? pageStatus;
  const location = status.dataset.noteLocation ?? 'piano_notes_guide';
  const eventName = status.dataset.noteEvent ?? 'score_piano_note_play';
  key.disabled = false;
  key.addEventListener('click', async () => {
    const pitch = key.dataset.pianoNote;
    selectedNote?.removeAttribute('data-staff-selected');
    selectedNote = staffNotes.get(pitch);
    selectedNote?.setAttribute('data-staff-selected', '');
    try {
      if (!await playNotes([Number(key.dataset.midi)])) return;
      status.textContent = `${key.dataset.name} (${pitch})`;
      trackEvent(eventName, { location, key: pitch });
    } catch {
      status.textContent = '이 브라우저에서 소리를 재생하지 못했어요.';
    }
  });
}
