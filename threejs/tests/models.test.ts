import { readdirSync, readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { rng } from '../src/core/math';
import { geometry, pickLod, Unpacker } from '../src/render/assets';
import { BIKE_PARTS, buffersOf, JOBS, LAYERS, unpackModels, type Shape } from '../src/render/models';
import type { Ask } from '../src/render/models.worker';
import { reorder, vertexCost } from '../src/render/reorder';
import { gunzip, unfilter } from '../src/render/unpack';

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

describe('models as the game draws them', () => {
  const read = (f: string) => {
    const b = readFileSync(`public/models/${f}.bin`);
    return b.buffer.slice(b.byteOffset, b.byteOffset + b.length) as ArrayBuffer;
  };
  const job = (first: string) => JOBS.find((j) => j.files[0] === first)!, make = (first: string) => unpackModels(job(first).make, job(first).files.map(read));
  /** The same file through three's own loader, which has the last word on what is in it. */
  const byThree = async (f: string) => {
    const { scene } = await new GLTFLoader().parseAsync(unfilter(await gunzip(read(f))).buffer, '');
    scene.updateMatrixWorld(true);
    const parts = (o: THREE.Object3D) => {
      const out: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>[] = [];
      o.traverse((x) => (x as THREE.Mesh).isMesh && out.push(x as (typeof out)[number]));
      return out;
    };
    return { scene, parts };
  };
  /** One column of some parts, one after another. */
  const column = (parts: THREE.Mesh[], name: string) => parts.flatMap(({ geometry: g }) => {
    const a = g.getAttribute(name), q = (g.userData.q as Record<string, number[]>)[name], w = a.itemSize;
    return Array.from({ length: a.count * w }, (_, i) => (q ? q[i % w] + a.getComponent(Math.floor(i / w), i % w) * q[w + (i % w)] : a.getComponent(Math.floor(i / w), i % w)));
  });
  const close = (got: ArrayLike<number>, want: number[], what: string) => {
    expect(got.length, what).toBe(want.length);
    let worst = 0;
    for (let i = 0; i < want.length; i++) worst = Math.max(worst, Math.abs(got[i] - want[i]));
    expect(worst, what).toBeLessThan(1e-5);
  };
  const triangles = (parts: THREE.Mesh[]) => {
    let v = 0;
    return parts.flatMap(({ geometry: g }) => {
      const from = v;
      v += g.getAttribute('position').count;
      return Array.from(g.index!.array, (i) => i + from);
    });
  };
  const same = (s: Shape, parts: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>[], what: string) => {
    for (const n of ['position', 'normal', 'uv']) close(s.at[n][0].subarray(0, column(parts, n).length), column(parts, n), `${what} ${n}`);
    expect(Array.from(s.idx!.subarray(0, s.lod?.[0])), `${what} triangles`).toEqual(triangles(parts));
  };

  it('hold what three finds in the files, props and plants', async () => {
    for (const f of ['people', 'props', 'nature']) {
      const m = await make(f), { scene, parts } = await byThree(f);
      const lights = scene.children.filter((o) => o.name.endsWith('_lod') && f !== 'nature').map((o) => o.name);
      expect(Object.keys({ ...m.props, ...m.nature }).sort()).toEqual(scene.children.map((o) => o.name).filter((n) => !lights.includes(n)).sort());
      for (const o of scene.children) {
        if (lights.includes(o.name)) continue;
        const plain = parts(o).filter((p) => !/^(p_vinyl|foliage)/.test(p.material.name)), all = { ...m.props, ...m.nature }[o.name];
        expect(!all.solid, o.name).toBe(!plain.length);
        if (all.solid) {
          same(all.solid, plain, o.name);
          expect(!!all.solid.lod, o.name).toBe(lights.includes(o.name + '_lod'));
          // the light version comes straight after
          if (all.solid.lod) expect(all.solid.lod[1], o.name).toBe(triangles(parts(scene.getObjectByName(o.name + '_lod')!)).length);
        }
        if ('leaf' in all && all.leaf) same(all.leaf, parts(o).filter((p) => p.material.name === 'foliage'), `${o.name} leaves`);
      }
    }
  });

  it('carry the colour and finish of their materials in every corner', async () => {
    const { props } = await make('people'), { scene, parts } = await byThree('people');
    const of = parts(scene.getObjectByName('fan_a')!), { at } = props!.fan_a.solid!;
    let v = 0;
    for (const { geometry: g, material: m } of of) {
      const own = ['p_shirt', 'p_skin', 'p_pants', 'p_hair'].findIndex((n) => m.name.startsWith(n)) + 1, shade = g.getAttribute('color').getX(0);
      // skin, trousers and hair are coloured per person
      expect(Array.from(at.color[0].subarray(v * 3, v * 3 + 3)), m.name).toEqual((own > 1 ? [1, 1, 1] : m.color.toArray()).map((c) => expect.closeTo(c * shade, 5)));
      expect(Array.from(at.aAux[0].subarray(v * 2, v * 2 + 2)), m.name).toEqual([expect.closeTo(own * 2 + Math.min(0.98, m.roughness), 5), expect.closeTo(m.metalness, 5)]);
      expect(LAYERS[at.aSurf[0][v * 2]], m.name).toBe(m.name.split('|')[1] ?? 'none');
      v += g.getAttribute('position').count;
    }
    expect(props!.fan_a.shirt).toBe(true);
  });

  it('print signs so that they read forwards from both sides', async () => {
    const { props } = await make('props'), signs = Object.values(props!).flatMap((p) => (p.vinyl ? [p.vinyl] : []));
    expect(signs.length).toBeGreaterThan(2);
    for (const { at, idx } of signs) {
      expect(idx).toBeNull();
      const uv = at.uv[0];
      for (let o = 0; o < uv.length; o += 6) expect((uv[o + 2] - uv[o]) * (uv[o + 5] - uv[o + 1]) - (uv[o + 3] - uv[o + 1]) * (uv[o + 4] - uv[o])).toBeLessThan(1e-6);
    }
  });

  it('hang the bike and the rider from their joints', async () => {
    const { bike } = await make('bike'), { rider } = await make('rider'), three = [await byThree('bike'), await byThree('rider')];
    for (const o of three[0].scene.children) {
      expect(bike!.rest[o.name as (typeof BIKE_PARTS)[number]].position, o.name).toEqual(o.position.toArray());
      expect(bike!.rest[o.name as (typeof BIKE_PARTS)[number]].quaternion, o.name).toEqual(o.quaternion.toArray());
    }
    let v = 0;
    for (const [i, n] of BIKE_PARTS.entries()) {
      const p = three[0].parts(three[0].scene.getObjectByName(n)!), at = column(p, 'position');
      close(bike!.shape.at.position[0].subarray(v * 3, v * 3 + at.length), at, n);
      expect([bike!.shape.at.skinIndex[0][v * 4], bike!.shape.at.skinWeight[0][v * 4]], n).toEqual([i, 1]);
      v += at.length / 3;
    }
    const body = three[1].parts(three[1].scene) as unknown as THREE.SkinnedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>[], sk = body[0].skeleton;
    same(rider!.shape, body, 'rider');
    close(rider!.shape.at.skinWeight[0].subarray(0, column(body, 'skinWeight').length), column(body, 'skinWeight'), 'weights');
    expect(Array.from(rider!.shape.at.skinIndex[0].subarray(0, 400))).toEqual(column(body, 'skinIndex').slice(0, 400));
    expect(rider!.bones).toEqual(sk.bones.map((b) => ({ name: b.name, at: new THREE.Vector3().setFromMatrixPosition(b.matrixWorld).toArray().map((x) => expect.closeTo(x, 6)) })));
  });

  it('become geometry three can use as it is', async () => {
    const { props } = await make('people'), s = props!.fan_a.solid!, g = geometry(s), again = g.clone();
    again.computeBoundingBox();
    again.computeBoundingSphere();
    expect(g.boundingBox).toEqual(again.boundingBox);
    expect(g.boundingSphere).toEqual(again.boundingSphere);
    expect([g.drawRange.start, g.drawRange.count]).toEqual([0, s.lod![0]]);
    pickLod(g, 1);
    expect([g.drawRange.start, g.drawRange.count]).toEqual(s.lod);
    expect(g.index!.count).toBe(s.lod![0] + s.lod![1]);
    // nothing is copied on the way over, and nothing is sent twice
    const sent = buffersOf(props);
    expect(new Set(sent).size).toBe(sent.length);
    expect(sent).toContain(s.at.position[0].buffer);
  });

  it('are all asked for, each file once', () => {
    expect(JOBS.flatMap((j) => j.files).sort()).toEqual(readdirSync('public/models').map((f) => f.replace('.bin', '')).sort());
  });
});

describe('the helper that unpacks models', () => {
  const file = () => {
    const b = readFileSync('public/models/props.bin');
    return b.buffer.slice(b.byteOffset, b.byteOffset + b.length) as ArrayBuffer;
  };
  /** Stands in for a real worker. */
  const helper = (act: (w: Record<'onmessage' | 'onerror', (e: unknown) => void>, ask: Ask) => void) => {
    const log = { asked: 0, stopped: 0 };
    vi.stubGlobal('Worker', class {
      postMessage(a: Ask) {
        log.asked++;
        queueMicrotask(() => act(this as never, a));
      }
      terminate() {
        log.stopped++;
      }
    });
    return log;
  };
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('gives each asker its own answer, whichever comes first', async () => {
    const held: (() => void)[] = [];
    helper((w, a) => held.push(() => w.onmessage({ data: { id: a.id, made: { props: { [a.make]: {} } } } })));
    const u = new Unpacker(), both = [u.unpack('bike', []), u.unpack('rider', [])];
    await Promise.resolve();
    held.reverse().forEach((f) => f());
    expect(await Promise.all(both)).toEqual([{ props: { bike: {} } }, { props: { rider: {} } }]);
  });

  it('is done without when it cannot start, breaks or stumbles', async () => {
    const quiet = vi.spyOn(console, 'warn').mockImplementation(() => undefined), names = async (u: Unpacker) => Object.keys((await u.unpack('props', [file()])).props!).length;
    vi.stubGlobal('Worker', undefined);
    const want = await names(new Unpacker());
    expect(want).toBeGreaterThan(5);
    const stumbles = helper((w, a) => w.onmessage({ data: { id: a.id, error: 'out of memory' } }));
    expect(await names(new Unpacker())).toBe(want);
    expect(stumbles.asked).toBe(1);
    const breaks = helper((w) => w.onerror({ message: 'no such file' })), u = new Unpacker();
    expect(await names(u)).toBe(want);
    expect(breaks).toEqual({ asked: 1, stopped: 1 });
    // and is not asked again
    expect(await names(u)).toBe(want);
    expect(breaks.asked).toBe(1);
    expect(quiet).toHaveBeenCalledTimes(2);
  });
});
