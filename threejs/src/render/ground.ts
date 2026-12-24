import * as THREE from 'three';
import { clamp, lerp, sat, smooth } from '../core/math';
import type { SurfaceKind, TrackId } from '../data/tracks';
import type { Scenery } from '../world/scenery';
import { CN, FINE, FN, TILE, type Terrain, type Tile } from '../world/terrain';
import { GLOBALS } from './chunks';
import type { GroundTex } from './groundtex';

interface Pal {
  dirt: [number, number, number];
  line: number;
  off: [number, number];
  grass: [number, number];
  rock: [number, number, number];
  sand: number;
  /** How much living ground cover there is off the track. */
  cover: number;
}
const PAL: Record<TrackId, Pal> = {
  QUARRY: { dirt: [0x5a412d, 0x8b6748, 0xb8946c], line: 0x4c3524, off: [0x7a634a, 0xa38d6e], grass: [0x5f6433, 0x8c8447], rock: [0x6d6257, 0x9c8f7e, 0xb8a78d], sand: 0xc9a473, cover: 0.34 },
  PINE: { dirt: [0x35281e, 0x57432f, 0x7f664a], line: 0x2b2018, off: [0x3f3222, 0x5b4a30], grass: [0x2c3d1a, 0x55652c], rock: [0x4f5350, 0x767b75, 0x959a90], sand: 0x8a7453, cover: 0.8 },
  MESA: { dirt: [0x6f3a22, 0xa35d38, 0xcb8a5e], line: 0x5c301c, off: [0xa86440, 0xc98d64], grass: [0x7f7a3f, 0xa9984f], rock: [0x7c3d23, 0xb06238, 0xcf8a58], sand: 0xdca169, cover: 0.12 },
};

const KIND: Partial<Record<SurfaceKind, [number, number, number, number]>> = {
  MUD: [1, 0, 0, 0], WATER: [1, 0, 0, 0], SAND: [0, 1, 0, 0], LOOSE: [0, 0, 0.75, 0], GRAVEL: [0, 0, 1, 0.25], ROCK: [0, 0, 0.1, 1],
};

/** Index buffers for every LOD of an N x N grid with a skirt ring. */
function lodIndices(N: number, steps: number[]) {
  const ring = (k: number) => {
    // perimeter vertex order: top, right, bottom, left
    const e = N - 1;
    if (k < e) return k;
    if (k < 2 * e) return (k - e) * N + e;
    if (k < 3 * e) return e * N + (e - (k - 2 * e));
    return (e - (k - 3 * e)) * N;
  };
  return steps.map((st) => {
    const out: number[] = [];
    for (let b = 0; b < N - 1; b += st)
      for (let a = 0; a < N - 1; a += st) {
        const i = b * N + a, j = i + st, k = i + st * N, l = k + st;
        if (((a / st + b / st) & 1) === 0) out.push(i, k, j, j, k, l);
        else out.push(i, k, l, i, l, j);
      }
    const P = 4 * (N - 1), base = N * N;
    for (let k = 0; k < P; k += st) {
      const n = (k + st) % P, A = ring(k), B = ring(n);
      out.push(A, B, base + k, B, base + n, base + k);
    }
    return new THREE.BufferAttribute(new Uint16Array(out), 1);
  });
}

interface TileMesh {
  mesh: THREE.Mesh;
  fine: boolean;
  cx: number;
  cz: number;
  lod: number;
}

export class Ground {
  readonly group = new THREE.Group();
  readonly material: THREE.MeshStandardMaterial;
  private readonly tiles: TileMesh[] = [];
  private readonly fineIdx = lodIndices(FN, [1, 2, 4, 8]);
  private readonly coarseIdx = lodIndices(CN, [1, 2, 4]);
  readonly uniforms: Record<string, THREE.IUniform>;
  lodScale = 1;

  constructor(readonly terrain: Terrain, tex: GroundTex, private readonly sunDir: THREE.Vector3) {
    const p = PAL[terrain.course.def.id];
    const col = (h: number) => ({ value: new THREE.Color(h) });
    this.uniforms = {
      uH: { value: tex.height }, uNA: { value: tex.nrmA }, uNB: { value: tex.nrmB },
      cD0: col(p.dirt[0]), cD1: col(p.dirt[1]), cD2: col(p.dirt[2]), cLine: col(p.line), cO0: col(p.off[0]), cO1: col(p.off[1]),
      cG0: col(p.grass[0]), cG1: col(p.grass[1]), cR0: col(p.rock[0]), cR1: col(p.rock[1]), cR2: col(p.rock[2]), cS: col(p.sand),
      uHw: { value: terrain.course.hw }, uCover: { value: p.cover }, uWet: GLOBALS.uWet, uTime: GLOBALS.uTime, uFar: { value: 170 },
    };
    this.material = this.makeMaterial();
  }

  private makeMaterial() {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.uniforms);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec4 aT; attribute vec4 aK; varying vec4 vT; varying vec4 vK; varying vec3 vW; varying vec3 vWN;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\nvT = aT; vK = aK; vW = (modelMatrix * vec4(transformed, 1.)).xyz; vWN = normal;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\n' + PARS)
        .replace('#include <map_fragment>', BODY)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;')
        .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(gN, 0.)).xyz);')
        .replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getSunLightInfo( sunLight, directLight );', 'getSunLightInfo( sunLight, directLight ); directLight.color *= vT.z * mix(1., vT.w, smoothstep(uFar * .8, uFar, vFogDepth));'))
        .replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO;');
    };
    return m;
  }

  /** Build tile geometry; generator so loading can show progress. */
  *build(scenery: Scenery): Generator<number> {
    const T = this.terrain, all = [...T.tiles.values()];
    const shade = this.treeShade(scenery);
    const kinds = this.kindArrays();
    let i = 0;
    for (const t of all) {
      this.addTile(t, shade, kinds);
      if (++i % 8 === 0) yield i / all.length;
    }
    this.addFar();
    yield 1;
  }

  private kindArrays() {
    const c = this.terrain.course, n = c.n, out = [0, 1, 2, 3].map(() => new Float32Array(n));
    for (let i = 0; i < n; i++)
      for (let q = -5; q <= 5; q++) {
        const k = KIND[c.kind[c.idx(i + q)]];
        if (k) for (let e = 0; e < 4; e++) out[e][i] += k[e] / 11;
      }
    return out;
  }

  /** Soft tree and prop shadows on a 2 m grid for everything past the shadow map. */
  private treeShade(sc: Scenery) {
    const T = this.terrain, W = (T.nx * TILE) / 2 + 1, H = (T.nz * TILE) / 2 + 1, a = new Float32Array(W * H).fill(1);
    const x0 = T.x0 * TILE, z0 = T.z0 * TILE;
    const sx = -this.sunDir.x, sz = -this.sunDir.z, cot = Math.min(4, Math.hypot(sx, sz) / Math.max(0.08, this.sunDir.y));
    const l = Math.hypot(sx, sz) || 1, ux = sx / l, uz = sz / l;
    const blob = (x: number, z: number, r: number, len: number, k: number) => {
      const steps = Math.max(1, Math.ceil(len / r));
      for (let s = 0; s <= steps; s++) {
        const f = s / steps, cx = (x + ux * len * f - x0) / 2, cz = (z + uz * len * f - z0) / 2, R = (r * (1 - f * 0.65)) / 2 + 0.7;
        for (let j = Math.floor(cz - R); j <= cz + R; j++)
          for (let i = Math.floor(cx - R); i <= cx + R; i++) {
            if (i < 0 || j < 0 || i >= W || j >= H) continue;
            const d = Math.hypot(i - cx, j - cz) / R;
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
  private sunVisible(x: number, y: number, z: number) {
    const T = this.terrain, d = this.sunDir;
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

  private addTile(t: Tile, shade: ReturnType<Ground['treeShade']>, kinds: Float32Array[]) {
    const fine = !!t.fine, N = fine ? FN : CN, st = fine ? FINE : 2, src = t.fine ?? t.coarse, T = this.terrain, c = T.course;
    const P = 4 * (N - 1), V = N * N + P;
    const pos = new Float32Array(V * 3), nor = new Int8Array(V * 4), aT = new Float32Array(V * 4), aK = new Uint8Array(V * 4);
    // sun visibility on a 2 m lattice (4 m far from the action)
    const S = CN, vis = new Float32Array(S * S), q = fine ? 1 : 2;
    for (let b = 0; b < S; b += q) for (let a = 0; a < S; a += q) vis[b * S + a] = this.sunVisible(t.x + a * 2, t.coarse && !fine ? t.coarse[b * S + a] : src[b * 4 * N + a * 4], t.z + b * 2);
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
        const dx = hAt(a - 1, b) - hAt(a + 1, b), dz = hAt(a, b - 1) - hAt(a, b + 1), l = 127 / Math.hypot(dx, 2 * st, dz);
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
        aT[o * 4] = lat;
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
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true));
    g.setAttribute('aT', new THREE.BufferAttribute(aT, 4));
    g.setAttribute('aK', new THREE.BufferAttribute(aK, 4, true));
    const lod = 2;
    g.setIndex((fine ? this.fineIdx : this.coarseIdx)[lod]);
    g.boundingBox = new THREE.Box3(new THREE.Vector3(0, lo, 0), new THREE.Vector3(TILE, hi, TILE));
    g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    const mesh = new THREE.Mesh(g, this.material);
    mesh.position.set(t.x, 0, t.z);
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    this.group.add(mesh);
    this.tiles.push({ mesh, fine, cx: t.x + TILE / 2, cz: t.z + TILE / 2, lod });
  }

  /** Land out to the horizon on a coarse grid with the playable area cut out. */
  private addFar() {
    const T = this.terrain, S = 64, R = 26;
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
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aT', new THREE.BufferAttribute(aT, 4));
    g.setAttribute('aK', new THREE.BufferAttribute(aK, 4, true));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, this.material);
    m.receiveShadow = false;
    this.group.add(m);
  }

  update(cam: THREE.Vector3) {
    const k = this.lodScale;
    for (const t of this.tiles) {
      const d = Math.max(0, Math.hypot(cam.x - t.cx, cam.z - t.cz) - TILE * 0.7);
      const want = t.fine ? (d < 34 * k ? 0 : d < 105 * k ? 1 : d < 260 * k ? 2 : 3) : d < 60 * k ? 0 : d < 260 * k ? 1 : 2;
      if (want !== t.lod) {
        t.lod = want;
        t.mesh.geometry.setIndex((t.fine ? this.fineIdx : this.coarseIdx)[want]);
      }
    }
  }

  dispose() {
    for (const o of this.group.children) (o as THREE.Mesh).geometry.dispose();
    this.material.dispose();
  }
}

const PARS = /* glsl */ `
varying vec4 vT; varying vec4 vK; varying vec3 vW; varying vec3 vWN;
uniform sampler2D uH, uNA, uNB;
uniform vec3 cD0, cD1, cD2, cLine, cO0, cO1, cG0, cG1, cR0, cR1, cR2, cS;
uniform float uHw, uCover, uWet, uTime, uFar;
float gRough; vec3 gN; float gAO;
float gs(float x, float w) { x /= w; return exp(-x * x); }
float ruts(float a, float n1, float n2) {
  return -gs(a, .17) * n1 - gs(a - .85, .14) * n2 * .8 - gs(a + .95, .15) * (1. - n1) * .9 - gs(a + 2.2, .16) * n2 * .6 - gs(a - 2.1, .13) * n1 * .6
    + (gs(a - .36, .19) + gs(a + .36, .19)) * n1 * .5 + gs(a - 1.2, .18) * n2 * .35;
}
`;

const BODY = /* glsl */ `
{
  vec3 N = normalize(vWN);
  vec2 P = vW.xz;
  float dist = vFogDepth;
  float nearK = 1. - smoothstep(18., 60., dist), midK = 1. - smoothstep(90., 320., dist);
  vec4 hA = texture2D(uH, P * .37), hB = texture2D(uH, P * .071 + .3), hC = texture2D(uH, P * .0117 + .7);
  vec4 nA = texture2D(uNA, P * .37) * 2. - 1., nA2 = texture2D(uNA, P * 1.13 + .5) * 2. - 1., nA3 = texture2D(uNA, P * .093) * 2. - 1.;
  vec4 nB = texture2D(uNB, P * .41) * 2. - 1.;
  float macro = hC.g * .55 + hB.g * .45;
  float ad = abs(vT.x);
  float edge = (hB.r - .5) * 2.2 + (hA.g - .4) * .9;
  float track = 1. - smoothstep(uHw - .1, uHw + .9, ad + edge * .8);
  float shoulder = (1. - track) * (1. - smoothstep(uHw + 1.9, uHw + 4.6, ad + edge * 1.6));
  float steep = 1. - N.y;

  // ---- prepared dirt: polished line, chewed-up edges
  float ln = vT.y, wob = (hB.r - .5) * 1.5 + (hC.r - .5) * 2.4;
  float groove = gs(ln + wob * .5, 1.35);
  float dry = smoothstep(.25, .75, macro + (hA.g - .45) * .5);
  vec3 dirt = mix(cD0, cD1, smoothstep(.1, .56, hA.g * .6 + hA.r * .3 + hB.g * .15));
  dirt = mix(dirt, cD2, dry * .42 * (1. - groove * .75) + smoothstep(.62, .95, hA.g) * .1);
  dirt = mix(dirt, cLine, groove * (.42 + .25 * hA.r) );
  dirt = mix(dirt, cD2 * 1.04, .28 * smoothstep(2.5, uHw, abs(ln)) * dry);
  float rutH = 0., rutD = 0.;
  if (nearK * track > .01) {
    float a = ln + wob * .7, n1 = smoothstep(.35, .7, hB.g), n2 = smoothstep(.42, .75, hC.g + hB.r * .2);
    rutH = ruts(a, n1, n2) * track * nearK;
    rutD = (ruts(a + .03, n1, n2) - ruts(a - .03, n1, n2)) / .06 * track * nearK;
    dirt *= 1. + rutH * .34;
  }
  // long tyre streaks running with the course
  float stU = ln * .4 + wob * .05, stV = (P.x + P.y * .7) * .016, stK = track * midK * smoothstep(uHw + .5, uHw - 2.5, abs(ln));
  float st0 = texture2D(uH, vec2(stU, stV)).g, st1 = texture2D(uH, vec2(stU + .012, stV)).g;
  dirt *= mix(1., .62 + .78 * st0, stK * (.55 + .45 * groove));
  rutD += (st1 - st0) * 34. * stK * (1. - .6 * groove);
  float mud = vK.x * track, sand = vK.y, loose = max(vK.z, shoulder * .85), rockT = vK.w * track;
  vec3 sandC = cS * (.8 + .3 * hA.r + .14 * hB.g);
  vec3 mudC = mix(cD0 * .5, cD0 * .85, hA.g) * (.8 + .4 * hB.r);
  vec3 gravel = mix(cD0 * .9, mix(cR1, cR2, hA.g), smoothstep(.36, .62, hA.g));
  dirt = mix(dirt, mix(cD1, cD2, hA.g) * (.62 + .6 * hA.g), clamp(loose, 0., 1.) * .7);
  dirt = mix(dirt, gravel, vK.w > .05 ? vK.z * .6 : max(0., vK.z - .8) * 3.);
  dirt = mix(dirt, sandC, sand);
  dirt = mix(dirt, mudC, mud);

  // ---- wild ground
  float cover = smoothstep(.62 - uCover * .5, .82 - uCover * .45, macro + (hA.a - .4) * .35) * (1. - smoothstep(.12, .34, steep));
  vec3 off = mix(cO0, cO1, hA.g * .55 + hB.r * .6) * (.72 + .5 * hA.r);
  vec3 grass = mix(cG0, cG1, hA.a * .65 + hC.r * .45) * (.55 + .75 * hA.a);
  off = mix(off, grass, cover);
  off = mix(off, mix(cD1, cD2, hA.g) * (.7 + .5 * hA.g), shoulder * .9);

  // ---- exposed rock on steep faces, projected from the side
  float rk = smoothstep(.16, .36, steep + (hB.b - .5) * .16) * (1. - track);
  vec3 rockN = vec3(0.);
  vec3 rockC = vec3(0.);
  if (rk + rockT > .01) {
    vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z;
    vec4 rx = texture2D(uH, vW.zy * .17), ry = texture2D(uH, P * .17), rz = texture2D(uH, vW.xy * .17);
    vec4 r = rx * w.x + ry * w.y + rz * w.z;
    vec4 nx = texture2D(uNB, vW.zy * .17) * 2. - 1., ny = texture2D(uNB, P * .17) * 2. - 1., nz = texture2D(uNB, vW.xy * .17) * 2. - 1.;
    rockN = vec3(0., nx.y, nx.x) * w.x + vec3(ny.x, 0., ny.y) * w.y + vec3(nz.x, nz.y, 0.) * w.z;
    float band = texture2D(uH, vec2(vW.y * .05 + hC.r * .15, .37)).r * .6 + texture2D(uH, vec2(vW.y * .21, .11)).r * .4;
    rockC = mix(cR0, cR1, smoothstep(.2, .65, r.b)); rockC = mix(rockC, cR2, smoothstep(.45, .7, band) * .7); rockC *= .62 + .55 * r.b;
  }
  vec3 col = mix(off, dirt, max(track, 0.));
  col = mix(col, rockC, rk);
  float slab = rockT * smoothstep(.42, .6, hB.g * .6 + hC.r * .5 + hA.b * .12);
  col = mix(col, rockC * vec3(1.02, .98, .92) * .82, slab);

  // ---- relief
  float tk = track + shoulder;
  vec2 bump = nA.xy * (.55 * mix(.55, 1.25, loose) * mix(1., .6, groove * track)) * midK + nA2.xy * .34 * nearK + nA3.xy * .3 * (1. - tk * .5) + nA2.zw * .2 * nearK;
  bump = mix(bump, nB.zw * 1.25 * midK + nA3.xy * .35, cover * (1. - track));
  bump *= 1. - mud * .45;
  bump += sand * vec2(cos((P.x * .8 + P.y * .35 + hB.r * 3.) * 9.), .4 * cos((P.x * .8 + P.y * .35 + hB.r * 3.) * 9.)) * .12 * nearK;
  vec3 n = N + vec3(bump.x, 0., bump.y);
  n = mix(n, N + rockN * 1.2, max(rk, slab * .85));
  if (abs(rutD) > .001 && dist < 220.) {
    // tilt across the lane: world-space gradient of the (piecewise linear) lateral coordinate
    vec3 dpx = dFdx(vW), dpy = dFdy(vW), r1 = cross(dpy, N), r2 = cross(N, dpx); float det = dot(dpx, r1);
    vec3 g = (dFdx(vT.x) * r1 + dFdy(vT.x) * r2) / (abs(det) < 1e-9 ? 1e-9 : det);
    n -= g / max(length(g), 1e-4) * clamp(rutD * .07, -.75, .75);
  }
  n = normalize(n);

  // ---- water on the ground
  float flat_ = smoothstep(.06, .012, steep);
  float damp_ = max(uWet, mud * .75);
  float pud = smoothstep(.5, .36, macro + (hA.g - .45) * .22 - mud * .1) * flat_ * max(smoothstep(.45, 1., uWet) * .95, mud * .85) * (1. - rk) * (track * .7 + .3);
  col *= mix(1., .52, damp_ * (1. - pud * .5));
  col = mix(col, col * .42, pud);
  gRough = mix(.96, .58, damp_ * (1. - cover * .6)); gRough = mix(gRough, .82, groove * track * .5 * (1. - uWet)); gRough = mix(gRough, .06, pud);
  if (pud > .01) { vec2 rp = (texture2D(uNA, P * .55 + uTime * vec2(.07, .05)).xy + texture2D(uNA, P * .8 - uTime * vec2(.06, -.08)).xy - 1.) * .12 * (.4 + uWet) * nearK; n = normalize(mix(n, vec3(rp.x, 1., rp.y), pud)); }
  gN = n;
  gAO = mix(1., .55 + .6 * hA.g, .65 * midK) * (1. + rutH * .5);
  gAO *= mix(.62, 1., vT.w);
  diffuseColor.rgb = col;
}
`;
