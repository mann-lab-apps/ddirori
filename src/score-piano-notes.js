import { trackEvent } from './analytics.js';
import { createPianoTonePlayer } from './piano-tone.js';

const pageStatus = document.querySelector('[data-note-status]');
const playNotes = createPianoTonePlayer();
const shortcutBoard = document.querySelector('[data-piano-shortcuts]');
const shortcuts = new Map();
const staffNotes = new Map(Array.from(document.querySelectorAll('[data-staff-note]'),
  note => [note.dataset.staffNote, note]));
let selectedNote;

for (const key of document.querySelectorAll('[data-piano-note]')) {
  if (!window.AudioContext) break;
  const status = key.closest('section')?.querySelector('[data-note-status]') ?? pageStatus;
  const location = status.dataset.noteLocation ?? 'piano_notes_guide';
  const eventName = status.dataset.noteEvent ?? 'score_piano_note_play';
  key.disabled = false;
  const playKey = async (playedEvent) => {
    const pitch = key.dataset.pianoNote;
    const alias = key.dataset.pianoAlias;
    selectedNote?.removeAttribute('data-staff-selected');
    selectedNote?.removeAttribute('data-staff-sharp');
    selectedNote = staffNotes.get(key.dataset.pianoStaffBase ?? pitch);
    selectedNote?.setAttribute('data-staff-selected', '');
    selectedNote?.toggleAttribute('data-staff-sharp', Boolean(alias));
    try {
      if (!await playNotes([Number(key.dataset.midi)])) return;
      status.textContent = `${key.dataset.name} (${alias ? pitch + ' / ' + alias : pitch})`;
      trackEvent(alias ? 'score_piano_black_key_play' : playedEvent, { location, key: pitch });
    } catch {
      status.textContent = '이 브라우저에서 소리를 재생하지 못했어요.';
    }
  };
  key.addEventListener('click', () => playKey(eventName));
  if (key.dataset.pianoShortcut) {
    shortcuts.set(key.dataset.pianoShortcut, () => playKey('score_piano_keyboard_play'));
  }
}

for (const answer of document.querySelectorAll('[data-bass-quiz-note]')) {
  answer.addEventListener('toggle', () => {
    if (answer.open) {
      trackEvent('score_bass_quiz_reveal', { location: 'bass_clef_quiz', key: answer.dataset.bassQuizNote });
    }
  });
}

shortcutBoard?.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
  const code = !event.code || event.code === 'Unidentified' ? `Key${event.key.toUpperCase()}` : event.code;
  const play = shortcuts.get(code);
  if (!play) return;
  event.preventDefault();
  play();
});
