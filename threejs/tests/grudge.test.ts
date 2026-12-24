import { describe, expect, it } from 'vitest';
import { findEvent } from '../src/data/events';
import { idle } from '../src/sim/bike';
import { angryIn, fieldOf, Race } from '../src/sim/race';
import { brawler, makeRace, ride, world } from './helpers';

describe('grudge match', () => {
  it('rewards kicking and gives nothing for just riding round', () => {
    const go = (seed: number, fight: boolean) => { const r = makeRace('MESA_GRUDGE', { seed }); ride(r, fight ? brawler() : undefined); return r; };
    const fights = [1, 2, 3, 4, 5, 6].map((s) => go(s, true)), rides = [1, 8].map((s) => go(s, false));
    for (const r of [...fights, ...rides]) {
      const rows = r.classify(), me = rows.find((x) => x.player)!;
      expect(r.time).toBeLessThan(96);
      expect(r.result()).toBe(r.knockoffs);
      expect(me.downs).toBe(r.knockoffs);
      expect(rows.map((x) => x.downs)).toEqual(rows.map((x) => x.downs).sort((a, b) => b - a));
      expect(me.place).toBe(r.player.place);
    }
    expect(rides.map((r) => r.medal())).toEqual([0, 0]);
    // gold, silver and bronze go to the three who floored the most, and a rider who picks fights is sometimes one of them
    expect(fights.map((r) => r.medal())).toEqual(fights.map((r) => Math.max(0, 4 - r.classify().find((x) => x.player)!.place)));
    expect(fights.reduce((n, r) => n + r.knockoffs, 0)).toBeGreaterThan(4);
    expect(Math.max(...fights.map((r) => r.medal()))).toBeGreaterThan(1);
    // the rivals are there for a fight too
    expect(Math.min(...rides.map((r) => r.classify()[0].downs))).toBeGreaterThan(0);
  });
});

describe('grudges from earlier races', () => {
  const heat = (feuds: Record<string, number>, seed = 4) => {
    const w = world('MESA'), base = makeRace('MESA_HEAT', { seed });
    return new Race({ ...base.opt, feuds }, w.course, w.terrain, w.scenery.colliders);
  };
  it('put the rider in the field and tell the player', () => {
    const lcq = { ...findEvent('MESA_LCQ')!, featured: undefined };
    for (let k = 0; k < 11; k++) expect(fieldOf(lcq, { DUST: 1, NOVA: 3 }, k).slice(0, 2).map((r) => r.id)).toEqual(['NOVA', 'DUST']);
    expect(new Set(fieldOf(findEvent('MESA_HEAT')!, { DUST: 1 }, 6).map((r) => r.id)).size).toBe(11);
    expect(angryIn(findEvent('MESA_RIVAL')!, { DUST: 2 })).toEqual([]);
    const r = heat({ DUST: 2, TANK: 1 });
    expect(r.events.find((e) => e.type === 'msg')).toMatchObject({ text: 'Bell and Morrow are after you' });
    expect(r.entrants.filter((e) => r.angry(e)).map((e) => e.id).sort()).toEqual(['DUST', 'TANK']);
  });
  it('bring more boots the player’s way', () => {
    const hits = (feuds: Record<string, number>) => [1, 8, 15].reduce((n, seed) => {
      return n + timesKicked(heat(feuds, seed));
    }, 0);
    expect(hits({ TANK: 3, BRICK: 3, JETT: 3, ROOK: 3 })).toBeGreaterThan(hits({}));
  });
});
/** Times the player gets kicked over two minutes of a race they just ride. */
function timesKicked(race: Race) {
  let n = 0;
  race.opt.autopilot = true;
  while (race.state !== 'OVER' && race.time < 110) {
    race.step(idle());
    for (const e of race.events) if (e.type === 'kick' && e.to === race.player) n++;
    race.events.length = race.bikeEvents.length = 0;
  }
  return n;
}
