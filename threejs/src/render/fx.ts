import * as THREE from 'three';
import { Noise2, sat } from '../core/math';
import { GLOBALS } from './chunks';

/** Four soft smoke shapes in one small atlas. */
function cloudAtlas() {
  const S = 256, d = new Uint8Array(S * S * 4), n = new Noise2(99);
  for (let y = 0; y < S; y++)
    for (let x = 0; x < S; x++) {
      const cx = (x % 128) / 64 - 1 + 1 / 128, cy = (y % 128) / 64 - 1 + 1 / 128, r = Math.hypot(cx, cy);
      const k = n.fbm(x / 26, y / 26, 5) * 0.75;
      const a = sat((1 - r) * 1.5 + k * (1.15 - r * 0.4) - 0.18) * sat((1 - r) * 3.2);
      const l = sat(0.62 + n.fbm(x / 20 + 5, y / 20 + 9, 4) * 0.7 - cy * 0.3);
      const o = (y * S + x) * 4;
      d[o] = d[o + 1] = d[o + 2] = l * 255;
      d[o + 3] = a * 255;
    }
  const t = new THREE.DataTexture(d, S, S);
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

const VERT = /* glsl */ `
attribute vec4 aP, aV, aC, aD;
uniform float uTime, uWind; uniform vec3 uRight, uUp;
varying vec2 vUv; varying vec4 vC; varying float vK; varying float vFog; varying float vSeed; varying float vLift;
void main() {
  float age = uTime - aP.w, t = age / aV.w;
  if (t < 0. || t >= 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
  // 0 dust, 1 lumps of soil, 2 scraps of paper
  bool paper = aD.y > 1.5;
  float drag = aD.y < .5 ? 2.2 : paper ? 1.5 : .45;
  vec3 p = aP.xyz + aV.xyz * (1. - exp(-drag * age)) / drag;
  p.y += aD.y < .5 ? aD.w * age : paper ? -aD.w * age * age / (age + .7) : -.5 * aD.w * age * age;
  if (paper) p.xz += vec2(sin(age * 4.3 + aD.z * 40.), cos(age * 3.7 + aD.z * 61.)) * .16 * min(age, 1.) + vec2(.9, .45) * uWind * age * .5;
  if (aD.y < .5) p.xz += vec2(.9, .45) * uWind * age;
  float size = mix(aC.w, aD.x, aD.y < .5 ? sqrt(t) : 0.);
  float rot = aD.z * 6.28 + (aD.y < .5 ? (aD.z - .5) * age * 1.2 : age * 14. * (aD.z - .5));
  vec2 q = position.xy; if (paper) q *= vec2(.6, cos(age * 12. * (.6 + aD.z) + aD.z * 40.)); q = mat2(cos(rot), sin(rot), -sin(rot), cos(rot)) * q;
  vec3 w = p + (uRight * q.x + uUp * q.y) * size;
  // height over the ground it came from, as a share of its own size: hides where the card cuts the dirt
  vLift = (w.y - aP.y + .12) / max(size * .42, .1);
  vec4 mv = viewMatrix * vec4(w, 1.);
  gl_Position = projectionMatrix * mv;
  vUv = (position.xy + .5) * .5 + vec2(floor(fract(aD.z * 7.) * 2.), floor(fract(aD.z * 13.) * 2.)) * .5;
  vSeed = aD.z;
  vFog = -mv.z;
  float a = aD.y < .5 ? smoothstep(0., .07, t) * pow(max(1. - t, 0.), 1.5) * smoothstep(.8, 3.2, -mv.z) : 1.;
  vC = vec4(aC.rgb, a); vK = aD.y;
}`;
const FRAG = /* glsl */ `
uniform sampler2D uTex; uniform vec3 uLit, uAmb, fogColor; uniform float fogDensity, uAlpha;
varying vec2 vUv; varying vec4 vC; varying float vK; varying float vFog; varying float vSeed; varying float vLift;
void main() {
  float f = 1. - exp(-fogDensity * fogDensity * vFog * vFog);
  if (vK > 1.5) {
    gl_FragColor = vec4(mix(vC.rgb * (uAmb + uLit), fogColor, f), 1.);
    return;
  }
  if (vK > .5) {
    // a lump of soil: an uneven outline, lit as if it were round
    vec2 q = (fract(vUv * 2.) - .5) * 2.; float an = atan(q.y, q.x), r = length(q) * (1.18 + .13 * sin(an * 2. + vSeed * 20.) + .09 * sin(an * 5. + vSeed * 47.) + .05 * sin(an * 9. + vSeed * 91.));
    if (r > 1.) discard;
    vec3 c = vC.rgb * (uAmb * .8 + uLit * 1.1 * max(0., dot(vec3(q * r, sqrt(1. - r * r)), vec3(.32, .72, .45))));
    gl_FragColor = vec4(mix(c, fogColor, f), 1.);
    return;
  }
  vec4 s = texture2D(uTex, vUv);
  float a = s.a * vC.a * uAlpha * smoothstep(0., 1., vLift);
  if (a < .004) discard;
  gl_FragColor = vec4(mix(vC.rgb * (uAmb + uLit * s.r * .75), fogColor, f * .8), a * (1. - f));
}`;

class Pool {
  readonly mesh: THREE.Mesh;
  private readonly at: THREE.InstancedBufferAttribute[];
  private next = 0;
  private from = -1;
  private wrote = 0;
  constructor(readonly n: number, mat: THREE.ShaderMaterial, order: number) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    this.at = ['aP', 'aV', 'aC', 'aD'].map((k) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4);
      a.setUsage(THREE.DynamicDrawUsage);
      if (k === 'aP') for (let i = 0; i < n; i++) a.array[i * 4 + 3] = -1e3;
      if (k === 'aV') for (let i = 0; i < n; i++) a.array[i * 4 + 3] = 1;
      g.setAttribute(k, a);
      return a;
    });
    g.instanceCount = n;
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = order;
  }
  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, c: THREE.Color, s0: number, s1: number, kind: number, g: number) {
    const o = this.next * 4, [p, v, q, d] = this.at.map((a) => a.array as Float32Array);
    p[o] = x; p[o + 1] = y; p[o + 2] = z; p[o + 3] = GLOBALS.uTime.value;
    v[o] = vx; v[o + 1] = vy; v[o + 2] = vz; v[o + 3] = life;
    q[o] = c.r; q[o + 1] = c.g; q[o + 2] = c.b; q[o + 3] = s0;
    d[o] = s1; d[o + 1] = kind; d[o + 2] = Math.random(); d[o + 3] = g;
    if (this.from < 0) this.from = this.next;
    this.wrote++;
    this.next = (this.next + 1) % this.n;
  }
  /** Everything in the air is gone. */
  clear() {
    const p = this.at[0].array as Float32Array;
    for (let i = 0; i < this.n; i++) p[i * 4 + 3] = -1e3;
    this.from = 0;
    this.wrote = this.n;
  }
  flush() {
    if (this.from < 0) return;
    for (const a of this.at) {
      a.clearUpdateRanges();
      const end = this.from + this.wrote;
      if (this.wrote >= this.n) a.addUpdateRange(0, this.n * 4);
      else if (end <= this.n) a.addUpdateRange(this.from * 4, this.wrote * 4);
      else {
        a.addUpdateRange(this.from * 4, (this.n - this.from) * 4);
        a.addUpdateRange(0, (end - this.n) * 4);
      }
      a.needsUpdate = true;
    }
    this.from = -1;
    this.wrote = 0;
  }
  dispose() {
    this.mesh.geometry.dispose();
  }
}

/** Tyre tracks: a ring buffer of ground-hugging quads multiplied over the terrain. */
class Marks {
  readonly mesh: THREE.Mesh;
  private readonly pos: THREE.BufferAttribute;
  private readonly data: THREE.BufferAttribute;
  private next = 0;
  private dirty0 = -1;
  private wrote = 0;
  private readonly last = new Map<number, { x: number; y: number; z: number; lx: number; lz: number; u: number; a: number; live: boolean }>();
  constructor(readonly n: number) {
    const g = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(n * 12), 3);
    this.data = new THREE.BufferAttribute(new Float32Array(n * 12), 3);
    this.pos.setUsage(THREE.DynamicDrawUsage);
    this.data.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.pos);
    g.setAttribute('aM', this.data);
    const idx = new Uint32Array(n * 6);
    for (let i = 0; i < n; i++) idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2], i * 6);
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    const m = new THREE.ShaderMaterial({
      uniforms: { fogColor: { value: new THREE.Color() }, fogDensity: { value: 0 } }, fog: false, toneMapped: false,
      vertexShader: 'attribute vec3 aM; varying vec3 vM; varying float vD; void main(){ vM = aM; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = -mv.z; gl_Position = projectionMatrix * mv; }',
      fragmentShader: `varying vec3 vM; varying float vD; void main(){
        float e = smoothstep(1., .55, abs(vM.x)); float fade = 1. - smoothstep(35., 90., vD);
        float knob = mix(1., .45 + .55 * smoothstep(-.1, .35, sin(vM.y * 34. + sign(vM.x) * step(.33, abs(vM.x)) * 1.6)), 1. - smoothstep(6., 22., vD));
        gl_FragColor = vec4(mix(vec3(1.), vec3(.56, .5, .46), e * vM.z * knob * fade), 1.); }`,
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, side: THREE.DoubleSide,
    });
    this.mesh = new THREE.Mesh(g, m);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
  }
  /** Extend the trail for a wheel. a = 0 lifts the pen. */
  add(id: number, x: number, y: number, z: number, nx: number, nz: number, w: number, a: number) {
    const l = this.last.get(id);
    if (a <= 0.02) {
      if (l) l.live = false;
      return;
    }
    if (!l) {
      this.last.set(id, { x, y, z, lx: nx * w, lz: nz * w, u: 0, a, live: true });
      return;
    }
    const d = Math.hypot(x - l.x, z - l.z);
    if (d < 0.28) return;
    if (l.live && d < 3) {
      const i = this.next, p = this.pos.array as Float32Array, q = this.data.array as Float32Array, o = i * 12;
      const u = l.u + d;
      p.set([l.x - l.lx, l.y, l.z - l.lz, l.x + l.lx, l.y, l.z + l.lz, x - nx * w, y, z - nz * w, x + nx * w, y, z + nz * w], o);
      q.set([-1, l.u, l.a, 1, l.u, l.a, -1, u, a, 1, u, a], o);
      if (this.dirty0 < 0) this.dirty0 = i;
      this.wrote++;
      this.next = (i + 1) % this.n;
      l.u = u % 1000;
    }
    l.x = x; l.y = y; l.z = z; l.lx = nx * w; l.lz = nz * w; l.a = a; l.live = true;
  }
  flush() {
    if (this.dirty0 < 0) return;
    for (const a of [this.pos, this.data]) {
      a.clearUpdateRanges();
      const end = this.dirty0 + this.wrote;
      if (end <= this.n) a.addUpdateRange(this.dirty0 * 12, this.wrote * 12);
      else a.addUpdateRange(0, this.n * 12);
      a.needsUpdate = true;
    }
    this.dirty0 = -1;
    this.wrote = 0;
  }
  clear() {
    (this.pos.array as Float32Array).fill(0);
    this.pos.clearUpdateRanges();
    this.pos.needsUpdate = true;
    this.last.clear();
  }
}

class Rain {
  readonly mesh: THREE.Mesh;
  readonly mat: THREE.ShaderMaterial;
  constructor(n: number) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    const a = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) a[i] = Math.random();
    g.setAttribute('aR', new THREE.InstancedBufferAttribute(a, 4));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uTime: GLOBALS.uTime, uWind: GLOBALS.uWind, uAmt: { value: 0 }, uCol: { value: new THREE.Color(0xc4d2dc) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aR; uniform float uTime, uWind, uAmt; varying float vA; varying vec2 vU;
        void main(){ vec3 box = vec3(34., 18., 34.); float sp = 19. + aR.w * 6.; vec3 vel = vec3(uWind * 2.6, -sp, uWind * 1.3);
        vec3 p = aR.xyz * box + vel * uTime; p = mod(p - cameraPosition + box * .5, box) - box * .5 + cameraPosition;
        vec3 dir = normalize(vel); vec3 side = normalize(cross(dir, p - cameraPosition));
        p += dir * position.y * -.62 + side * position.x * .0052; vec4 mv = viewMatrix * vec4(p, 1.);
        vA = step(aR.w, uAmt) * smoothstep(.6, 3., -mv.z) * smoothstep(17., 9., -mv.z); vU = position.xy; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: 'uniform vec3 uCol; varying float vA; varying vec2 vU; void main(){ float a = vA * (1. - abs(vU.x)) * sin(vU.y * 3.1416) * .42; if (a < .01) discard; gl_FragColor = vec4(uCol, a); }',
    });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 20;
    this.mesh.visible = false;
  }
}

export class Fx {
  readonly group = new THREE.Group();
  private readonly dust: Pool;
  private readonly clods: Pool;
  readonly marks: Marks;
  private readonly rain: Rain;
  private readonly mat: THREE.ShaderMaterial;
  private readonly matC: THREE.ShaderMaterial;
  private readonly tex = cloudAtlas();
  /** Scales particle counts; reduced on lower quality presets. */
  density = 1;
  dustiness = 1;
  private readonly c = new THREE.Color();
  constructor(density: number) {
    this.density = density;
    const uni = () => ({
      uTex: { value: this.tex }, uTime: GLOBALS.uTime, uWind: GLOBALS.uWind, uRight: { value: new THREE.Vector3() }, uUp: { value: new THREE.Vector3() },
      uLit: { value: new THREE.Color() }, uAmb: { value: new THREE.Color() }, fogColor: { value: new THREE.Color() }, fogDensity: { value: 0 }, uAlpha: { value: 0.5 },
    });
    this.mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: uni(), transparent: true, depthWrite: false });
    this.matC = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: uni() });
    this.dust = new Pool(Math.round(2600 * Math.max(0.4, density)), this.mat, 10);
    this.clods = new Pool(Math.round(2600 * Math.max(0.3, density)), this.matC, 2);
    this.marks = new Marks(6000);
    this.rain = new Rain(Math.round(5200 * Math.max(0.35, density)));
    this.group.add(this.marks.mesh, this.dust.mesh, this.clods.mesh, this.rain.mesh);
  }

  /** Dust, dirt and tyre marks. */
  clear() {
    this.dust.clear();
    this.clods.clear();
    this.marks.clear();
  }

  setLight(sun: THREE.Color, sunI: number, amb: THREE.Color, ambI: number, fog: THREE.FogExp2, rain: number) {
    for (const m of [this.mat, this.matC]) {
      m.uniforms.uLit.value.copy(sun).multiplyScalar(sunI * 0.3);
      m.uniforms.uAmb.value.copy(amb).multiplyScalar(ambI * 0.62);
      m.uniforms.fogColor.value.copy(fog.color);
      m.uniforms.fogDensity.value = fog.density;
    }
    this.rain.mat.uniforms.uAmt.value = rain;
    this.rain.mat.uniforms.uCol.value.copy(amb).multiplyScalar(0.9).addScalar(0.12);
    this.rain.mesh.visible = rain > 0.01;
  }

  /** Dirt thrown by a driven wheel. amount 0..1, dir = where it goes. */
  roost(p: THREE.Vector3, dir: THREE.Vector3, amount: number, dirt: THREE.Color, dry: number, dt: number) {
    const n = amount * 150 * dt * this.density;
    for (let i = n + Math.random(); i >= 1; i--) {
      const s = 3 + Math.random() * 8 * amount, j = () => (Math.random() - 0.5) * 2.4;
      this.c.copy(dirt).multiplyScalar(0.34 + Math.random() * 0.4);
      const big = Math.random();
      this.clods.emit(p.x + j() * 0.05, p.y + 0.04, p.z + j() * 0.05, dir.x * s + j(), (0.7 + Math.random() * 0.9) * (2 + amount * 4.2), dir.z * s + j(), 0.5 + Math.random() * 0.6, this.c, 0.025 + big * big * 0.085, 0, 1, 13);
    }
    if (dry > 0.03) this.puff(p, dir, amount * dry, dirt, dt, 1.5 + amount * 1.8);
  }

  puff(p: THREE.Vector3, dir: THREE.Vector3, amount: number, dirt: THREE.Color, dt: number, speed = 1) {
    const n = amount * 46 * dt * this.density * this.dustiness;
    for (let i = n + Math.random(); i >= 1; i--) {
      const j = () => Math.random() - 0.5;
      this.c.copy(dirt).lerp(WHITE, 0.24).multiplyScalar(1.15 + Math.random() * 0.25);
      this.dust.emit(p.x + j() * 0.3, p.y + 0.12, p.z + j() * 0.3, dir.x * speed + j(), 0.5 + Math.random() * 0.9, dir.z * speed + j(), 0.9 + Math.random() * 1.5, this.c, 0.35, 2 + amount * 2.8 + Math.random() * 1.2, 0, 0.28);
    }
  }

  burst(p: THREE.Vector3, power: number, dirt: THREE.Color, dry: number) {
    const n = Math.round(10 + power * 26 * this.density);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28, s = (1 + Math.random() * 3.4) * (0.5 + power);
      this.c.copy(dirt).multiplyScalar(0.36 + Math.random() * 0.42);
      this.clods.emit(p.x, p.y + 0.05, p.z, Math.cos(a) * s, 1 + Math.random() * 3.6 * power, Math.sin(a) * s, 0.5 + Math.random() * 0.5, this.c, 0.03 + Math.random() * 0.07, 0, 1, 13);
      if (i % 2 === 0 && dry > 0.05) {
        this.c.copy(dirt).lerp(WHITE, 0.24).multiplyScalar(1.2);
        this.dust.emit(p.x + Math.cos(a) * 0.4, p.y + 0.15, p.z + Math.sin(a) * 0.4, Math.cos(a) * s * 1.1, 0.4 + Math.random() * 0.8, Math.sin(a) * s * 1.1, (0.8 + Math.random() * 1.2) * (0.6 + dry * 0.4), this.c, 0.5, 1.8 + power * 2.2, 0, 0.25);
      }
    }
  }

  /** One cannon's worth of paper for this frame, thrown up from p and in over the track along (sx, sz). */
  confetti(p: THREE.Vector3, sx: number, sz: number, dt: number) {
    const j = () => (Math.random() - 0.5) * 5;
    for (let i = 230 * dt * Math.max(0.4, this.density) + Math.random(); i >= 1; i--) {
      const k = 1 + Math.random() * 9;
      this.c.set(PAPER[Math.floor(Math.random() * PAPER.length)]);
      this.clods.emit(p.x, p.y, p.z, sx * k + j(), 6 + Math.random() * 11, sz * k + j(), 3 + Math.random() * 2, this.c, 0.1 + Math.random() * 0.09, 0, 2, 1.7 + Math.random());
    }
  }

  splash(p: THREE.Vector3, power: number) {
    const n = Math.round(40 * power * this.density);
    this.c.set(0xbfd0d4);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28, s = 1 + Math.random() * 4 * power;
      this.clods.emit(p.x, p.y, p.z, Math.cos(a) * s, 2 + Math.random() * 4 * power, Math.sin(a) * s, 0.4 + Math.random() * 0.5, this.c, 0.02 + Math.random() * 0.05, 0, 1, 13);
      if (i % 5 === 0) this.dust.emit(p.x, p.y + 0.2, p.z, Math.cos(a) * s * 0.6, 1.2, Math.sin(a) * s * 0.6, 0.5, this.c, 0.3, 1.6, 0, 0);
    }
  }

  /** Wind-blown dust sheets near the camera on windy days. */
  drift(cam: THREE.Vector3, amount: number, dirt: THREE.Color, dt: number, ground: (x: number, z: number) => number) {
    for (let i = amount * 14 * dt * this.density + Math.random(); i >= 1; i--) {
      const a = Math.random() * 6.28, r = 8 + Math.random() * 34, x = cam.x + Math.cos(a) * r, z = cam.z + Math.sin(a) * r;
      this.c.copy(dirt).lerp(WHITE, 0.3).multiplyScalar(1.1);
      this.dust.emit(x, ground(x, z) + 0.3, z, 5, 0.2, 2.5, 2.4 + Math.random() * 1.5, this.c, 1.2, 5.5, 0, 0.05);
    }
  }

  update(cam: THREE.Camera) {
    const e = cam.matrixWorld.elements;
    for (const m of [this.mat, this.matC]) {
      m.uniforms.uRight.value.set(e[0], e[1], e[2]);
      m.uniforms.uUp.value.set(e[4], e[5], e[6]);
    }
    this.dust.flush();
    this.clods.flush();
    this.marks.flush();
  }

  dispose() {
    this.dust.dispose();
    this.clods.dispose();
    this.mat.dispose();
    this.matC.dispose();
    this.tex.dispose();
    this.marks.mesh.geometry.dispose();
    (this.marks.mesh.material as THREE.Material).dispose();
    this.rain.mesh.geometry.dispose();
    this.rain.mat.dispose();
  }
}
const WHITE = new THREE.Color(1, 1, 1);
const PAPER = [0xe4322b, 0xffc61a, 0xf6f4ec, 0x1f5fd6, 0x35d0ba];
