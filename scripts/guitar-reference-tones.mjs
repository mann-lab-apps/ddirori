import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

export const guitarStrings = [
  ['E2', '낮은 미', 40], ['A2', '라', 45], ['D3', '레', 50],
  ['G3', '솔', 55], ['B3', '시', 59], ['E4', '높은 미', 64],
];
export const ukuleleStrings = [
  ['G4', '높은 솔', 67], ['C4', '도', 60], ['E4', '미', 64], ['A4', '라', 69],
];
const strings = {
  guitar: guitarStrings,
  violin: [
    ['G3', '솔', 55], ['D4', '레', 62], ['A4', '라', 69], ['E5', '미', 76],
  ],
  ukulele: ukuleleStrings,
};
const ukuleleLowG = tuning(['G3', '낮은 솔', 55], 4);

function tuning([pitch, name, midi], number) {
  return {
    pitch, name, number,
    frequency: 440 * 2 ** ((midi - 69) / 12),
    file: pitch.toLowerCase() + '.wav',
  };
}

function tunings(instrument) {
  return strings[instrument].map((note, index, notes) => tuning(note, notes.length - index));
}

export function renderGuitarStringLinks() {
  return tunings('guitar').map(({ pitch, name, number }) => `<li>
          <a href="#string-${number}" data-track-event="score_guitar_string_jump"
             data-track-location="guitar_string_summary" data-track-content-type="score"
             data-track-content-slug="guitar-string-${number}">
            <span>${number}번 줄</span>
            <strong>${name} ${pitch}</strong>
          </a>
        </li>`).join('\n        ');
}

function renderTone(instrument, { pitch, name, frequency, number, file }, id) {
  const playback = instrument === 'ukulele' ? 'data-guide-sample' : `data-${instrument}-tone`;
  return `<h3 id="${id}"${instrument !== 'violin' ? ' tabindex="-1"' : ''}>${number}번 줄 <strong>${pitch}</strong> <span>${name}</span></h3>
          <p class="caption">${frequency.toFixed(2)} Hz</p>
          <audio controls preload="none" src="./assets/${instrument}-tuning/${file}"
                 aria-labelledby="${id}" ${playback}="${pitch}"></audio>`;
}

export function renderReferenceTones(instrument) {
  return tunings(instrument).map(note => `<li class="score-guitar-tone">
          ${renderTone(instrument, note, `string-${note.number}`)}
        </li>`).join('\n        ');
}

export function renderUkuleleLowG() {
  return `<div class="score-guitar-tone score-ukulele-low-tone">
          ${renderTone('ukulele', ukuleleLowG, 'ukulele-low-g-tone')}
        </div>`;
}

export function buildReferenceAudio(instrument, directory) {
  mkdirSync(directory, { recursive: true });
  const sampleRate = 22050;
  const duration = 4;
  const tones = tunings(instrument);
  if (instrument === 'ukulele') tones.push(ukuleleLowG);
  for (const { frequency, file } of tones) {
    const wave = renderMonoPcmWave(sampleRate, sampleRate * duration, index => {
      const time = index / sampleRate;
      const phase = 2 * Math.PI * frequency * time;
      const envelope = Math.min(time / 0.03, 1, (duration - time) / 0.08);
      return Math.round(11000 * envelope * (0.72 * Math.sin(phase) + 0.22 * Math.sin(2 * phase)));
    });
    writeFileSync(path.join(directory, file), wave);
  }
}
