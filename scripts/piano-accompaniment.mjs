import path from 'node:path';
import { renderRhythmExercise } from './rhythm-audio.mjs';

const beatsPerBar = 4;
const chords = [
  { symbol: 'C', notes: [['도', 'C3', 48], ['미', 'E3', 52], ['솔', 'G3', 55]] },
  { symbol: 'F', notes: [['파', 'F3', 53], ['라', 'A3', 57], ['도', 'C4', 60]] },
];
const brokenOrder = [0, 1, 2, 1];

export function renderAccompanimentRows() {
  return chords.map(({ symbol, notes }, index) => {
    const keys = notes.map(([name, pitch]) => `${name}(${pitch})`).join(' · ');
    const sequence = brokenOrder.map(note => notes[note][0]).join(' → ');
    return `<tr><th scope="row">${index + 1}. ${symbol}</th><td>${keys}</td><td>${sequence}</td></tr>`;
  }).join('\n          ');
}

export function buildPianoAccompanimentAudio(directory) {
  const block = chords.map(({ notes }, index) =>
    [index * beatsPerBar, beatsPerBar, notes.map(([, , midi]) => midi)]);
  const broken = chords.flatMap(({ notes }, index) =>
    brokenOrder.map((note, beat) => [index * beatsPerBar + beat, 1, notes[note][2]]));
  const beatCount = chords.length * beatsPerBar;
  renderRhythmExercise(block, path.join(directory, 'piano-accompaniment-block-60.wav'), beatCount, 60);
  renderRhythmExercise(broken, path.join(directory, 'piano-accompaniment-broken-60.wav'), beatCount, 60);
}
