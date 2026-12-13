import path from 'node:path';
import { renderRhythmExercise } from './rhythm-audio.mjs';

const examples = [
  { slug: 'andante', name: '안단테', italian: 'Andante', meaning: '걸음걸이처럼', bpm: 80 },
  { slug: 'moderato', name: '모데라토', italian: 'Moderato', meaning: '보통 빠르기로', bpm: 112 },
  { slug: 'allegro', name: '알레그로', italian: 'Allegro', meaning: '빠르고 경쾌하게', bpm: 144 },
];

export function renderTempoExamples() {
  return examples.map(({ slug, name, italian, meaning, bpm }) => `<article class="score-meter-card" data-tempo-bpm="${bpm}">
          <h3 id="hear-${slug}">${name} <span lang="it">${italian}</span></h3>
          <p>${meaning} · 비교 예시 ${bpm} BPM</p>
          <audio controls preload="none" aria-labelledby="hear-${slug}"
                 data-guide-sample="${slug}" src="./assets/tempo-${slug}.wav"></audio>
          <a class="text-link" href="./score-metronome.html?bpm=${bpm}" data-track-event="score_tempo_metronome_open"
             data-track-location="tempo_markings" data-track-content-type="tool"
             data-track-content-slug="metronome">${bpm} BPM 메트로놈 열기 <span aria-hidden="true">→</span></a>
        </article>`).join('\n        ');
}

export function buildTempoExamples(directory) {
  const melody = [60, 60, 67, 67].map((midi, beat) => [beat, 1, midi]);
  for (const { slug, bpm } of examples) {
    renderRhythmExercise(melody, path.join(directory, `tempo-${slug}.wav`), melody.length, bpm);
  }
}
