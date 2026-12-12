import path from 'node:path';
import { renderRhythmExercise } from './rhythm-audio.mjs';

export const majorScaleNotes = [
  ['도','C4',60], ['레','D4',62], ['미','E4',64], ['파','F4',65],
  ['솔','G4',67], ['라','A4',69], ['시','B4',71], ['도','C5',72],
];
const scales = [
  { key: 'major', title: '다장조 장음계', notes: majorScaleNotes },
  { key: 'natural-minor', title: '다단조 자연 단음계', notes: [
    ['도','C4',60], ['레','D4',62], ['미♭','E♭4',63], ['파','F4',65],
    ['솔','G4',67], ['라♭','A♭4',68], ['시♭','B♭4',70], ['도','C5',72],
  ] },
];
const fileName = key => `piano-scale-${key}-80.wav`;

function halfSteps(notes) {
  return notes.slice(1).flatMap(([label,pitch,midi], index) => {
    const [previous, , previousMidi] = notes[index];
    if (midi - previousMidi !== 1) return [];
    return [`${previous}–${pitch === 'C5' ? '높은 도' : label}`];
  });
}

export function renderScaleCards() {
  return scales.map(({ key, title, notes }) => {
    const id = `scale-${key}`;
    const tones = notes.map(([label,pitch,midi]) => `<li data-scale-midi="${midi}"${pitch.includes('♭') ? ' class="score-scale-flat"' : ''}>
            <strong>${label}</strong><span>${pitch}</span>
          </li>`);
    return `<article class="score-scale-card" data-scale-mode="${key}">
          <h3 id="${id}">${title}</h3>
          <ol class="score-scale-tones" role="list" aria-labelledby="${id}">
            ${tones.join('\n            ')}
          </ol>
          <p class="score-scale-intervals"><strong>반음</strong> ${halfSteps(notes).join(', ')}</p>
          <audio controls preload="none" aria-labelledby="${id}" data-guide-sample="${key}" src="./assets/${fileName(key)}"></audio>
        </article>`;
  }).join('\n        ');
}

export function buildScaleComparisonAudio(directory) {
  for (const { key, notes } of scales) {
    renderRhythmExercise(notes.map(([, , midi], beat) => [beat,1,midi]),
      path.join(directory,fileName(key)), notes.length);
  }
}
