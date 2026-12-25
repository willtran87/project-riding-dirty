import { clamp, rng } from '../core/math';

/** Everything is generated in code: no samples to download or license. */
export function noiseBuffer(ctx: BaseAudioContext, sec: number, color: 'white' | 'pink' | 'brown' = 'white', seed = 5) {
  const n = Math.floor(sec * ctx.sampleRate), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0), r = rng(seed);
  let l = 0, p0 = 0, p1 = 0, p2 = 0;
  for (let i = 0; i < n; i++) {
    const w = r.next() * 2 - 1;
    if (color === 'white') d[i] = w;
    else if (color === 'brown') d[i] = (l = (l + 0.02 * w) / 1.02) * 3.5;
    else {
      p0 = 0.99765 * p0 + w * 0.099;
      p1 = 0.963 * p1 + w * 0.2965;
      p2 = 0.57 * p2 + w * 1.0527;
      d[i] = (p0 + p1 + p2 + w * 0.1848) * 0.22;
    }
  }
  // crossfade the seam so loops are clean
  const f = Math.min(2000, n >> 2);
  for (let i = 0; i < f; i++) d[i] = d[i] * Math.sqrt(i / f) + d[n - f + i] * Math.sqrt(1 - i / f);
  return b;
}

/** Sounds that take long enough to make to be noticed. Plain samples, so that a helper can make them. */
export interface Loops {
  /** A four-stroke single at several fixed revs, on and off the throttle. */
  engine: { rpm: number; on: Samples; off: Samples }[];
  /** Left and right. */
  crowd: Samples[];
}
export type Samples = Float32Array<ArrayBuffer>;

/** The making of one of them: small jobs, in order, that fill in `into`. */
export const loopJobs = <K extends keyof Loops>(kind: K, sr: number, into: Loops[K]) => (kind === 'engine' ? engineJobs(sr, into as Loops['engine']) : crowdJobs(sr, into as Loops['crowd']));

/** Pitch, how fast it dies away, how loud, and how much louder with the throttle open and at high revs. */
const PIPES = [[92, 34, 1, 0, 0], [168, 46, 0.82, 0, 0], [287, 62, 0.62, 0.2, 0], [455, 90, 0.4, 0.3, 0], [790, 150, 0.16, 0.3, 0.12], [1340, 260, 0.05, 0.2, 0.14], [2350, 520, 0.02, 0.12, 0.1]];
/**
 * Every power stroke excites a set of exhaust resonances, with cycle-to-cycle variation so it breathes instead of buzzing.
 * How they ring is the same each time, so it is worked out once.
 */
function* engineJobs(sr: number, into: Loops['engine'], seed = 3): Generator<() => void> {
  const r = rng(seed), P = PIPES.length, len = Math.floor(sr * 0.09), fade = new Float64Array(len * P), turn = new Float64Array(len * P), hiss = new Float64Array(len), tick = new Float64Array(260);
  yield () => {
    for (let i = 0; i < len; i++) {
      const t = i / sr, bend = 1 + 0.16 * Math.exp(-t * 60);
      hiss[i] = Math.exp(-t * 210);
      for (let m = 0; m < P; m++) {
        fade[i * P + m] = Math.exp(-t * PIPES[m][1]);
        turn[i * P + m] = 6.2832 * PIPES[m][0] * bend * t;
      }
    }
    for (let u = 0; u < 260; u++) tick[u] = Math.exp(-u / 46);
  };
  for (const rpm of [1900, 3600, 5800, 8200, 10600]) {
    const band = { rpm } as Loops['engine'][number];
    for (const load of [1, 0]) {
      const cyc = Math.round((sr * 120) / rpm), count = Math.max(8, Math.round((sr * 1.1) / cyc)), n = cyc * count, out = new Float32Array(n);
      const high = clamp(rpm / 11000, 0, 1), loud = PIPES.map(([, , v, l, h]) => v + load * l + high * h);
      for (let c = 0; c < count; c++)
        yield () => {
          const at = c * cyc + Math.round((r.next() - 0.5) * cyc * 0.018), amp = (1 - 0.22 * r.next()) * (load ? 1 : 0.62), pop = !load && r.next() < 0.13 ? 1.7 : 1;
          const ph = PIPES.map(() => r.next() * 0.5);
          for (let i = 0; i < len; i++) {
            const k = (((at + i) % n) + n) % n;
            let v = 0;
            for (let m = 0, j = i * P; m < P; m++, j++) v += loud[m] * fade[j] * Math.sin(turn[j] + ph[m]);
            v += (r.next() * 2 - 1) * hiss[i] * (0.5 + load * 0.55) * pop;
            // valve train tick half a turn later
            const u = i - Math.floor(cyc * 0.5);
            if (u > 0 && u < 260) v += (r.next() * 2 - 1) * tick[u] * 0.13;
            out[k] += v * amp * pop;
          }
        };
      yield () => {
        let pk = 0, dc = 0;
        for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(out[i]));
        const drive = 1.5 + load * 1.5;
        for (let i = 0; i < n; i++) {
          const s = Math.tanh((out[i] / pk) * drive);
          dc += (s - dc) * 0.002;
          out[i] = (s - dc) * 0.8;
        }
        band[load ? 'on' : 'off'] = out;
      };
    }
    into.push(band);
  }
}

/** Excited murmur: many detuned formant voices smeared together. */
function* crowdJobs(sr: number, into: Samples[], sec = 6): Generator<() => void> {
  const n = Math.floor(sec * sr), r = rng(77);
  for (let ch = 0; ch < 2; ch++) {
    const d = new Float32Array(n);
    for (let v = 0; v < 38; v++)
      yield () => {
        const f0 = r.range(130, 420), f1 = r.range(500, 1100), at = r.range(0, sec), len = r.range(0.4, 1.6), vib = r.range(3, 7), a = r.range(0.3, 1);
        let ph = 0;
        const N = Math.floor(len * sr), o = Math.floor(at * sr);
        for (let i = 0; i < N; i++) {
          const t = i / sr, e = Math.sin((Math.PI * i) / N), f = f0 * (1 + 0.05 * Math.sin(t * vib * 6.28) + 0.1 * e);
          ph += (6.2832 * f) / sr;
          d[(o + i) % n] += a * e * e * (Math.sin(ph) * 0.4 + Math.sin(ph * 2) * 0.28 + Math.sin(ph * Math.max(1, Math.round(f1 / f0))) * 0.4) * 0.05;
        }
      };
    yield () => {
      let l = 0, h = 0;
      for (let i = 0; i < n; i++) {
        const w = r.next() * 2 - 1;
        l += (w - l) * 0.12;
        h += (l - h) * 0.02;
        d[i] += (l - h) * 0.3 * (0.8 + 0.2 * Math.sin((i / n) * 6.2832 * 3));
      }
      into.push(d);
    };
  }
}
