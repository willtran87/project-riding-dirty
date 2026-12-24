import { wrapPi } from '../core/math';
import { POSE as P, POSE_N, type Pose, type Recorder } from './pose';

const HZ = 10, COLS = 13;
/** Pose fields kept in a ghost and how finely each is stored. */
const F: [number, number][] = [[P.X, 0.05], [P.Y, 0.02], [P.Z, 0.05], [P.YAW, 1e-4], [P.PITCH, 1e-4], [P.ROLL, 1e-4], [P.STEER, 1e-4], [P.CF, 1e-4], [P.CR, 1e-4], [P.VT, 0.01], [P.TRICK, 1], [P.HOLD, 0.01], [P.AIR, 0.01]];
export const SPLIT = 20;

export interface GhostData {
  time: number;
  /** Clock at every 20 m of progress. */
  splits: number[];
  pose: string;
}

export function encodeGhost(rec: Recorder, bike: number, from: number, time: number, splits: number[]): GhostData {
  const n = Math.max(2, Math.ceil(time * HZ) + 1), a = new Int16Array(n * COLS), o = new Float32Array(POSE_N);
  for (let i = 0; i < n; i++) {
    rec.sample(bike, from + i / HZ, o);
    F.forEach(([k, q], c) => (a[i * COLS + c] = Math.max(-32767, Math.min(32767, Math.round((k === P.YAW ? wrapPi(o[k]) : o[k]) / q)))));
  }
  const b = new Uint8Array(a.buffer);
  let s = '';
  for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
  return { time, splits: splits.map((v) => Math.round(v * 100) / 100), pose: btoa(s) };
}

export class Ghost {
  private readonly a: Int16Array;
  private readonly n: number;
  private wheel = 0;
  private last = 0;
  constructor(readonly data: GhostData) {
    const s = atob(data.pose), b = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    this.a = new Int16Array(b.buffer);
    this.n = Math.floor(this.a.length / COLS);
  }
  static parse(raw: string | null): Ghost | null {
    try {
      const d = JSON.parse(raw ?? 'null') as GhostData | null;
      return d && typeof d.time === 'number' && Array.isArray(d.splits) && typeof d.pose === 'string' ? new Ghost(d) : null;
    } catch {
      return null;
    }
  }
  sample(t: number, out: Pose) {
    const f = Math.max(0, Math.min(this.n - 1.001, t * HZ)), i = Math.floor(f), u = f - i;
    out.fill(0);
    F.forEach(([k, q], c) => {
      const x = this.a[i * COLS + c] * q, y = this.a[(i + 1) * COLS + c] * q;
      out[k] = k === P.TRICK ? Math.round(x) : k === P.YAW || k === P.ROLL || k === P.PITCH ? x + wrapPi(y - x) * u : x + (y - x) * u;
    });
    this.wheel = (this.wheel + (out[P.VT] * Math.max(0, t - this.last)) / 0.34) % 62.83;
    this.last = t;
    out[P.WF] = out[P.WR] = this.wheel;
    out[P.GF] = out[P.GR] = out[P.AIR] > 0.03 ? 0 : 1;
    return out;
  }
  /** Seconds the rider is behind (+) or ahead (-) at this progress. */
  delta(prog: number, time: number): number | null {
    const f = prog / SPLIT, i = Math.floor(f), s = this.data.splits;
    if (i < 1 || i + 1 >= s.length) return null;
    return time - (s[i] + (s[i + 1] - s[i]) * (f - i));
  }
}
