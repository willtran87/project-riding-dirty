import { describe, expect, it } from 'vitest';
import { customEvent, findEvent, fixCustom } from '../src/data/events';
import { lookFor } from '../src/render/sky';
import { makeRace, ride } from './helpers';

describe('medal to go for', () => {
  it('works up from bronze as points come in', () => {
    const race = makeRace('FREESTYLE'), [gold, silver, bronze] = race.opt.event.medals, at = (n: number) => { race.style.score = n; return race.goal(); };
    expect(at(0)).toEqual({ medal: 1, at: bronze });
    expect(at(bronze)).toEqual({ medal: 2, at: silver });
    expect(at(gold - 1)).toEqual({ medal: 3, at: gold });
    expect(at(gold)).toBeNull();
  });
  it('works up from bronze as laps get quicker', () => {
    const race = makeRace('MESA_QUALIFY'), [gold, silver, bronze] = race.opt.event.medals, at = (n: number | null) => { race.player.best = n; return race.goal(); };
    expect(at(null)).toEqual({ medal: 1, at: bronze });
    expect(at(bronze)).toEqual({ medal: 2, at: silver });
    expect(at(silver)).toEqual({ medal: 3, at: gold });
    expect(at(gold)).toBeNull();
  });
  it('is the best one still in reach when the clock decides, and agrees with the medal given', () => {
    const race = makeRace('QUARRY_CLIMB');
    let last = race.goal()!;
    const step = race.step.bind(race);
    expect(last.medal).toBe(3);
    race.step = (c) => { step(c); last = race.goal() ?? last; };
    ride(race);
    if (race.medal()) expect(last.medal).toBe(race.medal());
    race.player.finish = null;
    expect(race.goal()).toBeNull();
  });
  it('is left out where places decide, and in custom races', () => {
    expect(makeRace('QUARRY_TRAIL').goal()).toBeNull();
    expect(makeRace(customEvent(fixCustom({ track: 'PINE', rivals: 0, laps: 1 }))).goal()).toBeNull();
  });
});

describe('elimination', () => {
  it('counts down the riders left and warns only the last of them', () => {
    const race = makeRace('MESA_ELIMINATION', { autopilot: true }), step = race.step.bind(race), left = new Set<number>();
    let warned = 0;
    race.step = (c) => {
      step(c);
      left.add(race.left);
      if (!race.doomed) return;
      warned++;
      expect(race.player.place).toBe(race.left);
      expect(race.player.out).toBe(0);
    };
    ride(race);
    expect(Math.max(...left)).toBe(findEvent('MESA_ELIMINATION')!.rivals + 1);
    expect(Math.min(...left)).toBeLessThan(6);
    if (race.player.out) expect(warned).toBeGreaterThan(0);
  });
});

describe('night', () => {
  it('has moonlight enough to ride by wherever there are no floodlights', () => {
    const mesa = lookFor('MESA', 'NIGHT');
    for (const t of ['QUARRY', 'PINE'] as const) {
      const l = lookFor(t, 'NIGHT');
      expect(l.stars).toBe(1);
      expect(l.sunI).toBeGreaterThan(mesa.sunI * 2);
    }
  });
});
