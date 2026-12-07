import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const sampleRate = 22050;
const chordLength = 1.2;
const notes = [
  [60, 64, 67], // C4, E4, G4
  [65, 69, 72], // F4, A4, C5
].flatMap((chord, chordIndex) => chord.map((midi, noteIndex) => ({
  start: chordIndex * chordLength + noteIndex * 0.28,
  chordEnd: (chordIndex + 1) * chordLength,
  frequency: 440 * 2 ** ((midi - 69) / 12),
})));

export function buildPianoPedalAudio(directory) {
  const duration = 2.5;
  for (const [name, sustain] of [['off', false], ['on', true]]) {
    const wave = renderMonoPcmWave(sampleRate, sampleRate * duration, index => {
      const time = index / sampleRate;
      let mixed = 0;
      for (const { start, chordEnd, frequency } of notes) {
        const age = time - start;
        const release = sustain ? chordEnd : start + 0.16;
        const envelope = Math.max(0, Math.min(age / 0.012, 1, (release + 0.045 - time) / 0.045));
        const phase = 2 * Math.PI * frequency * age;
        mixed += 6500 * envelope * Math.exp(-1.8 * age) *
          (0.68 * Math.sin(phase) + 0.22 * Math.sin(2 * phase) + 0.07 * Math.sin(3 * phase));
      }
      return Math.round(mixed);
    });
    writeFileSync(path.join(directory, 'piano-pedal-' + name + '.wav'), wave);
  }
}
