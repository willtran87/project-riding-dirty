import type { Act } from '../film/script';
import { hz, LEAD, Music, RIFF, S16 } from './music';

/** One sixteenth of an act: beat and sixteenth since it began, and when that is. */
type Part = (beat: number, s: number, t: number) => void;
const ROOTS = [38, 38, 34, 36];

/**
 * The films' score, by the band that plays under the races. Each act starts when its picture does, so the hits
 * below are written on the same beats as the cuts in src/film/script.ts and ending.ts.
 */
export class Score extends Music {
  private part: Part | null = null;
  private from = 0;
  private n = 0;
  private steps = 0;

  /** Play an act from `at` on the audio clock. */
  act(id: Act['id'], at: number, beats: number) {
    this.part = this[id];
    this.from = at;
    this.n = 0;
    this.steps = beats * 4;
    const [d, g, l, p] = { dawn: [0.8, 0.16, 0.42, 1], storm: [0.95, 0.2, 0.18, 0.4], rivals: [0.95, 0.21, 0.2, 0.7], gate: [0.95, 0.21, 0.2, 0.7], flag: [0.95, 0.21, 0.24, 0.8], home: [0.85, 0.17, 0.4, 1] }[id];
    for (const [bus, v] of [[this.drums, d], [this.guitar, g], [this.lead, l], [this.pad, p]] as const) {
      bus.gain.cancelScheduledValues(at);
      bus.gain.setValueAtTime(v, at);
    }
    clearInterval(this.timer);
    this.timer = window.setInterval(() => this.feed(), 60);
    this.feed();
  }
  /** Everything stops, and what is still ringing dies away. */
  cut(sec = 0.25) {
    this.stop();
    this.part = null;
    this.out.gain.setTargetAtTime(0, this.ctx.currentTime, sec / 3);
  }

  /** Written well ahead, so a slow frame never makes the band late. */
  private feed() {
    while (this.part && this.n < this.steps) {
      const t = this.from + (this.n + (this.n % 2 ? 0.05 : 0)) * S16;
      if (t > this.ctx.currentTime + 0.9) return;
      // after a stall, skip what is already in the past
      if (t > this.ctx.currentTime - 0.02) this.part(this.n >> 2, this.n & 3, t);
      this.n++;
    }
  }

  // ------------------------------------------------------------ extra players
  /** A lonely guitar with a long echo. */
  private twang(t: number, m: number, v = 0.5, d = 1.4) {
    const e = this.env(v, t, 0.004, d, this.lead), f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(3200, t);
    f.frequency.exponentialRampToValueAtTime(700, t + d);
    f.connect(e);
    this.osc('sawtooth', hz(m), t, d, f, -5);
    this.osc('triangle', hz(m), t, d, f, 5);
  }
  private drone(t: number, m: number, d: number) {
    for (const n of [0, 7, 12, 19]) this.padNote(t, m + n, d);
    const g = this.env(0.22, t, d * 0.3, d * 0.75, this.out);
    this.osc('sine', hz(m), t, d, g);
  }
  /** Air rushing in, up to a stop. */
  private rise(t: number, d: number, v = 0.3) {
    const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    s.buffer = this.noise;
    s.loop = true;
    f.type = 'bandpass';
    f.Q.value = 1.1;
    f.frequency.setValueAtTime(260, t);
    f.frequency.exponentialRampToValueAtTime(5200, t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + d);
    g.gain.setValueAtTime(0, t + d + 0.01);
    s.connect(f).connect(g).connect(this.out);
    s.start(t);
    s.stop(t + d + 0.05);
  }
  /** A hit you feel more than hear. */
  private boom(t: number, v = 0.9, d = 1.6) {
    this.osc('sine', 92, t, d, this.env(v, t, 0.003, d, this.out)).frequency.exponentialRampToValueAtTime(29, t + d * 0.5);
  }
  private heart(t: number, v: number) {
    for (const [at, k] of [[0, 1], [0.17, 0.62]]) this.osc('sine', 74, t + at, 0.24, this.env(v * k, t + at, 0.006, 0.22, this.out)).frequency.exponentialRampToValueAtTime(38, t + at + 0.16);
  }
  /** The whole band on one chord. */
  private stab(t: number, m: number, d: number) {
    this.kick(t, 1);
    this.snare(t, 0.8);
    this.crash(t, 0.34);
    this.bass(t, m, d, 0.4);
    this.chord(t, m + 12, d, 1.1);
  }
  /** One sixteenth of the full riff. */
  private band(b: number, s: number, t: number, lead: boolean) {
    const i = (b % 4) * 4 + s, bar = b >> 2, root = ROOTS[(bar >> 1) % 4];
    if (i === 0 || i === 6 || i === 8 || i === 14) this.kick(t, i ? 0.85 : 1);
    if (i === 4 || i === 12) this.snare(t, 0.85);
    if (i % 2 === 0) this.hat(t, i % 4 ? 0.15 : 0.24, i % 4 === 2 ? 0.1 : 0.035);
    if (RIFF[i]) {
      this.bass(t, root, S16 * 1.1, 0.36);
      this.chord(t, root + 12, S16 * (RIFF[(i + 1) % 16] ? 0.85 : 1.7), i % 8 ? 0.7 : 1);
    }
    if (lead) for (const [at, n] of LEAD) if (at === i) this.solo(t, root + 24 + n, S16 * 2.2);
  }
  /** One sixteenth of the same riff opened out: big drums, long chords, room for a tune on top. */
  private anthem(b: number, s: number, t: number, root: number) {
    const i = (b % 4) * 4 + s;
    if (i === 0 || i === 6 || i === 10) this.kick(t, i ? 0.8 : 1);
    if (i === 4 || i === 12) this.snare(t, 0.8);
    if (s % 2 === 0) this.hat(t, s ? 0.12 : 0.2, s ? 0.08 : 0.035);
    if (s % 2 === 0) this.bass(t, root, S16 * 1.6, 0.3);
    if (i === 0 || i === 6) this.chord(t, root + 12, S16 * (i ? 9 : 5.5), 0.85);
  }
  private roll(i: number, of: number, t: number) {
    this.snare(t, 0.16 + 0.6 * (i / of) ** 2);
  }

  // ------------------------------------------------------------ the acts
  /** Alone at first light: a drone and a far-off guitar, then a pulse, then nothing but air under the jump. */
  private readonly dawn: Part = (b, s, t) => {
    const i = b * 4 + s;
    if (i === 0) this.drone(t, 26, S16 * 64);
    if (i === 64) this.drone(t, 26, S16 * 64);
    if (i === 128) this.drone(t, 22, S16 * 32);
    const tune: Record<number, number> = { 16: 62, 22: 65, 24: 69, 40: 67, 46: 65, 48: 62, 72: 62, 78: 65, 80: 69, 96: 72, 102: 69, 104: 67, 120: 65, 126: 64, 128: 62 };
    if (tune[i]) this.twang(t, tune[i], i < 64 ? 0.5 : 0.36, i < 64 ? 1.9 : 1.1);
    if (b >= 16 && b < 40) {
      const root = b >= 32 ? 34 : 38;
      if (i % 16 === 0 || i % 16 === 7) this.kick(t, 0.8);
      if (b >= 28 && i % 16 === 8) this.snare(t, 0.6);
      if (s % 2 === 0) this.bass(t, root, S16 * 1.3, b < 28 ? 0.17 : 0.26);
      if (b >= 22) this.hat(t, s === 2 ? 0.17 : 0.07);
      if (b >= 36) this.roll(i - 144, 16, t);
    }
    if (i === 160) {
      this.stab(t, 38, 0.5);
      this.boom(t, 0.7);
      this.drone(t, 38, S16 * 30);
    }
    if (i === 168) this.rise(t, S16 * 24, 0.4);
  };
  /** Flat out in the rain. */
  private readonly storm: Part = (b, s, t) => {
    if (b === 0 && s === 0) {
      this.stab(t, 38, 0.4);
      this.boom(t, 0.8);
    }
    if (b < 22) this.band(b, s, t, b >= 12);
    else if (b < 24) this.tom(t, 165 - (b * 4 + s - 88) * 12, 0.55);
  };
  /** Swagger, with a crash on every cut. Then the kick, and it all falls away. */
  private readonly rivals: Part = (b, s, t) => {
    const i = b * 4 + s;
    if (b < 26) {
      this.band(b, s, t, b < 16);
      if (i === 32 || i === 48 || i === 64 || i === 88) this.crash(t, 0.34);
      if (b >= 24) this.roll(i - 96, 8, t);
      return;
    }
    if (i === 104) {
      this.stab(t, 34, 0.3);
      this.rise(t, S16 * 15, 0.3);
    }
    if (i === 120) {
      this.boom(t, 1.1, 2.4);
      this.drone(t, 26, S16 * 24);
    }
  };
  /** A pulse on the gate, the drop, and the last word. */
  private readonly gate: Part = (b, s, t) => {
    const i = b * 4 + s;
    if (i === 0) this.drone(t, 26, S16 * 56);
    if (b < 14 && s === 0 && b % 2 === 0) this.heart(t, 0.5 + b * 0.03);
    if (b >= 6 && b < 16 && s % 2 === 0) this.bass(t, 38, S16 * 1.2, 0.1 + (b - 6) * 0.02);
    if (b >= 10 && b < 14 && s === 0) this.tom(t, 90 + (b - 10) * 14, 0.5);
    if (b >= 12 && b < 16) this.roll(i - 48, 16, t);
    if (i === 40) this.rise(t, S16 * 23, 0.3);
    if (i === 64) {
      this.stab(t, 38, 0.3);
      this.boom(t, 0.8);
    }
    if (b >= 16 && b < 30) return this.band(b, s, t, true);
    if (i === 120) {
      this.stab(t, 34, 0.3);
      this.drone(t, 34, S16 * 26);
      this.rise(t, S16 * 23, 0.35);
    }
    // the name
    if (i === 144) this.boom(t, 1, 2);
    if (b >= 36 && b < 44) {
      if (i === 144 || i === 150 || i === 156) this.stab(t, i === 156 ? 41 : 38, i === 156 ? 0.5 : 0.35);
      else if (i >= 160) this.band(b, s, t, true);
    }
    if (i === 176) {
      this.stab(t, 38, 2.6);
      this.boom(t, 0.9, 2.4);
      this.drone(t, 26, 3.4);
    }
  };
  /** Flat out to the line, then the floor drops away and there is only the crowd and one long chord. */
  private readonly flag: Part = (b, s, t) => {
    const i = b * 4 + s;
    if (b < 8) {
      if (i === 0) this.crash(t, 0.3);
      this.band(b, s, t, true);
      if (b >= 6) this.roll(i - 24, 8, t);
      return;
    }
    if (i === 32) {
      this.stab(t, 34, 0.5);
      this.boom(t, 1, 2);
    }
    if (b >= 8 && b < 12) return i > 34 ? this.anthem(b, s, t, 34) : undefined;
    // slowed right down
    if (i === 48) {
      this.boom(t, 0.9, 2.4);
      this.drone(t, 29, S16 * 40);
    }
    if (b >= 12 && b < 22) {
      if (i % 16 === 0) this.kick(t, 0.8);
      if (i % 16 === 8) this.snare(t, 0.5);
      const tune: Record<number, number> = { 48: 65, 54: 69, 56: 72, 64: 70, 70: 69, 72: 65, 80: 67, 84: 69 };
      if (tune[i]) this.twang(t, tune[i], 0.42, 1.6);
      if (b >= 20) this.roll(i - 80, 8, t);
      return;
    }
    if (b >= 22) this.anthem(b, s, t, b < 26 ? 34 : b < 30 ? 41 : 36);
  };
  /** The lonely tune from the start of it all, with the whole band behind it this time. */
  private readonly home: Part = (b, s, t) => {
    const i = b * 4 + s, tune: Record<number, number> = { 16: 62, 22: 65, 24: 69, 40: 67, 46: 65, 48: 62, 64: 62, 70: 65, 72: 69, 88: 72, 94: 69, 96: 67, 112: 65, 118: 69, 120: 74, 136: 72, 140: 69 };
    if (i === 0) this.drone(t, 34, S16 * 64);
    if (tune[i]) this.twang(t, tune[i], i < 64 ? 0.5 : 0.42, i < 64 ? 1.9 : 1.3);
    if (b >= 8 && b < 16) {
      if (i % 16 === 0) this.kick(t, 0.6);
      if (b >= 14) this.roll(i - 56, 8, t);
    }
    if (i === 64) this.stab(t, 34, 0.5);
    if (b >= 16 && b < 36) {
      if (i > 66) this.anthem(b, s, t, [34, 41, 36, 38, 34][(b - 16) >> 2]);
      if (b >= 34) this.roll(i - 136, 8, t);
      return;
    }
    // off the lip, and nothing but air
    if (i === 144) {
      this.stab(t, 41, 0.4);
      this.boom(t, 0.8);
      this.drone(t, 29, S16 * 34);
    }
    if (i === 152) this.rise(t, S16 * 23, 0.35);
    // the name
    if (i === 176) this.boom(t, 1, 2);
    if (b >= 44 && b < 52) {
      if (i === 176 || i === 182 || i === 188) this.stab(t, i === 188 ? 36 : 34, i === 188 ? 0.5 : 0.35);
      else if (i >= 192) this.anthem(b, s, t, 36);
    }
    if (i === 208) {
      this.stab(t, 41, 2.6);
      this.boom(t, 0.9, 2.4);
      this.drone(t, 29, 3.4);
    }
  };
}
