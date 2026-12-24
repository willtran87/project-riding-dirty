import { clamp, lerp, Noise2, smooth } from '../core/math';
import type { SurfaceKind } from '../data/tracks';
import { Course, type Proj } from './course';

export const TILE = 64; // metres
export const FINE = 0.5; // metres between fine samples
export const FN = TILE / FINE + 1; // 129
const S8 = 8; // metres between influence samples
export const CN = 33; // coarse samples per tile edge (2 m)

export interface Tile {
  tx: number;
  tz: number;
  /** World position of the tile's minimum corner. */
  x: number;
  z: number;
  /** 0.5 m heights, only near the course. */
  fine: Float32Array | null;
  /** Signed lateral distance to the course for each fine sample (clamped to ±99). */
  lat: Float32Array | null;
  /** Course chainage for each fine sample. */
  chain: Float32Array | null;
  coarse: Float32Array;
}

/** Height `r` cut into benches of `step` metres: level ground, then a face, steepest at its top edge, over the last `face` of each step. */
const benches = (r: number, step: number, face: number) => {
  const q = r / step + 0.4, i = Math.floor(q), f = q - i;
  return (i + 0.06 * Math.min(1, f / (1 - face)) + 0.94 * Math.max(0, (f - 1 + face) / face) ** 1.35) * step;
};

/** Ground carved from biome relief plus the course. Physics and rendering read the same samples. */
export class Terrain {
  readonly tiles = new Map<number, Tile>();
  readonly x0: number;
  readonly z0: number;
  readonly nx: number;
  readonly nz: number;
  readonly minY: number;
  readonly avgY: number;
  private readonly noise: Noise2;
  private readonly noise2: Noise2;
  private readonly grid: (Tile | undefined)[] = [];
  private readonly infl: Float64Array;
  // coarse influence lattice (8 m) for the height the course pulls the land to, filled in as it is needed
  private readonly gx: number;
  private readonly gz: number;
  private readonly gw: number;
  private readonly gh: number;
  private readonly gH: Float32Array;
  /** Distance to the course, -1 where not worked out yet. */
  private readonly gD: Float32Array;

  /** `tiles` that were already built elsewhere, if any. */
  constructor(readonly course: Course, tiles: Tile[] = []) {
    const c = course, m = c.def.margin;
    this.noise = new Noise2(c.def.seed);
    this.noise2 = new Noise2(c.def.seed + 77);
    let ax = 1e9, az = 1e9, bx = -1e9, bz = -1e9, lo = 1e9, sum = 0;
    for (let i = 0; i < c.n; i++) {
      ax = Math.min(ax, c.x[i]);
      bx = Math.max(bx, c.x[i]);
      az = Math.min(az, c.z[i]);
      bz = Math.max(bz, c.z[i]);
      lo = Math.min(lo, c.y[i]);
      sum += c.y[i];
    }
    this.minY = lo;
    this.avgY = sum / c.n;
    this.x0 = Math.floor((ax - m) / TILE);
    this.z0 = Math.floor((az - m) / TILE);
    this.nx = Math.ceil((bx + m) / TILE) - this.x0;
    this.nz = Math.ceil((bz + m) / TILE) - this.z0;
    this.infl = new Float64Array(Math.ceil(c.n / 6) * 3);
    for (let i = 0, k = 0; i < c.n; i += 6) {
      this.infl[k++] = c.x[i];
      this.infl[k++] = c.y[i];
      this.infl[k++] = c.z[i];
    }
    this.gx = this.x0 * TILE - S8 * 2;
    this.gz = this.z0 * TILE - S8 * 2;
    this.gw = (this.nx * TILE) / S8 + 5;
    this.gh = (this.nz * TILE) / S8 + 5;
    this.gH = new Float32Array(this.gw * this.gh);
    this.gD = new Float32Array(this.gw * this.gh).fill(-1);
    for (const t of tiles) this.addTile(t);
  }

  addTile(t: Tile) {
    this.tiles.set(this.key(t.tx, t.tz), t);
    this.grid[(t.tx - this.x0) * this.nz + t.tz - this.z0] = t;
  }

  private key(tx: number, tz: number) {
    return tx * 4096 + tz;
  }

  private influenceAt(x: number, z: number) {
    let sw = 0, sh = 0, d2 = 1e12;
    const f = this.infl, cut = this.course.def.id === 'QUARRY';
    for (let i = 0; i < f.length; i += 3) {
      const dx = x - f[i], dz = z - f[i + 2];
      const q = dx * dx + dz * dz;
      if (q < d2) d2 = q;
      // quarry roads stand on their own level, so the land between two of them breaks into a face
      const w = cut ? 1 / (q + 40) ** 4 : 1 / ((q + 60) * Math.sqrt(q + 60));
      sw += w;
      sh += w * f[i + 1];
    }
    return { h: sh / sw, d: Math.sqrt(d2) };
  }

  private influence(k: number) {
    const r = this.influenceAt(this.gx + (k % this.gw) * S8, this.gz + Math.floor(k / this.gw) * S8);
    this.gH[k] = r.h;
    this.gD[k] = r.d;
  }

  /** Natural land without the course cut into it. Defined everywhere (used for the horizon too). */
  land(x: number, z: number): number {
    const u = (x - this.gx) / 8, v = (z - this.gz) / 8;
    let h: number, d: number;
    if (u >= 0 && v >= 0 && u < this.gw - 1 && v < this.gh - 1) {
      const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * this.gw + i, w = this.gw;
      if (this.gD[k] < 0) this.influence(k);
      if (this.gD[k + 1] < 0) this.influence(k + 1);
      if (this.gD[k + w] < 0) this.influence(k + w);
      if (this.gD[k + w + 1] < 0) this.influence(k + w + 1);
      const bl = (g: Float32Array) => lerp(lerp(g[k], g[k + 1], a), lerp(g[k + w], g[k + w + 1], a), b);
      h = bl(this.gH);
      d = bl(this.gD);
    } else {
      const r = this.influenceAt(x, z);
      h = r.h;
      d = r.d;
    }
    const n = this.noise, m = this.noise2;
    const far = smooth(16, 95, d), wide = smooth(60, 420, d);
    switch (this.course.def.id) {
      case 'QUARRY': {
        // worked faces above and below the haul road
        const r = (n.fbm(x / 170, z / 170, 4) * 30 + 9) * smooth(14, 70, d) + wide * (n.fbm(x / 420 + 9, z / 420, 3) * 60 + 6);
        const rough = n.fbm(x / 21, z / 21, 3);
        return h + lerp(r, benches(r + rough * 1.6, 11, 0.11), 0.94 * smooth(15, 34, d)) + rough * 0.7 * smooth(8, 40, d) + m.at(x / 6, z / 6) * 0.16;
      }
      case 'PINE': {
        const r = n.fbm(x / 210, z / 210, 4) * 34 * far + wide * (m.ridge(x / 520, z / 520, 4) * 150 - 42);
        return h + r + n.fbm(x / 26, z / 26, 3) * 1.7 * smooth(7, 34, d) + m.at(x / 5, z / 5) * 0.14;
      }
      default: {
        const dune = Math.pow(Math.abs(n.fbm(x / 120, z / 120, 3)), 0.8) * 9;
        const r = (dune - 1.5) * far + wide * (n.fbm(x / 380, z / 380, 3) * 26 + 5), rough = n.fbm(x / 18, z / 18, 3);
        // red rock ledges break out of the sand in places
        const ledge = smooth(-0.3, -0.05, m.fbm(x / 210, z / 210, 2)) * smooth(20, 44, d);
        return h + lerp(r, benches(r * 2.4 + rough, 4.6, 0.13), ledge) + rough * 0.75 * smooth(8, 40, d) + m.at(x / 5, z / 5) * 0.12;
      }
    }
  }

  /** Build every tile, or one helper's share of them. Yields its progress. */
  *build(me = 0, of = 1): Generator<number> {
    const c = this.course, reach = c.hw + 24;
    const S = 2;
    const total = this.nx * this.nz, seen = [0, 0];
    // which tiles does the corridor touch?
    const near = new Map<number, number[]>();
    for (let i = 0; i < c.n; i++) {
      const a = Math.floor((c.x[i] - reach) / TILE), b = Math.floor((c.x[i] + reach) / TILE);
      const e = Math.floor((c.z[i] - reach) / TILE), f = Math.floor((c.z[i] + reach) / TILE);
      for (let tx = a; tx <= b; tx++)
        for (let tz = e; tz <= f; tz++) {
          const k = this.key(tx, tz);
          let l = near.get(k);
          if (!l) near.set(k, (l = []));
          l.push(i);
        }
    }
    let done = 0;
    for (let j = 0; j < this.nz; j++)
      for (let i = 0; i < this.nx; i++) {
        const tx = this.x0 + i, tz = this.z0 + j, x = tx * TILE, z = tz * TILE;
        const list = near.get(this.key(tx, tz));
        // tiles on the course cost far more than the rest, so each kind is dealt out separately
        if (seen[list ? 1 : 0]++ % of !== me) continue;
        const coarse = new Float32Array(CN * CN);
        for (let b = 0; b < CN; b++) for (let a = 0; a < CN; a++) coarse[b * CN + a] = this.land(x + a * S, z + b * S);
        const tile: Tile = { tx, tz, x, z, fine: null, lat: null, chain: null, coarse };
        if (list) this.carve(tile, list);
        this.addTile(tile);
        if (++done % 6 === 0) yield (done * of) / total;
      }
    yield 1;
  }

  private carve(t: Tile, list: number[]) {
    const c = this.course, N = FN;
    const fine = new Float32Array(N * N), lat = new Float32Array(N * N), chain = new Float32Array(N * N);
    const hw = c.hw, m0 = hw + 3.2, m1 = hw + 19;
    // which course samples could be the closest one for each 8 x 8 block; the rest never need checking
    const B = 8, W = Math.ceil(N / B), R = (B - 1) * FINE * Math.SQRT1_2, close: number[][] = [];
    for (let j = 0; j < W; j++)
      for (let i = 0; i < W; i++) {
        const cx = t.x + (i * B + (B - 1) / 2) * FINE, cz = t.z + (j * B + (B - 1) / 2) * FINE;
        let lo = 1e12;
        for (let k = 0; k < list.length; k += 5) lo = Math.min(lo, (cx - c.x[list[k]]) ** 2 + (cz - c.z[list[k]]) ** 2);
        const reach = (Math.sqrt(lo) + R * 2 + 0.01) ** 2, l: number[] = [];
        for (let k = 0; k < list.length; k += 5) if ((cx - c.x[list[k]]) ** 2 + (cz - c.z[list[k]]) ** 2 <= reach) l.push(k);
        close.push(l);
      }
    for (let b = 0; b < N; b++) {
      const z = t.z + b * FINE;
      const cv = b / 4, cj = Math.min(CN - 2, Math.floor(cv)), fv = cv - cj;
      for (let a = 0; a < N; a++) {
        const x = t.x + a * FINE;
        const cu = a / 4, ci = Math.min(CN - 2, Math.floor(cu)), fu = cu - ci;
        const q = cj * CN + ci;
        const base = lerp(lerp(t.coarse[q], t.coarse[q + 1], fu), lerp(t.coarse[q + CN], t.coarse[q + CN + 1], fu), fv);
        let best = 0, bd = 1e12;
        const cand = close[(b >> 3) * W + (a >> 3)];
        for (let n = 0; n < cand.length; n++) {
          const k = cand[n], i = list[k], dx = x - c.x[i], dz = z - c.z[i], e = dx * dx + dz * dz;
          if (e < bd) {
            bd = e;
            best = k;
          }
        }
        for (let k = Math.max(0, best - 5), e1 = Math.min(list.length - 1, best + 5); k <= e1; k++) {
          const i = list[k], dx = x - c.x[i], dz = z - c.z[i], e = dx * dx + dz * dz;
          if (e < bd) {
            bd = e;
            best = k;
          }
        }
        const i = list[best], dx = x - c.x[i], dz = z - c.z[i];
        const s = i + dx * c.tx[i] + dz * c.tz[i];
        const d = -dx * c.tz[i] + dz * c.tx[i];
        const ad = Math.sqrt(bd);
        const o = b * N + a;
        lat[o] = clamp(ad > 40 ? 99 : d, -99, 99);
        chain[o] = c.wrap(s);
        if (ad >= m1) {
          fine[o] = base;
          continue;
        }
        const sd = ad * (d < 0 ? -1 : 1);
        fine[o] = lerp(c.surface(s, sd), base, smooth(m0, m1, ad));
      }
    }
    // soften only the blend zone, where two legs can disagree about ownership
    const src = fine.slice();
    for (let b = 1; b < N - 1; b++)
      for (let a = 1; a < N - 1; a++) {
        const o = b * N + a, ad = Math.abs(lat[o]);
        if (ad < hw + 2.4 || ad > 60) continue;
        const w = smooth(hw + 2.4, hw + 6, ad) * 0.7;
        const avg = (src[o - 1] + src[o + 1] + src[o - N] + src[o + N]) * 0.25;
        fine[o] = lerp(src[o], avg, w);
      }
    t.fine = fine;
    t.lat = lat;
    t.chain = chain;
  }

  tileAt(x: number, z: number) {
    const i = Math.floor(x / TILE) - this.x0, j = Math.floor(z / TILE) - this.z0;
    return i < 0 || j < 0 || i >= this.nx || j >= this.nz ? undefined : this.grid[i * this.nz + j];
  }

  height(x: number, z: number): number {
    const t = this.tileAt(x, z);
    if (!t) return this.land(x, z);
    const g = t.fine, N = g ? FN : CN, inv = g ? 2 : 0.5, arr = g ?? t.coarse;
    const u = (x - t.x) * inv, v = (z - t.z) * inv;
    const i = Math.min(N - 2, Math.floor(u)), j = Math.min(N - 2, Math.floor(v));
    const a = u - i, b = v - j, k = j * N + i;
    return (arr[k] * (1 - a) + arr[k + 1] * a) * (1 - b) + (arr[k + N] * (1 - a) + arr[k + N + 1] * a) * b;
  }

  normal(x: number, z: number, out: { x: number; y: number; z: number }, e = 0.45) {
    const dx = this.height(x + e, z) - this.height(x - e, z), dz = this.height(x, z + e) - this.height(x, z - e);
    const l = 1 / Math.hypot(dx, 2 * e, dz);
    out.x = -dx * l;
    out.y = 2 * e * l;
    out.z = -dz * l;
    return out;
  }

  surfaceAt(p: Proj, slope: number): SurfaceKind {
    const ad = Math.abs(p.d), hw = this.course.hw;
    if (ad < hw + 0.3) return this.course.kind[p.i];
    if (ad < hw + 2.6) return 'LOOSE';
    if (slope > 0.55) return 'ROCK';
    return this.course.def.id === 'PINE' ? 'GRASS' : this.course.def.id === 'MESA' ? 'SAND' : 'LOOSE';
  }
}

export const buildTerrain = (c: Course) => {
  const t = new Terrain(c);
  for (const _ of t.build());
  return t;
};
