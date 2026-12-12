import path from 'node:path';
import { renderRhythmExercise } from './rhythm-audio.mjs';

const strings = [
  {
    label: 'D현 · 3번 줄',
    notes: [
      ['D4', '레', 62], ['E4', '미', 64], ['F#4', '파♯', 66], ['G4', '솔', 67],
    ],
  },
  {
    label: 'A현 · 2번 줄',
    notes: [
      ['A4', '라', 69], ['B4', '시', 71], ['C#5', '도♯', 73], ['D5', '높은 레', 74],
    ],
  },
];

export function renderViolinFingeringTables() {
  return strings.map(({ label, notes }) => {
    const fingers = notes.map((_, finger) =>
      `<th scope="col">${finger === 0 ? '개방현 0' : finger + '번'}</th>`);
    const tones = notes.map(([pitch, solfege], finger) =>
      `<td data-finger="${finger}" data-scale-pitch="${pitch}">
              <strong>${solfege}</strong><span>${pitch.replace('#', '♯')}</span>
            </td>`);
    return `<table class="score-violin-scale-table">
          <caption>${label}</caption>
          <thead><tr>${fingers.join('')}</tr></thead>
          <tbody><tr>${tones.join('\n            ')}</tr></tbody>
        </table>`;
  }).join('\n        ');
}

export function buildViolinFingeringAudio(outputDirectory) {
  const scale = strings.flatMap(({ notes }) => notes).map(([, , midi], beat) => [beat, 1, midi]);
  renderRhythmExercise(scale, path.join(outputDirectory, 'violin-d-major-ascending-80.wav'), scale.length);
}
