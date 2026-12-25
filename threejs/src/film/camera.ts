import * as THREE from 'three';
import { lerp, smooth } from '../core/math';
import { POSE as P, type Pose } from '../sim/pose';
import type { BikeView } from '../render/bikeview';
import type { World } from '../world/loader';

/** A number, or one that moves from the first to the second over the shot. */
export type N = number | [number, number];
export interface Lens {
  pos: THREE.Vector3;
  look: THREE.Vector3;
  fov: number;
  /** Radians, + leans the picture clockwise. */
  roll: number;
  /** Bolted to a bike, so it may skim the ground. */
  fixed: boolean;
}
/** What a shot's camera can work from. */
export interface Frame {
  /** 0..1 through the shot, and seconds since the cut. */
  u: number;
  t: number;
  world: World;
  poses: Pose[];
  views: BikeView[];
  /** Heading of each rider without the twitches. */
  yaw: number[];
  /** Which way the sun is. */
  sun: THREE.Vector3;
  /** Where a rider is at another moment, in seconds from the take's mark. */
  peek: (who: number, t: number) => THREE.Vector3;
}
export type Cam = (f: Frame, o: Lens) => void;

const A = { x: 0, z: 0 }, V = new THREE.Vector3();
const ease = (u: number) => lerp(u, smooth(0, 1, u), 0.7);
export const mix = (n: N | undefined, u: number, d = 0) => (n === undefined ? d : typeof n === 'number' ? n : lerp(n[0], n[1], ease(u)));
/** Vertical angles are for a 16:9 screen. A narrow one opens up so the subject still fits across. */
export const fitFov = (fov: number, aspect: number) => {
  const want = 16 / 9, k = aspect >= want ? 1 : lerp(1, want / aspect, 0.62);
  return Math.min(100, (2 * Math.atan(Math.tan((fov * Math.PI) / 360) * k) * 360) / (2 * Math.PI));
};

interface Around {
  /** Radians round the rider: 0 behind, 1.57 on their right, 3.14 in front. */
  turn: N;
  pitch: N;
  dist: N;
  fov: N;
  /** Moves the point looked at: up, across, ahead. */
  y?: N;
  x?: N;
  z?: N;
  roll?: N;
}
/** Travels with a rider. */
export const around = (who: number, a: Around): Cam => (f, o) => {
  const p = f.poses[who], yaw = f.yaw[who], turn = yaw + mix(a.turn, f.u), pitch = mix(a.pitch, f.u), d = mix(a.dist, f.u), c = Math.cos(pitch), x = mix(a.x, f.u), z = mix(a.z, f.u);
  o.look.set(p[P.X] + Math.cos(yaw) * x - Math.sin(yaw) * z, p[P.Y] + 0.2 + mix(a.y, f.u), p[P.Z] - Math.sin(yaw) * x - Math.cos(yaw) * z);
  o.pos.set(o.look.x + Math.sin(turn) * d * c, o.look.y + Math.sin(pitch) * d, o.look.z + Math.cos(turn) * d * c);
  o.fov = mix(a.fov, f.u);
  o.roll = mix(a.roll, f.u);
};

interface Post {
  /** Metres along the course, across it (+ is right) and over the ground. */
  s: N;
  d: N;
  h: N;
  fov: N;
  y?: N;
  /** Aim this far ahead of the rider, in seconds. */
  lead?: number;
  roll?: N;
}
/** Stands beside the course and pans with a rider. */
export const trackside = (who: number, a: Post): Cam => (f, o) => {
  const c = f.world.course, p = f.poses[who], lead = a.lead ?? 0, v = p[P.VT] * lead;
  c.pointAt(c.wrap(mix(a.s, f.u)), mix(a.d, f.u), A);
  o.pos.set(A.x, f.world.terrain.height(A.x, A.z) + mix(a.h, f.u), A.z);
  o.look.set(p[P.X] - Math.sin(p[P.YAW]) * v, p[P.Y] + 0.2 + mix(a.y, f.u), p[P.Z] - Math.cos(p[P.YAW]) * v);
  o.fov = mix(a.fov, f.u);
  o.roll = mix(a.roll, f.u);
};
/** Stands where a rider will cross the sun at moment `at`. `x` moves the point looked at across, in metres. */
export const against = (who: number, a: { at: number; dist: number; fov: N; follow?: number; x?: N; y?: N }): Cam => (f, o) => {
  const then = f.peek(who, a.at);
  o.pos.copy(then).addScaledVector(f.sun, -a.dist);
  const p = f.poses[who];
  // hold on the sun and only drift with the rider
  o.look.copy(then).lerp(V.set(p[P.X], p[P.Y], p[P.Z]), a.follow ?? 0.5);
  const x = mix(a.x, f.u), k = Math.hypot(f.sun.x, f.sun.z) || 1;
  o.look.x -= (f.sun.z / k) * x;
  o.look.z += (f.sun.x / k) * x;
  o.look.y += mix(a.y, f.u);
  o.fov = mix(a.fov, f.u);
};
/** Fastened to the bike. Metres in the bike's own space: right, up, back. */
export const bolted = (who: number, at: [N, N, N], look: [N, N, N], fov: N): Cam => (f, o) => {
  const v = f.views[who], g = (a: [N, N, N], out: THREE.Vector3) => v.point(mix(a[0], f.u), mix(a[1], f.u), mix(a[2], f.u), out);
  g(at, o.pos);
  g(look, o.look);
  o.fov = mix(fov, f.u);
  o.roll = -f.poses[who][P.ROLL] * 0.4;
  o.fixed = true;
};
