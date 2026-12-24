import * as THREE from 'three';
import { clamp, hashString, Noise2, rng } from '../core/math';
import type { TrackId } from '../data/tracks';
import { Scenery, type Inst } from '../world/scenery';
import { FINE, FN } from '../world/terrain';
import type { Assets } from './assets';
import { GLOBALS } from './chunks';
import type { GroundTex } from './groundtex';

const GRASS_CELL = 12;

/** Leaf cards: alpha-to-coverage, wind, light through the canopy. */
export function foliageMaterial(map: THREE.Texture, sway: number, a2c: boolean, tint: number) {
  const m = new THREE.MeshStandardMaterial({ map, alphaTest: a2c ? 0.22 : 0.42, alphaToCoverage: a2c, side: THREE.DoubleSide, roughness: 0.82, metalness: 0, vertexColors: true, color: tint });
  m.customProgramCacheKey = () => `foliage/${sway}/${a2c}`;
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = GLOBALS.uTime;
    s.uniforms.uWind = GLOBALS.uWind;
    s.uniforms.uWet = GLOBALS.uWet;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime, uWind;').replace('#include <begin_vertex>', wind(sway));
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uWet;')
      // both faces share the authored outward normal
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal; float faceDirection = 1.;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness, .45, uWet);')
      .replace('#include <alphatest_fragment>', a2c ? '{ float w = max(fwidth(diffuseColor.a), 1e-4); diffuseColor.a = clamp((diffuseColor.a - .42) / w + .5, 0., 1.); if (diffuseColor.a < .02) discard; }' : '#include <alphatest_fragment>')
      .replace('#include <lights_fragment_end>', /* glsl */ `#include <lights_fragment_end>
        #if NUM_SUN_LIGHTS > 0
        { float t = pow(max(dot(-geometryViewDir, sunLights[0].direction), 0.), 3.);
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.1, .55) * sunLights[0].color * (t * .22 + .035) * vColor.r; }
        #endif`);
  };
  return m;
}
const wind = (k: number) => /* glsl */ `
  vec3 transformed = vec3(position);
  #ifdef USE_INSTANCING
  {
    vec3 org = instanceMatrix[3].xyz; float ph = org.x * .13 + org.z * .17;
    float gust = .55 + .45 * sin(uTime * .7 + ph * .4) * sin(uTime * .43 + ph * .23);
    float b = max(position.y, 0.) * ${k.toFixed(4)} * uWind * gust;
    transformed.x += b * (sin(uTime * 1.9 + ph) + .35 * sin(uTime * 5.1 + position.x * 2. + ph));
    transformed.z += b * .6 * cos(uTime * 1.6 + ph * 1.3);
    transformed.y += b * .25 * sin(uTime * 4.3 + position.z * 3. + ph);
  }
  #endif`;

/** Baked vertex colour + per-vertex roughness/metal, used by props, trunks and rocks. */
export function solidMaterial(opts: { rock?: GroundTex; rockScale?: number; sway?: number; map?: THREE.Texture; lamp?: THREE.IUniform; crowd?: boolean } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, map: opts.map ?? null });
  // three keys programs on the hook's source text, which is the same for every variant
  m.customProgramCacheKey = () => `solid/${!!opts.rock}/${opts.sway ?? 0}/${!!opts.crowd}`;
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = GLOBALS.uTime;
    s.uniforms.uWind = GLOBALS.uWind;
    s.uniforms.uWet = GLOBALS.uWet;
    s.uniforms.uLamp = opts.lamp ?? { value: 0 };
    if (opts.rock) {
      s.uniforms.uH = { value: opts.rock.height };
      s.uniforms.uNB = { value: opts.rock.nrmB };
      s.uniforms.uRS = { value: opts.rockScale ?? 0.42 };
    }
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aAux; varying vec2 vAux; varying vec3 vWP; varying vec3 vWN2; uniform float uTime, uWind;')
      .replace('#include <begin_vertex>', opts.crowd ? CROWD : opts.sway ? wind(opts.sway) : '#include <begin_vertex>')
      .replace('#include <color_vertex>', `
        #ifdef USE_COLOR
          vColor.rgb = color;
        #endif
        #ifdef USE_INSTANCING_COLOR
          ${opts.rock ? 'vColor.rgb *= instanceColor.rgb;' : 'if (aAux.x > 1.5) vColor.rgb *= instanceColor.rgb;'}
        #endif`)
      .replace('#include <fog_vertex>', `#include <fog_vertex>
        vAux = aAux;
        #ifdef USE_INSTANCING
          vWP = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz; vWN2 = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        #else
          vWP = (modelMatrix * vec4(transformed, 1.)).xyz; vWN2 = normalize(mat3(modelMatrix) * normal);
        #endif`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vAux; varying vec3 vWP; varying vec3 vWN2; uniform float uWet, uLamp, uTime; uniform sampler2D uH, uNB; uniform float uRS;\n' + VNOISE)
      .replace('#include <normal_fragment_maps>', opts.rock ? 'normal = normalize(normal + (viewMatrix * vec4(rkN, 0.)).xyz * 1.1);' : '#include <normal_fragment_maps>')
      .replace('#include <color_fragment>', `#include <color_fragment>
        ${opts.rock ? `vec3 rkN = vec3(0.);
        { vec3 w = pow(abs(vWN2), vec3(4.)); w /= w.x + w.y + w.z; vec3 q = vWP * uRS;
          vec4 h = texture2D(uH, q.zy) * w.x + texture2D(uH, q.xz) * w.y + texture2D(uH, q.xy) * w.z, m = texture2D(uH, q.zy * .19 + .4) * w.x + texture2D(uH, q.xz * .19 + .4) * w.y + texture2D(uH, q.xy * .19 + .4) * w.z;
          vec4 nx = texture2D(uNB, q.zy) * 2. - 1., ny = texture2D(uNB, q.xz) * 2. - 1., nz = texture2D(uNB, q.xy) * 2. - 1.;
          rkN = vec3(0., nx.y, nx.x) * w.x + vec3(ny.x, 0., ny.y) * w.y + vec3(nz.x, nz.y, 0.) * w.z;
          float band = texture2D(uH, vec2(vWP.y * uRS * .33 + m.r * .22, .37)).r;
          diffuseColor.rgb *= mix(.5, 1.35, smoothstep(.15, .75, h.b * .7 + m.g * .4)) * mix(.74, 1.22, smoothstep(.3, .65, band));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.62, .72, .46), smoothstep(.6, .9, vWN2.y) * smoothstep(.42, .6, m.a) * .5);        }` : `diffuseColor.rgb *= .9 + .2 * vn3(vWP * 2.3); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .16, .1) * (.5 + .5 * vColor.g), .16 * smoothstep(.35, .75, vn3(vWP * .9)) * (1. - uWet));`}
        diffuseColor.rgb *= mix(1., .7, uWet);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vAux.x > 1.5 ? vAux.x - 2. : abs(vAux.x), .05, 1.); roughnessFactor = mix(roughnessFactor, roughnessFactor * .45, uWet * max(vWN2.y, .3));')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vAux.y;')
      .replace('#include <emissivemap_fragment>', 'if (vAux.x < -.5) { totalEmissiveRadiance += vec3(1., .93, .78) * uLamp; }');
  };
  return m;
}
const CROWD = /* glsl */ `
  vec3 transformed = vec3(position);
  #ifdef USE_INSTANCING
  {
    vec3 org = instanceMatrix[3].xyz; float ph = fract(sin(dot(org.xz, vec2(12.98, 78.23))) * 43758.5);
    float hype = smoothstep(.35, 1., sin(uTime * .37 + org.x * .05 + org.z * .04) * .5 + .5);
    float hop = abs(sin(uTime * (3.4 + ph * 1.7) + ph * 20.)) * hype * step(.35, ph);
    transformed.y += hop * .2;
    float arm = smoothstep(1.25, 1.7, position.y);
    transformed.x += arm * sin(uTime * (4. + ph * 3.) + ph * 9.) * .09 * (.3 + hype);
    transformed.z += sin(uTime * .8 + ph * 30.) * .02 * position.y;
  }
  #endif`;
const VNOISE = /* glsl */ `
float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3();
export function instMatrix(i: Inst, out: THREE.Matrix4) {
  E.set(i.tilt, i.yaw, i.tilt * 0.7, 'YXZ');
  return out.compose(V.set(i.x, i.y, i.z), Q.setFromEuler(E), S.setScalar(i.s));
}

/** A growable instanced draw that is refilled as the camera moves. */
class Batch {
  readonly meshes: THREE.InstancedMesh[];
  count = 0;
  /** Instances near enough to throw a visible shadow; they come first in the buffer. */
  casters = 0;
  readonly mat: Float32Array;
  constructor(parts: { geo: THREE.BufferGeometry; mat: THREE.Material; depth?: THREE.Material }[], readonly cap: number, shadow: boolean, group: THREE.Group) {
    this.mat = new Float32Array(cap * 16);
    const attr = new THREE.InstancedBufferAttribute(this.mat, 16);
    attr.setUsage(THREE.DynamicDrawUsage);
    this.meshes = parts.map((p) => {
      const m = new THREE.InstancedMesh(p.geo, p.mat, 0);
      m.instanceMatrix = attr;
      m.frustumCulled = false;
      m.castShadow = shadow;
      m.receiveShadow = true;
      m.onBeforeShadow = () => void (m.count = this.casters);
      m.onAfterShadow = () => void (m.count = this.count);
      group.add(m);
      return m;
    });
  }
  add(src: Float32Array, o: number) {
    if (this.count >= this.cap) return;
    this.mat.set(src.subarray(o, o + 16), this.count++ * 16);
  }
  flush() {
    const a = this.meshes[0].instanceMatrix;
    a.clearUpdateRanges();
    a.addUpdateRange(0, this.count * 16);
    a.needsUpdate = true;
    for (const m of this.meshes) {
      m.count = this.count;
      m.visible = this.count > 0;
    }
  }
}

interface Cell {
  cx: number;
  cz: number;
  items: Map<string, Float32Array>;
}

export class Flora {
  readonly group = new THREE.Group();
  private readonly cells: Cell[] = [];
  private readonly shadowFar: number;
  private readonly near = new Map<string, Batch>();
  private readonly far = new Map<string, Batch>();
  private readonly grass = new Map<string, Batch>();
  private readonly grassCells = new Map<string, Map<string, Float32Array>>();
  private readonly mats: THREE.Material[] = [];
  private readonly last = new THREE.Vector3(1e9, 0, 0);
  private lastYaw = 0;
  private readonly nz: Noise2;
  range = 420;
  detail = 1;

  constructor(assets: Assets, private readonly scenery: Scenery, tex: GroundTex, q: { a2c: boolean; range: number; grass: number; shadowFar: number }) {
    const id = scenery.course.def.id;
    this.range = q.range;
    this.shadowFar = q.shadowFar;
    this.detail = q.grass;
    this.nz = new Noise2(scenery.course.def.seed + 11);
    const tint: Record<TrackId, number> = { QUARRY: 0xd0cdb8, PINE: 0xf2e9c4, MESA: 0xe2dcc0 };
    const leaf = foliageMaterial(assets.foliage, 0.011, q.a2c, tint[id]);
    const small = foliageMaterial(assets.foliage, 0.16, q.a2c, id === 'PINE' ? 0x9aa070 : 0xe9dfb6);
    const bark = solidMaterial({ sway: 0.011 }), rock = solidMaterial({ rock: tex });
    const rockTint: Record<TrackId, number> = { QUARRY: 0xa89a86, PINE: 0x8f948c, MESA: 0xb8714c };
    rock.color.set(rockTint[id]).multiplyScalar(2.3);
    this.mats.push(leaf, small, bark, rock);
    const count = new Map<string, number>();
    for (const [key, list] of scenery.plants) {
      const ix = Math.floor(key / 4096) - 2048, iz = (key % 4096) - 2048;
      const by = new Map<string, Inst[]>();
      for (const i of list) (by.get(i.k) ?? by.set(i.k, []).get(i.k)!).push(i);
      const items = new Map<string, Float32Array>();
      for (const [k, l] of by) {
        const a = new Float32Array(l.length * 16);
        l.forEach((i, n) => instMatrix(i, M).toArray(a, n * 16));
        items.set(k, a);
        count.set(k, (count.get(k) ?? 0) + l.length);
      }
      this.cells.push({ cx: (ix + 0.5) * Scenery.CELL, cz: (iz + 0.5) * Scenery.CELL, items });
    }
    const parts = (n: string, small_ = false) => {
      const g = assets.nature[n], out: { geo: THREE.BufferGeometry; mat: THREE.Material }[] = [];
      if (g.leaf) out.push({ geo: g.leaf, mat: small_ ? small : leaf });
      if (g.solid) out.push({ geo: g.solid, mat: n.startsWith('rock') ? rock : bark });
      return out;
    };
    for (const [k, n] of count) {
      const low = assets.nature[k + '_lod'];
      const isSmall = k === 'sage' || k === 'fern';
      this.near.set(k, new Batch(parts(k, isSmall), low ? Math.min(n, 420) : n, true, this.group));
      if (low) this.far.set(k, new Batch(parts(k + '_lod'), n, true, this.group));
    }
    for (const k of id === 'PINE' ? ['grass', 'fern2'] : ['drygrass', 'sage2']) this.grass.set(k, new Batch(parts(k.replace('2', ''), true), 16000, false, this.group));
  }

  /** Ground tufts are generated in small cells the first time the camera gets near. */
  private grassCell(i: number, j: number) {
    const key = i + ',' + j;
    let c = this.grassCells.get(key);
    if (c) return c;
    c = new Map();
    const sc = this.scenery, T = sc.terrain, id = sc.course.def.id, hw = sc.course.hw;
    const r = rng(hashString(key) ^ sc.course.def.seed);
    const names = [...this.grass.keys()];
    const lists: number[][] = names.map(() => []);
    const per = id === 'PINE' ? 330 : id === 'QUARRY' ? 70 : 38;
    const inst: Inst = { k: '', v: 0, x: 0, y: 0, z: 0, yaw: 0, s: 1, tilt: 0 }, n = { x: 0, y: 1, z: 0 };
    for (let q = 0; q < per; q++) {
      const x = (i + r.next()) * GRASS_CELL, z = (j + r.next()) * GRASS_CELL, pick = r.next(), sz = r.range(0.55, 1.35), yaw = r.range(0, 6.28);
      const t = T.tileAt(x, z);
      if (!t?.lat) continue;
      const a = clamp(Math.round((x - t.x) / FINE), 0, FN - 1), b = clamp(Math.round((z - t.z) / FINE), 0, FN - 1);
      const d = Math.abs(t.lat[b * FN + a]);
      if (d < hw + 1.5) continue;
      const dens = this.nz.fbm(x / 14, z / 14, 3);
      if (dens < (id === 'PINE' ? -0.42 : -0.02) || (d < hw + 3 && pick > 0.35)) continue;
      T.normal(x, z, n, 0.8);
      if (n.y < 0.8) continue;
      inst.x = x;
      inst.z = z;
      inst.y = T.height(x, z) - 0.02;
      inst.yaw = yaw;
      inst.tilt = (n.x + n.z) * 0.4;
      const second = pick > 0.93;
      inst.s = second ? sz * 0.62 : sz * (id === 'PINE' ? 0.82 : 0.95) * (0.8 + dens * 0.6);
      instMatrix(inst, M);
      const l = lists[second ? 1 : 0];
      for (let e = 0; e < 16; e++) l.push(M.elements[e]);
    }
    names.forEach((k, e) => c!.set(k, new Float32Array(lists[e])));
    this.grassCells.set(key, c);
    if (this.grassCells.size > 900) this.grassCells.delete(this.grassCells.keys().next().value as string);
    return c;
  }

  update(cam: THREE.Camera, force = false) {
    const p = cam.position;
    const yaw = Math.atan2(-cam.matrixWorld.elements[8], -cam.matrixWorld.elements[10]);
    let dy = Math.abs(yaw - this.lastYaw);
    if (dy > Math.PI) dy = Math.PI * 2 - dy;
    if (!force && p.distanceToSquared(this.last) < 9 && dy < 0.1) return;
    this.last.copy(p);
    this.lastYaw = yaw;
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    for (const b of this.near.values()) b.count = 0;
    for (const b of this.far.values()) b.count = 0;
    const R = this.range, N = 42 * this.detail;
    const S = this.shadowFar + Scenery.CELL * 0.75;
    for (const pass of [0, 1]) {
      for (const c of this.cells) {
        const dx = c.cx - p.x, dz = c.cz - p.z, d = Math.hypot(dx, dz);
        if (d > R || (d < S) !== !pass) continue;
        // keep everything close by for shadows; beyond that only what is roughly ahead
        if (d > 62 && dx * fx + dz * fz < d * 0.36 - 24) continue;
        for (const [k, a] of c.items) {
          const nb = this.near.get(k)!, fb = this.far.get(k);
          if (!fb) {
            if (d > (k === 'fern' ? 75 : k === 'sage' ? 190 : 330)) continue;
            for (let o = 0; o < a.length; o += 16) nb.add(a, o);
            continue;
          }
          const lim = k.startsWith('rock') ? N * 0.8 : N;
          for (let o = 0; o < a.length; o += 16) {
            const ex = a[o + 12] - p.x, ez = a[o + 14] - p.z;
            if (ex * ex + ez * ez < lim * lim && nb.count < nb.cap) nb.add(a, o);
            else fb.add(a, o);
          }
        }
      }
      if (!pass) for (const L of [this.near, this.far]) for (const b of L.values()) b.casters = b.count;
    }
    for (const b of this.near.values()) b.flush();
    for (const b of this.far.values()) b.flush();
    if (this.detail <= 0) return;
    for (const b of this.grass.values()) b.count = 0;
    const gr = 58 * Math.min(1.25, this.detail), n = Math.ceil(gr / GRASS_CELL), ci = Math.floor(p.x / GRASS_CELL), cj = Math.floor(p.z / GRASS_CELL);
    for (let i = -n; i <= n; i++)
      for (let j = -n; j <= n; j++) {
        const x = (ci + i + 0.5) * GRASS_CELL - p.x, z = (cj + j + 0.5) * GRASS_CELL - p.z, d = Math.hypot(x, z);
        if (d > gr || (d > 16 && x * fx + z * fz < d * 0.4 - 8)) continue;
        const cell = this.grassCell(ci + i, cj + j);
        // thin out with distance so the edge of the ring never shows
        const keep = clamp(1.35 - (d / gr) * 1.25, 0.08, 1);
        for (const [k, a] of cell) {
          const b = this.grass.get(k)!, m = Math.floor((a.length / 16) * keep);
          for (let o = 0; o < m; o++) b.add(a, o * 16);
        }
      }
    for (const b of this.grass.values()) b.flush();
  }

  dispose() {
    this.mats.forEach((m) => m.dispose());
    for (const s of [this.near, this.far, this.grass]) for (const b of s.values()) for (const m of b.meshes) m.dispose();
  }
}
