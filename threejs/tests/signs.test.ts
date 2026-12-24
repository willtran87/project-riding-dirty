import { describe, expect, it } from 'vitest';
import { formatTime } from '../src/core/math';
import { customEvent, fixCustom } from '../src/data/events';
import type { TrackId } from '../src/data/tracks';
import { makeRace, world } from './helpers';

describe('corner signs', () => {
  for (const track of ['QUARRY', 'PINE', 'MESA'] as TrackId[])
    it(`${track} has a set facing riders each way round, pointing the way they have to turn`, () => {
      const { course: c, scenery } = world(track), arrows = scenery.props.filter((p) => p.k === 'arrow'), seen = { '1': 0, '-1': 0 };
      for (const a of arrows) {
        const way = a.v < 2 ? 1 : -1, right = a.v % 2 === 1;
        let s = 0, best = Infinity;
        for (let q = 0; q < c.length; q++) {
          const p = c.pointAt(q, 0, { x: 0, z: 0 }), d = Math.hypot(p.x - a.x, p.z - a.z);
          if (d < best) [best, s] = [d, q];
        }
        const rider = c.pointAt(s - 16 * way, 0, { x: 0, z: 0 });
        expect((rider.x - a.x) * Math.sin(a.yaw) + (rider.z - a.z) * Math.cos(a.yaw), `sign at ${s} faces riders going ${way}`).toBeGreaterThan(0);
        let turn = 0;
        for (let q = -8; q <= 8; q++) turn += c.sample(c.k, s + q) * way;
        expect(turn > 0, `sign at ${s} for riders going ${way} points the right way`).toBe(right);
        seen[way]++;
      }
      expect(seen['1']).toBeGreaterThan(3);
      expect(seen['-1']).toBeGreaterThan(3);
    });

  it('are only solid for the direction they are up for', () => {
    const { scenery } = world('MESA'), sign = scenery.colliders.all.find((o) => o.way === -1)!;
    const hit = (reverse: boolean) => {
      const race = makeRace(customEvent(fixCustom({ track: 'MESA', reverse, rivals: 1, laps: 1 }))), b = race.player.bike;
      b.x = sign.x + 0.5;
      b.z = sign.z;
      b.y = race.terrain.height(b.x, b.z) + 0.6;
      b.vx = -12;
      b.vz = 0;
      (b as unknown as { collide(): void }).collide();
      return b.vx !== -12;
    };
    expect(hit(false)).toBe(false);
    expect(hit(true)).toBe(true);
  });
});

describe('clock', () => {
  it('never shows sixty seconds', () => {
    expect(formatTime(59.97, 1)).toBe('1:00.0');
    expect(formatTime(59.94, 1)).toBe('0:59.9');
    expect(formatTime(119.996)).toBe('2:00.00');
    expect(formatTime(-0.25, 1)).toMatch(/^-0:00\.[23]$/);
    expect(formatTime(null)).toBe('--:--.--');
  });
});
