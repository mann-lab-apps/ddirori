import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';
import { renderRhythmExercise } from './rhythm-audio.mjs';

const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const beats = { quarter: 1, eighth: 0.5 };

export function buildNoteDurationAudio(outputPath) {
  const beatsPerMeasure = 4;
  const noteLengths = [4, 2, 1, 0.5, 0.25];
  const notes = noteLengths.map((length, measure) => [measure * beatsPerMeasure, length, 67]);
  renderRhythmExercise(notes, outputPath, noteLengths.length * beatsPerMeasure);
}

export function buildQuarterPatternAudio(outputDirectory) {
  for (let index = 0; index < 16; index += 1) {
    const pattern = index.toString(2).padStart(4, '0');
    const notes = Array.from(pattern).flatMap((symbol, beat) => symbol === '1' ? [[beat, 1, 67]] : []);
    renderRhythmExercise(notes, path.join(outputDirectory, `quarter-pattern-${pattern}-80.wav`), 4, 80);
  }
}

export function buildHometownRhythmAudio(studioScorePath, outputPath) {
  const { score } = JSON.parse(readFileSync(studioScorePath, 'utf8'));
  const [measure] = score.parts[0].staves[0].measures;
  const secondsPerBeat = 60 / 80;
  let end = 0;
  const notes = measure.voices[0].events.map(({ type, pitch, duration }) => {
    if (type !== 'note' || !beats[duration.value] || duration.dots) {
      throw Error('Unexpected note in the Hometown Spring rhythm example');
    }
    const midi = (pitch.octave + 1) * 12 + semitones[pitch.step] + (pitch.alter ?? 0);
    const start = end;
    end += beats[duration.value] * secondsPerBeat;
    return { start, end, frequency: 440 * 2 ** ((midi - 69) / 12) };
  });

  const sampleRate = 22050;
  const wave = renderMonoPcmWave(sampleRate, Math.round(end * sampleRate), index => {
    const time = index / sampleRate;
    const note = notes.find(note => time < note.end);
    const position = time - note.start;
    const phase = 2 * Math.PI * note.frequency * position;
    const envelope = Math.min(position / 0.008, 1, (note.end - time) / 0.025);
    return Math.round(9000 * envelope * (0.78 * Math.sin(phase) + 0.18 * Math.sin(2 * phase)));
  });
  writeFileSync(outputPath, wave);
}
