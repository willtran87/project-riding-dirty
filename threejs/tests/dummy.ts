import * as THREE from 'three';
import { POSE as P, POSE_N, capture, type Pose } from '../src/sim/pose';
import { Bike, COM_H, STOCK } from '../src/sim/bike';
import { Ragdoll, type Rig } from '../src/render/ragdoll';
import type { BoneName } from '../src/render/skeleton';
import type { Terrain } from '../src/world/terrain';
import { world } from './helpers';

/** The rider as they sit in the attack position: where each bone is on the bike, then how it is turned. */
const RIDING: Record<BoneName, number[]> = {
  hips: [0, 1.18, 0.29, -0.299, 0, 0, 0.954], spine: [0, 1.286, 0.216, -0.427, 0, 0, 0.904], chest: [0, 1.401, 0.077, -0.505, 0, 0, 0.863], head: [0, 1.519, -0.132, -0.109, 0, 0, 0.994],
  upperArmR: [0.19, 1.479, -0.063, -0.482, 0.184, -0.184, 0.837], foreArmR: [0.423, 1.348, -0.098, -0.245, 0.685, -0.453, 0.514], handR: [0.336, 1.148, -0.219, 0.028, 0.649, 0.185, 0.738],
  upperArmL: [-0.19, 1.479, -0.063, -0.482, -0.184, 0.184, 0.837], foreArmL: [-0.423, 1.348, -0.098, -0.245, -0.685, 0.453, 0.514], handL: [-0.336, 1.148, -0.219, 0.028, -0.649, -0.185, 0.738],
  thighR: [0.1, 1.155, 0.307, 0.377, -0.132, 0.071, 0.914], shinR: [0.196, 0.859, 0.025, -0.141, -0.15, -0.006, 0.979], footR: [0.175, 0.475, 0.135, 0.03, -0.07, 0.002, 0.997],
  thighL: [-0.1, 1.155, 0.307, 0.377, 0.132, -0.071, 0.914], shinL: [-0.196, 0.859, 0.025, -0.141, 0.15, 0.006, 0.979], footL: [-0.175, 0.475, 0.135, 0.03, 0.07, -0.002, 0.997],
};

/** A bike and rider made of bones alone, for falls without a screen. */
export class Dummy implements Rig {
  readonly root = new THREE.Group();
  readonly bones = Object.fromEntries(Object.entries(RIDING).map(([n, v]) => {
    const o = new THREE.Object3D();
    o.position.fromArray(v);
    o.quaternion.fromArray(v, 3).normalize();
    return [n, o];
  })) as Record<BoneName, THREE.Object3D>;
  bone(n: BoneName) {
    return this.bones[n];
  }
  boneWorld(n: BoneName, out: THREE.Vector3) {
    return out.copy(this.bones[n].position).applyMatrix4(this.root.matrixWorld);
  }
  setBone(n: BoneName, pos: THREE.Vector3, q: THREE.Quaternion) {
    this.bones[n].position.copy(pos);
    this.bones[n].quaternion.copy(q);
  }
  holding() {
    return true;
  }
  place(p: Pose) {
    this.root.quaternion.setFromEuler(new THREE.Euler(p[P.PITCH], p[P.YAW], -p[P.ROLL], 'YXZ'));
    this.root.position.set(0, -COM_H, 0).applyQuaternion(this.root.quaternion).add(new THREE.Vector3(p[P.X], p[P.Y], p[P.Z]));
    this.root.updateMatrixWorld(true);
  }
}

export type How = 'left' | 'right' | 'over' | 'loop' | 'case' | 'wall' | 'high';
export const HOWS: How[] = ['left', 'right', 'over', 'loop', 'case', 'wall', 'high'];
/** Drops a rider on level ground, `sec` long, drawn at `fps`. Calls back after every frame. */
export function drop(how: How, o: { speed?: number; sec?: number; fps?: number; seedX?: number }, each: (d: Dummy, t: number, rag: Ragdoll, b: Bike) => void) {
  const flat = { height: () => 0, normal: (_x: number, _z: number, n: { x: number; y: number; z: number }) => Object.assign(n, { x: 0, y: 1, z: 0 }) } as unknown as Terrain;
  const { speed = 14, sec = 2.3, fps = 60, seedX = 0 } = o, b = new Bike(STOCK, world('MESA').course, flat), p = new Float32Array(POSE_N), d = new Dummy();
  b.placeAt(seedX, 0, 0.4, speed);
  (b as unknown as { invuln: number }).invuln = 0;
  if (how === 'over') Object.assign(b, { y: b.y + 0.35, vy: 1.5, pitch: -1.05, wPitch: -2 });
  if (how === 'loop') Object.assign(b, { y: b.y + 0.15, vy: 1, pitch: 1.3, wPitch: 2 });
  if (how === 'case') Object.assign(b, { vy: -7, pitch: -0.4 });
  if (how === 'high') Object.assign(b, { y: 3.5, vy: 2, pitch: 0.15, roll: 0.3 });
  if (how === 'wall') Object.assign(b, { vx: b.vx * 0.2, vz: b.vz * 0.2 });
  b.vT = Math.hypot(b.vx, b.vz);
  if (how === 'left' || how === 'right') {
    const k = how === 'right' ? 1 : -1;
    b.shaken = 1;
    b.takeKick(Math.cos(b.yaw) * k, -Math.sin(b.yaw) * k, 1, 1, '');
  } else b.crash('');
  d.place(capture(b, p));
  let rag: Ragdoll | null = null, acc = 0;
  for (let f = 1; f <= sec * fps; f++) {
    for (acc += 1 / fps; acc >= 1 / 120; acc -= 1 / 120) b.step(1 / 120, null as never);
    d.place(capture(b, p));
    if (rag) rag.step(1 / fps, d, p, () => 0);
    else rag = new Ragdoll(d, p);
    rag.apply(d);
    each(d, f / fps, rag, b);
  }
}
