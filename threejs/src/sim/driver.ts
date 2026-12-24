import { clamp, lerp, sat, wrapPi } from '../core/math';
import type { Bike, Controls } from './bike';
import { idle } from './bike';

export interface DriverSkill {
  /** 0..1: how much of the speed profile gets used. */
  pace: number;
  corner: number;
  jump: number;
  consistency: number;
  aggression: number;
  start: number;
}

/** Follows the racing line with the same controls a player has. */
export class Driver {
  /** Tactical lane offset added to the racing line. */
  lane = 0;
  laneTarget = 0;
  /** Added by the race director, metres per second. */
  push = 0;
  private stuck = 0;
  private mistake = 0;
  private hold = 0;
  readonly out: Controls = idle();
  private seed: number;

  constructor(readonly bike: Bike, public skill: DriverSkill, seed = 1, public reverse = false) {
    this.seed = seed;
  }

  private rand() {
    this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0;
    return this.seed / 4294967296;
  }

  update(dt: number, profile: Float32Array): Controls {
    const b = this.bike, c = b.course, o = this.out, sk = this.skill, dir = this.reverse ? -1 : 1;
    o.flow = o.tech = o.kick = false;
    o.trick = null;
    o.shift = 0;
    o.lean = 0;
    this.lane += clamp(this.laneTarget - this.lane, -2.6 * dt, 2.6 * dt);
    const v = Math.max(b.vT, 0);
    const look = clamp(3.5 + v * 0.42, 5, 17);
    const s = b.proj.s;
    const lim = c.hw - 1.1;
    const d = clamp(c.sample(c.line, s + look * dir) + this.lane, -lim, lim);
    const tgt = c.pointAt(s + look * dir, d, TMP);
    const want = Math.atan2(-(tgt.x - b.x), -(tgt.z - b.z));
    const err = wrapPi(want - b.yaw);
    // pure pursuit: curvature to reach the target, expressed as steering effort
    const k = (2 * Math.sin(err)) / look;
    const grip = 15 * b.spec.grip * b.gripMod;
    const maxRate = Math.min(v / 3.6, grip / Math.max(v, 3.5), 3);
    o.steer = clamp((-k * Math.max(v, 3)) / Math.max(maxRate, 0.2), -1, 1) * (b.grounded ? 1 : 0);

    if (this.mistake > 0) this.mistake -= dt;
    else if (this.rand() < (1 - sk.consistency) * 0.055 * dt) this.mistake = 0.5 + this.rand() * 0.8;
    const slack = this.mistake > 0 ? 0.8 : 1;
    const prev = c.sample(profile, s + (4 + v * 0.22) * dir), here = c.sample(profile, s);
    const target = Math.min(prev, here * 1.06) * slack * lerp(0.94, 1, sk.corner) * Math.sqrt(b.gripMod) + this.push;
    const dv = target - v;
    o.throttle = b.grounded ? sat(0.5 + dv * 0.7) : 0.3;
    o.brake = b.grounded && dv < -1.2 ? sat((-dv - 1.2) * 0.4) : 0;

    // load the suspension up a face and release at the lip
    const rise = c.sample(c.relief, s + dir * (3 + v * 0.1)) - c.sample(c.relief, s);
    if (b.grounded && rise > 0.35 && sk.jump > 0.8 && v > 12) this.hold = 0.12;
    this.hold -= dt;
    o.preload = this.hold > 0 && b.grounded && b.slopePitch < 0.3;

    if (v < 1.6 && b.grounded && !b.frozen) this.stuck += dt;
    else this.stuck = 0;
    return o;
  }

  get isStuck() {
    return this.stuck > 2.2 || (Math.abs(this.bike.proj.d) > this.bike.course.hw + 9 && this.bike.speed < 9);
  }
  clearStuck() {
    this.stuck = 0;
  }
}
const TMP = { x: 0, z: 0 };
