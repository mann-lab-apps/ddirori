import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const sampleRate = 22050;
const secondsPerBeat = 60 / 80;
const duration = 4 * secondsPerBeat;

function renderExercise(notes, destination) {
  const tones = notes.map(([offset, length, midi]) => ({
    start: offset * secondsPerBeat,
    end: (offset + length) * secondsPerBeat,
    frequency: 440 * 2 ** ((midi - 69) / 12),
  }));
  const wave = renderMonoPcmWave(sampleRate, duration * sampleRate, index => {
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
  renderExercise([[0, 1, 67], [2, .5, 64], [3, 1, 60]], path.join(directory, 'rest-practice-80.wav'));
  renderExercise([[0, 3, 74]], path.join(directory, 'hometown-spring-rest-80.wav'));
  renderExercise([[0, 2, 74]], path.join(directory, 'hometown-spring-half-note-80.wav'));
}
