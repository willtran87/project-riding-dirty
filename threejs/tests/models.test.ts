import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { rng } from '../src/core/math';
import { reorder, vertexCost } from '../src/render/reorder';
import { unfilter } from '../src/render/unpack';

/** Triangles with their corners in the order they are stored: the last one decides which slot of the paint a triangle uses. */
const tris = (ix: ArrayLike<number>) => Array.from({ length: ix.length / 3 }, (_, t) => `${ix[t * 3]},${ix[t * 3 + 1]},${ix[t * 3 + 2]}`);
const grid = (n: number) => {
  const out: number[] = [];
  for (let b = 0; b < n - 1; b++) for (let a = 0; a < n - 1; a++) out.push(b * n + a, (b + 1) * n + a, b * n + a + 1, b * n + a + 1, (b + 1) * n + a, (b + 1) * n + a + 1);
  return out;
};

describe('triangle order', () => {
  it('keeps every triangle, corner for corner, and makes the card work out fewer of them', () => {
    const n = 40, ix = grid(n), r = rng(7), t = Array.from({ length: ix.length / 3 }, (_, i) => i);
    for (let i = t.length - 1; i > 0; i--) {
      const j = Math.floor(r.next() * (i + 1));
      [t[i], t[j]] = [t[j], t[i]];
    }
    const mixed = t.flatMap((i) => ix.slice(i * 3, i * 3 + 3)), better = reorder(mixed, n * n);
    expect(tris(better).sort()).toEqual(tris(mixed).sort());
    expect(vertexCost(mixed, n * n)).toBeGreaterThan(2);
    expect(vertexCost(better, n * n)).toBeLessThan(0.8);
  });

  it('copes with nothing, with loose triangles and with corners nobody uses', () => {
    expect(reorder([], 0)).toEqual([]);
    expect(vertexCost([], 0)).toBe(0);
    expect(tris(reorder([6, 7, 8, 0, 1, 2], 12)).sort()).toEqual(['0,1,2', '6,7,8']);
  });
});

const numbers = (b: Uint8Array, at: number, size: number, count: number) => {
  const dv = new DataView(b.buffer, b.byteOffset);
  return Array.from({ length: count }, (_, i) => (size === 1 ? dv.getUint8(at + i) : size === 2 ? dv.getUint16(at + i * 2, true) : dv.getUint32(at + i * 4, true)));
};

interface Json {
  nodes: { name: string; mesh?: number }[];
  meshes: { primitives: { indices: number; attributes: Record<string, number> }[] }[];
  accessors: { bufferView: number; count: number }[];
  bufferViews: { byteOffset: number; byteLength: number; extras: { f: [number, number] } }[];
}

describe('packed models', () => {
  const DIR = 'public/models/';
  const open = (f: string) => {
    const b = unfilter(new Uint8Array(gunzipSync(readFileSync(DIR + f)))), n = new DataView(b.buffer).getUint32(12, true);
    return { b, json: JSON.parse(new TextDecoder().decode(b.subarray(20, 20 + n))) as Json, start: 28 + n };
  };
  const cost = (f: string) => {
    const { b, json, start } = open(f);
    let work = 0, all = 0;
    for (const p of json.meshes.flatMap((m) => m.primitives)) {
      const a = json.accessors[p.indices], v = json.bufferViews[a.bufferView], ix = numbers(b, start + v.byteOffset, v.extras.f[1], a.count), n = json.accessors[p.attributes.POSITION].count;
      expect(ix.reduce((x, y) => Math.max(x, y), 0), `${f} only uses corners it has`).toBeLessThan(n);
      work += vertexCost(ix, n) * (a.count / 3);
      all += a.count / 3;
    }
    return work / all;
  };

  it('are stored in an order that is quick to draw', () => {
    for (const f of readdirSync(DIR)) cost(f);
    expect(cost('rider.bin')).toBeLessThan(0.85);
    expect(cost('rider_lod.bin')).toBeLessThan(0.85);
    expect(cost('bike_lod.bin')).toBeLessThan(1);
  });

  it('leave out what no course uses', () => {
    const { json } = open('buildings.bin');
    expect(json.nodes.filter((o) => o.name.startsWith('bridge')).every((o) => !json.meshes[o.mesh!].primitives.length)).toBe(true);
  });

  it('unpack to the numbers that were packed, whatever their size', () => {
    const r = rng(3);
    for (const size of [1, 2, 4] as const) for (const w of [1, 3, 4]) {
      const count = 200, top = 2 ** (8 * size), want = Array.from({ length: count * w }, (_, i) => (i < w ? top - 1 : i < 2 * w ? 0 : Math.floor(r.next() * top))), planes: number[] = [];
      for (let c = 0; c < w; c++) {
        const z: number[] = [], sh = 32 - 8 * size;
        for (let k = 0, last = 0; k < count; k++) {
          const x = ((want[k * w + c] - last) << sh) >> sh;
          z.push(((x << 1) ^ (x >> 31)) >>> 0);
          last = want[k * w + c];
        }
        for (let p = 0; p < size; p++) for (const x of z) planes.push((x >>> (8 * p)) & 255);
      }
      let head = JSON.stringify({ bufferViews: [{ byteOffset: 0, byteLength: planes.length, extras: { f: [w, size] } }] });
      head = head.padEnd(Math.ceil(head.length / 4) * 4);
      const glb = new Uint8Array(28 + head.length + planes.length);
      new DataView(glb.buffer).setUint32(12, head.length, true);
      glb.set(new TextEncoder().encode(head), 20);
      glb.set(planes, 28 + head.length);
      const out = unfilter(glb), a = 28 + head.length;
      expect(numbers(out, a, size, count * w), `${w} columns of ${size} bytes`).toEqual(want);
    }
  });
});
