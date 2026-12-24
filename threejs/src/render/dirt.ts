import * as THREE from 'three';
import { sat } from '../core/math';
import { COM_H } from '../sim/bike';
import { POSE as P, SURFACES, type Pose } from '../sim/pose';
import { SURFACE } from '../world/course';
import type { World } from '../world/loader';
import type { BikeView } from './bikeview';
import type { Stage } from './stage';

const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), C1 = new THREE.Color();
const TINT: Partial<Record<(typeof SURFACES)[number], number>> = { SAND: 0xd8b27a, MUD: 0x3d2b1c, GRASS: 0x6d6238, GRAVEL: 0x8d8478, ROCK: 0x8d8478 };

/** What bikes do to the ground: roost, dust, splashes and tyre marks, worked out from poses alone. */
export class Dirt {
  private readonly tint = new THREE.Color();
  constructor(private readonly stage: Stage, private readonly world: World) {}

  get dry() {
    return 1 - this.stage.sky.look.wet;
  }
  tintFor(p: Pose, out = this.tint) {
    const t = TINT[SURFACES[p[P.SURF]]];
    out.copy(this.stage.view!.dirt);
    return t === undefined ? out : out.lerp(C1.set(t), 0.75);
  }

  /** The trail behind one bike this frame. `i` tells their marks apart. */
  ride(i: number, p: Pose, v: BikeView, dt: number, dist: number) {
    const surf = SURFACES[p[P.SURF]], fx = this.stage.fx, sp = SURFACE[surf], vt = p[P.VT], tint = this.tintFor(p);
    const T = this.world.terrain, yaw = p[P.YAW], far = dist > 45 ? 0.4 : 1;
    if (p[P.GR] && vt > 1.5 && p[P.CRASH] <= 0) {
      v.point(0, -COM_H, 0.8, V1);
      V1.y = T.height(V1.x, V1.z) + 0.03;
      V2.set(Math.sin(yaw) - Math.cos(yaw) * p[P.SLIDE] * Math.sign(p[P.VL]) * 0.6, 0, Math.cos(yaw) + Math.sin(yaw) * p[P.SLIDE] * Math.sign(p[P.VL]) * 0.6);
      const amt = sat(p[P.SPIN] * 0.85 + p[P.THR] * 0.2 * sat(vt / 7) + p[P.SLIDE] * 0.55) * sp.roost;
      if (surf === 'WATER') {
        if (Math.random() < dt * 24 * far) fx.splash(V1, sat(vt / 16) * 0.5);
      } else if (amt > 0.05) fx.roost(V1, V2, amt * far, tint, surf === 'MUD' ? 0 : this.dry, dt);
      if (surf !== 'MUD' && surf !== 'WATER') fx.puff(V1, V2, sat(vt / 24) * 0.2 * this.dry * sp.roost * far, tint, dt, 1);
      if (surf !== 'WATER' && surf !== 'ROCK') fx.marks.add(i * 2, V1.x, V1.y, V1.z, Math.cos(yaw), -Math.sin(yaw), 0.065 + p[P.SLIDE] * 0.03, 0.55 + amt * 0.4);
      v.dirt = Math.min(0.6, v.dirt + dt * 0.0035 * sp.roost * (surf === 'MUD' ? 6 : 1));
      if (surf === 'WATER') v.dirt = Math.max(0.05, v.dirt - dt * 0.25);
    }
    if (p[P.GF] && vt > 1.5 && p[P.CRASH] <= 0 && dist < 45 && surf !== 'WATER') {
      v.point(0, -COM_H, -0.72, V1);
      fx.marks.add(i * 2 + 1, V1.x, T.height(V1.x, V1.z) + 0.03, V1.z, Math.cos(yaw), -Math.sin(yaw), 0.045, 0.5);
    }
    if (p[P.CRASH] <= 0) return;
    // the bike ploughs along on its side, and the rider leaves a trail of their own
    const floor = T.height(p[P.X], p[P.Z]), body = v.fallen;
    if (p[P.CRASH] < 0.9 && vt > 3 && p[P.Y] - floor < 0.6) fx.puff(V1.set(p[P.X], floor + 0.1, p[P.Z]), V2.set(0, 0, 0), 0.9 * this.dry, tint, dt, 1);
    if (!body || surf === 'WATER') return;
    V1.copy(body.contact);
    if (body.thud) fx.burst(V1, 0.2 + sat(body.thud / 9) * 0.5, tint, this.dry);
    else if (body.touching && body.pace > 2 && dist < 80) fx.puff(V1, V2.set(0, 0, 0), sat(body.pace / 12) * 0.6 * this.dry * far, tint, dt, 1);
    body.thud = 0;
  }
  /** A bike or a rider coming down hard. */
  burst(p: Pose, k: number) {
    const c = this.stage.camera.position;
    if (Math.hypot(p[P.X] - c.x, p[P.Z] - c.z) > 80) return;
    V1.set(p[P.X], this.world.terrain.height(p[P.X], p[P.Z]) + 0.05, p[P.Z]);
    if (SURFACES[p[P.SURF]] === 'WATER') this.stage.fx.splash(V1, 0.4 + k);
    else this.stage.fx.burst(V1, 0.25 + k * 0.8, this.tintFor(p), this.dry);
  }
  splash(p: Pose, k: number) {
    this.stage.fx.splash(V1.set(p[P.X], p[P.Y] - 0.5, p[P.Z]), 0.4 + k);
  }
  /** Dust off their gear where a boot lands. */
  boot(from: Pose, to: Pose, down: boolean) {
    V1.set(to[P.X] + (from[P.X] - to[P.X]) * 0.35, to[P.Y] + 0.32, to[P.Z] + (from[P.Z] - to[P.Z]) * 0.35);
    // it hangs around them, so it moves with them at first
    const yaw = to[P.YAW], v = to[P.VT] * 0.7;
    this.stage.fx.puff(V1, V2.set(-Math.sin(yaw) * v, 0, -Math.cos(yaw) * v), down ? 0.5 : 0.3, this.tintFor(to), 0.4, 1);
  }
}
