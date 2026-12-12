import path from 'node:path';
import { renderRhythmExercise } from './rhythm-audio.mjs';

const examples = [
  { slug: 'natural', title: '조표에 파♯가 있을 때', hasSharp: true, symbol: '♮', firstMidi: 65, nextMidi: 66 },
  { slug: 'sharp', title: '조표에 샵과 플랫이 없을 때', hasSharp: false, symbol: '♯', firstMidi: 66, nextMidi: 65 },
];

const fileName = slug => `accidental-${slug}-two-bars-80.wav`;
const pitchNames = { 65: '파', 66: '파♯' };

export function renderAccidentalExamples() {
  return examples.map(({ slug, title, hasSharp, symbol, firstMidi, nextMidi }) => {
    const pitches = [firstMidi, firstMidi, nextMidi];
    const label = `높은음자리표. ${title}. 첫 마디의 파 앞에 ${symbol} 표시. 소리는 ${pitchNames[firstMidi]}, ${pitchNames[firstMidi]}, 다음 마디 ${pitchNames[nextMidi]}.`;
    const notes = pitches.map((midi, index) => `<span class="score-staff-note${index===2?' score-accidental-next':''}" style="--staff-step:3" data-example-midi="${midi}">
              ${index===0?`<span class="score-accidental-mark">${symbol}</span>`:''}
              <span class="score-staff-head${index===2?' score-accidental-half':''}"></span>
              <span class="score-staff-label">${pitchNames[midi]}</span>
            </span>`);
    return `<article class="score-accidental-card">
          <h3 id="accidental-${slug}">${title}</h3>
          <div class="score-note-board score-accidental-board">
            <div class="score-note-staff" role="img" aria-label="${label}">
              <img class="score-staff-clef" src="./assets/treble-clef.png" width="44" height="102" alt="">
              ${hasSharp?'<span class="score-accidental-key-sharp">♯</span>':''}
              <span class="score-accidental-meter">2<br>4</span>
              ${notes.join('\n              ')}
            </div>
          </div>
          <audio controls preload="none" aria-labelledby="accidental-${slug}" data-guide-sample="${slug}"
                 src="./assets/${fileName(slug)}"></audio>
        </article>`;
  }).join('\n        ');
}

export function buildAccidentalAudio(outputDirectory) {
  for (const { slug, firstMidi, nextMidi } of examples) {
    renderRhythmExercise([[0, 1, firstMidi], [1, 1, firstMidi], [2, 2, nextMidi]],
      path.join(outputDirectory, fileName(slug)), 4);
  }
}
