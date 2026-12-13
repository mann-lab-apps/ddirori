import path from 'node:path';
import { renderRhythmExercise } from './rhythm-audio.mjs';

const scale = [
  ['낮은 도', 'C5', 72, '01234567'],
  ['레', 'D5', 74, '0123456'],
  ['미', 'E5', 76, '012345'],
  ['파', 'F5', 77, '01234', '0123467'],
  ['솔', 'G5', 79, '0123'],
  ['라', 'A5', 81, '012'],
  ['시', 'B5', 83, '01'],
  ['높은 도', 'C6', 84, '02'],
];
const firstTune = [
  [['G5', 1], ['A5', 1], ['B5', 1], [null, 1]],
  [['B5', 1], ['A5', 1], ['G5', 2]],
];
const notesByPitch = new Map(scale.map(note => [note[1], note]));

function renderFingeringRow(name, pitch, holes, system = '') {
  const markers = Array.from('01234567', hole => {
    const covered = holes.includes(hole);
    return `<span class="score-recorder-hole${covered ? ' is-closed' : ''}" aria-hidden="true">${hole}</span>`;
  });
  return `<tr data-recorder-pitch="${pitch}" data-covered-holes="${holes}">
          <th scope="row">${name}<span>${pitch}${system ? ' · ' + system : ''}</span></th>
          <td><span class="score-recorder-holes" role="img" aria-label="막는 구멍 ${[...holes].join(', ')}">${markers.join('')}</span></td>
        </tr>`;
}

export function renderRecorderFingeringTable() {
  const rows = scale.flatMap(([name, pitch, , holes, baroque]) => baroque
    ? [renderFingeringRow(name, pitch, holes, '독일식'), renderFingeringRow(name, pitch, baroque, '바로크식')]
    : [renderFingeringRow(name, pitch, holes)]);
  return `<table class="score-recorder-table" aria-labelledby="recorder-chart">
        <thead><tr><th scope="col">음</th><th scope="col">뒤 0번 · 앞 1~7번</th></tr></thead>
        <tbody>${rows.join('\n        ')}</tbody>
      </table>`;
}

export function buildRecorderScaleAudio(outputDirectory) {
  const notes = scale.map(([, , midi], beat) => [beat, 1, midi]);
  renderRhythmExercise(notes, path.join(outputDirectory, 'recorder-c-major-ascending-80.wav'), notes.length);
}

export function renderRecorderFirstTune() {
  const rows = firstTune.map((measure, index) => {
    const cells = measure.map(([pitch, beats]) => {
      const name = pitch ? notesByPitch.get(pitch)[0] : '쉼';
      const sustain = beats > 1 ? ` colspan="${beats}"` : '';
      return `<td${sustain} data-practice-pitch="${pitch ?? 'rest'}" data-practice-beats="${beats}">${name}${sustain ? ` · ${beats}박` : ''}</td>`;
    });
    return `<tr><th scope="row">${index + 1}마디</th>${cells.join('')}</tr>`;
  });
  return `<table class="score-recorder-table score-recorder-rhythm" aria-labelledby="recorder-first-tune">
        <thead><tr><th scope="col">마디</th><th scope="col">1박</th><th scope="col">2박</th><th scope="col">3박</th><th scope="col">4박</th></tr></thead>
        <tbody>${rows.join('\n        ')}</tbody>
      </table>`;
}

export function buildRecorderFirstTuneAudio(outputDirectory) {
  let beat = 0;
  const notes = [];
  for (const [pitch, beats] of firstTune.flat()) {
    if (pitch) notes.push([beat, beats, notesByPitch.get(pitch)[2]]);
    beat += beats;
  }
  renderRhythmExercise(notes, path.join(outputDirectory, 'recorder-sol-la-si-80.wav'), beat);
}
