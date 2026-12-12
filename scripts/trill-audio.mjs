import path from 'node:path';
import { renderRhythmExercise } from './rhythm-audio.mjs';

export function buildTrillAudio(outputDirectory) {
  const held = [[0, 2, 62]];
  const alternating = [62, 64, 62, 64, 62, 64, 62, 64]
    .map((midi, index) => [index * 0.25, 0.25, midi]);
  renderRhythmExercise(held, path.join(outputDirectory, 'trill-held-80.wav'), 2);
  renderRhythmExercise(alternating, path.join(outputDirectory, 'trill-alternating-80.wav'), 2);
}
