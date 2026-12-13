import { trackEvent } from './analytics.js';
import { createPianoTonePlayer } from './piano-tone.js';

const pageStatus = document.querySelector('[data-chord-status]');
const buttons = document.querySelectorAll('[data-chord][data-midi]');
const playNotes = createPianoTonePlayer();

const picker = document.querySelector('[data-transpose-picker]');
if (picker) {
  const select = picker.querySelector('select');
  const result = picker.querySelector('output');
  const progressions = new Map();

  for (const row of document.querySelectorAll('[data-transpose-key]')) {
    const [label, ...chords] = Array.from(row.cells, cell => cell.textContent);
    const key = row.dataset.transposeKey;
    select.add(new Option(label, key));
    progressions.set(key, chords.join(' → '));
  }
  result.textContent = progressions.get(select.value);
  picker.hidden = false;
  select.addEventListener('change', () => {
    const key = select.value;
    result.textContent = progressions.get(key);
    trackEvent('score_chord_transpose_select', { location: 'chord_transpose', key });
  });
}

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
