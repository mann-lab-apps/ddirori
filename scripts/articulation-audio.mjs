import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const sampleRate = 22050;
const secondsPerBeat = 60 / 80;
const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function buildArticulationAudio(scorePath, outputDirectory) {
  const { score } = JSON.parse(readFileSync(scorePath, 'utf8'));
  const [opening] = score.parts[0].staves[0].measures;
  const notes = opening.voices[0].events.map(({ pitch, type, duration }, index) => {
    if (type !== 'note' || duration.value !== 'quarter' || duration.dots) {
      throw Error('Expected quarter notes in the Canon opening');
    }
    const midi = (pitch.octave + 1) * 12 + semitones[pitch.step] + (pitch.alter ?? 0);
    return { start: index * secondsPerBeat, hz: 440 * 2 ** ((midi - 69) / 12) };
  });
  if (notes.length !== 4) throw Error('Expected four notes in the Canon opening');

  const duration = notes.length * secondsPerBeat;
  for (const [name, hold] of [['staccato', 0.27], ['legato', secondsPerBeat + 0.018]]) {
    const wave = renderMonoPcmWave(sampleRate, duration * sampleRate, index => {
      const time = index / sampleRate;
      let mixed = 0;
      for (const { start, hz } of notes) {
        const age = time - start;
        const end = Math.min(start + hold, duration);
        if (age < 0 || time >= end) continue;
        const envelope = Math.min(age / 0.012, 1, (end - time) / 0.022);
        const phase = 2 * Math.PI * hz * age;
        mixed += 12500 * envelope * Math.exp(-1.55 * age) *
          (0.76 * Math.sin(phase) + 0.17 * Math.sin(phase * 2) + 0.05 * Math.sin(phase * 3));
      }
      return Math.round(mixed);
    });
    writeFileSync(path.join(outputDirectory, 'articulation-' + name + '.wav'), wave);
  }
}
