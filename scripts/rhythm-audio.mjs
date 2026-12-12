import { writeFileSync } from 'node:fs';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const sampleRate = 22050;
const secondsPerBeat = 60 / 80;

export function renderRhythmExercise(notes, destination, beatCount) {
  const tones = notes.map(([offset, length, midi]) => ({
    start: offset * secondsPerBeat,
    end: (offset + length) * secondsPerBeat,
    frequency: 440 * 2 ** ((midi - 69) / 12),
  }));
  const wave = renderMonoPcmWave(sampleRate, beatCount * secondsPerBeat * sampleRate, index => {
    const time = index / sampleRate;
    const beatAge = time % secondsPerBeat;
    const click = beatAge < .028
      ? 2400 * Math.exp(-155 * beatAge) * Math.sin(Math.PI * 2 * 1170 * beatAge)
      : 0;
    const note = tones.find(({ start, end }) => time >= start && time < end);
    if (!note) return Math.round(click);
    const age = time - note.start;
    const phase = Math.PI * 2 * note.frequency * age;
    const envelope = Math.min(age / .01, 1, (note.end - time) / .028);
    return Math.round(click + 8500 * envelope * Math.exp(-.5 * age) *
      (.8 * Math.sin(phase) + .14 * Math.sin(2 * phase)));
  });
  writeFileSync(destination, wave);
}
