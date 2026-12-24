import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { drop, HOWS, type How } from './dummy';

const BONES: [string, string, number][] = [['upperArmR', 'foreArmR', 0.27], ['foreArmR', 'handR', 0.25], ['upperArmL', 'foreArmL', 0.27], ['foreArmL', 'handL', 0.25], ['thighR', 'shinR', 0.42], ['shinR', 'footR', 0.4], ['thighL', 'shinL', 0.42], ['shinL', 'footL', 0.4], ['spine', 'chest', 0.18]];
type At = Record<string, THREE.Vector3>;
/** Every joint in the world, frame by frame. */
function film(how: How, o: { speed?: number; sec?: number; fps?: number; seedX?: number } = {}) {
  const frames: { t: number; at: At; bad: boolean }[] = [];
  drop(how, o, (d, t) => {
    const at: At = {};
    let bad = false;
    for (const [n, b] of Object.entries(d.bones)) {
      at[n] = b.position.clone().applyMatrix4(d.root.matrixWorld);
      bad ||= ![...at[n].toArray(), ...b.quaternion.toArray()].every(Number.isFinite);
    }
    frames.push({ t, at, bad });
  });
  return frames;
}
const runs = HOWS.flatMap((how) => [6, 14, 24].flatMap((speed) => [0, 1.37, 2.74].map((seedX) => ({ how, speed, seedX, frames: film(how, { speed, seedX, sec: 3 }) }))));

describe('falling off', () => {
  it('keeps limbs the right length and above the ground', () => {
    for (const { how, speed, frames } of runs) for (const { t, at, bad } of frames) {
      expect(bad, `${how} at ${speed}`).toBe(false);
      for (const [a, b, len] of BONES) expect(Math.abs(at[a].distanceTo(at[b]) - len) / len, `${how} at ${speed}, ${a} at ${t.toFixed(2)} s`).toBeLessThan(0.3);
      for (const n in at) expect(at[n].y, `${how} at ${speed}, ${n} at ${t.toFixed(2)} s`).toBeGreaterThan(-0.12);
    }
  });

  it('never throws anyone back into the air once they are down', () => {
    for (const { how, speed, frames } of runs) {
      const down = frames.findIndex((f) => f.at.hips.y < 0.3 || f.at.chest.y < 0.3), after = frames.slice(down + 3);
      expect(down, `${how} at ${speed} came down`).toBeGreaterThan(0);
      expect(Math.max(...after.map((f) => f.at.hips.y)), `${how} at ${speed}`).toBeLessThan(1);
    }
  });

  it('has no sudden snaps', () => {
    let snaps = 0, n = 0;
    for (const { frames } of runs) for (let i = 8; i < frames.length; i++) for (const b in frames[i].at) {
      const [p, q, r] = [frames[i - 2], frames[i - 1], frames[i]].map((f) => f.at[b]);
      n++;
      if (r.clone().sub(q).sub(q.clone().sub(p)).length() * 60 > 16) snaps++;
    }
    expect(snaps / n).toBeLessThan(0.0002);
  });

  it('goes the way the boot sent them', () => {
    for (const [how, sign] of [['left', -1], ['right', 1]] as const) {
      const [a, b] = [0, 30].map((i) => runs.find((r) => r.how === how && r.speed === 14)!.frames[i].at.chest), yaw = 0.4;
      expect(((b.x - a.x) * Math.cos(yaw) - (b.z - a.z) * Math.sin(yaw)) * sign).toBeGreaterThan(1);
    }
  });

  it('tumbles, then comes to rest', () => {
    for (const how of ['left', 'right', 'case'] as const) {
      const { frames } = runs.find((r) => r.how === how && r.speed === 14)!;
      let turned = 0;
      const facing = (f: (typeof frames)[0]) => f.at.upperArmR.clone().sub(f.at.upperArmL).normalize();
      for (let i = 1; i < frames.length; i++) turned += facing(frames[i]).angleTo(facing(frames[i - 1]));
      expect(turned, how).toBeGreaterThan(3);
      expect(frames[frames.length - 1].at.hips.distanceTo(frames[frames.length - 7].at.hips) * 10, how).toBeLessThan(0.5);
    }
  });

  it('is the same every time, and just as good in slow motion', () => {
    const end = (fps: number) => film('right', { sec: 0.35, fps }).at(-1)!.at;
    const a = end(60), b = end(60), slow = end(240);
    for (const n in a) expect(a[n].distanceTo(b[n])).toBe(0);
    // hands and feet may land a little differently, the body may not
    for (const n of ['hips', 'chest']) expect(a[n].distanceTo(slow[n]), n).toBeLessThan(0.35);
  });
});
