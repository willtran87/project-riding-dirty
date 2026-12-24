import { describe, expect, it } from 'vitest';
import { makeRace, ride, type Hand } from './helpers';

const air = (hand: Hand) => { const r = makeRace('FREESTYLE'); return { r, ...ride(r, hand, 90) }; };

describe('riding', () => {
  it('forgives a tap on the lean keys', () => {
    // a quarter-second of full forward lean on every jump must not end in a fall
    const { r, mine } = air((r, c) => { if (!r.player.bike.grounded && r.player.bike.air < 0.25) c.lean = 1; });
    expect(r.crashes).toBe(0);
    expect(mine.filter((e) => e.type === 'land').length).toBeGreaterThan(5);
  });
  it('turns a held lean into a flip', () => {
    const { mine } = air((r, c) => { const b = r.player.bike; if (!b.grounded && b.toLand + b.air > 1.35 && Math.abs(b.airPitch) < 4.4) c.lean = -1; });
    expect(mine.some((e) => e.type === 'land' && Math.abs(e.flips) >= 1)).toBe(true);
  });
  it('scores tricks that are let go and drops riders who hang on', () => {
    const clean = air((r, c) => { const b = r.player.bike; if (!b.grounded && b.toLand > 0.45) c.trick = 'NO_HANDER'; });
    expect(clean.r.style.score).toBeGreaterThan(air(() => {}).r.style.score);
    const greedy = air((r, c) => { if (!r.player.bike.grounded) c.trick = 'NO_HANDER'; });
    expect(greedy.r.crashes).toBeGreaterThan(0);
  });
  it('rewards a launch in the green', () => {
    const go = (hold: number) => { const r = makeRace('MESA_HEAT', { seed: 3 }); for (let i = 0; i < 120 * 12; i++) { r.step({ throttle: r.state === 'GATE' ? (r.revs > hold ? 0 : 1) : 1, brake: 0, steer: 0, lean: 0, preload: false, flow: false, tech: false, kick: false, trick: null, shift: 0 }); if (r.time > 1.6) break; } return r.player.bike.vT; };
    expect(go(0.73)).toBeGreaterThan(go(0.05) + 0.8);
    expect(go(0.73)).toBeGreaterThan(go(2) + 0.8);
  });
  it('puts a fallen rider back on the course, moving', () => {
    const r = makeRace('QUARRY_TRAIL');
    let hit = false;
    ride(r, (race, _, t) => { if (!hit && t > 15 && race.player.bike.grounded) { hit = true; race.player.bike.crash('Test'); } }, 25);
    expect(r.crashes).toBeGreaterThanOrEqual(1);
    expect(Math.abs(r.player.bike.proj.d)).toBeLessThan(r.player.bike.course.hw + 2);
    expect(r.player.bike.speed).toBeGreaterThan(3);
  });
});
