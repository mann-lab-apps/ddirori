import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const strings = [
  ['E2', '낮은 미', 40], ['A2', '라', 45], ['D3', '레', 50],
  ['G3', '솔', 55], ['B3', '시', 59], ['E4', '높은 미', 64],
];
const tunings = strings.map(([pitch, name, midi], index) => ({
  pitch, name, number: 6 - index,
  frequency: 440 * 2 ** ((midi - 69) / 12),
  file: pitch.toLowerCase() + '.wav',
}));

export function renderGuitarReferenceTones() {
  return tunings.map(({ pitch, name, frequency, number, file }) => `<li class="score-guitar-tone">
          <h3 id="string-${number}">${number}번 줄 <strong>${pitch}</strong> <span>${name}</span></h3>
          <p class="caption">${frequency.toFixed(2)} Hz</p>
          <audio controls preload="none" src="./assets/guitar-tuning/${file}"
                 aria-labelledby="string-${number}" data-guitar-tone="${pitch}"></audio>
        </li>`).join('\n        ');
}

export function buildGuitarReferenceAudio(directory) {
  mkdirSync(directory, { recursive: true });
  const sampleRate = 22050;
  const duration = 4;
  for (const { frequency, file } of tunings) {
    const wave = renderMonoPcmWave(sampleRate, sampleRate * duration, index => {
      const time = index / sampleRate;
      const phase = 2 * Math.PI * frequency * time;
      const envelope = Math.min(time / 0.03, 1, (duration - time) / 0.08);
      return Math.round(11000 * envelope * (0.72 * Math.sin(phase) + 0.22 * Math.sin(2 * phase)));
    });
    writeFileSync(path.join(directory, file), wave);
  }
}
