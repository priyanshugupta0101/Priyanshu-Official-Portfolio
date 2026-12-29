// Procedural Web Audio sound engine scoped strictly to the Tools physics section
// and the Black Hole Projects Vault. Zero external audio files, zero 404s.

type Listener = (muted: boolean) => void;

const PENTATONIC_HZ = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33]; // D4 minor pentatonic

class PortfolioSoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;
  private lastBlockImpactAt = 0;
  private listeners = new Set<Listener>();
  private unlockBound = false;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.muted = window.localStorage.getItem('pg_sfx_muted') === '1';
      } catch {
        this.muted = false;
      }
      this.bindAutoUnlock();
    }
  }

  private bindAutoUnlock() {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    const onGesture = () => {
      this.unlock();
      if (this.ctx && this.ctx.state === 'running') {
        window.removeEventListener('pointerdown', onGesture);
        window.removeEventListener('keydown', onGesture);
        window.removeEventListener('touchstart', onGesture);
      }
    };
    window.addEventListener('pointerdown', onGesture, { passive: true });
    window.addEventListener('keydown', onGesture, { passive: true });
    window.addEventListener('touchstart', onGesture, { passive: true });
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) return null;
      this.ctx = new AudioCtor();
    }
    if (!this.noiseBuffer && this.ctx) {
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 1.4);
      const buf = this.ctx.createBuffer(1, length, sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;
    }
    return this.ctx;
  }

  unlock() {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  isMuted() {
    return this.muted;
  }

  setMuted(next: boolean) {
    this.muted = next;
    if (!next) this.unlock();
    try {
      window.localStorage.setItem('pg_sfx_muted', next ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
    this.listeners.forEach((cb) => cb(this.muted));
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  subscribe(cb: Listener) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private canPlay(): AudioContext | null {
    if (this.muted) return null;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return null;
    return ctx;
  }

  private makePanner(ctx: AudioContext, pan: number): AudioNode {
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-0.85, Math.min(0.85, pan));
      p.connect(ctx.destination);
      return p;
    }
    return ctx.destination;
  }

  // ---------------------------------------------------------------------------
  // 1) TOOLS SECTION: Synchronized rigid-body wooden/tactile block collisions
  // ---------------------------------------------------------------------------
  playBlockImpact(
    intensity01: number,
    isFloor: boolean,
    sizeFactor: number,
    pan: number,
  ) {
    const ctx = this.canPlay();
    if (!ctx) return;

    const nowMs = performance.now();
    // Global density limiter so 20+ dropping tiles stay crisp & never clip
    if (nowMs - this.lastBlockImpactAt < 34) return;
    this.lastBlockImpactAt = nowMs;

    const level = Math.max(0.04, Math.min(1, intensity01));
    const t = ctx.currentTime;
    const out = this.makePanner(ctx, pan);

    // Body knock oscillator (warm thud on floor, crisper clack on block-to-block)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = isFloor ? 'triangle' : 'sine';

    const jitter = 0.9 + Math.random() * 0.2;
    const sizePitch = 1.25 - Math.min(0.55, sizeFactor * 0.55);
    const startHz = (isFloor ? 128 : 310) * sizePitch * jitter;
    const endHz = (isFloor ? 48 : 138) * sizePitch;

    osc.frequency.setValueAtTime(startHz, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, endHz), t + (isFloor ? 0.085 : 0.055));

    const peak = (isFloor ? 0.22 : 0.14) * Math.pow(level, 1.1);
    oscGain.gain.setValueAtTime(0.0001, t);
    oscGain.gain.linearRampToValueAtTime(peak, t + 0.003);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, t + (isFloor ? 0.11 : 0.068));

    osc.connect(oscGain);
    oscGain.connect(out);
    osc.start(t);
    osc.stop(t + 0.13);

    // Short filtered transient tap for physical realism
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime((isFloor ? 420 : 1280) * sizePitch * jitter, t);
      filter.Q.setValueAtTime(isFloor ? 1.6 : 2.8, t);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, t);
      nGain.gain.linearRampToValueAtTime(peak * (isFloor ? 0.55 : 0.72), t + 0.002);
      nGain.gain.exponentialRampToValueAtTime(0.0001, t + (isFloor ? 0.048 : 0.03));

      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(out);
      src.start(t, Math.random() * 0.5, 0.06);
    }
  }

  playBlockGrab(pan = 0) {
    const ctx = this.canPlay();
    if (!ctx) return;
    const t = ctx.currentTime;
    const out = this.makePanner(ctx, pan);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(420, t + 0.045);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.065, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

    osc.connect(gain);
    gain.connect(out);
    osc.start(t);
    osc.stop(t + 0.06);
  }

  // ---------------------------------------------------------------------------
  // 2) BLACK HOLE PROJECTS VAULT: Cinematic spiral swell, release, land & close
  // ---------------------------------------------------------------------------
  playBlackHoleAppear(durationSec = 0.9) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state !== 'running') {
      ctx
        .resume()
        .then(() => {
          if (!this.muted && ctx.state === 'running') {
            this.triggerBlackHoleAppear(ctx, durationSec);
          }
        })
        .catch(() => {});
      return;
    }
    this.triggerBlackHoleAppear(ctx, durationSec);
  }

  private triggerBlackHoleAppear(ctx: AudioContext, durationSec: number) {
    const t = ctx.currentTime;
    const dur = Math.max(0.6, durationSec + 0.85);

    // Deep gravitational sub-bass swell
    const sub = ctx.createOscillator();
    const sub2 = ctx.createOscillator();
    const subFilter = ctx.createBiquadFilter();
    const subGain = ctx.createGain();

    sub.type = 'sawtooth';
    sub2.type = 'sine';
    sub.frequency.setValueAtTime(46, t);
    sub.frequency.exponentialRampToValueAtTime(72, t + durationSec * 0.8);
    sub.frequency.exponentialRampToValueAtTime(52, t + dur);

    sub2.frequency.setValueAtTime(42, t);
    sub2.frequency.exponentialRampToValueAtTime(58, t + durationSec * 0.9);
    sub2.frequency.exponentialRampToValueAtTime(46, t + dur);

    subFilter.type = 'lowpass';
    subFilter.frequency.setValueAtTime(110, t);
    subFilter.frequency.exponentialRampToValueAtTime(260, t + durationSec * 0.75);
    subFilter.frequency.exponentialRampToValueAtTime(140, t + dur);
    subFilter.Q.value = 3.2;

    subGain.gain.setValueAtTime(0.0001, t);
    subGain.gain.linearRampToValueAtTime(0.16, t + durationSec * 0.65);
    subGain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    sub.connect(subFilter);
    sub2.connect(subFilter);
    subFilter.connect(subGain);
    subGain.connect(ctx.destination);

    sub.start(t);
    sub2.start(t);
    sub.stop(t + dur + 0.05);
    sub2.stop(t + dur + 0.05);

    // Swirling cosmic wind / vortex whoosh
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(160, t);
      bp.frequency.exponentialRampToValueAtTime(860, t + durationSec * 0.7);
      bp.frequency.exponentialRampToValueAtTime(340, t + dur);
      bp.Q.value = 2.4;

      const wGain = ctx.createGain();
      wGain.gain.setValueAtTime(0.0001, t);
      wGain.gain.linearRampToValueAtTime(0.095, t + durationSec * 0.62);
      wGain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      src.connect(bp);
      bp.connect(wGain);
      wGain.connect(ctx.destination);
      src.start(t);
      src.stop(t + dur + 0.05);
    }
  }

  playProjectSpiralRelease(index: number, pan: number) {
    const ctx = this.canPlay();
    if (!ctx) return;
    const t = ctx.currentTime;
    const out = this.makePanner(ctx, pan);
    const freq = PENTATONIC_HZ[index % PENTATONIC_HZ.length];

    // Sleek spiraling synth shimmer
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 0.55, t);
    osc.frequency.exponentialRampToValueAtTime(freq, t + 0.14);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.075, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);

    osc.connect(g);
    g.connect(out);
    osc.start(t);
    osc.stop(t + 0.26);

    // Subtle soft air whip
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(600, t);
      bp.frequency.exponentialRampToValueAtTime(1900, t + 0.16);
      bp.Q.value = 3.0;

      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(0.032, t + 0.018);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

      src.connect(bp);
      bp.connect(ng);
      ng.connect(out);
      src.start(t, Math.random() * 0.4, 0.2);
    }
  }

  playProjectLand(index: number, pan: number) {
    const ctx = this.canPlay();
    if (!ctx) return;
    const t = ctx.currentTime;
    const out = this.makePanner(ctx, pan);
    const baseFreq = PENTATONIC_HZ[index % PENTATONIC_HZ.length];

    // Soft magnetic lock-in chime + subtle warm bass settle
    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(baseFreq * 1.5, t);
    chimeGain.gain.setValueAtTime(0.0001, t);
    chimeGain.gain.linearRampToValueAtTime(0.048, t + 0.006);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    chime.connect(chimeGain);
    chimeGain.connect(out);
    chime.start(t);
    chime.stop(t + 0.28);

    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(120, t);
    thud.frequency.exponentialRampToValueAtTime(52, t + 0.075);
    thudGain.gain.setValueAtTime(0.0001, t);
    thudGain.gain.linearRampToValueAtTime(0.095, t + 0.004);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    thud.connect(thudGain);
    thudGain.connect(out);
    thud.start(t);
    thud.stop(t + 0.1);
  }

  playBlackHoleClose() {
    const ctx = this.canPlay();
    if (!ctx) return;
    const t = ctx.currentTime;
    const dur = 0.78;

    // Reverse suction pitch drop into silence
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, t);
    osc.frequency.exponentialRampToValueAtTime(34, t + dur);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.14, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1200, t);
      bp.frequency.exponentialRampToValueAtTime(120, t + dur * 0.9);
      bp.Q.value = 3.2;

      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(0.075, t + 0.14);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      src.connect(bp);
      bp.connect(ng);
      ng.connect(ctx.destination);
      src.start(t, Math.random() * 0.3, dur + 0.05);
    }
  }
}

export const soundEngine = new PortfolioSoundEngine();
