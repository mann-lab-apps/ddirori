import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const sampleRate = 22050;
const secondsPerBeat = 60 / 80;
const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const samples = {
  steady: [0.52, 0.52, 0.52, 0.52],
  crescendo: [0.25, 0.41, 0.67, 1],
  diminuendo: [1, 0.67, 0.41, 0.25],
};

export function buildDynamicsAudio(scorePath, outputDirectory) {
  const { score } = JSON.parse(readFileSync(scorePath, 'utf8'));
  const [opening] = score.parts[0].staves[0].measures;
  const events = opening.voices[0].events;
  if (events.length !== 4 || events.some(({ type, duration }) =>
    type !== 'note' || duration.value !== 'quarter' || duration.dots)) {
    throw Error('Expected four quarter notes in the Twinkle Twinkle opening');
  }
  const frequencies = events.map(({ pitch }) => {
    const midi = (pitch.octave + 1) * 12 + semitones[pitch.step] + (pitch.alter ?? 0);
    return 440 * 2 ** ((midi - 69) / 12);
  });
  const duration = events.length * secondsPerBeat;
  const frames = duration * sampleRate;
  const melodyAt = (time, levels) => {
    const beat = Math.floor(time / secondsPerBeat);
    const age = time - beat * secondsPerBeat;
    const phase = 2 * Math.PI * frequencies[beat] * age;
    const envelope = Math.min(age / 0.015, 1, (secondsPerBeat - age) / 0.05);
    return 14000 * levels[beat] * envelope * Math.exp(-1.2 * age) *
      (0.74 * Math.sin(phase) + 0.18 * Math.sin(phase * 2) + 0.06 * Math.sin(phase * 3));
  };
  for (const [name, levels] of Object.entries(samples)) {
    const wave = renderMonoPcmWave(sampleRate, frames, index => Math.round(melodyAt(index / sampleRate, levels)));
    writeFileSync(path.join(outputDirectory, 'dynamics-' + name + '.wav'), wave);
  }
  const bassFrequency = 440 * 2 ** ((48 - 69) / 12);
  const grandStaffWave = renderMonoPcmWave(sampleRate, frames, index => {
    const time = index / sampleRate;
    const envelope = Math.min(time / 0.015, 1, (duration - time) / 0.05);
    const bass = 5400 * envelope * Math.exp(-0.6 * time) * Math.sin(2 * Math.PI * bassFrequency * time);
    return Math.round(melodyAt(time, samples.steady) + bass);
  });
  writeFileSync(path.join(outputDirectory, 'twinkle-grand-staff-80.wav'), grandStaffWave);
}
