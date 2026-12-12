import { readFileSync } from 'node:fs';
import path from 'node:path';
import { renderRhythmExercise } from './rhythm-audio.mjs';

export function buildRestPracticeAudio(hometownScorePath, directory) {
  const { score } = JSON.parse(readFileSync(hometownScorePath, 'utf8'));
  const measures = score.parts[0].staves[0].measures;
  const events = measures[3].voices[0].events;
  const [note, rest] = events;
  if (events.length !== 2 || note.type !== 'note' || note.pitch.step !== 'D' ||
      note.pitch.octave !== 5 || note.pitch.alter || note.position.tick !== 0 ||
      note.duration.value !== 'half' || note.duration.dots !== 1 ||
      rest.type !== 'rest' || rest.duration.value !== 'quarter' ||
      rest.duration.dots !== 0 || rest.position.tick !== 40320) {
    throw Error('Expected three beats of D5 and one beat of rest in Hometown Spring measure 4');
  }
  renderRhythmExercise([[0, 1, 67], [2, .5, 64], [3, 1, 60]], path.join(directory, 'rest-practice-80.wav'), 4);
  renderRhythmExercise([[0, 3, 74]], path.join(directory, 'hometown-spring-rest-80.wav'), 4);
  renderRhythmExercise([[0, 2, 74]], path.join(directory, 'hometown-spring-half-note-80.wav'), 4);
}
