// Friendly Web Audio API sound effects (no external audio assets required)
let audioCtx = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'sine', delay = 0, gainVal = 0.12) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sound = {
  tap(muted) {
    if (muted) return;
    playTone(520, 0.06, 'sine', 0, 0.08);
  },
  hint(muted) {
    if (muted) return;
    playTone(587.33, 0.1, 'triangle', 0, 0.1);
    playTone(880, 0.14, 'triangle', 0.08, 0.1);
  },
  correct(muted) {
    if (muted) return;
    playTone(523.25, 0.12, 'triangle', 0, 0.12); // C5
    playTone(659.25, 0.12, 'triangle', 0.09, 0.12); // E5
    playTone(783.99, 0.22, 'triangle', 0.18, 0.14); // G5
  },
  wrong(muted) {
    if (muted) return;
    playTone(260, 0.14, 'sine', 0, 0.1);
    playTone(210, 0.18, 'sine', 0.1, 0.1);
  },
  celebrate(muted) {
    if (muted) return;
    playTone(523.25, 0.1, 'triangle', 0, 0.12);
    playTone(659.25, 0.1, 'triangle', 0.09, 0.12);
    playTone(783.99, 0.12, 'triangle', 0.18, 0.12);
    playTone(1046.5, 0.3, 'triangle', 0.28, 0.15);
  },
};
