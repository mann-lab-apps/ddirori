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
