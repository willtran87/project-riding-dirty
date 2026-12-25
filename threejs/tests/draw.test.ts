import * as THREE from 'three';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { inSlices } from '../src/core/slices';
import { geometry, type Assets, type PropAsset } from '../src/render/assets';
import { patchChunks } from '../src/render/chunks';
import { Batch } from '../src/render/flora';
import { blocksOf, Ground, joinTiles, lodIndices } from '../src/render/ground';
import type { GroundTex } from '../src/render/groundtex';
import { gatePlate, Props, signJobs } from '../src/render/props';
import { seeThrough, shortcut } from '../src/render/seethrough';
import { instMatrix } from '../src/render/flora';
import { joinLod, type Shape } from '../src/render/models';
import { shadowKind } from '../src/render/shadowmats';
import { shadowOf, shapeOf } from '../src/render/shadowshapes';
import { Sky } from '../src/render/sky';
import { Still } from '../src/render/still';
import { SHADOW_LAYER } from '../src/render/sunshadow';
import { CN, FN, TILE } from '../src/world/terrain';
import { world } from './helpers';

/** A model with a light version, as they come out of the files. */
const twoFold = (...both: [THREE.BufferGeometry, THREE.BufferGeometry]) => {
  const [hi, lo] = both.map((g): Shape => ({ at: { position: [g.getAttribute('position').array as Float32Array<ArrayBuffer>, 3], normal: [g.getAttribute('normal').array as Float32Array<ArrayBuffer>, 3] }, idx: g.index!.array as Uint16Array<ArrayBuffer>, box: [], ball: [] }));
  return geometry(joinLod(hi, lo));
};

const box = () => new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial());

describe('things that stay put', () => {
  it('are placed when they are added and left alone after that', () => {
    const scene = new THREE.Scene(), still = new Still(), m = box(), inner = box();
    // as the stage has it: a parent that is worked out anew has its children follow
    scene.matrixAutoUpdate = false;
    m.position.set(3, 0, 0);
    inner.position.y = 2;
    m.add(inner);
    still.add(m);
    scene.add(still);
    scene.updateMatrixWorld();
    expect(new THREE.Vector3().setFromMatrixPosition(inner.matrixWorld).toArray()).toEqual([3, 2, 0]);
    const work = vi.spyOn(inner, 'updateMatrixWorld');
    scene.updateMatrixWorld();
    scene.updateMatrixWorld();
    expect(work).not.toHaveBeenCalled();
    still.position.z = 5;
    still.updateMatrix();
    scene.updateMatrixWorld();
    expect(new THREE.Vector3().setFromMatrixPosition(inner.matrixWorld).toArray()).toEqual([3, 2, 5]);
  });

  it('can be joined by more later on', () => {
    const still = new Still(), late = box();
    still.add(box());
    still.updateMatrixWorld();
    late.position.x = 7;
    still.add(late);
    still.updateMatrixWorld();
    expect(late.matrixWorld.elements[12]).toBe(7);
  });
});

describe('ambient occlusion', () => {
  const glass = (order = 0) => {
    const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ transparent: true }));
    m.renderOrder = order;
    return m;
  };
  it('is only shown what it can see through, and the lights', () => {
    const scene = new THREE.Scene(), g = new THREE.Group(), sorted = new THREE.Group(), a = glass(), b = glass(), hidden = glass(), sun = new THREE.DirectionalLight(), off = new THREE.Group();
    sorted.renderOrder = 4;
    sorted.add(b, box());
    hidden.visible = false;
    off.visible = false;
    off.add(glass());
    g.add(box(), a, hidden, sun);
    scene.add(box(), g, sorted, off);
    expect(seeThrough(scene)).toEqual([a, sun, sorted]);
  });
  it('gets the whole scene back afterwards, even if drawing fails', () => {
    const scene = new THREE.Scene(), a = glass(), all = [box(), a, box()], seen: THREE.Object3D[][] = [];
    scene.add(...all);
    const pass = { scene, configuration: { transparencyAware: false }, renderTransparency() { seen.push(this.scene.children); throw new Error('lost'); } };
    shortcut(pass);
    expect(pass.configuration.transparencyAware).toBe(true);
    expect(() => (pass.renderTransparency as (r: unknown) => void)(null)).toThrow('lost');
    expect(seen).toEqual([[a]]);
    expect(scene.children).toEqual(all);
  });
});

describe('ground tiles', () => {
  const tris = (ix: ArrayLike<number>) => Array.from({ length: ix.length / 3 }, (_, t) => `${ix[t * 3]},${ix[t * 3 + 1]},${ix[t * 3 + 2]}`);
  const tile = (x: number, z: number, lift: number) => {
    const n = CN * CN + 4 * (CN - 1), pos = new Float32Array(n * 3), step = TILE / (CN - 1);
    for (let i = 0; i < n; i++) pos.set([(i % CN) * step, lift + i / 64, (Math.floor(i / CN) % CN) * step], i * 3);
    return { x, z, fine: false, pos, nor: new Int8Array(n * 4).fill(lift), aT: new Float32Array(n * 4).fill(lift), aK: new Uint8Array(n * 4).fill(lift), min: [0, lift, 0], max: [TILE, lift + 20, TILE] } as Parameters<typeof joinTiles>[0][number];
  };

  it('have every triangle at every level of detail, whatever order they are drawn in', () => {
    for (const [N, steps] of [[FN, [1, 2, 4, 8]], [CN, [1, 2, 4]]] as [number, number[]][])
      lodIndices(N, steps).forEach((ix, k) => {
        const st = steps[k], side = (N - 1) / st, got = tris(ix.array), want = new Set(got), top = got.filter((t) => t.split(',').every((v) => Number(v) < N * N));
        expect(want.size, 'no triangle twice').toBe(got.length);
        expect(top.length).toBe(side * side * 2);
        for (let b = 0; b < N - 1; b += st)
          for (let a = 0; a < N - 1; a += st) {
            const i = b * N + a, j = i + st, d = i + st * N, l = d + st;
            for (const t of ((a / st + b / st) & 1) === 0 ? [[i, d, j], [j, d, l]] : [[i, d, l], [i, l, j]]) if (!want.has(t.join())) throw new Error(`level ${k} has lost ${t}`);
          }
      });
  });

  it('are where they were when four are joined into one', () => {
    const four = [tile(TILE * 2, TILE * 4, 1), tile(TILE * 3, TILE * 4, 2), tile(TILE * 2, TILE * 5, 3), tile(TILE * 3, TILE * 5, 4)], one = joinTiles(four), n = four[0].pos.length / 3;
    four.forEach((t, i) => {
      for (let k = 0; k < n; k += 7) {
        const o = (i * n + k) * 3;
        expect([one.pos[o] + four[0].x, one.pos[o + 1], one.pos[o + 2] + four[0].z]).toEqual([t.pos[k * 3] + t.x, t.pos[k * 3 + 1], t.pos[k * 3 + 2] + t.z]);
      }
      expect([one.nor[i * n * 4], one.aT[i * n * 4], one.aK[i * n * 4]]).toEqual([i + 1, i + 1, i + 1]);
    });
    expect([one.min, one.max]).toEqual([[0, 1, 0], [TILE * 2, 24, TILE * 2]]);
    // the index of a block is that of a tile, over and over
    const single = lodIndices(CN, [2])[0].array, joined = lodIndices(CN, [2], 4)[0].array;
    expect(joined.length).toBe(single.length * 4);
    for (let i = 0; i < joined.length; i += 11) expect(joined[i]).toBe(single[i % single.length] + Math.floor(i / single.length) * n);
  });

  it('make blocks of at most four, with none left out', () => {
    const all = Array.from({ length: 35 }, (_, i) => tile(((i % 7) - 3) * TILE, (Math.floor(i / 7) - 2) * TILE, 0)), blocks = blocksOf(all);
    expect(blocks.flat().length).toBe(35);
    expect(new Set(blocks.flat()).size).toBe(35);
    expect(Math.max(...blocks.map((b) => b.length))).toBe(4);
    for (const b of blocks) expect(Math.max(...b.map((t) => Math.hypot(t.x - b[0].x, t.z - b[0].z)))).toBeLessThan(TILE * 1.5);
  });

  it('are drawn after what stands on them, so that nothing hidden is coloured in', () => {
    const g = new Ground(world('MESA').terrain, {} as GroundTex);
    g.fill({ tiles: [tile(0, 0, 1)], far: { ...tile(TILE, 0, 1), idx: new Uint16Array(3) } } as unknown as Parameters<Ground['fill']>[0]);
    expect(g.group.children.length).toBe(2);
    // everything else solid is at 0, where three puts it
    for (const m of g.group.children) expect(m.renderOrder).toBeGreaterThan(0);
  });

  it('go to the graphics card one at a time, nearest first, before they come into view', () => {
    const g = new Ground(world('MESA').terrain, {} as GroundTex), eye = new THREE.Vector3(TILE, 0, TILE), tiles = [0, 4, 8, 12].map((k) => tile(k * TILE, 0, 1));
    g.fill({ tiles, far: null } as unknown as Parameters<Ground['fill']>[0]);
    const order: number[] = [];
    for (let i = 0; i < 6; i++) {
      g.update(eye);
      const now = g.group.children.filter((m) => !m.frustumCulled) as THREE.Mesh[];
      expect(now.length).toBe(i < 4 ? 1 : 0);
      for (const m of now) {
        order.push(m.position.x / TILE);
        (m.onBeforeRender as () => void)();
        // only the one tile of this block is drawn, the buffer has room for four
        expect(m.geometry.drawRange.count).toBe(m.geometry.index!.count / 4);
      }
    }
    expect(order).toEqual([0, 4, 8, 12]);
  });
});

describe('plants', () => {
  it('copied a list at a time are the same as one by one, up to the limit', () => {
    const src = Float32Array.from({ length: 160 }, (_, i) => i), part = [{ geo: new THREE.BufferGeometry(), mat: new THREE.MeshBasicMaterial() }], g = new THREE.Group();
    const a = new Batch(part, 23, false, g), b = new Batch(part, 23, false, g);
    for (const n of [10, 4, 0, 10, 10]) {
      a.addAll(src, n);
      for (let o = 0; o < n; o++) b.add(src, o * 16);
      expect(a.count).toBe(b.count);
    }
    expect(a.count).toBe(23);
    expect(a.mat).toEqual(b.mat);
  });
});

describe('shadows', () => {
  it('have one material for each kind of mesh, so the shader never changes between two of a kind', () => {
    const geo = new THREE.BufferGeometry(), mat = new THREE.MeshBasicMaterial(), many = () => new THREE.InstancedMesh(geo, mat, 2), tinted = () => {
      const m = many();
      m.setColorAt(0, new THREE.Color());
      return m;
    };
    const kinds = [() => new THREE.Mesh(geo, mat), many, tinted, () => new THREE.SkinnedMesh(geo, mat)].map((make) => [shadowKind(make()).customDepthMaterial, shadowKind(make()).customDepthMaterial]);
    for (const [a, b] of kinds) expect(a).toBe(b);
    expect(new Set(kinds.map(([a]) => a)).size).toBe(4);
  });
});

describe('floodlights that add nothing', () => {
  it('are skipped, and no other light is', () => {
    patchChunks();
    const src = THREE.ShaderChunk.lights_fragment_begin, skip = 'if ( directLight.visible ) RE_Direct( directLight,';
    expect(src.split(skip).length).toBe(2);
    expect(src.indexOf(skip)).toBeGreaterThan(src.indexOf('SpotLight spotLight;'));
    expect(src.indexOf(skip)).toBeLessThan(src.indexOf('#pragma unroll_loop_end', src.indexOf('SpotLight spotLight;')));
    // three marks a light that is out of reach or out of its cone
    expect(THREE.ShaderChunk.lights_pars_begin).toMatch(/light\.visible = false/);
  });
});

describe('reflections', () => {
  it('give up their shaders without drawing anything', () => {
    const drawn = vi.fn(), set = vi.fn();
    const gl = {
      render: drawn, setRenderTarget: set, clear: drawn, getRenderTarget: () => null, getActiveCubeFace: () => 0, getActiveMipmapLevel: () => 0, getClearColor: (c: THREE.Color) => c, getClearAlpha: () => 1, setClearColor() {}, clearDepth() {}, xr: { enabled: false }, autoClear: true, toneMapping: THREE.ACESFilmicToneMapping,
      state: { buffers: { depth: { getReversed: () => false } } }, isWebGLRenderer: true, coordinateSystem: THREE.WebGLCoordinateSystem,
    } as unknown as THREE.WebGLRenderer;
    const scene = new THREE.Scene(), sky = new Sky(gl, scene), found = sky.filters();
    expect(drawn).not.toHaveBeenCalled();
    expect(set).not.toHaveBeenCalled();
    expect(gl.toneMapping).toBe(THREE.ACESFilmicToneMapping);
    // the two that blur and the backdrop at least, or three would be compiling them later with the page waiting
    expect(found.filter((m) => (m as THREE.ShaderMaterial).isShaderMaterial).length).toBeGreaterThan(1);
    const first = scene.environment;
    expect(first).toBeTruthy();
    sky.prime();
    expect(drawn).toHaveBeenCalled();
    expect(scene.environment).not.toBe(first);
  });
});

describe('long jobs', () => {
  it('are done in order, with a breath once they have taken long enough', async () => {
    const done: number[] = [], spin = (ms: number) => {
      for (const t = performance.now(); performance.now() - t < ms; );
    };
    let breaths = 0, going = true;
    const count = () => void (going && (breaths++, setImmediate(count)));
    setImmediate(count);
    await inSlices([1, 2, 3, 4].map((n) => () => (spin(6), done.push(n))), 5);
    going = false;
    expect(done).toEqual([1, 2, 3, 4]);
    expect(breaths).toBeGreaterThan(1);
  });
});

describe('shadow shapes', () => {
  /** Triangles by where their corners are, turned to start at the same one so that only the way round counts. */
  const faces = (at: (k: number) => string, n: number) => Array.from({ length: n / 3 }, (_, t) => {
    const c = [0, 1, 2].map((k) => at(t * 3 + k)), s = c.indexOf([...c].sort()[0]);
    return [c[s], c[(s + 1) % 3], c[(s + 2) % 3]].join(' ');
  }).sort();
  const where = (g: THREE.BufferGeometry, M = new THREE.Matrix4(), start = 0) => (k: number) => {
    const i = g.index ? g.index.getX(start + k) : start + k;
    return new THREE.Vector3().fromBufferAttribute(g.getAttribute('position') as THREE.BufferAttribute, i).applyMatrix4(M).toArray().map((x) => (Math.round(x * 1e3) / 1e3 + 0).toFixed(3)).join();
  };

  it('keep every triangle of the light version and share its corners', () => {
    const full = new THREE.SphereGeometry(1, 12, 8), lite = new THREE.BoxGeometry(1, 2, 3), g = twoFold(full, lite), s = shapeOf(g);
    expect(s.pos.length / 3, 'a box has eight corners, whatever its shading').toBe(8);
    expect(shapeOf(g), 'worked out once').toBe(s);
    const as = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(s.pos, 3)).setIndex(new THREE.BufferAttribute(s.idx, 1));
    expect(faces(where(as), s.idx.length)).toEqual(faces(where(lite), 36));
  });

  it('read models without a list of corners', () => {
    const loose = new THREE.BoxGeometry(1, 2, 3).toNonIndexed(), s = shapeOf(loose);
    expect([s.pos.length / 3, s.idx.length]).toEqual([8, 36]);
  });

  it('are put where the props stand, with sheets solid from both sides', () => {
    const a = new THREE.BoxGeometry(1, 2, 3), b = new THREE.PlaneGeometry(2, 1), A = new THREE.Matrix4().makeRotationY(1).setPosition(5, 6, 7), B = new THREE.Matrix4().makeScale(2, 2, 2).setPosition(-3, 0, 1), C = new THREE.Matrix4().makeRotationX(0.5);
    const g = shadowOf([{ shape: shapeOf(a), mats: new Float32Array([...A.elements, ...B.elements]), both: false }, { shape: shapeOf(b), mats: new Float32Array(C.elements), both: true }]);
    const back = (k: number) => where(b, C)(5 - k);
    expect(faces(where(g), g.index!.count)).toEqual([...faces(where(a, A), 36), ...faces(where(a, B), 36), ...faces(where(b, C), 6), ...faces(back, 6)].sort());
    expect(g.boundingSphere!.containsPoint(new THREE.Vector3(5, 6, 7))).toBe(true);
  });
});

describe('props', () => {
  // the drawing tools of a canvas, doing nothing
  const pen: unknown = new Proxy(() => undefined, { get: (_, k) => (k === 'width' ? 10 : k === Symbol.toPrimitive ? () => 0 : pen), apply: () => pen, set: () => true });
  beforeAll(() => void vi.stubGlobal('document', { createElement: () => ({ getContext: () => pen }) }));
  afterAll(() => void vi.unstubAllGlobals());

  const part = (x: number, y: number) => new THREE.BoxGeometry(x, y, 0.1).translate(0, y / 2, 0);
  /** These have a light version as well: a plain box in place of one with more corners. */
  const LIGHT = ['tuffblock', 'banner', 'fan_a', 'van'];
  const PRINTED = ['tuffblock', 'banner', 'flag', 'gate_bar', 'board', 'arrow', 'canopy', 'gantry', 'arch', 'grandstand', 'tower', 'van'];
  const props = new Proxy({} as Record<string, PropAsset>, { get: (o, k: string) => (o[k] ??= { solid: LIGHT.includes(k) ? twoFold(new THREE.BoxGeometry(1, 1, 0.1, 3, 3).translate(0, 0.5, 0), part(1, 1)) : part(1, 1), vinyl: PRINTED.includes(k) ? part(0.6, 0.4) : null, shirt: false, size: new THREE.Vector3(1, 1, 0.1) }) });
  const make = (track: 'QUARRY' | 'PINE') => new Props({ props } as unknown as Assets, world(track).scenery, 1);
  /** Corners of everything on show called `name`, in the world. */
  const corners = (p: Props, name: string) => {
    const out: string[] = [], v = new THREE.Vector3();
    p.group.updateMatrixWorld();
    p.group.traverseVisible((o) => {
      const m = o as THREE.Mesh, a = m.geometry?.getAttribute('position');
      if (m.name === name) for (let i = 0; i < a.count; i++) out.push(v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld).toArray().map((x) => x.toFixed(3).replace('-0.000', '0.000')).join());
    });
    return out.sort();
  };

  const from = (at: number[], to: number[]) => {
    const c = new THREE.PerspectiveCamera(62, 16 / 9, 0.12, 9000);
    c.position.fromArray(at);
    c.lookAt(to[0], to[1], to[2]);
    c.updateMatrixWorld();
    return c;
  };
  const instanced = (p: Props) => (p.group.children as THREE.InstancedMesh[]).filter((m) => m.isInstancedMesh);
  /** What is on its way to the screen. */
  const up = (p: Props) => instanced(p).filter((m) => m.visible);
  /** The light version is the second half of a model's corners, and is picked just before it is drawn. */
  const isLight = (m: THREE.InstancedMesh) => {
    if (!m.geometry.userData.lod) return false;
    (m.onBeforeRender as () => void)();
    return m.geometry.drawRange.start > 0;
  };
  const spot = (e: ArrayLike<number>, o = 0) => [12, 13, 14].map((k) => Math.fround(e[o + k]).toFixed(2)).join();
  /** Two places on the track, 40 m apart: where the camera is, and what it looks at. */
  const VIEWS = (track: 'QUARRY' | 'PINE') => [0, 0.21, 0.4, 0.63, 0.8].map((f) => {
    const { course: c, terrain: T } = world(track), p = [0, 40].map((d) => { const q = c.pointAt(f * c.length + d, 0, { x: 0, z: 0 }); return [q.x, T.height(q.x, q.z) + 2.5, q.z]; });
    return from(p[0], p[1]);
  });

  it('are all there, whichever way they are split up', () => {
    const p = make('QUARRY'), want = new Map<string, number>(), got = new Map<string, number>(), sc = world('QUARRY').scenery;
    // signs for riders going the other way are down
    for (const i of [...sc.props, ...sc.fans]) if (i.k !== 'arrow' || i.v < 2) want.set(i.k, (want.get(i.k) ?? 0) + (props[i.k].vinyl ? 2 : 1));
    p.update(from([0, 4000, 0.1], [0, 0, 0]));
    for (const m of up(p)) got.set(m.name, (got.get(m.name) ?? 0) + m.count);
    expect(Object.fromEntries(got)).toEqual(Object.fromEntries(want));
    p.dispose();
  });

  it('have their signs painted before the course goes up', () => {
    const ready = new Set(signJobs({ props } as unknown as Assets, world('PINE').scenery).map((paint) => paint())), p = make('PINE');
    p.group.traverse((o) => {
      const map = ((o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined)?.map;
      if (map) expect(ready.has(map), `sign on ${o.name}`).toBe(true);
    });
    p.dispose();
  });

  it('are one draw for each kind, with everything in view and little besides', () => {
    const p = make('PINE'), sc = world('PINE').scenery, M = new THREE.Matrix4(), ball = new THREE.Sphere(), view = new THREE.Frustum();
    const looks = new Set(instanced(p).map((m) => `${m.name}|${(m.material as THREE.Material).uuid}|${m.geometry.uuid}|${isLight(m)}`));
    expect(looks.size, 'two draws that could have been one').toBe(instanced(p).length);
    let left = 0, all = 0;
    for (const cam of VIEWS('PINE')) {
      p.update(cam);
      view.setFromProjectionMatrix(M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
      const shown = new Map<string, number>();
      for (const m of up(p)) for (let i = 0; i < m.count; i++) {
        const key = `${m.name} ${spot(m.instanceMatrix.array, i * 16)}`;
        shown.set(key, (shown.get(key) ?? 0) + 1);
      }
      for (const i of [...sc.props, ...sc.fans]) {
        if (i.k === 'arrow' && i.v > 1) continue;
        const a = props[i.k], key = `${i.k} ${spot(instMatrix(i, M).elements)}`, n = shown.get(key) ?? 0;
        a.solid!.computeBoundingSphere();
        all++;
        if (!n) left++;
        if (view.intersectsSphere(ball.copy(a.solid!.boundingSphere!).applyMatrix4(M))) expect(n, key).toBeGreaterThanOrEqual(a.vinyl ? 2 : 1);
      }
    }
    expect(left / all, 'what is behind the camera is left out').toBeGreaterThan(0.4);
    p.dispose();
  });

  it('are drawn in full near the camera and as their light version away from it', () => {
    const p = make('PINE'), eye = new THREE.Vector3(), seen = [0, 0], near = world('PINE').scenery.props.filter((i) => LIGHT.includes(i.k)).filter((_, n) => n % 9 === 0);
    for (const i of near) {
      const cam = from([i.x + 8, i.y + 2, i.z], [i.x, i.y, i.z]);
      p.update(cam);
      for (const m of up(p)) {
        if (!m.geometry.userData.lod) continue;
        const light = isLight(m), r = m.geometry.boundingSphere!.radius, full = 17 + 5 * r;
        for (let i = 0; i < m.count; i++) {
          const d = eye.fromArray(m.instanceMatrix.array, i * 16 + 12).distanceTo(cam.position);
          seen[light ? 1 : 0]++;
          // a square changes over in one go, once the nearest part of it is far enough away
          if (light) expect(d, m.name).toBeGreaterThan(full * 0.9);
          else expect(d, m.name).toBeLessThan(full + 160 + 4 * r);
        }
      }
    }
    expect(seen, 'both kinds were looked at').toEqual([expect.toSatisfy((n: number) => n > 10), expect.toSatisfy((n: number) => n > 10)]);
    p.dispose();
  });

  it('are only sent to the graphics card again when something comes or goes', () => {
    const p = make('PINE'), [a, b] = VIEWS('PINE'), sent = () => instanced(p).reduce((n, m) => n + m.instanceMatrix.version + (m.instanceColor?.version ?? 0), 0);
    p.update(a);
    const first = sent();
    p.update(a);
    expect(sent()).toBe(first);
    p.update(b);
    expect(sent()).toBeGreaterThan(first);
    for (const m of up(p)) expect(m.instanceMatrix.updateRanges).toEqual([{ start: 0, count: m.count * 16 }]);
    p.dispose();
  });

  it('turn their corner signs, and the shadows of those, to face the riders', () => {
    const p = make('PINE'), sc = world('PINE').scenery, over = from([0, 4000, 0.1], [0, 0, 0]), M = new THREE.Matrix4();
    const signs = () => {
      p.update(over);
      return new Set(up(p).filter((m) => m.name === 'arrow').flatMap((m) => Array.from({ length: m.count }, (_, i) => spot(m.instanceMatrix.array, i * 16))));
    }, want = (back: boolean) => new Set(sc.props.filter((i) => i.k === 'arrow' && i.v > 1 === back).map((i) => spot(instMatrix(i, M).elements)));
    const cast = p.group.children.filter((o) => o.name === 'shadows'), casting = () => cast.filter((o) => o.visible);
    expect(want(true).size * want(false).size).toBeGreaterThan(0);
    p.setWay(false);
    expect(signs()).toEqual(want(false));
    const front = casting();
    p.setWay(true);
    expect(signs()).toEqual(want(true));
    const back = casting();
    expect([front.length, back.length]).toEqual([cast.length - 1, cast.length - 1]);
    expect(front).not.toEqual(back);
    p.dispose();
  });

  it('throw the shadows of their light versions, in a few pieces nobody sees', () => {
    const p = make('PINE'), sc = world('PINE').scenery, cast = p.group.children.filter((o) => o.name === 'shadows') as THREE.Mesh[], M = new THREE.Matrix4();
    let want = 0, got = 0;
    for (const i of [...sc.props, ...sc.fans]) {
      if (['stake', 'gate_base'].includes(i.k)) continue;
      const { solid, vinyl } = props[i.k];
      if (i.k !== 'banner') want += (solid!.userData.lod?.[1] ?? solid!.index!.count) / 3;
      // a sheet stops light from both sides
      if (vinyl) want += (vinyl.index!.count / 3) * 2;
    }
    const top = new THREE.Box3(), box = new THREE.Box3();
    for (const m of cast) {
      got += m.geometry.index!.count / 3;
      expect(m.castShadow).toBe(true);
      expect(m.layers.mask).toBe(1 << SHADOW_LAYER);
      top.union(m.geometry.boundingBox ?? (m.geometry.computeBoundingBox(), m.geometry.boundingBox!));
    }
    expect(got).toBe(want);
    expect(cast.length).toBeLessThan(40);
    for (const i of sc.props) if (i.k === 'van' || i.k === 'tower') expect(top.containsBox(box.setFromBufferAttribute(props[i.k].solid!.getAttribute('position') as THREE.BufferAttribute).applyMatrix4(instMatrix(i, M)).expandByScalar(-0.01))).toBe(true);
    // the ones on show throw none themselves, or there would be two
    expect(instanced(p).some((m) => m.castShadow)).toBe(false);
    p.dispose();
  });

  it('clear up after themselves', () => {
    const p = make('QUARRY'), gone = new Set<unknown>(), own = new Set<unknown>();
    for (const o of p.group.children as THREE.Mesh[]) {
      const it = (o as THREE.InstancedMesh).isInstancedMesh ? o : o.name === 'shadows' ? o.geometry : null;
      if (!it) continue;
      own.add(it);
      (it as THREE.EventDispatcher<{ dispose: object }>).addEventListener('dispose', () => gone.add(it));
    }
    p.dispose();
    expect(own.size).toBeGreaterThan(20);
    expect(gone).toEqual(own);
  });

  it('include a start gate that is one mesh while it stands, exactly where its bars are', () => {
    const p = make('PINE'), shown = () => {
      let n = 0;
      p.group.traverseVisible((o) => void (n += o.name === 'gate_bar' ? 1 : 0));
      return n;
    };
    expect(shown()).toBe(2);
    const whole = corners(p, 'gate_bar');
    p.setGate(1e-9);
    expect(shown()).toBe(24);
    expect(corners(p, 'gate_bar')).toEqual(whole);
    // half way down every bar has turned about its own foot
    p.setGate(0.5);
    const bars = (p as unknown as { gateBars: THREE.Group[] }).gateBars;
    for (const b of bars) {
      const q = new THREE.Quaternion();
      b.matrixWorld.decompose(new THREE.Vector3(), q, new THREE.Vector3());
      expect(new THREE.Euler().setFromQuaternion(q, 'YXZ').x).toBeCloseTo(-0.75, 5);
    }
    expect(new Set(bars.map((b) => b.position.y.toFixed(3))).size, 'the ground under the gate is not level').toBeGreaterThan(1);
    p.setGate(1);
    expect(shown()).toBe(0);
    p.setGate(0);
    expect(corners(p, 'gate_bar')).toEqual(whole);
    p.dispose();
  });

  it('have the right number on every gate', () => {
    const flat = new THREE.PlaneGeometry(), first = gatePlate(flat, 0).getAttribute('uv'), sixth = gatePlate(flat, 5).getAttribute('uv'), last = gatePlate(flat, 11).getAttribute('uv');
    const range = (a: THREE.BufferAttribute | THREE.InterleavedBufferAttribute | THREE.GLBufferAttribute, k: 'getX' | 'getY') => [0, 1, 2, 3].map((i) => (a as THREE.BufferAttribute)[k](i)).sort((x, y) => x - y).filter((_, i) => i % 3 === 0);
    // the picture has four across and three down, the first at the top, and is not turned over on its way to the card
    expect([range(first, 'getX'), range(first, 'getY')].flat()).toEqual([0, 0.25, 0, expect.closeTo(1 / 3, 5)]);
    expect([range(sixth, 'getX'), range(sixth, 'getY')].flat()).toEqual([0.25, 0.5, expect.closeTo(1 / 3, 5), expect.closeTo(2 / 3, 5)]);
    expect([range(last, 'getX'), range(last, 'getY')].flat()).toEqual([0.75, 1, expect.closeTo(2 / 3, 5), 1]);
    expect(flat.getAttribute('uv').getX(1), 'the model itself is left alone').toBe(1);
  });
});
