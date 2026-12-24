import { noiseBuffer } from './synth';

export const BPM = 143, S16 = 60 / BPM / 4;
export const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
/** Root, and whether the chord is a bare fifth (power chord) plus colour for the lead. */
const PROG_A = [38, 38, 34, 36], PROG_B = [38, 41, 43, 33];
export const RIFF = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0], RIFF2 = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1];
export const LEAD = [[0, 12], [3, 15], [6, 17], [8, 19], [11, 17], [14, 15]], LEAD2 = [[0, 19], [4, 17], [6, 15], [10, 12], [12, 10], [14, 12]];

/** D-minor garage-punk score at 143 BPM that adds players as the race heats up. */
export class Music {
  readonly out: GainNode;
  /** 0 off, 1 paddock, 2 racing, 3 fighting for it. */
  level = 0;
  private bar = 0;
  private step = 0;
  private next = 0;
  protected timer = 0;
  private cur = 0;
  protected readonly noise: AudioBuffer;
  protected readonly amp: WaveShaperNode;
  protected readonly ampIn: GainNode;
  protected readonly bassF: BiquadFilterNode;
  protected readonly drums: GainNode;
  protected readonly guitar: GainNode;
  protected readonly lead: GainNode;
  protected readonly pad: GainNode;

  constructor(protected readonly ctx: AudioContext, dest: AudioNode) {
    const c = ctx, g = (v: number, to: AudioNode) => {
      const n = c.createGain();
      n.gain.value = v;
      n.connect(to);
      return n;
    };
    this.out = g(1, dest);
    this.noise = noiseBuffer(c, 1, 'white', 9);
    this.drums = g(0, this.out);
    this.pad = g(0, this.out);
    this.guitar = g(0, this.out);
    this.lead = g(0, this.out);
    const cab = c.createBiquadFilter();
    cab.type = 'lowpass';
    cab.frequency.value = 3100;
    cab.Q.value = 0.8;
    const mid = c.createBiquadFilter();
    mid.type = 'peaking';
    mid.frequency.value = 900;
    mid.gain.value = 5;
    const hp = c.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 95;
    this.amp = c.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) curve[i] = Math.tanh((i / 512 - 1) * 7);
    this.amp.curve = curve;
    this.ampIn = c.createGain();
    this.ampIn.gain.value = 0.5;
    this.ampIn.connect(hp).connect(this.amp).connect(mid).connect(cab).connect(this.guitar);
    this.bassF = c.createBiquadFilter();
    this.bassF.type = 'lowpass';
    this.bassF.frequency.value = 620;
    this.bassF.connect(this.out);
    // small room on the lead
    const dl = c.createDelay(0.6), fb = g(0.32, dl);
    dl.delayTime.value = S16 * 3;
    this.lead.connect(dl);
    dl.connect(fb);
    dl.connect(g(0.3, this.out));
  }

  start() {
    if (this.timer) return;
    this.next = this.ctx.currentTime + 0.08;
    this.step = this.bar = 0;
    this.timer = window.setInterval(() => this.pump(), 45);
  }
  stop() {
    clearInterval(this.timer);
    this.timer = 0;
  }

  private pump() {
    const c = this.ctx;
    if (this.next < c.currentTime - 0.3) this.next = c.currentTime + 0.05; // tab was asleep
    while (this.next < c.currentTime + 0.16) {
      if (this.step === 0) this.mix();
      this.play(this.next);
      this.next += S16 * (1 + (this.step % 2 ? -0.05 : 0.05));
      if (++this.step >= 16) {
        this.step = 0;
        this.bar = (this.bar + 1) % 32;
      }
    }
  }
  /** Layers only change on the bar. */
  private mix() {
    const l = this.level, t = this.next;
    if (l === this.cur) return;
    if (l > this.cur && l >= 2) this.crash(t, 0.22);
    this.cur = l;
    const to = (g: GainNode, v: number, k = 0.25) => g.gain.setTargetAtTime(v, t, k);
    to(this.pad, l === 1 ? 0.5 : 0.12, 0.6);
    to(this.drums, l === 0 ? 0 : l === 1 ? 0.55 : 0.95);
    to(this.guitar, l < 2 ? 0 : l === 2 ? 0.15 : 0.21);
    to(this.lead, l === 3 ? 0.2 : 0);
  }

  private play(t: number) {
    const s = this.step, b = this.bar, l = this.cur;
    if (!l) return;
    const sec = b >= 16, prog = sec ? PROG_B : PROG_A, root = prog[Math.floor(b / 2) % 4], fill = b % 8 === 7;
    if (l === 1) {
      // half-time paddock groove
      if (s === 0 || s === 7) this.kick(t, 0.8);
      if (s === 8) this.snare(t, 0.5);
      if (s % 2 === 0) this.hat(t, s % 4 === 2 ? 0.16 : 0.09);
      if (s === 0 || s === 7 || s === 10) this.bass(t, root, S16 * (s === 0 ? 5 : 2.5), 0.3);
      if (s === 0 && b % 2 === 0) for (const n of [0, 7, 12, b % 4 ? 14 : 15]) this.padNote(t, root + 12 + n, S16 * 31);
      if ([3, 6, 11, 14].includes(s) && b % 4 >= 2) this.pluck(t, root + 24 + [0, 3, 7, 10][(s + b) % 4], 0.09);
      return;
    }
    const riff = sec ? RIFF2 : RIFF;
    if (fill && s >= 8) this.tom(t, 150 - (s - 8) * 11, 0.5);
    else {
      if (s === 0 || s === 6 || s === 8 || (sec && s === 10) || (l === 3 && s === 14)) this.kick(t, s === 0 ? 1 : 0.85);
      if (s === 4 || s === 12) this.snare(t, 0.85);
    }
    if (s % 2 === 0) this.hat(t, s % 4 === 0 ? 0.24 : 0.15, l === 3 && s % 4 === 2 ? 0.11 : 0.035);
    if (s === 0 && b % 8 === 0) this.crash(t, 0.3);
    if (riff[s]) {
      this.bass(t, root, S16 * 1.1, 0.36);
      this.chord(t, root + 12, S16 * (riff[(s + 1) % 16] ? 0.85 : 1.7), s % 8 === 0 ? 1 : 0.7);
    }
    if (l === 3) for (const [at, n] of b % 4 < 2 ? LEAD : LEAD2) if (at === s) this.solo(t, root + 24 + n - (root === 34 || root === 33 ? 0 : 0), S16 * 2.2);
  }

  protected env(v: number, t: number, a: number, d: number, to: AudioNode) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    g.connect(to);
    return g;
  }
  protected osc(type: OscillatorType, f: number, t: number, d: number, to: AudioNode, det = 0) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.detune.value = det;
    o.connect(to);
    o.start(t);
    o.stop(t + d + 0.05);
    return o;
  }
  protected hiss(t: number, d: number, v: number, f: number, type: BiquadFilterType, to: AudioNode, q = 0.8) {
    const s = this.ctx.createBufferSource(), bq = this.ctx.createBiquadFilter();
    s.buffer = this.noise;
    bq.type = type;
    bq.frequency.value = f;
    bq.Q.value = q;
    s.connect(bq).connect(this.env(v, t, 0.001, d, to));
    s.start(t, Math.random() * 0.5, d + 0.05);
  }
  protected kick(t: number, v: number) {
    const o = this.osc('sine', 150, t, 0.22, this.env(v * 0.9, t, 0.002, 0.2, this.drums));
    o.frequency.exponentialRampToValueAtTime(46, t + 0.09);
    this.hiss(t, 0.012, v * 0.3, 3200, 'highpass', this.drums);
  }
  protected snare(t: number, v: number) {
    this.osc('triangle', 196, t, 0.1, this.env(v * 0.42, t, 0.001, 0.09, this.drums)).frequency.exponentialRampToValueAtTime(150, t + 0.08);
    this.hiss(t, 0.15, v * 0.5, 1900, 'highpass', this.drums, 0.6);
  }
  protected hat(t: number, v: number, d = 0.035) {
    this.hiss(t, d, v, 7800, 'highpass', this.drums);
  }
  protected crash(t: number, v: number) {
    this.hiss(t, 1.3, v, 5200, 'highpass', this.drums, 0.3);
  }
  protected tom(t: number, f: number, v: number) {
    this.osc('sine', f, t, 0.2, this.env(v, t, 0.002, 0.18, this.drums)).frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.16);
  }
  protected bass(t: number, m: number, d: number, v: number) {
    const e = this.env(v, t, 0.004, d, this.bassF);
    this.osc('sawtooth', hz(m), t, d, e);
    this.osc('square', hz(m), t, d, e, 6);
  }
  protected chord(t: number, m: number, d: number, v: number) {
    const e = this.env(0.3 * v, t, 0.003, d, this.ampIn);
    for (const [n, det] of [[0, -6], [0, 7], [7, 3], [12, -4]]) this.osc('sawtooth', hz(m + n), t, d, e, det);
  }
  protected solo(t: number, m: number, d: number) {
    const e = this.env(0.5, t, 0.008, d, this.lead), f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 2600;
    f.connect(e);
    this.osc('square', hz(m), t, d, f, 5);
    this.osc('sawtooth', hz(m), t, d, f, -7);
  }
  protected pluck(t: number, m: number, v: number) {
    this.osc('triangle', hz(m), t, 0.3, this.env(v, t, 0.003, 0.28, this.out));
  }
  protected padNote(t: number, m: number, d: number) {
    const g = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.055, t + 0.6);
    g.gain.linearRampToValueAtTime(0.0001, t + d);
    f.type = 'lowpass';
    f.frequency.setValueAtTime(500, t);
    f.frequency.linearRampToValueAtTime(1100, t + d * 0.6);
    f.connect(g).connect(this.pad);
    this.osc('sawtooth', hz(m), t, d, f, -8);
    this.osc('sawtooth', hz(m), t, d, f, 8);
  }
}
