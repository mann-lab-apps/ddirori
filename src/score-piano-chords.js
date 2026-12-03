import { trackEvent } from './analytics.js';

const status = document.querySelector('[data-chord-status]');
const buttons = document.querySelectorAll('[data-chord][data-midi]');
let audio;
let previousGain;
let latestRequest = 0;

for (const button of buttons) {
  if (!window.AudioContext) break;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const request = ++latestRequest;
    try {
      audio ??= new AudioContext();
      if (audio.state !== 'running') await audio.resume();
      if (request !== latestRequest) return;
      const start = audio.currentTime;
      previousGain?.gain.setTargetAtTime(0, start, 0.012);
      const gain = audio.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.073, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.94);
      gain.connect(audio.destination);
      previousGain = gain;

      const notes = button.dataset.midi.split(' ').map(Number);
      notes.forEach((note, index) => {
        const oscillator = audio.createOscillator();
        oscillator.type = 'triangle';
        oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12);
        oscillator.connect(gain);
        oscillator.addEventListener('ended', () => {
          oscillator.disconnect();
          if (index === notes.length - 1) {
            gain.disconnect();
            if (previousGain === gain) previousGain = undefined;
          }
        }, { once: true });
        oscillator.start(start);
        oscillator.stop(start + 0.97);
      });
      status.textContent = '';
      trackEvent('score_chord_play', { location: 'chord_guide', key: button.dataset.chord });
    } catch {
      if (request === latestRequest) status.textContent = '이 브라우저에서 소리를 재생하지 못했어요.';
    }
  });
}
