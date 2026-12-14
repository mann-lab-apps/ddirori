import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { guitarStrings, ukuleleStrings } from './guitar-reference-tones.mjs';
import { renderMonoPcmWave } from './pcm-wave.mjs';

// Each placement holds the fret and left-hand finger. Zero is open; null is skipped.
const chordCharts = {
  guitar: [
    { name: 'G', placements: [[3,2],[2,1],[0],[0],[0],[3,3]] },
    { name: 'Em', placements: [[0],[2,2],[2,3],[0],[0],[0]] },
    { name: 'C', placements: [null,[3,3],[2,2],[0],[1,1],[0]] },
    { name: 'D', placements: [null,null,[0],[2,1],[3,3],[2,2]] },
  ],
  ukulele: [
    { name: 'C', placements: [[0],[0],[0],[3,3]] },
    { name: 'Am', placements: [[2,2],[0],[0],[0]] },
    { name: 'F', placements: [[2,2],[0],[1,1],[0]] },
    { name: 'G7', placements: [[0],[2,2],[1,1],[2,3]] },
  ],
};
const guitarF = { name: 'F', placements: [null,null,[3,3],[2,2],[1,1],[1,1]], barreFret: 1 };
const tuning = { guitar: guitarStrings, ukulele: ukuleleStrings };
const fingers = ['','검지','중지','약지'];
const fileName = (instrument, name) => `${instrument}-chord-${name.toLowerCase()}.wav`;

export function renderFrettedChordCharts(instrument, charts = chordCharts[instrument]) {
  return charts.map(({ name, placements, barreFret }) => {
    const id = `chord-${name.toLowerCase()}`;
    const fingering = placements.map((position, index) => {
      const number = placements.length - index;
      if (!position) return `${number}번 줄 치지 않음`;
      const [fret, finger] = position;
      return fret ? `${number}번 줄 ${fret}프렛 ${fingers[finger]}` : `${number}번 줄 개방현`;
    }).join(', ');
    const markers = placements.map(position => {
      if (!position) return '<span>×</span>';
      return position[0] ? '<span></span>' : '<span class="score-guitar-open-string"></span>';
    }).join('');
    const rows = [1,2,3].map(fret => `<div class="score-guitar-fret${barreFret === fret ? ' score-guitar-short-barre' : ''}">
              <span class="score-guitar-fret-number">${fret}</span>
              ${placements.map(position => `<span class="score-guitar-string-cell">${position?.[0] === fret
                ? `<b class="score-guitar-fret-finger">${position[1]}</b>` : ''}</span>`).join('')}
            </div>`).join('\n            ');
    const stringNumbers = placements.map((_, index) => `<span>${placements.length-index}</span>`).join('');
    const first = placements.length - placements.findIndex(Boolean);
    const pattern = placements.map(position => position?.[0] ?? 'x').join('');
    return `<article class="score-guitar-chord-card" data-chord-pattern="${pattern}">
          <h3 id="${id}">${name} 코드</h3>
          <div class="score-guitar-chord-box" role="img" aria-label="${fingering}">
            <div class="score-guitar-chord-markers">${markers}</div>
            ${rows}
            <div class="score-guitar-chord-strings">${stringNumbers}</div>
          </div>
          <p class="caption">${first}번 줄부터 치기</p>
          <audio controls preload="none" aria-labelledby="${id}" data-guide-sample="${name.toLowerCase()}" src="./assets/${fileName(instrument, name)}"></audio>
        </article>`;
  }).join('\n        ');
}

export function renderGuitarFChord() {
  return renderFrettedChordCharts('guitar', [guitarF]);
}

export function renderGuitarCapoRows() {
  const pitchNames = ['C','D♭','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
  const shapes = [
    { name: 'G', root: 7, suffix: '' },
    { name: 'Em', root: 4, suffix: 'm' },
    { name: 'C', root: 0, suffix: '' },
    { name: 'D', root: 2, suffix: '' },
    { name: 'F', root: 5, suffix: '' },
  ];
  return Array.from({ length: 6 }, (_, fret) => {
    const rows = shapes.map(({ name, root, suffix }) => {
      const sounding = pitchNames[(root + fret) % pitchNames.length] + suffix;
      return `<tr><th scope="row">${name}</th><td>${sounding}</td></tr>`;
    });
    return `<tbody data-capo-fret="${fret}"${fret === 2 ? '' : ' hidden'}>
          ${rows.join('\n          ')}
        </tbody>`;
  }).join('\n        ');
}

function writeFrettedChordAudio(strings, placements, destination, capoFret = 0) {
  const rate = 22050;
  const framesPerString = rate * .4;
  const frequencies = placements.flatMap((position, index) => {
    if (!position) return [];
    const midi = strings[index][2] + position[0] + capoFret;
    return [440 * 2 ** ((midi - 69) / 12)];
  });
  const wave = renderMonoPcmWave(rate, frequencies.length * framesPerString, index => {
    const frequency = frequencies[Math.floor(index / framesPerString)];
    const time = index % framesPerString / rate;
    const phase = 2 * Math.PI * frequency * time;
    const envelope = Math.min(time / .01, 1, (.4 - time) / .04) * Math.exp(-2 * time);
    return Math.round(12000 * envelope * (.8 * Math.sin(phase) + .2 * Math.sin(2 * phase)));
  });
  writeFileSync(destination, wave);
}

export function buildFrettedChordAudio(instrument, outputDirectory) {
  const strings = tuning[instrument];
  for (const { name, placements } of chordCharts[instrument]) {
    writeFrettedChordAudio(strings, placements, path.join(outputDirectory, fileName(instrument, name)));
  }
  if (instrument === 'guitar') {
    writeFrettedChordAudio(strings, guitarF.placements, path.join(outputDirectory, fileName(instrument, guitarF.name)));
    const { placements } = chordCharts.guitar.find(({ name }) => name === 'G');
    writeFrettedChordAudio(strings, placements, path.join(outputDirectory, 'guitar-chord-g-capo-2.wav'), 2);
  }
}
