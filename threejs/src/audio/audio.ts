import { clamp, damp, lerp, sat } from '../core/math';
import type { SurfaceKind } from '../data/tracks';
import { noiseBuffer, type Loops, type Samples } from './synth';
import { makeLoops } from './loops';
import { Music } from './music';

interface EngineBand {
  rpm: number;
  on: AudioBuffer;
  off: AudioBuffer;
}
interface Loop {
  src: AudioBufferSourceNode;
  g: GainNode;
  f: BiquadFilterNode;
}
/** Tone and loudness of each surface under the tyres. */
const GROUND: Record<SurfaceKind, [number, number, number]> = {
  PACKED: [520, 0.12, 0.2], LOAM: [420, 0.17, 0.25], LOOSE: [900, 0.24, 0.6], GRAVEL: [2100, 0.3, 0.9], MUD: [300, 0.26, 0.5], SAND: [1300, 0.24, 0.4], GRASS: [1700, 0.16, 0.3], ROCK: [760, 0.14, 0.3], WATER: [1000, 0.42, 0.7],
};

class Engine {
  private readonly on: Loop[] = [];
  private readonly off: Loop[] = [];
  readonly out: GainNode;
  readonly lp: BiquadFilterNode;
  readonly pan: StereoPannerNode;
  constructor(private readonly ctx: AudioContext, bands: EngineBand[], dest: AudioNode, bandsUsed: number[]) {
    this.out = ctx.createGain();
    this.out.gain.value = 0;
    this.lp = ctx.createBiquadFilter();
    this.lp.type = 'lowpass';
    this.lp.frequency.value = 6000;
    this.pan = ctx.createStereoPanner();
    this.lp.connect(this.out).connect(this.pan).connect(dest);
    for (const i of bandsUsed)
      for (const [list, buf] of [[this.on, bands[i].on], [this.off, bands[i].off]] as const) {
        const src = ctx.createBufferSource(), g = ctx.createGain();
        src.buffer = buf;
        src.loop = true;
        g.gain.value = 0;
        src.connect(g).connect(this.lp);
        src.start(0, Math.random() * buf.duration);
        list.push({ src, g, f: this.lp });
      }
    this.rpms = bandsUsed.map((i) => bands[i].rpm);
  }
  private readonly rpms: number[];
  set(rpm01: number, load: number, vol: number, pan: number, cut: number, doppler = 1) {
    const rpm = lerp(1700, 11400, clamp(rpm01, 0, 1.08)), t = this.ctx.currentTime, k = 0.03, R = this.rpms;
    for (let i = 0; i < R.length; i++) {
      const lo = R[i - 1] ?? 0, hi = R[i + 1] ?? 1e9;
      const w = rpm <= R[i] ? (i === 0 ? 1 : sat((rpm - lo) / (R[i] - lo))) : i === R.length - 1 ? 1 : sat((hi - rpm) / (hi - R[i]));
      const g = Math.sin((w * Math.PI) / 2), rate = (rpm / R[i]) * doppler;
      this.on[i].src.playbackRate.setTargetAtTime(rate, t, k);
      this.off[i].src.playbackRate.setTargetAtTime(rate, t, k);
      this.on[i].g.gain.setTargetAtTime(g * Math.sqrt(load), t, k);
      this.off[i].g.gain.setTargetAtTime(g * Math.sqrt(1 - load) * 0.75, t, k);
    }
    this.out.gain.setTargetAtTime(vol, t, 0.05);
    this.pan.pan.setTargetAtTime(clamp(pan, -1, 1), t, 0.05);
    this.lp.frequency.setTargetAtTime(cut, t, 0.05);
  }
  mute() {
    this.out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
  }
}

export interface Listen {
  rpm: number;
  throttle: number;
  speed: number;
  grounded: boolean;
  surface: SurfaceKind;
  spin: number;
  slide: number;
  boost: boolean;
  crashed: boolean;
  helmet: boolean;
  /** 0..1 how close the nearest fans are. */
  crowd: number;
  rain: number;
  wind: number;
  others: { rpm: number; throttle: number; dist: number; pan: number; closing: number }[];
  /** How loud the rider's own engine is, 1 unless something else is listening in. */
  own?: number;
}

export class GameAudio {
  ctx: AudioContext | null = null;
  music: Music | null = null;
  private master!: GainNode;
  private sfx!: GainNode;
  private world!: GainNode;
  private mus!: GainNode;
  private me: Engine | null = null;
  private rivals: Engine[] = [];
  private wind!: Loop;
  private tyre!: Loop;
  private grit!: Loop;
  private rainL!: Loop;
  private crowd: Loop | null = null;
  /** The long sounds on their way, and how many samples a second they were asked for in. */
  private ahead: { [K in keyof Loops]: Promise<Loops[K]> } | null = null;
  private rate = 0;
  private noise!: AudioBuffer;
  private vol = { master: 0.8, music: 0.55, sfx: 0.9 };
  private cheer = 0;
  private wantLevel = 0;
  private muted = false;
  private gritN = 0;

  /**
   * Make the long sounds while the player is getting ready for the first click or key press. Any sooner and they would hold up the first
   * picture on a small computer. Only at that press does the browser say how many samples a second the sound card takes, so this goes by
   * what most of them do. For any other they are made again, and join in a little later.
   */
  prepare() {
    const rate = this.ctx?.sampleRate ?? 48000;
    if (rate === this.rate || !window.AudioContext) return;
    this.rate = rate;
    this.ahead = { engine: makeLoops('engine', rate), crowd: makeLoops('crowd', rate) };
  }
  /** Browsers only allow sound after a click or key press. */
  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext;
    if (!AC) return;
    const c = (this.ctx = new AC({ latencyHint: 'interactive' }));
    const g = (v: number, to: AudioNode) => {
      const n = c.createGain();
      n.gain.value = v;
      n.connect(to);
      return n;
    };
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 5;
    comp.attack.value = 0.004;
    comp.release.value = 0.18;
    comp.connect(c.destination);
    this.master = g(this.vol.master, comp);
    this.sfx = g(this.vol.sfx, this.master);
    this.world = g(0, this.sfx);
    this.mus = g(this.vol.music * 0.8, this.master);
    this.noise = noiseBuffer(c, 2.5, 'white');
    const pink = noiseBuffer(c, 3, 'pink', 8);
    const loop = (b: AudioBuffer, type: BiquadFilterType, f: number, q: number, to: AudioNode): Loop => {
      const src = c.createBufferSource(), bq = c.createBiquadFilter(), gg = g(0, to);
      src.buffer = b;
      src.loop = true;
      bq.type = type;
      bq.frequency.value = f;
      bq.Q.value = q;
      src.connect(bq).connect(gg);
      src.start(0, Math.random());
      return { src, g: gg, f: bq };
    };
    this.wind = loop(pink, 'bandpass', 500, 0.6, this.world);
    this.tyre = loop(pink, 'bandpass', 600, 0.7, this.world);
    this.grit = loop(this.noise, 'bandpass', 2600, 1.4, this.world);
    this.rainL = loop(pink, 'highpass', 900, 0.4, this.world);
    this.music = new Music(c, this.mus);
    this.music.level = this.wantLevel;
    this.music.start();
    document.addEventListener('visibilitychange', () => void (document.hidden ? c.suspend() : c.resume()));
    // the engines and the crowd come in when they are ready, and `update` sets how loud they are from then on
    this.prepare();
    const buffer = (channels: Samples[]) => {
      const b = c.createBuffer(channels.length, channels[0].length, c.sampleRate);
      channels.forEach((d, i) => b.copyToChannel(d, i));
      return b;
    };
    void this.ahead?.engine.then((loops) => {
      const bands = loops.map(({ rpm, on, off }) => ({ rpm, on: buffer([on]), off: buffer([off]) }));
      this.me = new Engine(c, bands, this.world, [0, 1, 2, 3, 4]);
      for (let i = 0; i < 3; i++) this.rivals.push(new Engine(c, bands, this.world, [1, 2, 3]));
    });
    void this.ahead?.crowd.then((loops) => (this.crowd = loop(buffer(loops), 'lowpass', 3400, 0.4, this.world)));
    this.ahead = null;
  }
  volumes(master: number, music: number, sfx: number) {
    this.vol = { master, music, sfx };
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(master, t, 0.03);
    this.mus.gain.setTargetAtTime(music * 0.8, t, 0.03);
    this.sfx.gain.setTargetAtTime(sfx, t, 0.03);
  }
  intensity(l: number) {
    this.wantLevel = l;
    if (this.music) this.music.level = l;
  }
  /** Stop the usual music and let something else play in its place, until `reprise`. */
  lend<T>(make: (c: AudioContext, out: AudioNode) => T): T | null {
    if (!this.ctx || !this.music) return null;
    this.music.stop();
    return make(this.ctx, this.mus);
  }
  reprise() {
    this.music?.start();
  }
  /** Stop the clock, sound and all, while nobody is looking. */
  hold(on: boolean) {
    if (this.ctx) void (on ? this.ctx.suspend() : this.ctx.resume());
  }
  /** Fade the riding sounds in or out (menus, pause). */
  riding(on: boolean) {
    this.muted = !on;
    if (!this.ctx) return;
    this.world.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, on ? 0.12 : 0.06);
  }

  update(l: Listen, dt: number) {
    const c = this.ctx;
    if (!c || this.muted) return;
    const t = c.currentTime, set = (p: AudioParam, v: number, k = 0.05) => p.setTargetAtTime(v, t, k);
    const load = l.crashed ? 0 : sat(l.throttle * 0.95 + (l.boost ? 0.3 : 0));
    this.me?.set(l.rpm, load, (l.helmet ? 0.42 : 0.36) * (l.own ?? 1), 0, (l.helmet ? 2400 : 3600) + load * 5200 + l.rpm * 1800);
    for (let i = 0; i < this.rivals.length; i++) {
      const o = l.others[i];
      if (!o || o.dist > 70) this.rivals[i].mute();
      else this.rivals[i].set(o.rpm, sat(o.throttle), 0.3 / (1 + o.dist * 0.22), o.pan * 0.8, 6500 / (1 + o.dist * 0.06), clamp(1 + o.closing / 340, 0.88, 1.12));
    }
    const v = sat(l.speed / 32);
    set(this.wind.g.gain, v * v * (l.helmet ? 0.4 : 0.24) + l.wind * 0.03);
    set(this.wind.f.frequency, 260 + v * 900);
    const [f, a, grit] = GROUND[l.surface], on = l.grounded && !l.crashed ? 1 : 0;
    set(this.tyre.g.gain, on * a * sat(l.speed / 14) * (1 + l.slide * 1.4 + l.spin), 0.03);
    set(this.tyre.f.frequency, f * (0.7 + v * 0.7));
    this.gritN = damp(this.gritN, on * grit * (sat(l.spin) * 0.8 + sat(l.slide) * 0.8 + v * 0.25), 12, dt);
    set(this.grit.g.gain, this.gritN * 0.16 * (0.6 + Math.random() * 0.8), 0.012);
    set(this.rainL.g.gain, l.rain * 0.16, 0.4);
    this.cheer = Math.max(0, this.cheer - dt * 0.45);
    if (!this.crowd) return;
    set(this.crowd.g.gain, l.crowd * (0.1 + this.cheer * 0.5), 0.12);
    set(this.crowd.src.playbackRate, 1 + this.cheer * 0.14, 0.2);
  }
  excite(v: number) {
    this.cheer = Math.min(1, this.cheer + v);
  }

  // ------------------------------------------------------------ one-shots
  private env(v: number, a: number, d: number, to: AudioNode, at = 0) {
    const c = this.ctx!, g = c.createGain(), t = c.currentTime + at;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    g.connect(to);
    return g;
  }
  private tone(type: OscillatorType, f0: number, f1: number, d: number, v: number, at = 0, a = 0.003, to: AudioNode = this.sfx) {
    const c = this.ctx!, o = c.createOscillator(), t = c.currentTime + at;
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d);
    o.connect(this.env(v, a, d, to, at));
    o.start(t);
    o.stop(t + d + a + 0.05);
  }
  private burst(type: BiquadFilterType, f0: number, f1: number, d: number, v: number, at = 0, a = 0.002, q = 0.8) {
    const c = this.ctx!, s = c.createBufferSource(), b = c.createBiquadFilter(), t = c.currentTime + at;
    s.buffer = this.noise;
    b.type = type;
    b.Q.value = q;
    b.frequency.setValueAtTime(f0, t);
    b.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + d);
    s.connect(b).connect(this.env(v, a, d, this.sfx, at));
    s.start(t, Math.random(), d + a + 0.1);
  }
  private get ok() {
    return !!this.ctx && this.ctx.state === 'running';
  }

  land(impact: number, grade: 'perfect' | 'clean' | 'rough') {
    if (!this.ok) return;
    const p = sat(impact / 14);
    this.tone('sine', 105, 38, 0.2 + p * 0.14, 0.35 + p * 0.5);
    this.burst('lowpass', 1500, 220, 0.16 + p * 0.12, 0.25 + p * 0.4);
    if (grade === 'rough') {
      this.tone('square', 210, 90, 0.09, 0.09, 0.015);
      this.burst('bandpass', 2300, 1500, 0.09, 0.22, 0.01, 0.001, 3);
    } else this.burst('bandpass', 700, 1500, 0.13, 0.07, 0.03, 0.02, 2);
  }
  crash() {
    if (!this.ok) return;
    this.tone('sine', 130, 30, 0.4, 0.8);
    this.burst('lowpass', 3800, 200, 0.55, 0.7);
    for (let i = 0; i < 6; i++) {
      const at = 0.06 + i * 0.1 + Math.random() * 0.07, k = 1 - i / 7;
      this.tone('triangle', 300 + Math.random() * 1500, 200 + Math.random() * 600, 0.1, 0.12 * k, at);
      this.burst('bandpass', 700 + Math.random() * 2500, 500, 0.11, 0.26 * k, at, 0.002, 2);
    }
  }
  thud(v: number) {
    if (!this.ok) return;
    this.tone('sine', 160, 60, 0.12, 0.3 * v);
    this.burst('bandpass', 1300, 500, 0.1, 0.35 * v, 0, 0.001, 1.6);
  }
  /** A leg swung hard. */
  swing(v = 1) {
    if (this.ok) this.burst('bandpass', 500, 1500, 0.13, 0.2 * v, 0, 0.05, 1.2);
  }
  /** Boot on plastic and padding. */
  kick(v: number, down: boolean) {
    if (!this.ok) return;
    this.tone('sine', 210, 48, 0.16, 0.55 * v);
    this.burst('bandpass', 2100, 700, 0.07, 0.6 * v, 0, 0.001, 1.3);
    this.burst('lowpass', 900, 200, 0.16, 0.4 * v, 0.01, 0.002);
    if (!down) return;
    this.tone('sine', 120, 34, 0.35, 0.5 * v, 0.05);
    for (let i = 0; i < 4; i++) this.burst('bandpass', 800 + Math.random() * 2200, 500, 0.1, 0.22 * v * (1 - i / 5), 0.14 + i * 0.1, 0.002, 2);
  }
  splash(v: number) {
    if (!this.ok) return;
    this.burst('bandpass', 1700, 520, 0.55, 0.5 * v, 0, 0.015);
    this.burst('highpass', 3500, 5200, 0.4, 0.18 * v, 0.05, 0.03);
  }
  preload(p: number) {
    if (this.ok) this.tone('sine', 90, 210 + p * 120, 0.14, 0.16);
  }
  shift() {
    if (!this.ok) return;
    this.tone('square', 170, 70, 0.045, 0.09);
    this.burst('bandpass', 2600, 1400, 0.03, 0.12, 0, 0.001, 2);
  }
  boost(mode: 'SURGE' | 'RAIL' | 'COMPOSE') {
    if (!this.ok) return;
    this.burst('bandpass', 320, mode === 'COMPOSE' ? 1400 : 3800, 0.55, 0.3, 0, 0.05, 1.2);
    const r = { SURGE: 62, RAIL: 57, COMPOSE: 69 }[mode];
    [0, 7, 12].forEach((n, i) => this.tone('triangle', 440 * 2 ** ((r + n - 69) / 12), 440 * 2 ** ((r + n - 69) / 12), 0.35, 0.11, i * 0.045));
  }
  score(chain: number, big: boolean) {
    if (!this.ok) return;
    const base = 74 + [0, 3, 5, 7, 10, 12][clamp(chain - 1, 0, 5)];
    [0, 7, ...(big ? [12, 15] : [])].forEach((n, i) => this.tone('triangle', 440 * 2 ** ((base + n - 69) / 12), 440 * 2 ** ((base + n - 69) / 12), 0.24, 0.12, i * 0.06));
  }
  denied() {
    if (this.ok) this.tone('square', 150, 110, 0.1, 0.06);
  }
  beep(final = false) {
    if (this.ok) this.tone('square', final ? 880 : 440, final ? 880 : 440, final ? 0.5 : 0.12, 0.09);
  }
  gateDrop() {
    if (!this.ok) return;
    this.burst('bandpass', 1900, 700, 0.16, 0.8, 0, 0.001, 1.4);
    this.tone('square', 240, 80, 0.13, 0.3);
    this.burst('bandpass', 3200, 2400, 0.07, 0.35, 0.09, 0.001, 4);
    this.excite(1);
  }
  lap() {
    if (this.ok) [74, 81].forEach((m, i) => this.tone('triangle', 440 * 2 ** ((m - 69) / 12), 440 * 2 ** ((m - 69) / 12), 0.35, 0.16, i * 0.11));
  }
  finish(won: boolean) {
    if (!this.ok) return;
    (won ? [62, 69, 74, 77, 81, 86] : [62, 65, 69, 74]).forEach((m, i) => {
      const f = 440 * 2 ** ((m - 69) / 12);
      this.tone('sawtooth', f, f, 0.5, 0.075, i * 0.09);
      this.tone('triangle', f, f, 0.7, 0.13, i * 0.09);
    });
    this.excite(1);
  }
  pass(up: boolean) {
    if (this.ok) this.tone('triangle', up ? 520 : 420, up ? 780 : 300, 0.13, 0.09);
  }
  thunder() {
    if (!this.ok) return;
    this.burst('lowpass', 900, 90, 2.6, 0.55, 0.3 + Math.random(), 0.06, 0.4);
    this.burst('lowpass', 260, 60, 3.5, 0.5, 0.9 + Math.random(), 0.3, 0.4);
  }
  ui(kind: 'move' | 'ok' | 'back' | 'buy' = 'ok') {
    if (!this.ok) return;
    if (kind === 'move') this.burst('bandpass', 2400, 1900, 0.022, 0.12, 0, 0.001, 3);
    else if (kind === 'ok') {
      this.tone('square', 190, 95, 0.05, 0.1);
      this.burst('bandpass', 1900, 1200, 0.05, 0.22, 0, 0.001, 2);
    } else if (kind === 'back') this.tone('square', 130, 80, 0.06, 0.08);
    else [69, 74, 81].forEach((m, i) => this.tone('triangle', 440 * 2 ** ((m - 69) / 12), 440 * 2 ** ((m - 69) / 12), 0.22, 0.13, i * 0.07));
  }
}
