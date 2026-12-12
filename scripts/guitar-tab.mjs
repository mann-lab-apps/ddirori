import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { guitarStrings } from './guitar-reference-tones.mjs';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const beats = [
  [{ string: 1, fret: 0 }],
  [{ string: 1, fret: 3 }],
  [{ string: 2, fret: 1 }],
  [{ string: 1, fret: 0 }, { string: 2, fret: 1 }],
];
const stringsHighToLow = [...guitarStrings].reverse();

export function renderGuitarTabTable() {
  const headers = beats.map((_, index) => `<th scope="col">${index+1}박</th>`).join('');
  const rows = stringsHighToLow.map(([pitch], index) => {
    const number = index+1;
    const cells = beats.map((notes, beat) => {
      const note = notes.find(({ string }) => string === number);
      if (!note) return '<td></td>';
      const label = note.fret ? `${note.fret}프렛` : '개방현 0';
      return `<td data-tab-string="${number}" data-tab-beat="${beat+1}" data-tab-fret="${note.fret}" aria-label="${label}"><span>${note.fret}</span></td>`;
    });
    return `<tr><th scope="row">${number}번 ${pitch}</th>${cells.join('')}</tr>`;
  });
  return `<table class="score-tab-table" aria-labelledby="tab-example">
        <thead><tr><th scope="col">줄</th>${headers}</tr></thead>
        <tbody>${rows.join('\n          ')}</tbody>
      </table>`;
}

export function buildGuitarTabAudio(directory) {
  const rate = 22050;
  const pitches = beats.map(beat => beat.map(({ string, fret }) => {
    const midi = stringsHighToLow[string-1][2] + fret;
    return 440 * 2 ** ((midi - 69) / 12);
  }));
  // Each beat lasts one second at 60 BPM, including the final two-note beat.
  const wave = renderMonoPcmWave(rate, pitches.length*rate, index => {
    const tones = pitches[Math.floor(index/rate)];
    const time = index % rate / rate;
    const envelope = Math.min(time/.01, 1, (1-time)/.08) * Math.exp(-2*time);
    const sum = tones.reduce((total, frequency) => {
      const phase = 2 * Math.PI * frequency * time;
      return total + .8*Math.sin(phase) + .2*Math.sin(2*phase);
    }, 0);
    return Math.round(11000 * envelope * sum / tones.length);
  });
  writeFileSync(path.join(directory,'guitar-tab-four-beats-60.wav'),wave);
}
