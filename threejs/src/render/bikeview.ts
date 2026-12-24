import * as THREE from 'three';
import { clamp, damp, lerp, sat, smooth } from '../core/math';
import { COM_H, SAG } from '../sim/bike';
import { POSE as P, TRICKS, type Pose } from '../sim/pose';
import { BIKE_PARTS, pickLod, SLOTS, type Assets, type Slot } from './assets';
import { GLOBALS } from './chunks';
import { gearDetail, gearTexture } from './gear';
import { liveryTexture, paletteFor, PRINTED, type Livery } from './livery';
import { RIDER_LAYER } from './sunshadow';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const t1 = V(), t2 = V(), t3 = V(), t4 = V(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e1 = new THREE.Euler(), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4();
const AXLE_F = V(0, 0.352, -0.74), PIVOT = V(0, 0.405, 0.13);
/** Nothing of the rider is ever further than this from the chest, in the seat, stretched out in a trick or thrown off. */
const REACH = 1.9;

interface Paint {
  m: THREE.MeshStandardMaterial;
  map: THREE.Texture;
  u: { uPal: { value: THREE.Vector4[] }; uMet: { value: number[] }; uAtlas: { value: THREE.Texture }; uDetail: { value: THREE.Texture }; uDirt: { value: number }; uDirtCol: { value: THREE.Color }; uGhost: { value: number } };
}
const is = (...s: Slot[]) => '(' + s.map((n) => `vSlot == ${SLOTS.indexOf(n)}`).join(' || ') + ')';

/** Palette-driven paint, cloth and metal with dirt that builds up over a race. The rider shares everything with the bike but the picture. */
export function bikeMaterial(l: Livery, map: THREE.Texture, ghost: boolean, bike?: Paint): Paint {
  const pal = paletteFor(l);
  const u: Paint['u'] = bike ? { ...bike.u, uAtlas: { value: map } } : { uPal: { value: pal.A }, uMet: { value: pal.B }, uAtlas: { value: map }, uDetail: { value: gearDetail() }, uDirt: { value: 0.12 }, uDirtCol: { value: new THREE.Color(0x6b4a2e) }, uGhost: { value: ghost ? 1 : 0 } };
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0, transparent: ghost, depthWrite: !ghost, opacity: ghost ? 0.3 : 1 });
  m.customProgramCacheKey = () => 'bike';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u, { uWet: GLOBALS.uWet });
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aAux; varying vec2 vAtlas; varying vec3 vObj; varying vec3 vON; flat varying int vSlot;')
      .replace('#include <fog_vertex>', '#include <fog_vertex>\nvSlot = int(aAux.x + .5); vAtlas = uv; vObj = position; vON = normal;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        flat varying int vSlot; varying vec2 vAtlas; varying vec3 vObj; varying vec3 vON;
        uniform vec4 uPal[${pal.A.length}]; uniform float uMet[${pal.B.length}]; uniform sampler2D uAtlas, uDetail; uniform float uDirt, uWet, uGhost; uniform vec3 uDirtCol;
        float rise(vec2 q, vec2 x, vec2 y, float knit) { return textureGrad(uDetail, q, x, y).r * 2.4 + knit * .1 * sin(q.x * 3500.) * sin(q.y * 3500.); }
        float h31(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n31(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
          return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `
        vec4 pal = uPal[vSlot]; float met = uMet[vSlot]; float rgh = pal.a; vec3 base = pal.rgb;
        vec2 aX = dFdx(vAtlas), aY = dFdy(vAtlas);
        bool cloth = ${is('jersey', 'pants')};
        if (${PRINTED.map((i) => `vSlot == ${i}`).join(' || ')}) base = textureGrad(uAtlas, vAtlas, aX, aY).rgb;
        // mirrored lens: the colour turns with the angle
        if (${is('lens')}) { float f = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition))); base = mix(base, base.brg * 1.1 + .05, smoothstep(.1, .7, f + (vObj.y - 1.65) * 3.)); }
        float ao = ${is('lens')} ? 1. : vColor.r;
        float dn = n31(vObj * 9.) * .6 + n31(vObj * 31.) * .4;
        float dk = smoothstep(1. - uDirt, 1.25 - uDirt * .8, dn * .9 + .36 * (1. - clamp(vObj.y, 0., 1.5) / 1.5) + .12 * (1. - ao)); // thickest on the boots, flecks on the helmet
        base = mix(base, uDirtCol * (.7 + .5 * dn), dk * .86); rgh = mix(rgh, .95, dk); met *= 1. - dk;
        rgh = mix(rgh, rgh * .55, uWet);
        diffuseColor.rgb = base * mix(.35, 1., ao);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(rgh, .05, 1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = met;')
      .replace('#include <normal_fragment_maps>', `
        if (cloth) {
          // seams, ribs and the knit itself, which fades before it can shimmer
          float knit = 1. - smoothstep(.25, .6, max(length(aX), length(aY)) * 560.);
          vec2 dh = vec2(rise(vAtlas + aX, aX, aY, knit), rise(vAtlas + aY, aX, aY, knit)) - rise(vAtlas, aX, aY, knit);
          vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1);
          normal = normalize(abs(det) * normal - .0022 * sign(det) * (dh.x * r1 + dh.y * r2));
        }`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        if (cloth || ${is('jersey2', 'glove', 'strap')}) {
          // short fibres catch the light around the edges
          float rim = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 3.);
          reflectedLight.indirectDiffuse *= 1. + .7 * rim; reflectedLight.directDiffuse *= 1. + .35 * rim;
        }`)
      .replace('#include <aomap_fragment>', 'reflectedLight.indirectSpecular *= ao * ao; reflectedLight.indirectDiffuse *= ao;')
      .replace('#include <opaque_fragment>', `if (uGhost > .5) { float fr = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.); outgoingLight = vec3(.25, .85, .8) * (.35 + 1.6 * fr); diffuseColor.a = .16 + .55 * fr; }
        #include <opaque_fragment>`);
  };
  return { m, u, map };
}

/** Rotation taking the rest basis (dir, pole) to a new one. */
function aim(out: THREE.Quaternion, r0: THREE.Vector3, p0: THREE.Vector3, r: THREE.Vector3, p: THREE.Vector3) {
  const basis = (m: THREE.Matrix4, d: THREE.Vector3, w: THREE.Vector3) => {
    t1.copy(d).normalize();
    t2.copy(w).addScaledVector(t1, -w.dot(t1)).normalize();
    t3.crossVectors(t1, t2);
    return m.makeBasis(t1, t2, t3);
  };
  basis(m1, r0, p0).transpose();
  basis(m2, r, p).multiply(m1);
  return out.setFromRotationMatrix(m2);
}

interface Limb {
  root: THREE.Vector3;
  a: number;
  b: number;
  dir0: THREE.Vector3;
  pole0: THREE.Vector3;
}
const REST = {
  hips: V(0, 0.95, 0), spine: V(0, 1.08, 0), chest: V(0, 1.26, 0), head: V(0, 1.5, 0),
  shoulder: V(0.19, 1.42, 0), hip: V(0.1, 0.92, 0),
};
const ARM: Limb[] = [1, -1].map((s) => ({ root: V(0.19 * s, 1.42, 0), a: 0.27, b: 0.25, dir0: V(s, 0, 0), pole0: V(0, 0, 1) }));
const LEG: Limb[] = [1, -1].map((s) => ({ root: V(0.1 * s, 0.92, 0), a: 0.42, b: 0.4, dir0: V(0, -1, 0), pole0: V(0, 0, -1) }));
const BONE = ['hips', 'spine', 'chest', 'head', 'upperArmR', 'foreArmR', 'handR', 'upperArmL', 'foreArmL', 'handL', 'thighR', 'shinR', 'footR', 'thighL', 'shinL', 'footL'] as const;
type BoneName = (typeof BONE)[number];

/** Everything the rider pose is built from; blended toward each frame. */
interface Body {
  hx: number; hy: number; hz: number;
  pitch: number; roll: number; yaw: number;
  /** Foot offsets from pegs: right then left. */
  fr: THREE.Vector3; fl: THREE.Vector3;
  hr: THREE.Vector3; hl: THREE.Vector3;
  /** 1 = hand on the grip */
  gr: number; gl: number;
  elbow: number; look: number;
}
const body = (): Body => ({ hx: 0, hy: 1.1, hz: 0.2, pitch: 0.72, roll: 0, yaw: 0, fr: V(), fl: V(), hr: V(), hl: V(), gr: 1, gl: 1, elbow: 1, look: 0 });

export type Mood = 'ride' | 'idle' | 'cheer';

export class BikeView {
  readonly root = new THREE.Group();
  readonly chassis = new THREE.Group();
  // the bike is one mesh with a bone for each moving piece. The bones stay out of the scene and are placed relative to the chassis.
  private readonly body: THREE.SkinnedMesh;
  private readonly frame = new THREE.Bone();
  private readonly steerG = new THREE.Bone();
  private readonly fork = new THREE.Bone();
  private readonly wheelF = new THREE.Bone();
  private readonly swing = new THREE.Bone();
  private readonly wheelR = new THREE.Bone();
  private readonly rider: THREE.SkinnedMesh;
  private readonly bones = {} as Record<BoneName, THREE.Bone>;
  private readonly restPos = {} as Record<BoneName, THREE.Vector3>;
  private readonly rake: THREE.Quaternion;
  private readonly forkRest: THREE.Vector3;
  private mat: Paint;
  private gear: Paint;
  private cur = body();
  private tgt = body();
  private lod = 0;
  /** Distance at which the light model takes over. */
  lodDist = 24;
  /** Distance beyond which there is no shadow. */
  shadowDist = Infinity;
  // sprung mass follow-through
  private bob = 0; private bobV = 0; private sway = 0; private surge = 0; private pvy = 0; private pvt = 0; private squash = 0;
  private time = Math.random() * 10;
  private rag: Ragdoll | null = null;
  /** Where the rider is while they are off the bike. */
  get thrown(): THREE.Vector3 | null {
    return this.rag?.chest ?? null;
  }
  /** How far a boot is stretched out sideways, + right. */
  private boot = 0;
  mood: Mood = 'ride';
  dirt = 0.1;

  constructor(assets: Assets, livery: Livery, private readonly opts: { ghost?: boolean; texSize?: number } = {}) {
    this.mat = bikeMaterial(livery, liveryTexture(livery, opts.texSize ?? 1024), !!opts.ghost);
    this.gear = bikeMaterial(livery, gearTexture(livery, this.gearSize()), !!opts.ghost, this.mat);
    this.root.add(this.chassis);
    const { geo, rest } = assets.bike, st = rest.steer;
    this.rake = st.quaternion.clone();
    this.steerG.position.copy(st.position);
    this.steerG.quaternion.copy(this.rake);
    // front axle expressed in steering space so the fork slides along its own axis
    this.forkRest = AXLE_F.clone().sub(st.position).applyQuaternion(this.rake.clone().invert());
    this.fork.position.copy(this.forkRest);
    this.fork.add(this.wheelF);
    this.steerG.add(this.fork);
    this.swing.position.copy(PIVOT);
    this.wheelR.position.copy(rest.wheelR.position).sub(PIVOT);
    this.swing.add(this.wheelR);
    this.frame.add(this.steerG, this.swing);
    this.frame.updateMatrixWorld(true);
    const parts: Record<(typeof BIKE_PARTS)[number], THREE.Bone> = { chassis: this.frame, steer: this.steerG, forkLower: this.fork, wheelF: this.wheelF, swingarm: this.swing, wheelR: this.wheelR };
    this.body = this.skinned(geo, this.mat.m, BIKE_PARTS.map((n) => parts[n]), BIKE_PARTS.map(() => new THREE.Matrix4()));
    this.body.bindMode = THREE.DetachedBindMode;
    this.body.boundingSphere = new THREE.Sphere(V(0, 0.62, 0), 1.5);

    const R = assets.rider;
    const bones = R.bones.map((b) => {
      const o = new THREE.Bone();
      o.name = b.name;
      this.bones[b.name as BoneName] = o;
      this.restPos[b.name as BoneName] = V().setFromMatrixPosition(b.world);
      this.chassis.add(o);
      return o;
    });
    // bones live flat in chassis space, so the bind pose is a pure translation
    const inv = R.bones.map((b) => new THREE.Matrix4().makeTranslation(V().setFromMatrixPosition(b.world).negate()));
    this.rider = this.skinned(R.geo, this.gear.m, bones, inv);
    this.rider.boundingSphere = new THREE.Sphere(V(0, 1.3, 0), REACH);
    if (opts.ghost) this.root.traverse((o) => (o.renderOrder = 5));
  }

  /** Clothes hold lettering that is seen from close by, so they get more pixels than the bike. */
  private gearSize() {
    return (this.opts.texSize ?? 1024) * (this.opts.ghost ? 1 : 2);
  }
  setLivery(l: Livery) {
    this.mat.map.dispose();
    this.gear.map.dispose();
    const map = liveryTexture(l, this.opts.texSize ?? 1024), gear = gearTexture(l, this.gearSize()), pal = paletteFor(l);
    this.mat.map = map;
    this.mat.u.uAtlas.value = map;
    this.gear.map = gear;
    this.gear.u.uAtlas.value = gear;
    this.mat.u.uPal.value = pal.A;
    this.mat.u.uMet.value = pal.B;
  }
  setDirtColour(hex: number) {
    this.mat.u.uDirtCol.value.set(hex);
  }

  private skinned(geo: THREE.BufferGeometry, mat: THREE.Material, bones: THREE.Bone[], inv: THREE.Matrix4[]) {
    const m = new THREE.SkinnedMesh(geo, mat);
    m.castShadow = m.receiveShadow = !this.opts.ghost;
    m.layers.set(RIDER_LAYER);
    m.bind(new THREE.Skeleton(bones, inv), new THREE.Matrix4());
    m.onBeforeRender = () => pickLod(geo, this.lod);
    m.onBeforeShadow = () => pickLod(geo, 1);
    this.chassis.add(m);
    return m;
  }

  /** Chassis transform from the simulated centre of mass. */
  private place(p: Pose) {
    e1.set(p[P.PITCH], p[P.YAW], -p[P.ROLL], 'YXZ');
    this.root.quaternion.setFromEuler(e1);
    this.root.position.set(p[P.X], p[P.Y], p[P.Z]);
    // lean about the tyre contact line rather than the engine
    t1.set(0, -COM_H, 0).applyQuaternion(q1.setFromEuler(e1.set(p[P.PITCH], p[P.YAW], 0, 'YXZ')));
    const g = p[P.AIR] > 0.05 ? smooth(0.05, 0.4, p[P.AIR]) : 0;
    t2.set(0, -COM_H, 0).applyQuaternion(this.root.quaternion);
    this.root.position.add(t1.lerp(t2, g));
  }

  update(p: Pose, dt: number, camDist = 0, ground?: (x: number, z: number) => number) {
    this.time += dt;
    this.lod = camDist > this.lodDist ? 1 : 0;
    this.body.castShadow = this.rider.castShadow = !this.opts.ghost && camDist < this.shadowDist;
    this.place(p);
    const cF = p[P.CF] - SAG, cR = p[P.CR] - SAG;
    this.steerG.quaternion.copy(this.rake).multiply(q1.setFromAxisAngle(t1.set(0, 1, 0), -p[P.STEER] * lerp(0.52, 0.14, sat(p[P.VT] / 18)) - clamp(p[P.VL] * 0.05, -0.35, 0.35) * p[P.SLIDE]));
    this.fork.position.copy(this.forkRest);
    this.fork.position.y += cF / 0.89;
    this.swing.rotation.x = -Math.asin(clamp(cR / 0.62, -0.5, 0.6));
    this.wheelF.rotation.x = -p[P.WF];
    this.wheelR.rotation.x = -p[P.WR];
    this.mat.u.uDirt.value = this.dirt;
    this.frame.updateMatrixWorld(true);
    this.chassis.updateMatrix();
    this.root.updateMatrixWorld(true);

    if (p[P.CRASH] > 0) {
      if (!this.rag) this.rag = new Ragdoll(this, p);
      this.rag.step(Math.min(dt, 1 / 30), ground);
      this.rag.apply(this);
      return;
    }
    if (this.rag) {
      this.rag = null;
      this.cur = body();
    }
    this.pose(p, dt);
  }

  private pose(p: Pose, dt: number) {
    const T = this.tgt, C = this.cur, air = p[P.AIR] > 0.08, v = p[P.VT], st = p[P.STEER], hold = p[P.HOLD];
    // follow-through on vertical and fore-aft acceleration
    if (dt > 0) {
      const ay = clamp((p[P.VY] - this.pvy) / dt, -60, 80), ax = clamp((v - this.pvt) / dt, -25, 25);
      this.pvy = p[P.VY];
      this.pvt = v;
      const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n;
      for (let i = 0; i < n; i++) {
        this.bobV += (-this.bob * 170 - this.bobV * 15 - (air ? -3 : clamp(ay, -24, 60)) * 0.55) * h;
        this.bob = clamp(this.bob + this.bobV * h, -0.27, 0.12);
      }
      this.surge = damp(this.surge, ax * 0.008, 7, dt);
      this.sway = damp(this.sway, p[P.ROLL], 6, dt);
      this.squash = damp(this.squash, clamp((p[P.CF] + p[P.CR]) / 2 - SAG, -0.1, 0.2), 14, dt);
    }
    T.fr.set(0, 0, 0);
    T.fl.set(0, 0, 0);
    T.gr = T.gl = T.elbow = 1;
    T.yaw = 0;
    T.look = 0;
    T.hx = 0;
    const lean = p[P.LEAN], brk = p[P.BRK], thr = p[P.THR];
    // attack position: hips back over the seat, chest low, flatter still when flat out. The body stays with the world
    // while the bike pitches under it, so the rider climbs over the bars going up and hangs off the back coming down.
    const nose = clamp(p[P.PITCH], -0.7, 0.7), tuck = air ? 0 : sat((v - 17) / 9) * thr;
    T.hy = 1.18 - tuck * 0.05 - Math.max(0, nose) * 0.06;
    T.hz = 0.29 + brk * 0.1 - lean * 0.13 - thr * 0.04 - nose * 0.2;
    T.pitch = 0.98 - brk * 0.06 + lean * 0.14 + thr * 0.06 + tuck * 0.12 + nose * 0.5;
    T.roll = -p[P.ROLL] * 0.42;
    const corner = air ? 0 : sat((Math.abs(st) - 0.3) / 0.4) * sat((26 - v) / 8) * sat(v / 5);
    if (corner > 0) {
      // sit on the front of the seat, inside boot out by the front wheel, weight on the outside peg
      const s = Math.sign(st);
      T.hy = lerp(T.hy, 1.045, corner);
      T.hz = lerp(T.hz, 0.03, corner);
      T.hx = -s * 0.05 * corner;
      T.pitch = lerp(T.pitch, 0.5, corner);
      T.roll = -p[P.ROLL] * 0.62 * corner + T.roll * (1 - corner);
      const f = s > 0 ? T.fr : T.fl;
      f.set(s * 0.2, -0.02, -0.46).multiplyScalar(corner);
      T.look = -s * 0.3 * corner;
    }
    if (air) {
      const a = smooth(0.08, 0.4, p[P.AIR]);
      // soak the bike up on the way over, then reach for the ground
      const down = sat(-p[P.VY] / 7);
      T.hy = lerp(T.hy, 1.1 + down * 0.11, a);
      T.hz = lerp(T.hz, 0.25 + down * 0.07 - nose * 0.16 - lean * 0.08, a);
      T.pitch = lerp(T.pitch, 1.0 - down * 0.06 + nose * 0.32 + lean * 0.1, a);
      T.roll += p[P.ROLL] * 0.1;
      T.hx = p[P.ROLL] * 0.16 * a;
      T.look = -p[P.ROLL] * 0.3;
      const k = smooth(0.0, 0.28, hold);
      switch (TRICKS[p[P.TRICK]]) {
        case 'NO_HANDER':
          T.gr = T.gl = 1 - k;
          T.hr.set(0.78, 1.62, -0.05);
          T.hl.set(-0.78, 1.62, -0.05);
          T.pitch = lerp(T.pitch, 0.1, k);
          T.hz = lerp(T.hz, 0.12, k);
          T.hy = lerp(T.hy, 1.05, k);
          break;
        case 'CAN_CAN':
          T.fr.set(-0.72 * k, 0.62 * k, -0.18 * k);
          T.hx = -0.1 * k;
          T.pitch = lerp(T.pitch, 0.42, k);
          T.roll = 0.3 * k;
          break;
        case 'SUPERMAN':
          T.fr.set(0.1 * k, 0.86 * k, 1.3 * k);
          T.fl.set(-0.1 * k, 0.86 * k, 1.3 * k);
          T.hz = lerp(T.hz, 0.66, k);
          T.hy = lerp(T.hy, 1.4, k);
          T.pitch = lerp(T.pitch, 1.42, k);
          break;
        case 'SEAT_GRAB':
          T.gr = 1 - k;
          T.hr.set(0.2, 0.95, 0.42);
          T.fr.set(0.05 * k, 0.7 * k, 1.05 * k);
          T.fl.set(-0.05 * k, 0.7 * k, 1.05 * k);
          T.hz = lerp(T.hz, 0.6, k);
          T.hy = lerp(T.hy, 1.34, k);
          T.pitch = lerp(T.pitch, 1.3, k);
          break;
      }
    }
    // thrown about by a kick, and swaying while badly shaken
    const fl = p[P.FLINCH], sway = sat((p[P.SHAKEN] - 0.3) / 0.5), hit = Math.abs(fl);
    if (hit > 0 || sway > 0) {
      const w = Math.sin(this.time * 6.5);
      T.hx += fl * 0.15 + w * 0.06 * sway;
      T.roll += fl * 0.55 + Math.sin(this.time * 6.5 + 0.7) * 0.17 * sway;
      T.yaw += fl * 0.25;
      T.pitch += 0.16 * hit + 0.1 * sway;
      T.look += fl * 0.5;
      // the near boot comes off its peg, and a hand off the bar once it is nearly over
      (fl > 0 ? T.fl : T.fr).set(-Math.sign(fl) * 0.24, 0.02, 0.16).multiplyScalar(hit);
      if (hit > 0.35 && sway > 0.4) {
        if (fl > 0) T.gl = 0;
        else T.gr = 0;
        (fl > 0 ? T.hl : T.hr).set(-Math.sign(fl) * 0.62, 1.6, -0.2);
      }
    }
    // a kick: knee up, boot straight out to the side, back on the peg
    const kp = Math.abs(p[P.KICK]), ks = Math.sign(p[P.KICK]);
    this.boot = 0;
    if (kp > 0) {
      const lift = smooth(0, 0.2, kp) * (1 - smooth(0.74, 1, kp)), out = smooth(0.14, 0.33, kp) * (1 - smooth(0.56, 0.84, kp));
      (ks > 0 ? T.fr : T.fl).set(ks * lerp(0.1, 0.78, out), lerp(0.34, 0.42, out), lerp(-0.12, -0.16, out)).multiplyScalar(lift);
      T.hx += ks * 0.1 * out;
      T.hy = lerp(T.hy, 1.12, lift);
      T.roll -= ks * (0.18 * lift + 0.3 * out);
      T.yaw -= ks * 0.22 * out;
      T.look -= ks * 0.55 * lift;
      this.boot = ks * out;
    }
    if (this.mood !== 'ride' && Math.abs(v) < 6) {
      // on the gate: seated, one boot down
      T.hy = 1.03;
      T.hz = 0.1;
      T.pitch = 0.62;
      T.roll = 0;
      T.fl.set(-0.2, -0.3, -0.05);
      T.look = Math.sin(this.time * 0.6) * 0.25;
      if (this.mood === 'cheer') {
        const w = Math.sin(this.time * 7) * 0.08;
        T.gr = 0;
        T.hr.set(0.3, 2.02 + w, -0.12);
        T.pitch = 0.15;
      }
    } else if (this.mood === 'cheer' && !air) {
      T.gr = 0;
      T.hr.set(0.34, 1.98 + Math.sin(this.time * 7) * 0.08, -0.1);
      T.pitch = 0.3;
      T.hy = 1.16;
    }
    const k = 1 - Math.exp(-dt * (kp > 0 ? 34 : hit > 0.3 ? 20 : air ? 13 : 11));
    for (const f of ['hx', 'hy', 'hz', 'pitch', 'roll', 'yaw', 'gr', 'gl', 'elbow', 'look'] as const) C[f] += (T[f] - C[f]) * k;
    for (const f of ['fr', 'fl', 'hr', 'hl'] as const) C[f].lerp(T[f], k);
    this.solve(p);
  }

  /** Set while the camera sits where the rider's head is. */
  hideHead = false;
  private setBone(n: BoneName, pos: THREE.Vector3, q: THREE.Quaternion) {
    const b = this.bones[n];
    b.position.copy(pos);
    b.quaternion.copy(q);
    if (n === 'chest') this.rider.boundingSphere!.center.copy(pos);
    if (n === 'head') b.scale.setScalar(this.hideHead ? 1e-3 : 1);
  }

  private solve(p: Pose) {
    const C = this.cur, jig = Math.sin(this.time * 31) * 0.0025 * sat(p[P.RPM]);
    const hips = V(C.hx, C.hy + this.bob - this.squash * 0.4 + jig, C.hz + this.surge * 1.4);
    const pitch = C.pitch - this.bob * 1.2 - this.surge * 2, tw = -p[P.STEER] * 0.1;
    // spine: hips lag behind the chest so the back curves
    const qs = [0.62, 0.9, 1.08].map((f) => new THREE.Quaternion().setFromEuler(e1.set(-pitch * f, C.yaw + tw * f, -C.roll * f, 'YXZ')));
    const [qH, qS, qC] = qs;
    const spine = REST.spine.clone().sub(REST.hips).applyQuaternion(qH).add(hips);
    const chest = REST.chest.clone().sub(REST.spine).applyQuaternion(qS).add(spine);
    const neck = REST.head.clone().sub(REST.chest).applyQuaternion(qC).add(chest);
    this.setBone('hips', hips, qH);
    this.setBone('spine', spine, qS);
    this.setBone('chest', chest, qC);
    // head stays level with the horizon and looks through the turn
    const hp = clamp(-p[P.PITCH] * 0.7, -0.45, 0.45) - 0.12 - pitch * 0.1;
    this.setBone('head', neck, q1.setFromEuler(e1.set(hp, C.look - p[P.STEER] * 0.18, p[P.ROLL] * 0.62 - C.roll * 0.3, 'YXZ')));
    // grips follow the bars
    for (let i = 0; i < 2; i++) {
      const s = i ? -1 : 1, on = i ? C.gl : C.gr, free = i ? C.hl : C.hr;
      const grip = t4.set(0.35 * s, 1.148, -0.307).sub(this.steerG.position).applyQuaternion(q2.copy(this.rake).invert()).applyQuaternion(this.steerG.quaternion).add(this.steerG.position).clone();
      const onBar = new THREE.Quaternion().setFromEuler(e1.set(-0.2 - (i ? 0 : p[P.THR] * -0.25), (Math.PI / 2) * s - 0.16 * s, 0.32 * s, 'YXZ')).premultiply(q1.copy(this.steerG.quaternion).multiply(q2.copy(this.rake).invert()));
      const wrist = V(-0.085 * s, 0.028, 0).applyQuaternion(onBar).add(grip);
      const target = wrist.clone().lerp(free, 1 - on);
      const root = ARM[i].root.clone().sub(REST.chest).applyQuaternion(qC).add(chest);
      const pole = V(1 * s, 0.56 - 0.41 * (1 - on), 0.45);
      this.limb(ARM[i], root, target, pole, i ? 'upperArmL' : 'upperArmR', i ? 'foreArmL' : 'foreArmR');
      const fore = this.bones[i ? 'foreArmL' : 'foreArmR'];
      const hq = on > 0.5 ? onBar : q1.copy(fore.quaternion);
      this.setBone(i ? 'handL' : 'handR', this.end, hq);
      // legs
      const off = i ? C.fl : C.fr;
      const ankle = V(0.175 * s, 0.475, 0.135).add(off);
      const kick = Math.min(1, off.length() / 0.5);
      const lr = LEG[i].root.clone().sub(REST.hips).applyQuaternion(qH).add(hips);
      const back = off.z > 0.5;
      this.limb(LEG[i], lr, ankle, V((0.3 + 0.35 * kick) * s, 0.25, back ? -0.4 : -1), i ? 'thighL' : 'thighR', i ? 'shinL' : 'shinR');
      const sole = Math.max(0, this.boot * s);
      const fq = new THREE.Quaternion().setFromEuler(e1.set(back ? -1.25 * kick : 0.06 + 0.22 * kick, -0.14 * s - 0.2 * s * kick, 1.2 * sole * s, 'YXZ'));
      this.setBone(i ? 'footL' : 'footR', this.end, fq);
    }
  }

  private readonly end = V();
  private limb(l: Limb, root: THREE.Vector3, target: THREE.Vector3, pole: THREE.Vector3, upper: BoneName, lower: BoneName) {
    const d = V().subVectors(target, root);
    const L = clamp(d.length(), 0.12, (l.a + l.b) * 0.997);
    d.normalize();
    const x = (l.a * l.a - l.b * l.b + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l.a * l.a - x * x));
    const n = V().copy(pole).addScaledVector(d, -pole.dot(d)).normalize();
    const mid = V().copy(root).addScaledVector(d, x).addScaledVector(n, h);
    this.end.copy(root).addScaledVector(d, L);
    const u = V().subVectors(mid, root), w = V().subVectors(this.end, mid);
    this.setBone(upper, root, aim(q1, l.dir0, l.pole0, u, n));
    this.setBone(lower, mid, aim(q1, l.dir0, l.pole0, w, n));
  }

  /** World position of the rear contact patch and exhaust, for effects. */
  point(x: number, y: number, z: number, out: THREE.Vector3) {
    return out.set(x, y, z).applyQuaternion(this.root.quaternion).add(this.root.position);
  }

  bone(n: BoneName) {
    return this.bones[n];
  }
  boneWorld(n: BoneName, out: THREE.Vector3) {
    return out.copy(this.bones[n].position).applyMatrix4(this.root.matrixWorld);
  }
  limbAim(l: 'ARM' | 'LEG', i: number, upper: BoneName, lower: BoneName, end: BoneName, a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3) {
    const R = (l === 'ARM' ? ARM : LEG)[i], u = V().subVectors(b, a), w = V().subVectors(c, b);
    const n = V().subVectors(b, V().addVectors(a, c).multiplyScalar(0.5));
    if (n.lengthSq() < 1e-4) n.set(0, 0, l === 'ARM' ? 1 : -1);
    this.setBone(upper, a, aim(q1, R.dir0, R.pole0, u, n));
    const q = aim(q2, R.dir0, R.pole0, w, n).clone();
    this.setBone(lower, b, q);
    this.setBone(end, c, q);
  }
  torso(h: THREE.Vector3, c: THREE.Vector3, hd: THREE.Vector3, side: THREE.Vector3) {
    const up = V().subVectors(c, h), z = V().crossVectors(side, up).normalize();
    const q = aim(q1, V(0, 1, 0), V(0, 0, 1), up, z).clone();
    this.setBone('hips', h, q);
    this.setBone('spine', V().lerpVectors(h, c, 0.42), q);
    this.setBone('chest', c, q);
    const nk = V(0, 0.24, 0).applyQuaternion(q).add(c);
    this.setBone('head', nk, aim(q1, V(0, 1, 0), V(0, 0, 1), V().subVectors(hd, nk), z));
  }

  dispose() {
    this.mat.m.dispose();
    this.mat.map.dispose();
    this.gear.m.dispose();
    this.gear.map.dispose();
    this.body.skeleton.dispose();
    this.rider.skeleton.dispose();
  }
}

/** Verlet tumble for crashes. Works in world space, writes back in chassis space. */
class Ragdoll {
  private readonly p: THREE.Vector3[] = [];
  private readonly o: THREE.Vector3[] = [];
  private readonly links: [number, number, number, number][] = [];
  private readonly low: boolean[] = new Array(15).fill(false);
  private acc = 0;
  /** Where the rider's chest is. */
  get chest() {
    return this.p[1];
  }
  private static readonly SRC: BoneName[] = ['hips', 'chest', 'head', 'upperArmR', 'foreArmR', 'handR', 'upperArmL', 'foreArmL', 'handL', 'thighR', 'shinR', 'footR', 'thighL', 'shinL', 'footL'];

  constructor(v: BikeView, pose: Pose) {
    const fwd = V(-Math.sin(pose[P.YAW]), 0, -Math.cos(pose[P.YAW]));
    const vel = V().copy(fwd).multiplyScalar(Math.max(4, pose[P.VT]) * 1.02);
    vel.y = Math.max(pose[P.VY], 0) + 3.4;
    // go the way they were shoved
    const side = clamp(pose[P.VL], -6, 6) * 0.75;
    vel.x += Math.cos(pose[P.YAW]) * side;
    vel.z -= Math.sin(pose[P.YAW]) * side;
    const r = () => (Math.random() - 0.5) * 3.2;
    Ragdoll.SRC.forEach((n, i) => {
      const w = v.boneWorld(n, V());
      if (n === 'head') w.y += 0.18;
      this.p[i] = w;
      const e = V(r(), r() * 0.6, r()).add(vel);
      if (i <= 2) e.addScaledVector(fwd, i * 1.3);
      this.o[i] = w.clone().addScaledVector(e, -1 / 60);
    });
    const link = (a: number, b: number, len: number, k = 1) => this.links.push([a, b, len, k]);
    link(0, 1, 0.31); link(1, 2, 0.42); link(0, 2, 0.7, 0.4);
    link(1, 3, 0.25); link(1, 6, 0.25); link(3, 6, 0.38); link(0, 3, 0.5); link(0, 6, 0.5);
    link(3, 4, 0.27); link(4, 5, 0.25); link(6, 7, 0.27); link(7, 8, 0.25);
    link(0, 9, 0.105); link(0, 12, 0.105); link(9, 12, 0.2); link(1, 9, 0.36); link(1, 12, 0.36);
    link(9, 10, 0.42); link(10, 11, 0.4); link(12, 13, 0.42); link(13, 14, 0.4);
    link(2, 3, 0.4, 0.3); link(2, 6, 0.4, 0.3); link(10, 13, 0.32, 0.05); link(5, 8, 0.7, 0.02);
  }

  step(dt: number, ground?: (x: number, z: number) => number) {
    this.acc += dt;
    const h = 1 / 60;
    while (this.acc >= h) {
      this.acc -= h;
      for (let i = 0; i < this.p.length; i++) {
        const p = this.p[i], o = this.o[i];
        t1.subVectors(p, o).multiplyScalar(0.994);
        o.copy(p);
        p.add(t1);
        p.y -= 13 * h * h;
      }
      this.low.fill(false);
      for (let it = 0; it < 7; it++) {
        for (const [a, b, len, k] of this.links) {
          t1.subVectors(this.p[b], this.p[a]);
          const d = t1.length() || 1e-3;
          if (k < 0.1 && d > len) continue;
          t1.multiplyScalar(((d - len) / d) * 0.5 * k);
          this.p[a].add(t1);
          this.p[b].sub(t1);
        }
        if (ground) for (let i = 0; i < this.p.length; i++) {
          const p = this.p[i], g = ground(p.x, p.z) + (i < 2 ? 0.15 : i === 2 ? 0.16 : 0.07);
          if (p.y < g) {
            p.y = g;
            this.low[i] = true;
            const o = this.o[i];
            o.y = Math.min(o.y, p.y + (o.y - p.y) * 0.4);
          }
        }
      }
      // whatever touches the ground scrubs off speed, so the rider slides and rolls to a stop beside the bike
      this.low.forEach((on, i) => {
        if (!on) return;
        const p = this.p[i], o = this.o[i];
        o.x += (p.x - o.x) * 0.085;
        o.z += (p.z - o.z) * 0.085;
      });
    }
  }

  apply(v: BikeView) {
    const inv = m1.copy(v.root.matrixWorld).invert().clone();
    const L = this.p.map((q) => q.clone().applyMatrix4(inv));
    v.torso(L[0], L[1], L[2], V().subVectors(L[3], L[6]).normalize());
    v.limbAim('ARM', 0, 'upperArmR', 'foreArmR', 'handR', L[3], L[4], L[5]);
    v.limbAim('ARM', 1, 'upperArmL', 'foreArmL', 'handL', L[6], L[7], L[8]);
    v.limbAim('LEG', 0, 'thighR', 'shinR', 'footR', L[9], L[10], L[11]);
    v.limbAim('LEG', 1, 'thighL', 'shinL', 'footL', L[12], L[13], L[14]);
  }
}
