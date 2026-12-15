// Sound effects: tiny synthesized WebAudio voices, no audio files.
// A find climbs a pentatonic ladder as the combo grows; mistakes thud;
// hints shimmer; victory plays a small fanfare over an ambient pad.

let audioContext = null;
let ambientNodes = null;
let soundEnabled = true;

export function setSoundEnabled(enabled) {
  soundEnabled = enabled;
  if (!enabled) stopAmbientPad();
}

export function isSoundEnabled() {
  return soundEnabled;
}

function ensureAudioContext() {
  if (!soundEnabled) return null;
  if (!audioContext) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    audioContext = new AudioCtor();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function playTone(frequency, startOffset, duration, type, volume) {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type || 'sine';
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume || 0.16, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

export function playFindChime(combo) {
  const ladder = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
  const base = ladder[Math.min(ladder.length - 1, Math.max(0, combo - 1))];
  playTone(base, 0, 0.34, 'sine', 0.18);
  playTone(base * 1.5, 0.07, 0.36, 'sine', 0.13);
  playTone(base * 2, 0.14, 0.42, 'triangle', 0.1);
}

export function playWrongThud() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(150, start);
  oscillator.frequency.exponentialRampToValueAtTime(62, start + 0.22);
  gain.gain.setValueAtTime(0.22, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + 0.3);
}

export function playHintShimmer() {
  [1318.51, 1567.98, 2093].forEach((frequency, index) => {
    playTone(frequency, index * 0.09, 0.5, 'sine', 0.08);
  });
}

export function playVictoryFanfare() {
  [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
    playTone(frequency, index * 0.13, 0.62, 'triangle', 0.16);
  });
  playTone(1318.51, 0.56, 0.9, 'sine', 0.14);
}

export function playClickTick() {
  playTone(880, 0, 0.07, 'triangle', 0.06);
}

export function toggleAmbientPad() {
  if (ambientNodes) {
    stopAmbientPad();
    return false;
  }
  const ctx = ensureAudioContext();
  if (!ctx) return false;
  const gain = ctx.createGain();
  gain.gain.value = 0.035;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 720;
  const oscillators = [196, 246.94, 293.66].map((frequency) => {
    const oscillator = ctx.createOscillator();
    oscillator.type = 'triangle';
    oscillator.frequency.value = frequency;
    oscillator.connect(filter);
    oscillator.start();
    return oscillator;
  });
  filter.connect(gain).connect(ctx.destination);
  ambientNodes = { gain, oscillators };
  return true;
}

function stopAmbientPad() {
  if (!ambientNodes) return;
  ambientNodes.oscillators.forEach((oscillator) => {
    try { oscillator.stop(); } catch (error) { /* already stopped */ }
  });
  ambientNodes = null;
}
