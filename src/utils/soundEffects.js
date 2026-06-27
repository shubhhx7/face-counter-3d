let _ctx = null;
let _enabled = true;

export function setSoundEnabled(val) {
  _enabled = val;
}

export function isSoundEnabled() {
  return _enabled;
}

function getCtx() {
  if (!_ctx || _ctx.state === 'closed') {
    _ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (_ctx.state === 'suspended') {
    _ctx.resume();
  }
  return _ctx;
}

function tone(ctx, freq, startTime, duration, type = 'sine', gain = 0.28) {
  const osc  = ctx.createOscillator();
  const amp  = ctx.createGain();
  osc.connect(amp);
  amp.connect(ctx.destination);

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  amp.gain.setValueAtTime(gain, startTime);
  amp.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.01);
}

/* Three-note ascending arpeggio — C5 E5 G5 */
export function playCorrectSound() {
  if (!_enabled) return;
  try {
    const ctx = getCtx();
    const t   = ctx.currentTime;
    tone(ctx, 523, t,        0.14, 'sine', 0.25);
    tone(ctx, 659, t + 0.11, 0.14, 'sine', 0.28);
    tone(ctx, 784, t + 0.22, 0.22, 'sine', 0.32);
  } catch (_) {}
}

/* Two descending buzzy tones */
export function playWrongSound() {
  if (!_enabled) return;
  try {
    const ctx = getCtx();
    const t   = ctx.currentTime;
    tone(ctx, 330, t,        0.18, 'sawtooth', 0.18);
    tone(ctx, 220, t + 0.14, 0.22, 'sawtooth', 0.14);
  } catch (_) {}
}

/* Short, light tap */
export function playClickSound() {
  if (!_enabled) return;
  try {
    const ctx = getCtx();
    const t   = ctx.currentTime;
    tone(ctx, 900, t, 0.055, 'sine', 0.14);
  } catch (_) {}
}
