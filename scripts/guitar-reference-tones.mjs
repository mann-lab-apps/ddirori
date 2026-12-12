import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

export const guitarStrings = [
  ['E2', '낮은 미', 40], ['A2', '라', 45], ['D3', '레', 50],
  ['G3', '솔', 55], ['B3', '시', 59], ['E4', '높은 미', 64],
];
const strings = {
  guitar: guitarStrings,
  violin: [
    ['G3', '솔', 55], ['D4', '레', 62], ['A4', '라', 69], ['E5', '미', 76],
  ],
};

function tunings(instrument) {
  return strings[instrument].map(([pitch, name, midi], index, notes) => ({
    pitch, name, number: notes.length - index,
    frequency: 440 * 2 ** ((midi - 69) / 12),
    file: pitch.toLowerCase() + '.wav',
  }));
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

export function renderReferenceTones(instrument) {
  return tunings(instrument).map(({ pitch, name, frequency, number, file }) => `<li class="score-guitar-tone">
          <h3 id="string-${number}"${instrument === 'guitar' ? ' tabindex="-1"' : ''}>${number}번 줄 <strong>${pitch}</strong> <span>${name}</span></h3>
          <p class="caption">${frequency.toFixed(2)} Hz</p>
          <audio controls preload="none" src="./assets/${instrument}-tuning/${file}"
                 aria-labelledby="string-${number}" data-${instrument}-tone="${pitch}"></audio>
        </li>`).join('\n        ');
}

export function buildReferenceAudio(instrument, directory) {
  mkdirSync(directory, { recursive: true });
  const sampleRate = 22050;
  const duration = 4;
  for (const { frequency, file } of tunings(instrument)) {
    const wave = renderMonoPcmWave(sampleRate, sampleRate * duration, index => {
      const time = index / sampleRate;
      const phase = 2 * Math.PI * frequency * time;
      const envelope = Math.min(time / 0.03, 1, (duration - time) / 0.08);
      return Math.round(11000 * envelope * (0.72 * Math.sin(phase) + 0.22 * Math.sin(2 * phase)));
    });
    writeFileSync(path.join(directory, file), wave);
  }
}
