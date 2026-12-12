import { majorScaleNotes } from './scale-comparison.mjs';

const fingerings = [
  { hand:'오른손', crossing:3, numbers:[1,2,3,1,2,3,4,5] },
  { hand:'왼손', crossing:5, numbers:[5,4,3,2,1,3,2,1] },
];

export function renderPianoScaleFingering() {
  const columns = majorScaleNotes.map(([label,pitch,midi]) =>
    `<th scope="col" data-fingering-midi="${midi}">${label}<span>${pitch}</span></th>`);
  const rows = fingerings.map(({ hand, crossing, numbers }) => `<tr>
            <th scope="row">${hand}</th>
            ${numbers.map((finger,index) =>
              `<td${index===crossing ? ' class="score-scale-crossing"' : ''}>${finger}</td>`).join('')}
          </tr>`);
  return `<table class="score-finger-table" aria-labelledby="scale-finger-numbers">
        <thead><tr><th scope="col">건반</th>${columns.join('')}</tr></thead>
        <tbody>${rows.join('\n          ')}</tbody>
      </table>`;
}
