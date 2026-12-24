import * as THREE from 'three';
import { clamp, lerp, sat, smooth } from '../core/math';
import { G } from '../sim/bike';
import { POSE as P, type Pose } from '../sim/pose';
import { aim, ARM, LEG, type BoneName } from './skeleton';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = () => new THREE.Quaternion();
const STEP = 1 / 120, PASSES = 8;
/** The joints, as points with weight. */
const [HIP, SPINE, CHEST, HEAD, SR, ER, WR, SL, EL, WL, HR, KR, FR, HL, KL, FL] = Array.from({ length: 16 }, (_, i) => i);
const FROM: BoneName[] = ['hips', 'spine', 'chest', 'head', 'upperArmR', 'foreArmR', 'handR', 'upperArmL', 'foreArmL', 'handL', 'thighR', 'shinR', 'footR', 'thighL', 'shinL', 'footL'];
/** How easily each one is moved, how thick it is, and how much it drags on the ground. */
const LIGHT = [0.5, 0.6, 0.45, 1.1, 0.8, 1.7, 2.2, 0.8, 1.7, 2.2, 0.7, 1.1, 1.6, 0.7, 1.1, 1.6];
const THICK = [0.13, 0.12, 0.14, 0.15, 0.09, 0.055, 0.05, 0.09, 0.055, 0.05, 0.1, 0.07, 0.09, 0.1, 0.07, 0.09];
const DRAG = [0.6, 0.6, 0.6, 0.4, 0.6, 0.7, 0.8, 0.6, 0.7, 0.8, 0.6, 0.7, 0.9, 0.6, 0.7, 0.9];
const ARMS = [[SR, ER, WR, 1], [SL, EL, WL, -1]], LEGS = [[HR, KR, FR, 1], [HL, KL, FL, -1]];
/** Bones: these lengths never change. */
const RIGID: [number, number, number][] = [
  [HIP, SPINE, 0.13], [SPINE, CHEST, 0.18], [HIP, HR, 0.1044], [HIP, HL, 0.1044], [HR, HL, 0.2], [SPINE, HR, 0.1887], [SPINE, HL, 0.1887],
  [CHEST, SR, 0.248], [CHEST, SL, 0.248], [SR, SL, 0.38], [CHEST, HEAD, 0.42],
  [SR, ER, 0.27], [ER, WR, 0.25], [SL, EL, 0.27], [EL, WL, 0.25], [HR, KR, 0.42], [KR, FR, 0.4], [HL, KL, 0.42], [KL, FL, 0.4],
];
/** How close and how far apart joints that share no bone can get: a back that bends but does not fold, and limbs that stay out of the body. */
const REACH: [number, number, number][] = [
  [HIP, CHEST, 0.285, 0.31], [HR, SR, 0.42, 0.515], [HL, SL, 0.42, 0.515], [HR, SL, 0.5, 0.59], [HL, SR, 0.5, 0.59], [HEAD, SR, 0.26, 0.4], [HEAD, SL, 0.26, 0.4], [HEAD, SPINE, 0.53, 0.61],
  [KR, KL, 0.17, 0.72], [FR, FL, 0.16, 1.2], [KR, CHEST, 0.34, 2], [KL, CHEST, 0.34, 2], [HR, FR, 0.3, 2], [HL, FL, 0.3, 2],
  [SR, WR, 0.17, 2], [SL, WL, 0.17, 2], [WR, CHEST, 0.24, 2], [WL, CHEST, 0.24, 2], [WR, HIP, 0.2, 2], [WL, HIP, 0.2, 2], [WR, HEAD, 0.2, 2], [WL, HEAD, 0.2, 2], [ER, SPINE, 0.2, 2], [EL, SPINE, 0.2, 2],
].map(([a, b, lo, hi]) => [a, b, lo, hi] as unknown as [number, number, number]);

/** The parts of a bike and its rider that a fall needs. */
export interface Rig {
  readonly root: THREE.Object3D;
  bone(n: BoneName): THREE.Object3D;
  boneWorld(n: BoneName, out: THREE.Vector3): THREE.Vector3;
  setBone(n: BoneName, pos: THREE.Vector3, q: THREE.Quaternion): void;
  /** Is the hand on that side, + right, on its grip? */
  holding(side: number): boolean;
}

/** Which way a part of the body faces: right, up and back. */
interface Facing { x: THREE.Vector3; y: THREE.Vector3; z: THREE.Vector3 }
const facing = (): Facing => ({ x: V(), y: V(), z: V() });
const a1 = V(), a2 = V(), a3 = V(), a4 = V(), m = new THREE.Matrix4(), inertia = new THREE.Matrix3(), q0 = Q();

/**
 * A rider coming off. Points joined by bones, with joints that only bend the way they should and just enough muscle to
 * hang on, reach for the ground and tuck. Works in world space and writes the skeleton back in chassis space.
 */
export class Ragdoll {
  private readonly p = FROM.map(() => V());
  /** Where each point was a step ago: once for the physics, once for drawing between steps. */
  private readonly o = FROM.map(() => V());
  private readonly last = FROM.map(() => V());
  private readonly hit = new Float32Array(FROM.length);
  private readonly twist = V();
  private readonly pelvis = facing();
  private readonly ribs = facing();
  private acc = 0;
  private t = 0;
  /** When the body first hit the ground. */
  private down = Infinity;
  /** How fast they are sliding along the ground, m/s. */
  pace = Infinity;
  /** Where they last touched it, whether they still do, and how hard they came down: set once, for whoever makes the dust. */
  readonly contact = V();
  touching = false;
  thud = 0;
  /** Between the hips and the chest, for a camera to follow. */
  readonly middle = V();
  /** The shove and sideways speed taken over from the bike so far. */
  private shove = 0;
  private vl: number;
  private readonly right: THREE.Vector3;
  /** Hands on the grips and boots on the pegs, until they slip. */
  private pins: { i: number; at: THREE.Vector3; until: number }[] = [];
  private readonly was = { p: V(), q: Q() };
  /** How head, hands and feet were held, to ease out of. */
  private readonly held: THREE.Quaternion[] = [];
  private readonly beat: number;

  constructor(v: Rig, pose: Pose) {
    const yaw = pose[P.YAW], fwd = V(-Math.sin(yaw), 0, -Math.cos(yaw)), nose = pose[P.PITCH], kicked = Math.abs(pose[P.FLINCH]) > 0.02;
    this.right = V(Math.cos(yaw), 0, -Math.sin(yaw));
    this.vl = clamp(pose[P.VL], -8, 8);
    // the same rider falls the same way every time it is played
    const seed = Math.abs(Math.sin(pose[P.X] * 12.9898 + pose[P.Z] * 78.233) * 43758.5453), odd = (n: number) => ((seed * (n + 1.7)) % 1) * 2 - 1;
    this.beat = seed % 6.28;
    const vel = V().addScaledVector(fwd, Math.max(2.5, pose[P.VT])).addScaledVector(this.right, this.vl);
    vel.y = Math.max(pose[P.VY], -5);
    // looped out goes off the back, nosed in goes over the bars, and a boot from the side mostly tips them over
    const back = smooth(0.7, 1.1, nose), over = smooth(-0.35, -0.8, nose), tip = kicked ? 0.7 : lerp(1.6 + over * 1.8, -2, back), lift = kicked ? 1.5 : 1.1 + over * 1.7;
    vel.addScaledVector(fwd, kicked ? 0 : over * 3);
    FROM.forEach((n, i) => {
      const w = v.boneWorld(n, this.p[i]);
      if (i === HEAD) w.add(a1.set(0, 0.18, 0).applyQuaternion(v.bone(n).quaternion).applyQuaternion(v.root.quaternion));
      const k = this.lever(v, w);
      a2.copy(vel).addScaledVector(fwd, tip * (k - 0.3)).add(a3.set(odd(i), odd(i + 20) * 0.5, odd(i + 40)).multiplyScalar(0.35));
      a2.y += lift * (0.35 + 0.65 * k);
      this.o[i].copy(w).addScaledVector(a2, -STEP);
      this.last[i].copy(w);
    });
    const inv = m.copy(v.root.matrixWorld).invert(), side = Math.sign(pose[P.FLINCH]);
    for (const [, , i, s] of ARMS) if (v.holding(s)) this.pins.push({ i, at: this.p[i].clone().applyMatrix4(inv), until: side ? (s === side ? 0.17 : 0.08) : lerp(0.16, 0.1, back) + odd(i) * 0.03 });
    for (const [, , i, s] of LEGS) this.pins.push({ i, at: this.p[i].clone().applyMatrix4(inv), until: s === -side ? 0.05 : 0.1 });
    this.was.p.copy(v.root.position);
    this.was.q.copy(v.root.quaternion);
    this.frames(this.p);
    this.spread(v, true);
  }

  /** 0 at the pegs, 1 at the head. */
  private lever(v: Rig, w: THREE.Vector3) {
    return sat((a4.copy(w).sub(v.root.position).applyQuaternion(q0.copy(v.root.quaternion).invert()).y - 0.5) / 1.1);
  }

  // ---------------------------------------------------------------- moving
  step(dt: number, v: Rig, pose: Pose, ground?: (x: number, z: number) => number) {
    // the blow arrives over the first few frames of a recording
    const more = pose[P.FLINCH] - this.shove, slip = clamp(pose[P.VL], -8, 8) - this.vl;
    if (this.t < 0.07 && Math.abs(pose[P.FLINCH]) > Math.abs(this.shove)) {
      this.shove = pose[P.FLINCH];
      this.p.forEach((p, i) => this.o[i].addScaledVector(this.right, -(more * 3.1 * this.lever(v, p) ** 0.7 + slip) * STEP));
      this.vl += slip;
    }
    this.acc += dt;
    const n = Math.floor(this.acc / STEP);
    for (let j = 1; j <= n; j++) {
      a1.lerpVectors(this.was.p, v.root.position, j / n);
      m.compose(a1, q0.slerpQuaternions(this.was.q, v.root.quaternion, j / n), a2.set(1, 1, 1));
      this.tick(m.clone(), ground);
    }
    this.acc -= n * STEP;
    if (n) {
      this.was.p.copy(v.root.position);
      this.was.q.copy(v.root.quaternion);
    }
  }

  private tick(bike: THREE.Matrix4, ground?: (x: number, z: number) => number) {
    const { p, o, last } = this, N = p.length;
    this.t += STEP;
    a1.set(0, 0, 0);
    let mass = 0;
    for (let i = 0; i < N; i++) {
      a1.addScaledVector(a2.subVectors(p[i], o[i]), 1 / LIGHT[i]);
      mass += 1 / LIGHT[i];
    }
    const mean = a1.multiplyScalar(1 / mass).clone(), since = this.t - this.down, landed = since >= 0, calm = landed ? lerp(0.02, 0.06, smooth(0.7, 1.5, since)) : 0.004;
    // speed turns into a tumble as soon as they land, head over heels or sideways, whichever way they lie
    const pace = Math.hypot(mean.x, mean.z) / STEP, speed = (this.pace = landed ? Math.min(pace, this.pace) : Infinity) === Infinity ? pace : this.pace, roll = landed ? 0.075 * (1 - smooth(0.3, 0.9, since)) * sat(speed / 5) : 0, turn = Math.min(8.5, speed / 0.62) * STEP, middle = V();
    if (roll) for (let i = 0; i < N; i++) middle.addScaledVector(p[i], 1 / LIGHT[i] / mass);
    // dirt swallows a bounce, and nobody speeds up lying down
    const spare = landed ? V(mean.x, 0, mean.z).multiplyScalar(1 - speed / (pace || 1)).setY(Math.max(0, mean.y - 1.7 * STEP)) : V();
    for (let i = 0; i < N; i++) {
      // wild spinning dies down, quickest once the ground has hold of them
      a2.subVectors(p[i], o[i]).lerp(mean, calm);
      if (roll) {
        a3.set(mean.z, 0, -mean.x).multiplyScalar(turn / (speed * STEP || 1)).cross(a4.subVectors(p[i], middle)).add(mean);
        a2.lerp(a3, roll);
      }
      a2.sub(spare);
      const spin = a3.subVectors(a2, mean).length(), most = (landed ? 10 : 13) * STEP;
      if (spin > most) a2.copy(mean).addScaledVector(a3, most / spin);
      last[i].copy(p[i]);
      o[i].copy(p[i]);
      p[i].add(a2);
      p[i].y -= G * STEP * STEP;
    }
    this.frames(p);
    this.muscle();
    this.clear(bike);
    this.hit.fill(0);
    for (let k = 0; k < PASSES; k++) {
      this.joints();
      for (const [a, b, len] of RIGID) this.pull(a, b, len, 1);
      for (const r of REACH) {
        const [a, b, lo, hi] = r as unknown as number[], d = p[a].distanceTo(p[b]);
        if (d < lo) this.pull(a, b, lo, 0.6);
        else if (d > hi) this.pull(a, b, hi, 0.6);
      }
      for (const n of this.pins) p[n.i].lerp(a1.copy(n.at).applyMatrix4(bike), 0.5);
      if (ground) for (let i = 0; i < N; i++) {
        const deep = ground(p[i].x, p[i].z) + THICK[i] - p[i].y;
        if (deep <= 0) continue;
        p[i].y += deep;
        this.hit[i] += deep;
      }
    }
    this.untwist();
    // hands and boots slip once they are stretched too far
    this.pins = this.pins.filter((n) => this.t < n.until && p[n.i].distanceTo(a1.copy(n.at).applyMatrix4(bike)) < 0.09);
    this.touching = false;
    for (let i = 0; i < N; i++) {
      const deep = this.hit[i];
      if (!deep) continue;
      if (i <= HEAD || i === SR || i === SL || i === HR || i === HL) {
        this.touching = true;
        this.contact.copy(p[i]).y -= THICK[i];
        if (this.down === Infinity) {
          this.down = this.t;
          this.thud = Math.max(1, -mean.y / STEP);
        }
      }
      const dx = p[i].x - o[i].x, dz = p[i].z - o[i].z, d = Math.hypot(dx, dz) || 1, grab = Math.min(1, (DRAG[i] * deep) / d);
      o[i].x += dx * grab;
      o[i].z += dz * grab;
      // dirt gives: hardly any bounce
      o[i].y = Math.min(o[i].y, p[i].y) + Math.max(0, o[i].y - p[i].y) * 0.9;
      if (p[i].y - o[i].y > 1.2 * STEP) o[i].y = p[i].y - 1.2 * STEP;
    }
  }

  /** Move two points until they are `len` apart, the lighter one further. */
  private pull(a: number, b: number, len: number, k: number) {
    const A = this.p[a], B = this.p[b], d = a4.subVectors(B, A).length() || 1e-4, w = LIGHT[a] + LIGHT[b];
    a4.multiplyScalar(((d - len) / d) * (k / w));
    A.addScaledVector(a4, LIGHT[a]);
    B.addScaledVector(a4, -LIGHT[b]);
  }
  /** Keep how far `a` is from `b` along `n` between two limits. */
  private limit(a: number, b: number, n: THREE.Vector3, lo: number, hi: number, k = 0.6) {
    const d = a4.subVectors(this.p[a], this.p[b]).dot(n), e = d < lo ? lo - d : d > hi ? hi - d : 0;
    if (!e) return;
    // a joint pushed well past its limit eases back instead of snapping
    const w = (clamp(e, -0.01, 0.01) * k) / (LIGHT[a] + LIGHT[b]);
    this.twist.addScaledVector(a4.cross(n), w);
    this.p[a].addScaledVector(n, w * LIGHT[a]);
    this.p[b].addScaledVector(n, -w * LIGHT[b]);
  }
  /** Joints and muscles push sideways, which would let a body spin itself up out of nothing. Turn all of it back by as much. */
  private untwist() {
    const { p } = this, c = V();
    let mass = 0, xx = 1e-4, yy = 1e-4, zz = 1e-4, xy = 0, xz = 0, yz = 0;
    p.forEach((q, i) => {
      c.addScaledVector(q, 1 / LIGHT[i]);
      mass += 1 / LIGHT[i];
    });
    c.multiplyScalar(1 / mass);
    p.forEach((q, i) => {
      const w = 1 / LIGHT[i], { x, y, z } = a1.subVectors(q, c);
      xx += w * (y * y + z * z);
      yy += w * (x * x + z * z);
      zz += w * (x * x + y * y);
      xy -= w * x * y;
      xz -= w * x * z;
      yz -= w * y * z;
    });
    a2.copy(this.twist).multiplyScalar(-1).applyMatrix3(inertia.set(xx, xy, xz, xy, yy, yz, xz, yz, zz).invert());
    for (const q of p) q.add(a3.crossVectors(a2, a1.subVectors(q, c)));
    this.twist.set(0, 0, 0);
  }

  private frames(p: THREE.Vector3[]) {
    const set = (f: Facing, r: number, l: number, up: THREE.Vector3) => {
      f.x.subVectors(p[r], p[l]).normalize();
      f.z.crossVectors(f.x, up).normalize();
      f.y.crossVectors(f.z, f.x);
    };
    set(this.pelvis, HR, HL, a1.subVectors(p[SPINE], p[HIP]));
    set(this.ribs, SR, SL, a1.addVectors(p[SR], p[SL]).multiplyScalar(0.5).sub(p[CHEST]));
  }
  /** The way a knee points, and the way a forearm folds. `sure` says how clear that is: a limb held straight along its own hinge could be either. */
  private sure = 1;
  private knee(leg: number[], out: THREE.Vector3) {
    out.crossVectors(this.pelvis.x, a3.subVectors(this.p[leg[1]], this.p[leg[0]]).normalize());
    this.sure = smooth(0.25, 0.7, out.length());
    return out.normalize();
  }
  private fold(arm: number[], out: THREE.Vector3) {
    a3.subVectors(this.p[arm[1]], this.p[arm[0]]).normalize();
    out.copy(this.ribs.z).multiplyScalar(-1).addScaledVector(this.ribs.y, 0.4);
    out.addScaledVector(a3, -out.dot(a3));
    this.sure = smooth(0.25, 0.7, out.length());
    return out.normalize();
  }

  /** Nothing bends the wrong way. */
  private joints() {
    const { pelvis, ribs } = this;
    for (const l of LEGS) {
      const [h, k, f, s] = l;
      this.limit(f, k, this.knee(l, a1), -1, -0.015, 0.5 * this.sure);
      this.limit(f, k, pelvis.x, -0.24, 0.24);
      // a thigh goes well forward, a little back, and out to the side, but never up behind the hip
      this.limit(k, h, pelvis.z, -1, 0.13);
      this.limit(k, h, a1.addVectors(pelvis.y, pelvis.z).multiplyScalar(Math.SQRT1_2), -1, -0.06);
      this.limit(k, h, pelvis.x, s > 0 ? -0.2 : -0.27, s > 0 ? 0.27 : 0.2);
    }
    for (const r of ARMS) {
      const [a, e, w, s] = r;
      this.limit(w, e, this.fold(r, a1), 0.015, 1, 0.5 * this.sure);
      this.limit(e, a, ribs.z, -1, 0.15);
      this.limit(e, a, ribs.x, s > 0 ? -0.1 : -1, s > 0 ? 1 : 0.1);
    }
    // a back curls forward much further than it arches
    a1.addVectors(this.p[HIP], this.p[CHEST]).multiplyScalar(0.5).sub(this.p[SPINE]);
    const arch = a1.dot(pelvis.z);
    if (arch > 0.02) {
      const w = (arch - 0.02) * 0.3;
      this.p[SPINE].addScaledVector(pelvis.z, w);
      this.p[HIP].addScaledVector(pelvis.z, -w * 0.5);
      this.p[CHEST].addScaledVector(pelvis.z, -w * 0.5);
    }
  }

  /** Hang on, reach out for the ground, tuck when it comes, then let go. */
  private muscle() {
    const { p, t } = this, since = Math.max(0, t - this.down), air = smooth(0.06, 0.22, t) * (since > 0 ? 0 : 1), tuck = since > 0 ? 1 - smooth(0.35, 0.95, since) : 0, sway = Math.sin(t * 8.5 + this.beat);
    const k = 0.05 * air + 0.075 * tuck;
    if (k <= 0) return;
    const curl = tuck > 0;
    LEGS.forEach(([h, kn, f], i) => {
      const u = i ? sway : -sway;
      this.pull(h, f, curl ? 0.52 : 0.62 + 0.1 * u, k);
      this.pull(kn, CHEST, curl ? 0.46 : 0.56 + 0.07 * u, k * 0.8);
    });
    this.pull(KR, KL, 0.34, k * 0.5);
    this.pull(HEAD, SPINE, curl ? 0.55 : 0.59, k);
    // arms go out toward where they are falling, one ahead of the other
    a2.subVectors(p[CHEST], this.o[CHEST]).normalize().multiplyScalar(0.55).addScaledVector(this.ribs.z, -0.5);
    a2.y -= 0.35;
    a2.addScaledVector(this.right, this.shove * 0.3).normalize();
    for (const [a, , w, s] of ARMS) {
      if (this.pins.some((n) => n.i === w)) continue;
      if (curl) {
        this.pull(w, HEAD, 0.32, k * 0.8);
        continue;
      }
      a1.copy(p[a]).addScaledVector(a2, 0.4 + 0.06 * sway * s).addScaledVector(this.ribs.x, 0.17 * s).sub(p[w]).multiplyScalar(k * 0.9);
      this.twist.addScaledVector(a4.subVectors(p[w], p[CHEST]).cross(a1), 1 / LIGHT[w]);
      p[w].add(a1);
      p[CHEST].addScaledVector(a1, -LIGHT[CHEST] / LIGHT[w]);
    }
  }

  /** Stay out of the bike. A leg on the wrong side of it swings over the seat. */
  private clear(bike: THREE.Matrix4) {
    if (this.t < 0.06) return;
    // once they are down it can shoulder them aside, not launch them
    const calm = this.down < Infinity ? 1 : 0;
    const inv = m.copy(bike).invert(), most = (calm ? 2 : 5) * STEP;
    for (let i = 0; i < this.p.length; i++) {
      const l = a1.copy(this.p[i]).applyMatrix4(inv), wide = 0.13 + THICK[i], top = 0.88 + THICK[i];
      if (Math.abs(l.x) > wide || l.y > top || l.y < 0.1 || Math.abs(l.z) > 0.85) continue;
      const out = wide - Math.abs(l.x), up = top - l.y, wrong = this.shove * l.x < 0 && !calm;
      if (up < out || (wrong && l.y > 0.3)) l.y += Math.min(up, most);
      else l.x += Math.sign(l.x || 1) * Math.min(out, most);
      l.applyMatrix4(bike);
      this.o[i].addScaledVector(a2.subVectors(l, this.p[i]), calm);
      this.p[i].copy(l);
    }
  }

  // --------------------------------------------------------------- drawing
  private readonly at = FROM.map(() => V());
  apply(v: Rig) {
    const u = this.acc / STEP, inv = m.copy(v.root.matrixWorld).invert();
    this.at.forEach((q, i) => q.lerpVectors(this.last[i], this.p[i], u));
    this.middle.lerpVectors(this.at[HIP], this.at[CHEST], 0.5);
    for (const q of this.at) q.applyMatrix4(inv);
    this.frames(this.at);
    this.spread(v, false);
  }
  /** Turn points into bones. The first time, it only notes how head, hands and feet were held. */
  private spread(v: Rig, note: boolean) {
    const { pelvis, ribs, held } = this, at = note ? this.p.map((q) => q.clone().applyMatrix4(m.copy(v.root.matrixWorld).invert())) : this.at;
    if (note) this.frames(at);
    const turn = (f: Facing) => Q().setFromRotationMatrix(m.makeBasis(f.x, f.y, f.z)), qH = turn(pelvis), qC = turn(ribs), ease = smooth(0, 0.3, this.t);
    const end = (n: BoneName, i: number, pos: THREE.Vector3, parent: THREE.Quaternion, loose: THREE.Quaternion) => {
      if (note) held[i] = parent.clone().invert().multiply(v.bone(n).quaternion);
      else v.setBone(n, pos, q0.copy(parent).multiply(held[i]).slerp(loose, ease));
    };
    const neck = V(0, 0.24, 0).applyQuaternion(qC).add(at[CHEST]);
    if (!note) {
      v.setBone('hips', at[HIP], qH);
      v.setBone('spine', at[SPINE], Q().slerpQuaternions(qH, qC, 0.5));
      v.setBone('chest', at[CHEST], qC);
    }
    end('head', 0, neck, qC, aim(Q(), V(0, 1, 0), V(0, 0, 1), V().subVectors(at[HEAD], neck), ribs.z));
    const keep = this.p.map((q) => q.clone());
    this.p.forEach((q, i) => q.copy(at[i]));
    [...ARMS, ...LEGS].forEach((l, j) => {
      const leg = j > 1, [a, b, c, s] = l, L = (leg ? LEG : ARM)[s > 0 ? 0 : 1], R = s > 0 ? 'R' : 'L';
      const upper = V().subVectors(at[b], at[a]), lower = V().subVectors(at[c], at[b]), line = V().subVectors(at[c], at[a]).normalize();
      // the bend itself says which way the limb is turned; a straight one goes by the joint
      const n = leg ? this.knee(l, V()) : this.fold(l, V()).multiplyScalar(-1);
      n.multiplyScalar(0.05).add(upper.clone().addScaledVector(line, -upper.dot(line)));
      const qU = aim(Q(), L.dir0, L.pole0, upper, n), qL = aim(Q(), L.dir0, L.pole0, lower, n);
      if (!note) {
        v.setBone(`${leg ? 'thigh' : 'upperArm'}${R}`, at[a], qU);
        v.setBone(`${leg ? 'shin' : 'foreArm'}${R}`, at[b], qL);
      }
      end(`${leg ? 'foot' : 'hand'}${R}`, j + 1, at[c], qL, leg ? qL.clone().multiply(Q().setFromAxisAngle(V(1, 0, 0), -0.4)) : qL.clone());
    });
    this.p.forEach((q, i) => q.copy(keep[i]));
    if (note) this.frames(this.p);
  }
}
