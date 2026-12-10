import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderMonoPcmWave } from './pcm-wave.mjs';

const sampleRate = 22050;
const secondsPerBeat = 60 / 80;
const noteFrequency = 440 * 2 ** ((64 - 69) / 12);

export function buildTripletAudio(directory) {
  for (const [name, divisions] of [['two', 2], ['three', 3]]) {
    const subdivision = secondsPerBeat / divisions;
    const wave = renderMonoPcmWave(sampleRate,4 * secondsPerBeat * sampleRate,index=>{
      const time = index / sampleRate;
      const beatAge = time % secondsPerBeat;
      const noteAge = beatAge % subdivision;
      const click = beatAge < .028
        ? 2400 * Math.exp(-155 * beatAge) * Math.sin(Math.PI * 2 * 1170 * beatAge)
        : 0;
      const envelope = Math.max(0,Math.min(noteAge / .008,1,(.14 - noteAge) / .032));
      const phase = Math.PI * 2 * noteFrequency * noteAge;
      const note = 7800 * envelope * Math.exp(-2.2 * noteAge) * (.8 * Math.sin(phase) + .12 * Math.sin(2 * phase));
      return Math.round(click + note);
    });
    writeFileSync(path.join(directory,'beat-divided-' + name + '-80.wav'),wave);
  }
}
