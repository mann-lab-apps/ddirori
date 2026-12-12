import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const sampleRate = 22050;
const framesPerEighth = sampleRate / 3;
const eighthTicks = 6720;
const noteTicks = { '16th': eighthTicks / 2, eighth: eighthTicks, quarter: 2 * eighthTicks };
const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

function openingNotes(scorePath) {
  const { score } = JSON.parse(readFileSync(scorePath, 'utf8'));
  return score.parts[0].staves[0].measures.slice(0, 2).flatMap((measure, bar) => {
    if (measure.timeSignature.beats !== 6 || measure.timeSignature.beatType !== 8) {
      throw Error('Expected the Studio arrangement of Silent Night in 6/8');
    }
    let ticks = 0;
    const notes = measure.voices[0].events.map(({ type, duration, position, pitch }) => {
      const length = noteTicks[duration.value] * (duration.dots ? 1.5 : 1);
      if (type !== 'note' || !length || duration.dots > 1 || ticks !== position.tick) {
        throw Error('Expected a continuous melody in the first two measures');
      }
      const midi = (pitch.octave + 1) * 12 + semitones[pitch.step] + (pitch.alter ?? 0);
      const start = (bar * 6 + ticks / eighthTicks) / 3;
      ticks += length;
      return { start, end: start + length / eighthTicks / 3, hz: 440 * 2 ** ((midi - 69) / 12) };
    });
    if (ticks !== 6 * eighthTicks) throw Error('Expected six eighth-note divisions in every bar');
    return notes;
  });
}

export function buildCompoundMeterAudio(scorePath, directory) {
  const melody = openingNotes(scorePath);
  for (const [name, eighthsPerBar, groupSize, notes] of [
    ['six-eight-click', 6, 3, []],
    ['three-four-click', 6, 2, []],
    ['silent-night-60', 6, 3, melody],
    ['two-four-click', 4, 2, []],
    ['four-four-click', 8, 2, []],
  ]) {
    const wave = renderMonoPcmWave(sampleRate, 2 * eighthsPerBar * framesPerEighth, index => {
      const division = Math.floor(index / framesPerEighth) % eighthsPerBar;
      const age = (index % framesPerEighth) / sampleRate;
      const accent = division === 0 ? 8400 : division % groupSize === 0 ? 5200 : 1900;
      const click = age < 0.04 ? accent * Math.exp(-115 * age) * Math.sin(2 * Math.PI * 1450 * age) : 0;

      const time = index / sampleRate;
      const note = notes.find(({ start, end }) => start <= time && time < end);
      if (!note) return Math.round(click);
      const noteAge = time - note.start;
      const envelope = Math.min(noteAge / 0.012, 1, (note.end - time) / 0.027);
      const phase = 2 * Math.PI * note.hz * noteAge;
      const tone = 9000 * envelope * Math.exp(-1.5 * noteAge) *
        (0.8 * Math.sin(phase) + 0.15 * Math.sin(phase * 2));
      return Math.round(click * 0.72 + tone);
    });
    writeFileSync(path.join(directory, 'meter-' + name + '.wav'), wave);
  }
}
