import { readFileSync } from 'node:fs';
import path from 'node:path';
import { renderRhythmExercise } from './rhythm-audio.mjs';

const beatsByValue = { '16th': .25, eighth: .5, quarter: 1, half: 2, whole: 4 };
const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const ticksPerQuarter = 13440;

export function sheetPracticeAudioFile({ slug, practiceAudio }) {
  return `${slug}-practice-${practiceAudio.bpm}.wav`;
}

export function buildSheetPracticeAudio(scorePath, outputDirectory, sheet) {
  const { bpm, countIn } = sheet.practiceAudio;
  const { score } = JSON.parse(readFileSync(scorePath, 'utf8'));
  const measures = score.parts[0].staves[0].measures;
  const first = measures.findIndex(measure => measure.number === sheet.practiceNoteStart);
  if (first < 0) throw Error(`Missing practice audio start in ${sheet.slug}`);

  let start = countIn;
  const notes = [];
  for (const measure of measures.slice(first)) {
    const { number, timeSignature, timing, voices } = measure;
    if (timing.type !== 'regular' || timeSignature.beatType !== 4 || voices.length !== 1) {
      throw Error(`Expected a regular quarter-note measure in ${sheet.slug} bar ${number}`);
    }
    let beat = 0;
    for (const { type, duration, position, pitch, ties } of voices[0].events) {
      const beats = beatsByValue[duration.value] * (duration.dots === 1 ? 1.5 : 1);
      if (!beats || duration.dots > 1 || position.tick !== beat * ticksPerQuarter ||
          !['note', 'rest'].includes(type) || ties?.start || ties?.stop) {
        throw Error(`Unsupported rhythm in ${sheet.slug} bar ${number}`);
      }
      if (type === 'note') {
        const midi = (pitch.octave + 1) * 12 + semitones[pitch.step] + (pitch.alter ?? 0);
        notes.push([start + beat, beats, midi]);
      }
      beat += beats;
    }
    if (beat !== timeSignature.beats) throw Error(`Incomplete practice measure ${number} in ${sheet.slug}`);
    start += beat;
  }
  renderRhythmExercise(notes, path.join(outputDirectory, sheetPracticeAudioFile(sheet)), start, bpm);
}
