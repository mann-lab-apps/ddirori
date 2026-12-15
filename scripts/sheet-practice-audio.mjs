import { readFileSync } from 'node:fs';
import path from 'node:path';
import { renderRhythmExercise } from './rhythm-audio.mjs';

const beatsByValue = { '16th': .25, eighth: .5, quarter: 1, half: 2, whole: 4 };
const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const noteNames = { C: '도', D: '레', E: '미', F: '파', G: '솔', A: '라', B: '시' };
const ticksPerQuarter = 13440;
const midiOf = pitch => (pitch.octave + 1) * 12 + semitones[pitch.step] + (pitch.alter ?? 0);

export function sheetPracticeAudioFile({ slug, practiceAudio }) {
  return `${slug}-practice-${practiceAudio.bpm}.wav`;
}

function practiceMeasures(scorePath, sheet) {
  const { score } = JSON.parse(readFileSync(scorePath, 'utf8'));
  const measures = score.parts[0].staves[0].measures;
  const first = sheet.practiceNoteStart === undefined
    ? 0
    : measures.findIndex(measure => measure.number === sheet.practiceNoteStart);
  if (first < 0) throw Error(`Missing practice audio start in ${sheet.slug}`);
  const { measureCount } = sheet.practiceAudio;
  return measures.slice(first, measureCount === undefined ? undefined : first + measureCount);
}

function leftHandPitch(event, sheet, measure) {
  if (event.pitches?.length !== 2 || midiOf(event.pitches[0]) === midiOf(event.pitches[1])) {
    throw Error(`Expected a left and right hand note in ${sheet.slug} bar ${measure}`);
  }
  const [first, second] = event.pitches;
  return midiOf(first) < midiOf(second) ? first : second;
}

export function leftHandPracticeRows(scorePath, sheet) {
  return practiceMeasures(scorePath, sheet).map(measure => measure.voices[0].events.map(event => {
    if (event.type === 'rest') return '쉼';
    const pitch = leftHandPitch(event, sheet, measure.number);
    if (pitch.octave !== 4 || pitch.alter) {
      throw Error(`Expected a natural note in the middle octave in ${sheet.slug} bar ${measure.number}`);
    }
    return noteNames[pitch.step];
  }).join(' '));
}

export function buildSheetPracticeAudio(scorePath, outputDirectory, sheet) {
  const { bpm, countIn, accentDownbeats, leftHand, beatUnit = 4 } = sheet.practiceAudio;
  if (![4, 8].includes(beatUnit)) throw Error(`Unsupported practice beat unit in ${sheet.slug}`);
  const beatsPerQuarter = beatUnit / 4;
  const ticksPerBeat = ticksPerQuarter / beatsPerQuarter;

  let start = countIn;
  const notes = [];
  const accentedBeats = accentDownbeats ? new Set() : undefined;
  for (const [index, measure] of practiceMeasures(scorePath, sheet).entries()) {
    const { number, timeSignature, timing, voices } = measure;
    const shortened = timing.type === 'pickup';
    if ((!shortened && timing.type !== 'regular') || timeSignature.beatType !== beatUnit || voices.length !== 1) {
      throw Error(`Expected a 1/${beatUnit} beat unit in ${sheet.slug} bar ${number}`);
    }
    const length = shortened ? timing.durationTicks / ticksPerBeat : timeSignature.beats;
    if (!shortened || index > 0) accentedBeats?.add(start);
    let beat = 0;
    for (const event of voices[0].events) {
      const { type, duration, position, pitch, ties } = event;
      const beats = beatsByValue[duration.value] * beatsPerQuarter * (duration.dots === 1 ? 1.5 : 1);
      if (!beats || duration.dots > 1 || position.tick !== beat * ticksPerBeat ||
          !['note', 'rest'].includes(type) || ties?.start || ties?.stop) {
        throw Error(`Unsupported rhythm in ${sheet.slug} bar ${number}`);
      }
      if (type === 'note') {
        const sounding = leftHand ? leftHandPitch(event, sheet, number) : pitch;
        notes.push([start + beat, beats, midiOf(sounding)]);
      }
      beat += beats;
    }
    if (beat !== length) throw Error(`Practice measure ${number} has the wrong length in ${sheet.slug}`);
    start += beat;
  }
  renderRhythmExercise(notes, path.join(outputDirectory, sheetPracticeAudioFile(sheet)), start, bpm, accentedBeats);
}
