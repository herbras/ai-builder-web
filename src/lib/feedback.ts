// Sensory feedback — programmatic UI sounds (Web Audio API) + haptics
// (Vibration API). Built for taste, not bundle bloat: zero audio assets,
// every sound is synthesized in ~10 lines.
//
// Usage:
//   import { feedback } from '@/lib/feedback';
//   feedback.tap();        // press, click, toggle
//   feedback.confirm();    // selection accepted
//   feedback.chime();      // success, completion
//   feedback.error();      // validation fail, API error
//   feedback.swoosh();     // phase transition
//
// Each call plays sound + triggers a matched haptic pattern. Both gracefully
// no-op if the platform doesn't support them or the user has muted.
//
// Design discipline (Shopify-tier taste):
//   - Volumes are LOW (0.04–0.08 master). Premium = restraint.
//   - Sine + triangle dominate (warm). Sawtooth only for error.
//   - Same harmonic family across sounds → "instrument identity".
//   - Each sound matches its event in duration + envelope. Tap is sharp,
//     chime is bell-like, error decays slow.
//   - Respects `prefers-reduced-motion` → silent.

const STORAGE_KEY = 'feedback-muted';

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
/** Bus that sounds optionally send to for reverb tail. Lazy-built. */
let reverbBus: GainNode | null = null;

function getMuted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function reducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (ctx) {
    // Safari pauses the context if no recent user gesture — resume on demand.
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  }
  const AC =
    (window as unknown as { AudioContext?: typeof AudioContext })
      .AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  masterGain = ctx.createGain();
  // Global trim — premium tier (Linear/Stripe) sits around -30..-25 dB peak.
  // 0.5 master × 0.03-0.04 per-sound peak = ~0.015-0.02 effective. Quiet but
  // still audible on laptop speakers.
  masterGain.gain.value = 0.5;
  masterGain.connect(ctx.destination);
  return ctx;
}

/**
 * Build (once) a small procedural reverb: white-noise IR with exponential
 * decay → ConvolverNode → highpass → lowpass → wetGain → masterGain.
 *
 * Filters strip rumble (highpass 600Hz) and harsh top-end (lowpass 5kHz)
 * so the tail feels like a small intimate room, not a tin can.
 */
function ensureReverbBus(c: AudioContext): GainNode | null {
  if (reverbBus) return reverbBus;
  if (!masterGain) return null;

  const length = Math.floor(c.sampleRate * 0.42);
  const ir = c.createBuffer(2, length, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = ir.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const t = i / length;
      // Exponential decay (curve = 5) with a soft tail roll-off.
      data[i] = (Math.random() * 2 - 1) * Math.exp(-t * 5) * (1 - t * 0.4);
    }
  }
  const conv = c.createConvolver();
  conv.buffer = ir;

  const hp = c.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 600;

  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 5000;

  const wet = c.createGain();
  wet.gain.value = 0.22; // global wet trim — tail audible, not soupy

  reverbBus = c.createGain();
  reverbBus.gain.value = 1;
  reverbBus.connect(conv).connect(hp).connect(lp).connect(wet).connect(masterGain);
  return reverbBus;
}

/**
 * Tiny pitch jitter so consecutive sounds don't feel "stamped".
 * Real instruments are never monotonic. Default ±2.5%.
 */
function vary(freq: number, pct = 0.025): number {
  return freq * (1 + (Math.random() - 0.5) * 2 * pct);
}

function shouldSkip(): boolean {
  return getMuted() || reducedMotion();
}

// ─── Synth primitives ────────────────────────────────────────────────────

interface ToneOpts {
  freq: number;
  /** Optional pitch glide target frequency. */
  freqEnd?: number;
  type?: OscillatorType;
  /** Peak gain (linear, 0..1). Default 0.04. */
  gain?: number;
  /** Attack ms. Default 4. */
  attack?: number;
  /** Release ms. Default 80. */
  release?: number;
  /** Optional low-pass filter cutoff (Hz). */
  lowpass?: number;
  /** Delay before scheduling (ms). For chord/arpeggio stacking. */
  delay?: number;
  /** 0..1 send to reverb bus. 0 = dry only. Default 0. */
  wet?: number;
}

function tone(opts: ToneOpts): void {
  const c = getCtx();
  if (!c || !masterGain) return;
  const t0 = c.currentTime + (opts.delay ?? 0) / 1000;
  const attack = (opts.attack ?? 4) / 1000;
  const release = (opts.release ?? 80) / 1000;
  const peak = opts.gain ?? 0.04;

  const osc = c.createOscillator();
  osc.type = opts.type ?? 'sine';
  osc.frequency.value = opts.freq;
  if (opts.freqEnd !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(opts.freqEnd, t0 + attack + release);
  }

  const env = c.createGain();
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(peak, t0 + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + release);

  let last: AudioNode = osc;
  if (opts.lowpass) {
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = opts.lowpass;
    last.connect(lp);
    last = lp;
  }
  last.connect(env);
  env.connect(masterGain); // dry path

  // Optional wet send — reverb tail without coloring the dry signal.
  if (opts.wet && opts.wet > 0) {
    const bus = ensureReverbBus(c);
    if (bus) {
      const send = c.createGain();
      send.gain.value = opts.wet;
      env.connect(send).connect(bus);
    }
  }

  osc.start(t0);
  osc.stop(t0 + attack + release + 0.05);
}

function noise(durationMs: number, gain: number, lowpass: number, wet = 0): void {
  const c = getCtx();
  if (!c || !masterGain) return;
  const dur = durationMs / 1000;
  const buffer = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  const src = c.createBufferSource();
  src.buffer = buffer;

  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(lowpass * 2, c.currentTime);
  lp.frequency.exponentialRampToValueAtTime(lowpass / 2, c.currentTime + dur);

  const env = c.createGain();
  env.gain.setValueAtTime(0, c.currentTime);
  env.gain.linearRampToValueAtTime(gain, c.currentTime + 0.01);
  env.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);

  src.connect(lp).connect(env);
  env.connect(masterGain);

  if (wet > 0) {
    const bus = ensureReverbBus(c);
    if (bus) {
      const send = c.createGain();
      send.gain.value = wet;
      env.connect(send).connect(bus);
    }
  }

  src.start();
  src.stop(c.currentTime + dur + 0.02);
}

// ─── Haptic primitive ────────────────────────────────────────────────────

function vibrate(pattern: number | number[]): void {
  if (typeof navigator === 'undefined') return;
  if (typeof navigator.vibrate !== 'function') return; // iOS Safari = no-op
  try {
    navigator.vibrate(pattern);
  } catch {
    /* some browsers throw on too-long pattern */
  }
}

// ─── Public API: presets ─────────────────────────────────────────────────

// ─── Public API: presets ─────────────────────────────────────────────────
//
// Each preset uses `vary()` so consecutive plays don't sound stamped, and a
// per-preset wet level so taps stay sharp while chimes/arrives breathe.
// Volumes are cut ~30% from the previous pass — premium = restraint.

export const feedback = {
  /** Quick press / click / toggle. ~80ms total, sharp attack. */
  tap(): void {
    if (shouldSkip()) return;
    tone({
      freq: vary(880, 0.03),
      type: 'sine',
      gain: 0.03,
      attack: 2,
      release: 55,
      wet: 0.12, // a hint of room — not echoey
    });
    vibrate(5);
  },

  /** Selection accepted, item added — slight upward glide. */
  confirm(): void {
    if (shouldSkip()) return;
    tone({
      freq: vary(600, 0.025),
      freqEnd: vary(900, 0.02),
      type: 'sine',
      gain: 0.034,
      attack: 4,
      release: 105,
      wet: 0.18,
    });
    vibrate(10);
  },

  /** Success, completion — bell-like, three harmonics, longer tail. */
  chime(): void {
    if (shouldSkip()) return;
    const root = vary(1200, 0.015); // root pitch jittered, harmonics follow
    tone({ freq: root,        type: 'triangle', gain: 0.034, attack: 6, release: 180, wet: 0.45 });
    tone({ freq: root * 1.5,  type: 'sine',     gain: 0.018, attack: 6, release: 220, delay: 8,  wet: 0.4 });
    tone({ freq: root * 2.0,  type: 'sine',     gain: 0.009, attack: 8, release: 260, delay: 16, wet: 0.35 });
    vibrate([10, 30, 10]);
  },

  /** Validation / API error — soft warning, not jarring. */
  error(): void {
    if (shouldSkip()) return;
    tone({
      freq: vary(240, 0.04),
      freqEnd: vary(180, 0.04),
      type: 'sawtooth',
      gain: 0.034,
      attack: 6,
      release: 175,
      lowpass: 1200,
      wet: 0.15,
    });
    vibrate([40, 30, 40]);
  },

  /** Phase transition / page swoosh — pitch-glide tone gives directionality;
      filtered noise gives texture. Both bathed in heavier wet for a
      "doppler-through-a-doorway" feel. */
  swoosh(): void {
    if (shouldSkip()) return;
    // Layer 1: directional pitch glide (cinematic)
    tone({
      freq: vary(800, 0.04),
      freqEnd: vary(220, 0.04),
      type: 'sine',
      gain: 0.028,
      attack: 8,
      release: 230,
      lowpass: 1800,
      wet: 0.55,
    });
    // Layer 2: airy noise tail (texture)
    noise(220, 0.022, 1400, 0.5);
    vibrate(15);
  },

  /** Inbound notification (e.g. AI follow-up arrived) — soft two-note. */
  arrive(): void {
    if (shouldSkip()) return;
    const a = vary(700, 0.02);
    tone({ freq: a,        type: 'sine', gain: 0.028, attack: 6, release: 90,  wet: 0.35 });
    tone({ freq: a * 1.5,  type: 'sine', gain: 0.028, attack: 6, release: 110, delay: 60, wet: 0.35 });
    vibrate([8, 40, 8]);
  },
};

// ─── Mute control ────────────────────────────────────────────────────────

export function isMuted(): boolean {
  return getMuted();
}

export function setMuted(muted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, muted ? '1' : '0');
  } catch {
    /* private mode — non-fatal */
  }
  // Notify listeners (toggle button across components).
  window.dispatchEvent(new CustomEvent('feedback-mute-changed', { detail: muted }));
}

export function onMuteChange(handler: (muted: boolean) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const fn = (e: Event) => handler((e as CustomEvent<boolean>).detail);
  window.addEventListener('feedback-mute-changed', fn);
  return () => window.removeEventListener('feedback-mute-changed', fn);
}

/** Detect platform haptic capability for "labeling" the toggle. */
export function hasHaptics(): boolean {
  if (typeof navigator === 'undefined') return false;
  return typeof navigator.vibrate === 'function';
}
