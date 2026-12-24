import { clamp, mod, Noise2, sat, smooth, wrapPi } from '../core/math';
import type { Feature, SurfaceKind, TrackDef } from '../data/tracks';

/** Projection of a world point onto the course centreline. */
export interface Proj {
  s: number;
  /** Signed lateral offset, + is to the rider's right. */
  d: number;
  i: number;
}

const smoothArray = (a: Float32Array, radius: number, closed: boolean, passes = 2) => {
  const n = a.length;
  let src = a;
  for (let p = 0; p < passes; p++) {
    const out = new Float32Array(n);
    let sum = 0;
    const get = (i: number) => (closed ? src[mod(i, n)] : src[clamp(i, 0, n - 1)]);
    for (let k = -radius; k <= radius; k++) sum += get(k);
    for (let i = 0; i < n; i++) {
      out[i] = sum / (radius * 2 + 1);
      sum += get(i + radius + 1) - get(i - radius);
    }
    src = out;
  }
  return src;
};

/** Height of a jump/whoop at distance u past its start; 0 outside. */
export function featureProfile(f: Feature, u: number): number {
  if (u < 0) return 0;
  switch (f.type) {
    case 'table': {
      const up = f.up ?? f.h * 4.4, down = f.down ?? f.h * 5;
      if (u < up) return f.h * Math.pow(u / up, 1.55);
      if (u < up + f.top) return f.h;
      const v = (u - up - f.top) / down;
      return v < 1 ? f.h * Math.pow(1 - v, 1.5) : 0;
    }
    case 'double': {
      const up = f.up ?? f.h * 4.2, down = f.down ?? f.h * 5;
      if (u < up) return f.h * Math.pow(u / up, 1.55);
      const g = u - up;
      if (g < f.gap) {
        const back = 2.6, face = 4.6;
        const floor = f.h * 0.16;
        let y = floor;
        if (g < back) y = floor + (f.h - floor) * (1 - smooth(0, 1, g / back));
        else if (g > f.gap - face) y = floor + (f.h * 0.94 - floor) * smooth(0, 1, (g - f.gap + face) / face);
        if (f.bump) y = Math.max(y, f.bump * Math.pow(Math.max(0, Math.cos(((g - f.gap / 2) / 7) * (Math.PI / 2))), 1.4) * (Math.abs(g - f.gap / 2) < 7 ? 1 : 0));
        return y;
      }
      const v = (g - f.gap) / down;
      return v < 1 ? f.h * 0.94 * Math.pow(1 - v, 1.5) : 0;
    }
    case 'whoops': {
      const gap = f.gap ?? 4.4, len = f.n * gap;
      if (u > len) return 0;
      const env = Math.min(1, u / (gap * 1.2), (len - u) / (gap * 1.2));
      return (f.h ?? 0.5) * env * (0.5 - 0.5 * Math.cos((u / gap) * Math.PI * 2));
    }
    case 'rollers': {
      const gap = f.gap ?? 11, len = f.n * gap;
      if (u > len) return 0;
      return (f.h ?? 1.1) * Math.pow(0.5 - 0.5 * Math.cos((u / gap) * Math.PI * 2), 1.15);
    }
    case 'stepup': {
      const up = f.up ?? f.h * 4;
      if (u < up) return f.h * Math.pow(u / up, 1.5);
      const v = (u - up) / f.run;
      return v < 1 ? f.h * (1 - smooth(0, 1, v)) : 0;
    }
    case 'drop': {
      const v = u / f.run;
      if (v < 1) return f.h * smooth(0, 1, v);
      const w = (u - f.run) / (f.h * 3.4);
      return w < 1 ? f.h * Math.pow(1 - w, 1.4) : 0;
    }
    case 'dip': return u > f.len ? 0 : -f.h * Math.pow(0.5 - 0.5 * Math.cos((u / f.len) * Math.PI * 2), 0.8);
  }
}

export function featureLength(f: Feature): number {
  switch (f.type) {
    case 'table': return (f.up ?? f.h * 4.4) + f.top + (f.down ?? f.h * 5);
    case 'double': return (f.up ?? f.h * 4.2) + f.gap + (f.down ?? f.h * 5);
    case 'whoops': return f.n * (f.gap ?? 4.4);
    case 'rollers': return f.n * (f.gap ?? 11);
    case 'stepup': return (f.up ?? f.h * 4) + f.run;
    case 'drop': return f.run + f.h * 3.4;
    case 'dip': return f.len;
  }
}

/** Centreline sampled every metre plus everything derived from it. */
export class Course {
  readonly n: number;
  readonly length: number;
  readonly x: Float32Array;
  readonly z: Float32Array;
  /** Grade without jumps. */
  readonly y: Float32Array;
  /** Jump/whoop relief. */
  readonly relief: Float32Array;
  readonly tx: Float32Array;
  readonly tz: Float32Array;
  /** Signed curvature, + turns right. */
  readonly k: Float32Array;
  /** Berm height on the outside; sign says which side (+ = right). */
  readonly berm: Float32Array;
  /** Racing line lateral offset and target speed. */
  readonly line: Float32Array;
  readonly speed: Float32Array;
  readonly kind: SurfaceKind[];
  readonly startS: number;
  readonly finishS: number;
  readonly gates: number[];
  readonly hw: number;
  readonly closed: boolean;

  constructor(readonly def: TrackDef) {
    this.closed = def.closed;
    this.hw = def.hw;
    const pts = this.bake(def);
    const n = (this.n = pts.length);
    this.length = def.closed ? n : n - 1;
    this.x = new Float32Array(n);
    this.z = new Float32Array(n);
    let y: Float32Array = new Float32Array(n);
    pts.forEach((p, i) => {
      this.x[i] = p[0];
      y[i] = p[1];
      this.z[i] = p[2];
    });
    this.x = smoothArray(this.x, 3, def.closed) as Float32Array<ArrayBuffer>;
    this.z = smoothArray(this.z, 3, def.closed) as Float32Array<ArrayBuffer>;
    y = smoothArray(y, 14, def.closed);
    this.y = y;
    this.tx = new Float32Array(n);
    this.tz = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const a = this.idx(i - 1), b = this.idx(i + 1);
      const dx = this.x[b] - this.x[a], dz = this.z[b] - this.z[a];
      const l = Math.hypot(dx, dz) || 1;
      this.tx[i] = dx / l;
      this.tz[i] = dz / l;
    }
    let k: Float32Array = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const a = this.idx(i - 3), b = this.idx(i + 3);
      k[i] = wrapPi(Math.atan2(this.tz[b], this.tx[b]) - Math.atan2(this.tz[a], this.tx[a])) / 6;
    }
    k = smoothArray(k, 4, def.closed);
    this.k = k;

    this.startS = def.lead;
    this.finishS = def.closed ? def.lead : this.length - def.tail;

    this.relief = new Float32Array(n);
    for (const f of def.features) {
      const len = featureLength(f);
      for (let u = 0; u <= len; u++) {
        const i = this.idx(Math.round(f.s) + u);
        this.relief[i] += featureProfile(f, u);
      }
    }
    // berms build on the outside of anything tighter than ~70 m
    const berm: Float32Array = new Float32Array(n);
    for (let i = 0; i < n; i++) berm[i] = -Math.sign(k[i]) * sat((Math.abs(k[i]) - 0.0125) / 0.028) * 2.3;
    this.berm = smoothArray(berm, 7, def.closed);

    this.kind = new Array(n).fill(def.id === 'PINE' ? 'LOAM' : 'PACKED');
    for (const z of def.zones) for (let u = 0; u < z.len; u++) this.kind[this.idx(Math.round(z.s) + u)] = z.kind;

    this.line = this.racingLine();
    this.speed = this.speedProfile(1);

    this.gates = [];
    const span = def.closed ? this.length : this.finishS - this.startS;
    for (let g = 1; g <= def.gates; g++) this.gates.push(this.wrap(this.startS + (span * g) / def.gates));
  }

  idx(i: number) {
    return this.closed ? mod(i, this.n) : clamp(i, 0, this.n - 1);
  }
  wrap(s: number) {
    return this.closed ? mod(s, this.length) : clamp(s, 0, this.length);
  }

  private bake(def: TrackDef) {
    const src = def.points.map((p) => [...p] as [number, number, number]);
    if (!def.closed) {
      const ext = (a: number[], b: number[], d: number) => {
        const l = Math.hypot(a[0] - b[0], a[2] - b[2]);
        return [a[0] + ((a[0] - b[0]) / l) * d, a[1], a[2] + ((a[2] - b[2]) / l) * d] as [number, number, number];
      };
      src.unshift(ext(src[0], src[1], def.lead));
      src.push(ext(src[src.length - 1], src[src.length - 2], def.tail));
    }
    const N = src.length;
    const at = (i: number) => (def.closed ? src[mod(i, N)] : src[clamp(i, 0, N - 1)]);
    const dense: [number, number, number][] = [];
    const segs = def.closed ? N : N - 1;
    for (let i = 0; i < segs; i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
      const steps = Math.ceil(Math.hypot(p2[0] - p1[0], p2[2] - p1[2]) * 4);
      for (let q = 0; q < steps; q++) {
        const t = q / steps, t2 = t * t, t3 = t2 * t;
        dense.push([0, 1, 2].map((c) => 0.5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t3)) as [number, number, number]);
      }
    }
    if (def.closed) dense.push(dense[0]);
    else dense.push(at(N - 1));
    let total = 0;
    for (let i = 1; i < dense.length; i++) total += Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][2] - dense[i - 1][2]);
    const count = Math.round(total);
    const step = total / count;
    const out: [number, number, number][] = [];
    let acc = 0, want = 0;
    for (let i = 1; i < dense.length && out.length < count + (def.closed ? 0 : 1); i++) {
      const a = dense[i - 1], b = dense[i];
      const l = Math.hypot(b[0] - a[0], b[2] - a[2]);
      while (acc + l >= want && out.length < count) {
        const t = l > 0 ? (want - acc) / l : 0;
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
        want += step;
      }
      acc += l;
    }
    if (!def.closed) out.push(dense[dense.length - 1]);
    if (!def.sway) return out;
    const nz = new Noise2(def.seed), { amp, len } = def.sway;
    const last = out.length - 1;
    return out.map((p, i) => {
      const a = out[Math.max(0, i - 2)], b = out[Math.min(last, i + 2)];
      const l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1;
      const q = nz.at(i / len, 3.7) * amp * smooth(def.lead + 60, def.lead + 130, i) * smooth(last - def.tail - 50, last - def.tail - 130, i);
      return [p[0] - ((b[2] - a[2]) / l) * q, p[1], p[2] + ((b[0] - a[0]) / l) * q] as [number, number, number];
    });
  }

  /** Linear sample of any per-metre array. */
  sample(a: Float32Array, s: number) {
    s = this.wrap(s);
    const i = Math.floor(s), t = s - i;
    return a[this.idx(i)] * (1 - t) + a[this.idx(i + 1)] * t;
  }

  pointAt(s: number, d: number, out: { x: number; z: number }) {
    const x = this.sample(this.x, s), z = this.sample(this.z, s);
    const tx = this.sample(this.tx, s), tz = this.sample(this.tz, s);
    out.x = x - tz * d;
    out.z = z + tx * d;
    return out;
  }
  /** Heading (yaw) where 0 faces -Z, matching the bike. */
  yawAt(s: number) {
    const i = this.idx(Math.floor(this.wrap(s)));
    return Math.atan2(-this.tx[i], -this.tz[i]);
  }

  /** Project (x,z) near sample `hint`; pass -1 for a full search. */
  project(x: number, z: number, hint: number, out: Proj, window = 40): Proj {
    let best = -1, bd = Infinity;
    const test = (i: number) => {
      const dx = x - this.x[i], dz = z - this.z[i];
      const q = dx * dx + dz * dz;
      if (q < bd) {
        bd = q;
        best = i;
      }
    };
    if (hint < 0) {
      for (let i = 0; i < this.n; i += 4) test(i);
      const c = best;
      for (let k = -5; k <= 5; k++) test(this.idx(c + k));
    } else for (let k = -window; k <= window; k++) test(this.idx(hint + k));
    const dx = x - this.x[best], dz = z - this.z[best];
    const along = dx * this.tx[best] + dz * this.tz[best];
    out.i = best;
    out.s = this.wrap(best + along);
    out.d = -dx * this.tz[best] + dz * this.tx[best];
    return out;
  }

  /** Height of the prepared surface at (s, d), including jumps, berms and crown. */
  surface(s: number, d: number) {
    const hw = this.hw, ad = Math.abs(d);
    let h = this.sample(this.y, s);
    const r = this.sample(this.relief, s);
    if (r !== 0) h += r * (1 - smooth(hw + 0.4, hw + 4.4, ad));
    const b = this.sample(this.berm, s);
    if (b !== 0) {
      const e = d * Math.sign(b), B = Math.abs(b);
      const e0 = hw * 0.2, e1 = hw + 1.3;
      if (e > e0) h += e < e1 ? B * ((e - e0) / (e1 - e0)) ** 2 : B * (1 - smooth(e1 + 0.9, e1 + 6.5, e));
      h -= B * 0.1 * smooth(hw, 0, Math.abs(e));
    }
    // soft shoulder built from displaced dirt
    h += 0.22 * smooth(hw - 0.6, hw + 0.6, ad) * (1 - smooth(hw + 1.2, hw + 3.4, ad));
    return h;
  }

  /** Pull a string tight inside the corridor: a decent min-curvature line. */
  private racingLine() {
    const n = this.n, lim = this.hw - 1.9;
    let o = new Float32Array(n);
    const step = 6;
    for (let it = 0; it < 420; it++) {
      const next = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const a = this.idx(i - step), b = this.idx(i + step);
        const ax = this.x[a] - this.tz[a] * o[a], az = this.z[a] + this.tx[a] * o[a];
        const bx = this.x[b] - this.tz[b] * o[b], bz = this.z[b] + this.tx[b] * o[b];
        const mx = (ax + bx) / 2 - this.x[i], mz = (az + bz) / 2 - this.z[i];
        const want = -mx * this.tz[i] + mz * this.tx[i];
        next[i] = clamp(o[i] + (want - o[i]) * 0.85, -lim, lim);
      }
      o = next;
    }
    // jumps are taken square: relax toward the middle through the air
    for (let i = 0; i < n; i++) if (this.relief[i] > 0.9) o[i] *= 0.75;
    return smoothArray(o, 5, this.closed);
  }

  /** Corner-limited target speed with braking and drive passes. */
  speedProfile(pace: number, reverse = false, grip = 12.5, brake = 8.5, drive = 5.5, vmax = 27) {
    // ridden backwards, the way out of a corner is the way in
    if (reverse) [brake, drive] = [drive, brake];
    const n = this.n, v = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const a = this.idx(i - 5), b = this.idx(i + 5);
      const p = (j: number) => [this.x[j] - this.tz[j] * this.line[j], this.z[j] + this.tx[j] * this.line[j]];
      const A = p(a), M = p(i), B = p(b);
      const h1 = Math.atan2(M[1] - A[1], M[0] - A[0]), h2 = Math.atan2(B[1] - M[1], B[0] - M[0]);
      const k = Math.abs(wrapPi(h2 - h1)) / 5;
      const bank = Math.abs(this.berm[i]) * 2.2;
      const mu = SURFACE[this.kind[i]].grip;
      v[i] = Math.min(vmax, Math.sqrt((grip * mu + bank) / Math.max(k, 1e-4))) * pace;
    }
    const loops = this.closed ? 2 : 1;
    for (let l = 0; l < loops; l++) {
      for (let i = n - 1; i >= 0; i--) {
        const j = this.closed ? this.idx(i + 1) : Math.min(i + 1, n - 1);
        v[i] = Math.min(v[i], Math.sqrt(v[j] * v[j] + 2 * brake));
      }
      for (let i = 0; i < n; i++) {
        const j = this.closed ? this.idx(i - 1) : Math.max(i - 1, 0);
        v[i] = Math.min(v[i], Math.sqrt(v[j] * v[j] + 2 * drive));
      }
    }
    return v;
  }
}

export interface SurfaceProps {
  grip: number;
  drag: number;
  rough: number;
  roost: number;
}
export const SURFACE: Record<SurfaceKind, SurfaceProps> = {
  PACKED: { grip: 1.0, drag: 0.0, rough: 0.12, roost: 0.75 },
  LOAM: { grip: 0.97, drag: 0.25, rough: 0.2, roost: 1.2 },
  LOOSE: { grip: 0.84, drag: 0.7, rough: 0.35, roost: 1.35 },
  GRAVEL: { grip: 0.82, drag: 0.5, rough: 0.5, roost: 1.0 },
  MUD: { grip: 0.7, drag: 2.1, rough: 0.2, roost: 1.5 },
  SAND: { grip: 0.76, drag: 1.7, rough: 0.25, roost: 1.6 },
  GRASS: { grip: 0.84, drag: 1.0, rough: 0.35, roost: 0.5 },
  ROCK: { grip: 0.96, drag: 0.2, rough: 0.7, roost: 0.2 },
  WATER: { grip: 0.72, drag: 3.6, rough: 0.35, roost: 0.4 },
};
