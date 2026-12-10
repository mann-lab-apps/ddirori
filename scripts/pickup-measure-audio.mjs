import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const sampleRate = 22050;
const secondsPerBeat = 60 / 80;
const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

export function buildPickupMeasureAudio(scorePath, outputDirectory) {
  const { score } = JSON.parse(readFileSync(scorePath, 'utf8'));
  const [pickup, full] = score.parts[0].staves[0].measures;
  const first = pickup.voices[0].events;
  const second = full.voices[0].events;
  if (pickup.timing.type !== 'pickup' || full.timing.type !== 'regular' ||
      first.length !== 2 || second.length !== 6 ||
      [pickup, full].some(({ timeSignature }) => timeSignature.beats !== 3 || timeSignature.beatType !== 8)) {
    throw Error('Expected a one-beat pickup and a full 3/8 bar in the Studio score');
  }

  const pickupTicks = pickup.timing.durationTicks;
  const notes = [...first, ...second].map(({ type, duration, position, pitch }, index) => {
    if (type !== 'note' || duration.value !== '16th' || duration.dots ||
        position.tick !== (index < first.length ? index : index - first.length) * pickupTicks / 2) {
      throw Error('Expected a sequence of eight sixteenth notes in the opening');
    }
    const midi = (pitch.octave + 1) * 12 + semitones[pitch.step] + (pitch.alter ?? 0);
    return 440 * 2 ** ((midi - 69) / 12);
  });

  const noteDuration = secondsPerBeat / 2;
  const wave = renderMonoPcmWave(sampleRate, notes.length * noteDuration * sampleRate, index => {
    const time = index / sampleRate;
    const note = Math.floor(time / noteDuration);
    const age = time - note * noteDuration;
    const phase = 2 * Math.PI * notes[note] * age;
    const envelope = Math.min(age / 0.009, 1, (noteDuration - age) / 0.025);
    const melody = 9500 * envelope * Math.exp(-2 * age) *
      (0.8 * Math.sin(phase) + 0.16 * Math.sin(phase * 2));

    const beat = Math.floor(time / secondsPerBeat);
    const clickAge = time - beat * secondsPerBeat;
    const click = clickAge < 0.04
      ? (beat === 1 ? 7200 : 3600) * (1 - clickAge / 0.04) * Math.sin(2 * Math.PI * 1450 * clickAge)
      : 0;
    return Math.round(melody + click);
  });
  writeFileSync(path.join(outputDirectory, 'fur-elise-pickup-80.wav'), wave);
}
