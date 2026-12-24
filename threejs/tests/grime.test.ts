import { describe, expect, it } from 'vitest';
import { CLEAN, FILTHY, soil, sprayOn, type Grime } from '../src/render/grime';
import { POSE as P, POSE_N, SURFACES, type Pose } from '../src/sim/pose';
import type { SurfaceKind } from '../src/data/tracks';
import { makeRace, ride } from './helpers';

const pose = (surf: SurfaceKind, o: Partial<Record<keyof typeof P, number>> = {}): Pose => {
  const p = new Float32Array(POSE_N);
  p[P.SURF] = SURFACES.indexOf(surf);
  p[P.GR] = p[P.GF] = p[P.THR] = 1;
  p[P.VT] = 18;
  for (const k in o) p[P[k as keyof typeof P]] = o[k as keyof typeof P]!;
  return p;
};
const after = (sec: number, p: Pose, o: { wet?: number; spray?: number; from?: Grime; fps?: number } = {}) => {
  const g = { ...(o.from ?? { dirt: CLEAN, mud: 0 }) }, dt = 1 / (o.fps ?? 60);
  for (let t = 0; t < sec - dt / 2; t += dt) soil(g, p, dt, o.wet ?? 0, o.spray);
  return g;
};

describe('getting dirty', () => {
  it('cakes riders in mud far faster than a dry track dusts them', () => {
    const dry = after(4, pose('PACKED')), mud = after(4, pose('MUD'));
    expect(dry.mud).toBe(0);
    expect(mud.mud).toBeGreaterThan((dry.dirt - CLEAN) * 5);
  });

  it('turns the whole track to mud in the rain', () => {
    const g = after(60, pose('PACKED'), { wet: 1 });
    expect(g.mud).toBeGreaterThan(0.25);
    expect(g.mud).toBeGreaterThan(g.dirt);
  });

  it('makes a crash cost more than half a minute of riding', () => {
    const g = { dirt: CLEAN, mud: 0 };
    for (let t = 1 / 60; t < 2.4; t += 1 / 60) soil(g, pose('PACKED', { CRASH: t, VT: Math.max(0, 14 - t * 9), GR: 0 }), 1 / 60, 0);
    expect(g.dirt).toBeGreaterThan(after(30, pose('PACKED')).dirt);
  });

  it('rinses off a little in a creek, not all of it', () => {
    const from = { dirt: 0.5, mud: 0.6 }, g = after(0.8, pose('WATER'), { from });
    expect(g.mud).toBeLessThan(from.mud);
    expect(g.mud).toBeGreaterThan(from.mud * 0.7);
  });

  it('never buries anyone, and is the same at any frame rate', () => {
    const g = after(900, pose('MUD'), { spray: 1.5 });
    expect(Math.max(g.mud, g.dirt)).toBeLessThanOrEqual(FILTHY);
    expect(after(5, pose('MUD'), { fps: 30 }).mud).toBeCloseTo(after(5, pose('MUD'), { fps: 120 }).mud, 5);
  });

  it('leaves a rider alone while standing still or in the air', () => {
    expect(after(20, pose('MUD', { VT: 0 }))).toEqual({ dirt: CLEAN, mud: 0 });
    expect(after(20, pose('MUD', { GR: 0 }))).toEqual({ dirt: CLEAN, mud: 0 });
  });

  it('sprays whoever is right behind, not beside, ahead or far back', () => {
    // yaw 0 faces -z, so behind is +z
    const lead = pose('LOAM', { SPIN: 1 }), at = (X: number, Z: number) => sprayOn([lead, pose('LOAM', { X, Z, THR: 0 })], 1);
    expect(at(0, 3)).toBeGreaterThan(0.5);
    expect(at(0, 6)).toBeLessThan(at(0, 3));
    for (const [x, z] of [[3, 1], [0, -3], [0, 14]]) expect(at(x, z), `${x}, ${z}`).toBe(0);
  });

  it('leaves everyone filthy by the end of Pine Ridge', () => {
    const race = makeRace('PINE_RIDGE', { autopilot: true }), all = race.entrants.map(() => ({ dirt: CLEAN, mud: 0 })), step = race.step.bind(race);
    race.step = (c) => {
      step(c);
      if (race.player.finish === null) all.forEach((g, i) => soil(g, race.poses[i], 1 / 120, 0, sprayOn(race.poses, i)));
    };
    ride(race);
    for (const g of all) expect(g.mud).toBeGreaterThan(0.45);
  });
});
