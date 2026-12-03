export function createPianoTonePlayer() {
  let audio;
  let previousGain;
  let latestRequest = 0;

  return async function playNotes(notes) {
    const request = ++latestRequest;
    try {
      audio ??= new AudioContext();
      if (audio.state !== 'running') await audio.resume();
      if (request !== latestRequest) return false;
      if (audio.state !== 'running') throw new Error('Web Audio is unavailable');

      const start = audio.currentTime;
      previousGain?.gain.setTargetAtTime(0, start, 0.012);
      const gain = audio.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.073, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.94);
      gain.connect(audio.destination);
      previousGain = gain;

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
      return true;
    } catch (error) {
      if (request === latestRequest) throw error;
      return false;
    }
  };
}
