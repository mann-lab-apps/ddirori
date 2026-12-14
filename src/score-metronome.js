import { trackEvent } from './analytics.js';
import { createTapTempo } from './tap-tempo.js';

const bpmInput = document.querySelector('#metronome-bpm');
const bpmLabel = document.querySelector('label[for="metronome-bpm"]');
const range = document.querySelector('#metronome-range');
const meter = document.querySelector('#metronome-meter');
const pulse = document.querySelector('[data-metronome-pulse]');
const toggle = document.querySelector('[data-metronome-toggle]');
const tap = document.querySelector('[data-metronome-tap]');
const status = document.querySelector('#metronome-status');
const presets = document.querySelector('[data-metronome-presets]');
const presetButtons = presets.querySelectorAll('[data-metronome-preset]');
const pianoPresets = document.querySelector('[data-metronome-piano-presets]');
const pianoButtons = pianoPresets.querySelectorAll('[data-metronome-piano-tempo]');
const gapControls = document.querySelector('[data-metronome-gap-controls]');
const gap = document.querySelector('#metronome-gap');
const gapPresets = document.querySelector('[data-metronome-gap-presets]');
const gapPreset = gapPresets.querySelector('[data-metronome-gap-preset]');
const settingsControls = [...presetButtons, ...pianoButtons, gap, gapPreset];
const compoundMeter = 'six-eight';

const tones = new Set();
const indicators = new Set();
let context;
let timer = null;
let nextTime;
let nextBeat = 0;
let silentMeasure = false;
const tapTempo = createTapTempo();

function renderBeats() {
  const compound = meter.value === compoundMeter;
  const beats = Array.from({ length: compound ? 6 : Number(meter.value) }, () => document.createElement('span'));
  bpmLabel.textContent = compound ? '점4분음표 BPM' : '빠르기 (BPM)';
  pulse.toggleAttribute('data-compound', compound);
  pulse.replaceChildren(...beats);
}

function showBeat(beat) {
  for (const [index, marker] of Array.from(pulse.children).entries()) {
    marker.toggleAttribute('data-active', index === beat);
  }
}

function cancelPendingBeats() {
  for (const id of indicators) clearTimeout(id);
  indicators.clear();
  for (const tone of tones) tone.stop();
  tones.clear();
  showBeat(-1);
}

function resetBeatClock() {
  cancelPendingBeats();
  nextTime = context.currentTime + 0.04;
  nextBeat = 0;
  silentMeasure = false;
}

function scheduleIndicator(at, beat) {
  const indicator = setTimeout(() => {
    indicators.delete(indicator);
    showBeat(beat);
  }, Math.max(0, (at - context.currentTime) * 1000));
  indicators.add(indicator);
}

function playBeat(at, beat, beats, compound) {
  const tone = context.createOscillator();
  const volume = context.createGain();
  const accent = beat === 0 && beats > 1;
  const subdivision = compound && beat % 3 !== 0;
  tone.type = 'sine';
  tone.frequency.value = accent ? 1320 : subdivision ? 660 : 880;
  volume.gain.setValueAtTime(accent ? 0.19 : subdivision ? 0.07 : 0.12, at);
  volume.gain.exponentialRampToValueAtTime(0.001, at + 0.05);
  tone.connect(volume);
  volume.connect(context.destination);
  tones.add(tone);
  tone.addEventListener('ended', () => {
    tone.disconnect();
    volume.disconnect();
    tones.delete(tone);
  }, { once: true });
  tone.start(at);
  tone.stop(at + 0.05);

  scheduleIndicator(at, beat);
}

function scheduleBeats() {
  const now = context.currentTime;
  if (nextTime < now) {
    nextTime = now + 0.02;
    nextBeat = 0;
    silentMeasure = false;
  }
  const compound = meter.value === compoundMeter;
  const secondsPerClick = 60 / Number(range.value) / (compound ? 3 : 1);
  const beats = compound ? 6 : Number(meter.value);
  while (nextTime < now + 0.12) {
    if (!silentMeasure) playBeat(nextTime, nextBeat, beats, compound);
    else if (nextBeat === 0) scheduleIndicator(nextTime, -1);
    nextTime += secondsPerClick;
    nextBeat = (nextBeat + 1) % beats;
    if (nextBeat === 0) silentMeasure = gap.checked && !silentMeasure;
  }
}

function setTempo(value) {
  const bpm = Math.max(Number(range.min), Math.min(Number(range.max), Math.round(value)));
  if (Number(range.value) !== bpm) {
    range.value = String(bpm);
    if (timer !== null) resetBeatClock();
  }
  bpmInput.value = String(bpm);
}

function stop() {
  clearInterval(timer);
  timer = null;
  cancelPendingBeats();
  toggle.textContent = '시작';
  status.textContent = '재생을 멈췄어요.';
}

function meterSignature() {
  return meter.value === compoundMeter ? '6/8' : meter.value + '/4';
}

function applyPreset(beats, bpm, useGap = false) {
  if (timer !== null) stop();
  setTempo(bpm);
  meter.value = beats;
  gap.checked = useGap;
  renderBeats();
  const signature = meterSignature();
  status.textContent = useGap
    ? `${signature}박자 · ${bpm} BPM. 시작을 누르면 소리와 무음이 한 마디씩 반복돼요.`
    : `${signature}박자 · ${bpm} BPM으로 맞췄어요. 시작을 눌러 첫 박을 들어보세요.`;
  toggle.focus();
  return signature;
}

toggle.addEventListener('click', async () => {
  if (timer !== null) {
    stop();
    return;
  }
  toggle.disabled = true;
  for (const control of settingsControls) control.disabled = true;
  try {
    const Audio = window.AudioContext ?? window.webkitAudioContext;
    context ??= new Audio();
    await context.resume();
    if (context.state !== 'running') throw new Error('Web Audio is unavailable');
    resetBeatClock();
    scheduleBeats();
    timer = setInterval(scheduleBeats, 25);
    toggle.textContent = '정지';
    status.textContent = gap.checked ? '메트로놈 재생 중 · 소리 한 마디, 무음 한 마디' : '메트로놈 재생 중';
  } catch {
    stop();
    status.textContent = '소리를 재생할 수 없어요. 브라우저의 소리 설정을 확인해 주세요.';
    return;
  } finally {
    toggle.disabled = false;
    for (const control of settingsControls) control.disabled = false;
  }
  trackEvent('score_metronome_start', { location: 'web_metronome' });
  if (gap.checked) {
    trackEvent('score_metronome_gap_start', { location: 'web_metronome', meter: meterSignature(), key: range.value });
  }
  if (meter.value === compoundMeter) {
    trackEvent('score_metronome_six_eight_start', { location: 'web_metronome', meter: '6/8' });
  }
});

bpmInput.addEventListener('change', () => {
  setTempo(Number.isFinite(bpmInput.valueAsNumber) ? bpmInput.valueAsNumber : Number(range.value));
});
range.addEventListener('input', () => {
  bpmInput.value = range.value;
  if (timer !== null) resetBeatClock();
});
meter.addEventListener('change', () => {
  renderBeats();
  if (timer !== null) resetBeatClock();
});
tap.addEventListener('click', () => {
  const { bpm } = tapTempo.tap();
  if (bpm !== null) setTempo(bpm);
});
for (const button of presetButtons) {
  button.addEventListener('click', () => {
    const signature = applyPreset(button.dataset.metronomePreset, 60);
    trackEvent('score_metronome_preset_select', { location: 'meter_practice', meter: signature });
  });
}
for (const button of pianoButtons) {
  button.addEventListener('click', () => {
    const { metronomePianoTempo } = button.dataset;
    const signature = applyPreset('4', Number(metronomePianoTempo));
    trackEvent('score_metronome_piano_preset_select', {
      location: 'metronome_piano_practice', meter: signature, key: metronomePianoTempo,
    });
  });
}
gap.addEventListener('change', () => {
  if (timer !== null) stop();
  status.textContent = gap.checked
    ? '시작을 누르면 소리와 무음이 한 마디씩 반복돼요.'
    : '시작을 누르면 모든 마디의 클릭이 들려요.';
});
gapPreset.addEventListener('click', () => {
  applyPreset('4', 60, true);
});
presets.hidden = false;
pianoPresets.hidden = false;
gapControls.hidden = false;
gapPresets.hidden = false;
window.addEventListener('pagehide', () => {
  if (timer !== null) stop();
});
const requestedSettings = new URLSearchParams(location.search);
if (requestedSettings.get('meter') === '6/8') meter.value = compoundMeter;
renderBeats();
const requestedTempo = requestedSettings.get('bpm') ?? '';
if (/^\d{2,3}$/.test(requestedTempo) &&
    Number(requestedTempo) >= Number(range.min) &&
    Number(requestedTempo) <= Number(range.max)) {
  setTempo(Number(requestedTempo));
}
