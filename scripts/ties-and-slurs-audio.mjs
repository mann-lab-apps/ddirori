import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const sampleRate = 22050;
const beat = 60 / 80;
const sol = 440 * 2 ** (-2 / 12);
const la = 440;
const examples = {
  tie: [{ hz: sol, start: 0, end: beat * 2 }],
  repeat: [{ hz: sol, start: 0, end: beat - 0.04 }, { hz: sol, start: beat, end: beat * 2 }],
  slur: [{ hz: sol, start: 0, end: beat + 0.018 }, { hz: la, start: beat, end: beat * 2 }],
};

export function buildTiesAndSlursAudio(outputDirectory) {
  for (const [name, notes] of Object.entries(examples)) {
    const wave = renderMonoPcmWave(sampleRate, beat * 2 * sampleRate, index => {
      const time = index / sampleRate;
      let sample = 0;
      for (const { hz, start, end } of notes) {
        if (time < start || time >= end) continue;
        const age = time - start;
        const envelope = Math.min(age / 0.01, 1, (end - time) / 0.025);
        const phase = 2 * Math.PI * hz * age;
        sample += 10800 * envelope * Math.exp(-0.55 * age) *
          (0.8 * Math.sin(phase) + 0.16 * Math.sin(phase * 2));
      }
      return Math.round(sample);
    });
    writeFileSync(path.join(outputDirectory, 'ties-slurs-' + name + '-80.wav'), wave);
  }
}
