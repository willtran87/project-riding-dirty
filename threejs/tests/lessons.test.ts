import { describe, expect, it } from 'vitest';
import { brawler, makeRace, ride, steerTo, type Hand } from './helpers';

/** What each lesson asks for, done the way its steps describe. */
const HANDS: Record<string, Hand> = {
  CONTROL: () => {}, SURFACES: () => {}, GATE: () => {}, RHYTHM: () => {}, PASSING: () => {},
  LANDING: (r, c) => { const b = r.player.bike; if (!b.grounded && b.toLand < 0.5) c.lean = Math.max(-1, Math.min(1, (b.pitch - b.landPitch) * 3)); },
  SHIFT: (r, c) => { c.shift = r.player.bike.rpm > 0.78 ? 1 : r.player.bike.rpm < 0.4 ? -1 : 0; },
  BERMS: (r, c, t) => { c.flow = Math.abs(r.player.bike.steer) > 0.5 && r.player.bike.grounded && Math.floor(t * 120) % 60 === 0; },
  AIR: (r, c) => { c.flow = r.player.bike.air > 0.16 && r.player.bike.air < 0.18; },
  KICKING: brawler(),
  RECOVER: (r, c, t) => { if (r.player.bike.vT > 4) { c.brake = 1; c.throttle = 0; } c.tech = Math.floor(t * 120) % 40 === 0; },
};

describe('lessons', () => {
  for (const [id, hand] of Object.entries(HANDS))
    it(`${id} can be passed by following its steps`, () => {
      const race = makeRace(`LESSON_${id}`);
      ride(race, hand, 120);
      expect(race.aborted, 'failed the lesson').toBe(false);
      expect(race.medal(), `${race.player.finish?.toFixed(1)} s`).toBeGreaterThan(0);
    });
  it('passing takes real passes, not the start shuffle', () => {
    const race = makeRace('LESSON_PASSING');
    ride(race, undefined, 120);
    expect(race.player.finish!).toBeGreaterThan(12);
  });
  it('fails when nothing happens', () => {
    const race = makeRace('LESSON_CONTROL');
    ride(race, (_, c) => { c.throttle = 0; c.brake = 1; }, 120);
    expect(race.aborted).toBe(true);
    expect(race.medal()).toBe(0);
  });
});

describe('salvage hunt', () => {
  it('can be finished by following the arrow', () => {
    const race = makeRace('SALVAGE');
    let best = 1e9, since = 0;
    ride(race, (r, c, t) => {
      const k = r.nearestCrate();
      if (!k) return;
      steerTo(r, c, k.to.x, k.to.z);
      if (k.d < best - 3 || k.d > best + 60) { best = k.d; since = t; }
      // wedged against something: back off to one side for a moment
      if (t - since > 5) { c.steer = Math.floor(t / 7) % 2 ? 1 : -1; c.throttle = 0.7; if (t - since > 7.5) { since = t; best = k.d; } }
    }, 400);
    expect(race.crates.filter((k) => k.got).length).toBe(race.crates.length);
    expect(race.player.finish!).toBeLessThan(300);
  });
});
