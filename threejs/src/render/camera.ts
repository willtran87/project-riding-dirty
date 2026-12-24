import * as THREE from 'three';
import { clamp, damp, lerp, sat, smooth, wrapPi } from '../core/math';
import { POSE as P, type Pose } from '../sim/pose';
import type { Course } from '../world/course';
import type { Terrain } from '../world/terrain';

export type CamMode = 'CHASE' | 'CLOSE' | 'HELMET' | 'TV';
export const CAM_MODES: CamMode[] = ['CHASE', 'CLOSE', 'HELMET', 'TV'];
const A = new THREE.Vector3(), B = new THREE.Vector3();

/** Follows the player. Everything is smoothed in heading space so it never whips through corners. */
export class CameraRig {
  mode: CamMode = 'CHASE';
  shakeScale = 1;
  fovBase = 62;
  private yaw = 0;
  private readonly look = new THREE.Vector3();
  private y = 0;
  private dist = 5;
  private fov = 62;
  private trauma = 0;
  private kick = 0;
  private roll = 0;
  private t = 0;
  private fresh = true;
  private readonly tvPos = new THREE.Vector3();
  private tvS = -1;
  lookBack = false;

  constructor(readonly cam: THREE.PerspectiveCamera) {}

  reset() {
    this.fresh = true;
    this.trauma = 0;
    this.tvS = -1;
  }
  shake(v: number) {
    this.trauma = Math.min(1, this.trauma + v);
  }
  punch(v: number) {
    this.kick = Math.min(1, this.kick + v);
  }

  /** `body` is where a fallen rider is. The camera leaves the bike to it and stays with them, standing back so both are in view. */
  follow(p: Pose, dt: number, terrain: Terrain, course: Course, head: THREE.Vector3 | null, body: THREE.Vector3 | null = null) {
    this.t += dt;
    this.trauma = Math.max(0, this.trauma - dt * 1.7);
    this.kick = damp(this.kick, 0, 3, dt);
    const down = body ? smooth(0, 0.4, p[P.CRASH]) : 0, cam = this.cam, v = Math.max(0, p[P.VT]);
    const x = lerp(p[P.X], body?.x ?? 0, down), y = lerp(p[P.Y], (body?.y ?? 0) + 0.2, down), z = lerp(p[P.Z], body?.z ?? 0, down);
    const apart = body ? down * Math.min(7, Math.hypot(body.x - p[P.X], body.z - p[P.Z])) : 0;
    const back = this.lookBack ? Math.PI : 0;
    // from inside the helmet, clip the collar and shoulders away
    const near = this.mode === 'HELMET' && head ? 0.44 : 0.12;
    if (cam.near !== near) {
      cam.near = near;
      cam.updateProjectionMatrix();
    }
    if (this.mode === 'TV') return this.tv(x, y, z, dt, terrain, course);
    if (this.mode === 'HELMET' && head) {
      cam.rotation.order = 'YXZ';
      cam.position.copy(head);
      cam.position.x += -Math.sin(p[P.YAW]) * 0.27;
      cam.position.z += -Math.cos(p[P.YAW]) * 0.27;
      cam.position.y += 0.13;
      this.yaw = this.fresh ? p[P.YAW] : this.yaw + wrapPi(p[P.YAW] - this.yaw) * (1 - Math.exp(-16 * dt));
      cam.rotation.set(clamp(p[P.PITCH] * 0.55, -0.6, 0.6) - 0.2, this.yaw + back - p[P.STEER] * 0.06, -p[P.ROLL] * 0.42);
      this.setFov(this.fovBase + 16 + v * 0.35, dt);
      this.applyShake(0.5);
      this.fresh = false;
      return;
    }
    const close = this.mode === 'CLOSE';
    const air = p[P.AIR] > 0.1;
    // blend heading between where the bike points and where it is going
    const slip = Math.atan2(p[P.VL], Math.max(v, 4));
    const heading = p[P.YAW] - slip * 0.6;
    if (this.fresh) this.yaw = heading;
    this.yaw = wrapPi(this.yaw + wrapPi(heading - this.yaw) * (1 - Math.exp(-(air ? 1.6 : 4.6) * (1 - down) * dt)));
    const yaw = this.yaw + back;
    this.dist = damp(this.dist, (close ? 3.15 : 4.55) + v * 0.035 + (p[P.BOOST] === 1 ? 0.7 : 0) + apart * 0.7, 4, dt);
    const h = (close ? 1.25 : 1.78) + v * 0.012;
    if (this.fresh) this.y = y;
    this.y = damp(this.y, y, air ? 7 : 11, dt);
    const gy = this.y;
    const s = Math.sin(yaw), c = Math.cos(yaw);
    A.set(x + s * this.dist, gy + h, z + c * this.dist);
    // never below the ground, and see over the lip ahead
    let floor = terrain.height(A.x, A.z) + 0.75;
    floor = Math.max(floor, terrain.height((A.x + x) / 2, (A.z + z) / 2) + 0.95);
    A.y = Math.max(A.y, floor);
    if (this.fresh) cam.position.copy(A);
    else {
      cam.position.x = A.x;
      cam.position.z = A.z;
      cam.position.y = damp(cam.position.y, A.y, 13, dt);
      cam.position.y = Math.max(cam.position.y, floor - 0.2);
    }
    const ahead = lerp(3.6 + v * 0.16, 1.2, down);
    B.set(x - s * ahead, gy + 0.62, z - c * ahead);
    B.y += clamp(terrain.height(B.x, B.z) + 0.9 - B.y, -2.4, 2.4) * 0.35;
    if (this.fresh) this.look.copy(B);
    this.look.x = B.x;
    this.look.z = B.z;
    this.look.y = damp(this.look.y, B.y, 9, dt);
    cam.up.set(0, 1, 0);
    cam.lookAt(this.look);
    this.roll = damp(this.roll, -p[P.ROLL] * 0.1, 5, dt);
    cam.rotateZ(this.roll);
    this.setFov(this.fovBase + lerp(0, 15, sat((v - 8) / 24)) + (p[P.BOOST] === 1 ? 7 : 0) + this.kick * 6, dt);
    this.applyShake(1);
    this.fresh = false;
  }

  /** Trackside operator: picks a spot ahead, pans and zooms, then cuts to the next. */
  private tv(x: number, y: number, z: number, dt: number, terrain: Terrain, course: Course) {
    const pr = course.project(x, z, -1, { s: 0, d: 0, i: 0 });
    A.set(x, y + 0.4, z);
    const gone = this.tvPos.distanceTo(A) > 58;
    if (this.tvS < 0 || this.fresh || (gone && pr.s > this.tvS)) {
      const s = course.wrap(pr.s + 26), k = course.sample(course.k, s), side = Math.abs(k) > 0.008 ? -Math.sign(k) : Math.floor(s / 50) % 2 ? 1 : -1;
      const q = course.pointAt(s, side * (course.hw + 3.6), { x: 0, z: 0 });
      this.tvS = s;
      this.tvPos.set(q.x, terrain.height(q.x, q.z) + 1.5 + (Math.floor(s / 80) % 3) * 0.9, q.z);
      this.look.copy(A);
    }
    this.cam.position.copy(this.tvPos);
    this.look.x = damp(this.look.x, A.x, 14, dt);
    this.look.y = damp(this.look.y, A.y, 10, dt);
    this.look.z = damp(this.look.z, A.z, 14, dt);
    this.cam.up.set(0, 1, 0);
    this.cam.lookAt(this.look);
    this.fov = damp(this.fov, clamp(2 * Math.atan(3.6 / Math.max(6, this.tvPos.distanceTo(A))) * 57.3, 13, 58), 3, dt);
    this.cam.fov = this.fov;
    this.cam.updateProjectionMatrix();
    this.fresh = false;
  }

  private setFov(f: number, dt: number) {
    this.fov = this.fresh ? f : damp(this.fov, f, 5, dt);
    this.cam.fov = this.fov;
    this.cam.updateProjectionMatrix();
  }
  private applyShake(k: number) {
    const a = this.trauma * this.trauma * this.shakeScale * k;
    if (a < 0.001) return;
    const n = (f: number, q: number) => Math.sin(this.t * f + q) * Math.sin(this.t * f * 0.73 + q * 2.1);
    this.cam.position.y += n(43, 1) * a * 0.24;
    this.cam.rotateX(n(37, 2) * a * 0.03);
    this.cam.rotateY(n(41, 5) * a * 0.024);
    this.cam.rotateZ(n(31, 9) * a * 0.03);
  }
}
