import { clamp, lerp, sat, smooth } from '../core/math';
import type { SurfaceKind } from '../data/tracks';
import type { Scenery } from './scenery';
import { CN, FINE, FN, TILE, type Terrain, type Tile } from './terrain';

/** Vertex data for the ground. No page or renderer needed, so a worker can build it. */
export interface GroundPart {
  pos: Float32Array;
  nor: Int8Array;
  aT: Float32Array;
  aK: Uint8Array;
  min: [number, number, number];
  max: [number, number, number];
}
export interface TileMesh extends GroundPart {
  x: number;
  z: number;
  fine: boolean;
}
export interface GroundMesh {
  tiles: TileMesh[];
  /** Land beyond the playable area. Only the first helper makes it. */
  far: (GroundPart & { idx: Uint16Array }) | null;
}
/** Direction toward the sun. */
export interface Sun {
  x: number;
  y: number;
  z: number;
}

const KIND: Partial<Record<SurfaceKind, [number, number, number, number]>> = {
  MUD: [1, 0, 0, 0], WATER: [1, 0, 0, 0], SAND: [0, 1, 0, 0], LOOSE: [0, 0, 0.75, 0], GRAVEL: [0, 0, 1, 0.25], ROCK: [0, 0, 0.1, 1],
};

/** Tiles with light and shade baked for one sun position, or one helper's share of them. Yields its progress. */
export function* buildGround(T: Terrain, scenery: Scenery, sun: Sun, me = 0, of = 1): Generator<number, GroundMesh> {
  const shade = treeShade(T, scenery, sun), kinds = kindArrays(T), tiles: TileMesh[] = [], seen = [0, 0];
  for (let i = 0; i < T.nx * T.nz; i++) {
    const t = T.tiles.get((T.x0 + Math.floor(i / T.nz)) * 4096 + T.z0 + (i % T.nz))!;
    if (seen[t.fine ? 1 : 0]++ % of !== me) continue;
    tiles.push(tileMesh(T, sun, t, shade, kinds));
    if (tiles.length % 6 === 0) yield (tiles.length * of) / T.tiles.size;
  }
  return { tiles, far: me ? null : farMesh(T) };
}

function kindArrays(T: Terrain) {
  const c = T.course, n = c.n, out = [0, 1, 2, 3].map(() => new Float32Array(n));
  for (let i = 0; i < n; i++)
    for (let q = -5; q <= 5; q++) {
      const k = KIND[c.kind[c.idx(i + q)]];
      if (k) for (let e = 0; e < 4; e++) out[e][i] += k[e] / 11;
    }
  return out;
}

/** Soft tree and prop shadows on a 2 m grid for everything past the shadow map. */
function treeShade(T: Terrain, sc: Scenery, d: Sun) {
  const W = (T.nx * TILE) / 2 + 1, H = (T.nz * TILE) / 2 + 1, a = new Float32Array(W * H).fill(1);
  const x0 = T.x0 * TILE, z0 = T.z0 * TILE;
  const sx = -d.x, sz = -d.z, cot = Math.min(4, Math.hypot(sx, sz) / Math.max(0.08, d.y));
  const l = Math.hypot(sx, sz) || 1, ux = sx / l, uz = sz / l;
  const blob = (x: number, z: number, r: number, len: number, k: number) => {
    const steps = Math.max(1, Math.ceil(len / r));
    for (let s = 0; s <= steps; s++) {
      const f = s / steps, cx = (x + ux * len * f - x0) / 2, cz = (z + uz * len * f - z0) / 2, R = (r * (1 - f * 0.65)) / 2 + 0.7;
      for (let j = Math.floor(cz - R); j <= cz + R; j++)
        for (let i = Math.floor(cx - R); i <= cx + R; i++) {
          if (i < 0 || j < 0 || i >= W || j >= H) continue;
          const d = Math.sqrt((i - cx) ** 2 + (j - cz) ** 2) / R;
          if (d < 1) a[j * W + i] = Math.min(a[j * W + i], 1 - k * (1 - d * d) * (1 - f * 0.3));
        }
    }
  };
  for (const cell of sc.plants.values())
    for (const p of cell) {
      if (p.k.startsWith('pine')) blob(p.x, p.z, 3.3 * p.s, Math.min(26, 13 * p.s * cot), 0.8);
      else if (p.k === 'aspen') blob(p.x + ux * 5 * cot * p.s, p.z + uz * 5 * cot * p.s, 3 * p.s, 5 * p.s * cot, 0.65);
      else if (p.k.startsWith('rock') && p.s > 1) blob(p.x, p.z, 1.2 * p.s, 1.2 * cot * p.s, 0.6);
    }
  return { a, W, H, x0, z0 };
}

/** March toward the sun over the coarse land so hills and quarry benches throw long shadows. */
function sunVisible(T: Terrain, d: Sun, x: number, y: number, z: number) {
  const h = Math.hypot(d.x, d.z);
  if (h < 0.05) return 1;
  const ux = d.x / h, uz = d.z / h, rise = d.y / h;
  let vis = 1, t = 2.5;
  for (let i = 0; i < 15; i++) {
    const gap = y + 0.5 + rise * t - T.height(x + ux * t, z + uz * t);
    vis = Math.min(vis, 0.5 + (gap / (t * 0.09 + 0.6)) * 0.5);
    if (vis <= 0) return 0;
    t *= 1.36;
  }
  return sat(vis);
}

function tileMesh(T: Terrain, sun: Sun, t: Tile, shade: ReturnType<typeof treeShade>, kinds: Float32Array[]): TileMesh {
  const fine = !!t.fine, N = fine ? FN : CN, st = fine ? FINE : 2, src = t.fine ?? t.coarse, c = T.course;
  const P = 4 * (N - 1), V = N * N + P;
  const pos = new Float32Array(V * 3), nor = new Int8Array(V * 4), aT = new Float32Array(V * 4), aK = new Uint8Array(V * 4);
  // sun visibility on a 2 m lattice (4 m far from the action)
  const S = CN, vis = new Float32Array(S * S), q = fine ? 1 : 2;
  for (let b = 0; b < S; b += q) for (let a = 0; a < S; a += q) vis[b * S + a] = sunVisible(T, sun, t.x + a * 2, t.coarse && !fine ? t.coarse[b * S + a] : src[b * 4 * N + a * 4], t.z + b * 2);
  if (q === 2) for (let b = 0; b < S; b++) for (let a = 0; a < S; a++) {
    const a0 = a & ~1, b0 = b & ~1, a1 = Math.min(S - 1, a0 + 2), b1 = Math.min(S - 1, b0 + 2);
    if (a & 1 || b & 1) vis[b * S + a] = (vis[b0 * S + a0] + vis[b0 * S + (a & 1 ? a1 : a0)] + vis[(b & 1 ? b1 : b0) * S + a0] + vis[(b & 1 ? b1 : b0) * S + (a & 1 ? a1 : a0)]) / 4;
  }
  const sx = Math.round((t.x - shade.x0) / 2), sz = Math.round((t.z - shade.z0) / 2);
  const bil = (arr: Float32Array, W: number, u: number, v: number, H: number) => {
    const i = Math.min(W - 2, Math.floor(u)), j = Math.min(H - 2, Math.floor(v)), f = u - i, g = v - j, k = j * W + i;
    return lerp(lerp(arr[k], arr[k + 1], f), lerp(arr[k + W], arr[k + W + 1], f), g);
  };
  const hAt = (a: number, b: number) => (a >= 0 && b >= 0 && a < N && b < N ? src[b * N + a] : T.height(t.x + a * st, t.z + b * st));
  let lo = 1e9, hi = -1e9;
  for (let b = 0; b < N; b++)
    for (let a = 0; a < N; a++) {
      const o = b * N + a, y = src[o];
      lo = Math.min(lo, y);
      hi = Math.max(hi, y);
      pos[o * 3] = a * st;
      pos[o * 3 + 1] = y;
      pos[o * 3 + 2] = b * st;
      const dx = hAt(a - 1, b) - hAt(a + 1, b), dz = hAt(a, b - 1) - hAt(a, b + 1), l = 127 / Math.sqrt(dx * dx + 4 * st * st + dz * dz);
      nor[o * 4] = dx * l;
      nor[o * 4 + 1] = 2 * st * l;
      nor[o * 4 + 2] = dz * l;
      const u = (a * st) / 2, v = (b * st) / 2;
      const lat = t.lat ? clamp(t.lat[o], -60, 60) : 60;
      let line = 60;
      if (t.lat && t.chain && Math.abs(lat) < 14) {
        line = lat - c.sample(c.line, t.chain[o]);
        const s = c.idx(Math.round(t.chain[o])), e = 1 - smooth(c.hw, c.hw + 2.5, Math.abs(lat));
        for (let k = 0; k < 4; k++) aK[o * 4 + k] = kinds[k][s] * e * 255;
      }
      // unsigned, so it does not pass through zero halfway between two legs of the course
      aT[o * 4] = Math.abs(lat);
      aT[o * 4 + 1] = line;
      aT[o * 4 + 2] = bil(vis, S, u, v, S);
      aT[o * 4 + 3] = bil(shade.a, shade.W, u + sx, v + sz, shade.H);
    }
  // skirt: perimeter copy, dropped
  const e = N - 1;
  for (let k = 0; k < P; k++) {
    const s = k < e ? k : k < 2 * e ? (k - e) * N + e : k < 3 * e ? e * N + (e - (k - 2 * e)) : (e - (k - 3 * e)) * N, o = N * N + k;
    pos[o * 3] = pos[s * 3];
    pos[o * 3 + 1] = pos[s * 3 + 1] - 2.2;
    pos[o * 3 + 2] = pos[s * 3 + 2];
    for (let j = 0; j < 4; j++) {
      nor[o * 4 + j] = nor[s * 4 + j];
      aT[o * 4 + j] = aT[s * 4 + j];
      aK[o * 4 + j] = aK[s * 4 + j];
    }
  }
  return { pos, nor, aT, aK, min: [0, lo, 0], max: [TILE, hi, TILE], x: t.x, z: t.z, fine };
}

/** Land out to the horizon on a coarse grid with the playable area cut out. */
function farMesh(T: Terrain): GroundMesh['far'] {
  const S = 64, R = 26;
  const i0 = T.x0 - R, j0 = T.z0 - R, W = T.nx + R * 2 + 1, H = T.nz + R * 2 + 1;
  const V = W * H, pos = new Float32Array(V * 3), aT = new Float32Array(V * 4), aK = new Uint8Array(V * 4);
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const o = j * W + i, x = (i0 + i) * S, z = (j0 + j) * S;
      pos.set([x, T.land(x, z), z], o * 3);
      aT.set([60, 60, 1, 1], o * 4);
    }
  const idx: number[] = [];
  for (let j = 0; j < H - 1; j++)
    for (let i = 0; i < W - 1; i++) {
      if (i >= R && i < R + T.nx && j >= R && j < R + T.nz) continue;
      const a = j * W + i;
      idx.push(a, a + W, a + 1, a + 1, a + W, a + W + 1);
    }
  // smooth normals from the triangles around each vertex
  const sum = new Float32Array(V * 3), nor = new Int8Array(V * 4);
  let lo = 1e9, hi = -1e9;
  for (let i = 0; i < idx.length; i += 3) {
    const [a, b, c] = [idx[i] * 3, idx[i + 1] * 3, idx[i + 2] * 3];
    const ux = pos[c] - pos[b], uy = pos[c + 1] - pos[b + 1], uz = pos[c + 2] - pos[b + 2], vx = pos[a] - pos[b], vy = pos[a + 1] - pos[b + 1], vz = pos[a + 2] - pos[b + 2];
    for (const o of [a, b, c]) {
      sum[o] += uy * vz - uz * vy;
      sum[o + 1] += uz * vx - ux * vz;
      sum[o + 2] += ux * vy - uy * vx;
    }
  }
  for (let i = 0; i < V; i++) {
    const l = 127 / (Math.hypot(sum[i * 3], sum[i * 3 + 1], sum[i * 3 + 2]) || 1);
    for (let k = 0; k < 3; k++) nor[i * 4 + k] = Math.round(sum[i * 3 + k] * l);
    lo = Math.min(lo, pos[i * 3 + 1]);
    hi = Math.max(hi, pos[i * 3 + 1]);
  }
  return { pos, nor, aT, aK, min: [i0 * S, lo, j0 * S], max: [(i0 + W - 1) * S, hi, (j0 + H - 1) * S], idx: new Uint16Array(idx) };
}
