import { writeFileSync } from 'node:fs';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const sampleRate = 22050;
export function renderRhythmExercise(notes, destination, beatCount, bpm = 80, accentedBeats) {
  const secondsPerBeat = 60 / bpm;
  const tones = notes.map(([offset, length, midi]) => ({
    start: offset * secondsPerBeat,
    end: (offset + length) * secondsPerBeat,
    frequencies: [].concat(midi).map(note => 440 * 2 ** ((note - 69) / 12)),
  }));
  const sampleCount = Math.round(beatCount * secondsPerBeat * sampleRate);
  const wave = renderMonoPcmWave(sampleRate, sampleCount, index => {
    const time = index / sampleRate;
    const beatAge = time % secondsPerBeat;
    const accented = accentedBeats?.has(Math.floor(time / secondsPerBeat));
    const click = beatAge < .028
      ? (accented ? 4200 : 2400) * Math.exp(-155 * beatAge) *
        Math.sin(Math.PI * 2 * (accented ? 1450 : 1170) * beatAge)
      : 0;
    const note = tones.find(({ start, end }) => time >= start && time < end);
    if (!note) return Math.round(click);
    const age = time - note.start;
    const envelope = Math.min(age / .01, 1, (note.end - time) / .028);
    const sound = note.frequencies.reduce((sum, frequency) => {
      const phase = Math.PI * 2 * frequency * age;
      return sum + .8 * Math.sin(phase) + .14 * Math.sin(2 * phase);
    }, 0) / note.frequencies.length;
    return Math.round(click + 8500 * envelope * Math.exp(-.5 * age) * sound);
  });
  writeFileSync(destination, wave);
}
