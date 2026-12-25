import * as THREE from 'three';
import type { TrackId } from '../data/tracks';
import type { GroundMesh, GroundPart } from '../world/groundmesh';
import { CN, FN, TILE, type Terrain } from '../world/terrain';
import { GLOBALS } from './chunks';
import type { GroundTex } from './groundtex';
import { Still } from './still';

interface Pal {
  dirt: [number, number, number];
  line: number;
  off: [number, number];
  grass: [number, number];
  rock: [number, number, number];
  sand: number;
  /** How much living ground cover there is off the track. */
  cover: number;
  /** Drill marks down the rock faces. */
  cut: number;
}
const PAL: Record<TrackId, Pal> = {
  QUARRY: { dirt: [0x553a26, 0x85603f, 0xb08a60], line: 0x48311f, off: [0x74644c, 0x9c8a6c], grass: [0x5f6433, 0x8c8447], rock: [0x8a7356, 0xc0a47c, 0xdfcaa4], sand: 0xc9a473, cover: 0.34, cut: 1 },
  PINE: { dirt: [0x35281e, 0x57432f, 0x7f664a], line: 0x2b2018, off: [0x3f3222, 0x5b4a30], grass: [0x2c3d1a, 0x55652c], rock: [0x4f5350, 0x767b75, 0x959a90], sand: 0x8a7453, cover: 0.8, cut: 0 },
  MESA: { dirt: [0x66331d, 0x98522f, 0xc27e52], line: 0x552b18, off: [0xb0714b, 0xd29c74], grass: [0x7f7a3f, 0xa9984f], rock: [0x743a24, 0xa45a38, 0xc4825a], sand: 0xdca169, cover: 0.12, cut: 0 },
};

/** Quads drawn side by side before going down a row. A whole row is too long for the card to remember the one above it. */
const STRIP = 14;
/** Index buffers for every LOD of an N x N grid with a skirt ring, or of several such grids one after another. */
export function lodIndices(N: number, steps: number[], grids = 1) {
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
    for (let from = 0; from < N - 1; from += st * STRIP)
      for (let b = 0; b < N - 1; b += st)
        for (let a = from; a < Math.min(from + st * STRIP, N - 1); a += st) {
          const i = b * N + a, j = i + st, k = i + st * N, l = k + st;
          if (((a / st + b / st) & 1) === 0) out.push(i, k, j, j, k, l);
          else out.push(i, k, l, i, l, j);
        }
    const P = 4 * (N - 1), base = N * N;
    for (let k = 0; k < P; k += st) {
      const n = (k + st) % P, A = ring(k), B = ring(n);
      out.push(A, B, base + k, B, base + n, base + k);
    }
    const all = new Uint16Array(out.length * grids);
    for (let g = 0, o = 0; g < grids; g++) for (const i of out) all[o++] = i + g * (N * N + P);
    return new THREE.BufferAttribute(all, 1);
  });
}

type Tile = GroundMesh['tiles'][number];
/** Tiles along the side of a block. Away from the course they are light enough to be drawn together. */
const BLOCK = 2;

/** Sort tiles into square blocks. */
export function blocksOf(tiles: Tile[]): Tile[][] {
  const out = new Map<string, Tile[]>(), size = TILE * BLOCK;
  for (const t of tiles) {
    const k = `${Math.floor(t.x / size)},${Math.floor(t.z / size)}`;
    (out.get(k) ?? out.set(k, []).get(k)!).push(t);
  }
  return [...out.values()];
}

/** The tiles of a block as one, in the space of the first of them. They are whole metres apart, so no height or edge moves. */
export function joinTiles(list: Tile[]): GroundPart {
  const [a] = list, n = a.pos.length / 3, all = n * list.length;
  const out: GroundPart = { pos: new Float32Array(all * 3), nor: new Int8Array(all * 4), aT: new Float32Array(all * 4), aK: new Uint8Array(all * 4), min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
  list.forEach((t, i) => {
    const d = [t.x - a.x, 0, t.z - a.z];
    out.pos.set(t.pos, i * n * 3);
    for (let k = i * n * 3; k < (i + 1) * n * 3; k += 3) {
      out.pos[k] += d[0];
      out.pos[k + 2] += d[2];
    }
    out.nor.set(t.nor, i * n * 4);
    out.aT.set(t.aT, i * n * 4);
    out.aK.set(t.aK, i * n * 4);
    for (let k = 0; k < 3; k++) {
      out.min[k] = Math.min(out.min[k], t.min[k] + d[k]);
      out.max[k] = Math.max(out.max[k], t.max[k] + d[k]);
    }
  });
  return out;
}

/** Most floodlights any course has. */
const LAMP_MAX = 24;

export function groundMaterial(uniforms: Record<string, THREE.IUniform>) {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0 });
  m.customProgramCacheKey = () => 'ground';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec4 aT; attribute vec4 aK; uniform vec4 uLamps[LAMPS]; uniform vec2 uLampTo[LAMPS]; uniform int uLampN; varying vec3 vLamp; varying vec4 vT; varying vec4 vK; varying vec3 vW; varying vec3 vWN;`.replaceAll('LAMPS', String(LAMP_MAX)))
      .replace('#include <fog_vertex>', `#include <fog_vertex>\nvT = aT; vK = aK; vW = (modelMatrix * vec4(transformed, 1.)).xyz; vWN = normal; vLamp = vec3(0.);
      for (int i = 0; i < LAMPS; i++) {
        if (i >= uLampN) break;
        vec3 l = uLamps[i].xyz - vW; float d = length(l); l /= d;
        vec3 ax = normalize(vec3(uLamps[i].x - uLampTo[i].x, 13.5, uLamps[i].z - uLampTo[i].y));
        float w = max(0., 1. - pow(d / 130., 4.));
        vLamp += uLamps[i].w * pow(d, -.45) * w * w * smoothstep(.267, .981, dot(l, ax)) * max(0., dot(normal, l));
      }
      vLamp = 16. * (1. - exp(-vLamp / 16.)); // a pack of headlights on one bank must not burn it out`.replaceAll('LAMPS', String(LAMP_MAX)));
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\n' + PARS)
      .replace('#include <map_fragment>', BODY)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;')
      .replace('#include <normal_fragment_maps>', 'normal = normalize((viewMatrix * vec4(gN, 0.)).xyz);')
      .replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getSunLightInfo( sunLight, directLight );', 'getSunLightInfo( sunLight, directLight ); directLight.color *= vT.z * mix(1., vT.w, smoothstep(uFar * .8, uFar, vFogDepth));'))
      .replace('#include <aomap_fragment>', 'reflectedLight.directDiffuse += vLamp * vec3(1., .81, .565) * diffuseColor.rgb * RECIPROCAL_PI; reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO;');
  };
  return m;
}

/** The ground is the dearest thing to colour in and something stands in front of much of it. Drawn after everything solid, that part is skipped. */
const LAST = 1;

/** One tile, or a block of them. */
interface Piece {
  mesh: THREE.Mesh;
  fine: boolean;
  /** Middles of its tiles. */
  at: [number, number][];
  lod: number;
  /** Whether the graphics card has it. */
  sent: boolean;
}

export class Ground {
  readonly group = new Still();
  readonly material: THREE.MeshStandardMaterial;
  private readonly tiles: Piece[] = [];
  /** Pieces that have yet to be sent to the graphics card, and the one going now. */
  private waiting: Piece[] = [];
  private going: Piece | null = null;
  private readonly fineIdx = lodIndices(FN, [1, 2, 4, 8]);
  private readonly coarseIdx = lodIndices(CN, [1, 2, 4], BLOCK * BLOCK);
  readonly uniforms: Record<string, THREE.IUniform>;
  lodScale = 1;

  constructor(readonly terrain: Terrain, tex: GroundTex) {
    const p = PAL[terrain.course.def.id];
    const col = (h: number) => ({ value: new THREE.Color(h) });
    this.uniforms = {
      uH: { value: tex.height }, uNA: { value: tex.nrmA }, uNB: { value: tex.nrmB },
      cD0: col(p.dirt[0]), cD1: col(p.dirt[1]), cD2: col(p.dirt[2]), cLine: col(p.line), cO0: col(p.off[0]), cO1: col(p.off[1]),
      cG0: col(p.grass[0]), cG1: col(p.grass[1]), cR0: col(p.rock[0]), cR1: col(p.rock[1]), cR2: col(p.rock[2]), cS: col(p.sand),
      uHw: { value: terrain.course.hw }, uCover: { value: p.cover }, uCut: { value: p.cut }, uWet: GLOBALS.uWet, uTime: GLOBALS.uTime, uFar: { value: 170 },
      uLamps: { value: Array.from({ length: LAMP_MAX }, () => new THREE.Vector4()) }, uLampTo: { value: Array.from({ length: LAMP_MAX }, () => new THREE.Vector2()) }, uLampN: { value: 0 },
    };
    this.material = groundMaterial(this.uniforms);
  }

  /** Lights that are not real lights still light the dirt under them: `share` is how bright each one is here. Nearest first, in case there are too many. */
  setLamps(lamps: { x: number; y: number; z: number; tx: number; tz: number; share: number }[]) {
    const n = (this.uniforms.uLampN.value = Math.min(LAMP_MAX, lamps.length)), at = this.uniforms.uLamps.value as THREE.Vector4[], to = this.uniforms.uLampTo.value as THREE.Vector2[];
    for (let i = 0; i < n; i++) {
      at[i].set(lamps[i].x, lamps[i].y, lamps[i].z, lamps[i].share);
      to[i].set(lamps[i].tx, lamps[i].tz);
    }
  }

  /** Put up the finished tiles. */
  fill(g: GroundMesh) {
    const put = (list: Tile[], part: GroundPart, fine: boolean) => {
      const m = this.mesh(part, (fine ? this.fineIdx : this.coarseIdx)[2]), p: Piece = { mesh: m, fine, at: list.map((t) => [t.x + TILE / 2, t.z + TILE / 2]), lod: 2, sent: false };
      m.position.set(list[0].x, 0, list[0].z);
      m.receiveShadow = true;
      m.onBeforeRender = () => void (p.sent = true);
      this.tiles.push(p);
      this.waiting.push(p);
      this.show(p, 2);
    };
    for (const t of g.tiles) if (t.fine) put([t], t, true);
    for (const b of blocksOf(g.tiles.filter((t) => !t.fine))) put(b, joinTiles(b), false);
    const far = g.far && [this.mesh(g.far, new THREE.BufferAttribute(g.far.idx, 1))];
    this.group.add(...this.tiles.map((p) => p.mesh), ...(far ?? []));
  }
  private show(p: Piece, lod: number) {
    const g = p.mesh.geometry, idx = (p.fine ? this.fineIdx : this.coarseIdx)[lod];
    p.lod = lod;
    g.setIndex(idx);
    // the index buffer has room for a full block, which one at the edge of the map may not be
    if (!p.fine) g.setDrawRange(0, (idx.count / (BLOCK * BLOCK)) * p.at.length);
  }
  private mesh(t: GroundPart, index: THREE.BufferAttribute) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(t.pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(t.nor, 4, true));
    g.setAttribute('aT', new THREE.BufferAttribute(t.aT, 4));
    g.setAttribute('aK', new THREE.BufferAttribute(t.aK, 4, true));
    g.setIndex(index);
    g.boundingBox = new THREE.Box3(new THREE.Vector3(...t.min), new THREE.Vector3(...t.max));
    g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    const m = new THREE.Mesh(g, this.material);
    m.renderOrder = LAST;
    return m;
  }

  update(cam: THREE.Vector3) {
    const k = this.lodScale;
    for (const p of this.tiles) {
      // a block is drawn as finely as the closest of its tiles
      const d = Math.max(0, this.reach(p, cam) - TILE * 0.7);
      const want = p.fine ? (d < 34 * k ? 0 : d < 105 * k ? 1 : d < 260 * k ? 2 : 3) : d < 60 * k ? 0 : d < 260 * k ? 1 : 2;
      if (want !== p.lod) this.show(p, want);
    }
    if (this.waiting.length) this.send(cam);
  }
  private reach(p: Piece, cam: THREE.Vector3) {
    let d = Infinity;
    for (const [x, z] of p.at) d = Math.min(d, Math.hypot(cam.x - x, cam.z - z));
    return d;
  }
  /** A piece is only sent to the graphics card when it is first drawn, and a fine one is half a megabyte. Draw one more each frame, nearest first, so that none is new when it comes into view. */
  private send(cam: THREE.Vector3) {
    if (this.going) this.going.mesh.frustumCulled = true;
    this.waiting = this.waiting.filter((p) => !p.sent);
    this.going = null;
    let best = Infinity;
    for (const p of this.waiting) {
      const d = this.reach(p, cam);
      if (d < best) [best, this.going] = [d, p];
    }
    if (this.going) this.going.mesh.frustumCulled = false;
  }

  dispose() {
    for (const o of this.group.children) (o as THREE.Mesh).geometry.dispose();
    this.material.dispose();
  }
}

const PARS = /* glsl */ `
varying vec4 vT; varying vec4 vK; varying vec3 vW; varying vec3 vWN; varying vec3 vLamp;
uniform sampler2D uH, uNA, uNB;
uniform vec3 cD0, cD1, cD2, cLine, cO0, cO1, cG0, cG1, cR0, cR1, cR2, cS;
uniform float uHw, uCover, uCut, uWet, uTime, uFar;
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
  float ad = vT.x;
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
    if (uCut > 0.) {
      // half-round scars left by the blast holes, on the clean parts of a face
      bool ex = abs(N.x) > abs(N.z);
      float c = fract((ex ? vW.z : vW.x) / 1.9 + hC.b * .3) - .5, k = uCut * smoothstep(.3, .55, steep) * smoothstep(.36, .56, hC.g + (hB.g - .5) * .5) * midK, l = exp(-c * c * 170.) * k;
      rockC *= 1. - .3 * l;
      rockN += (ex ? vec3(0., 0., 1.) : vec3(1., 0., 0.)) * c * l * 9.;
    }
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
    vec3 g = (dFdx(vT.y) * r1 + dFdy(vT.y) * r2) / (abs(det) < 1e-9 ? 1e-9 : det);
    n -= g / max(length(g), 1e-4) * clamp(rutD * .07, -.75, .75);
  }
  n = normalize(n);

  // ---- water on the ground
  float flat_ = smoothstep(.06, .012, steep);
  float damp_ = max(uWet, mud * .75);
  float pud = smoothstep(.5, .36, macro + (hA.g - .45) * .22 + mud * mix(.05, -.1, uWet)) * flat_ * max(smoothstep(.45, 1., uWet) * .95, mud * .85) * (1. - rk) * (track * .7 + .3);
  col *= mix(1., .52, damp_ * (1. - pud * .5));
  col = mix(col, col * mix(.75, .42, uWet), pud);
  gRough = mix(.96, .58, damp_ * (1. - cover * .6)); gRough = mix(gRough, .82, groove * track * .5 * (1. - uWet)); gRough = mix(gRough, .06, pud);
  if (pud > .01) { vec2 rp = (texture2D(uNA, P * .55 + uTime * vec2(.07, .05)).xy + texture2D(uNA, P * .8 - uTime * vec2(.06, -.08)).xy - 1.) * .12 * (.4 + uWet) * nearK; n = normalize(mix(n, vec3(rp.x, 1., rp.y), pud)); }
  gN = n;
  gAO = mix(1., .55 + .6 * hA.g, .65 * midK) * (1. + rutH * .5);
  gAO *= mix(.62, 1., vT.w) * (1. - .5 * pud * (1. - uWet)); // muddy water does not mirror a clear sky
  diffuseColor.rgb = col;
}
`;
