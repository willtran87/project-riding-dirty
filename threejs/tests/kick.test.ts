import { describe, expect, it } from 'vitest';
import { idle, type Controls } from '../src/sim/bike';
import type { Entrant, Race } from '../src/sim/race';
import { makeRace, ride } from './helpers';

/** A race a few seconds in, with one rival held alongside the player and everybody else sent away. */
function duel(gap = 1.2) {
  const race = makeRace('MESA_HEAT', { seed: 3 }), me = race.player, it_ = race.entrants[1];
  while (race.time < 4) race.step({ ...idle(), throttle: race.state === 'GATE' && race.revs > 0.73 ? 0 : 1 });
  for (const e of race.entrants) if (e !== me && e !== it_) e.out = 1;
  const flat = (e: Entrant, d: number) => { e.bike.place(100, d, 12); e.lastS = e.bike.proj.s; };
  flat(me, 0);
  flat(it_, gap);
  // wait out the moment after a restart when nobody can be knocked down, holding station
  const step = (c: Partial<Controls> = {}, hold = true) => {
    race.step({ ...idle(), ...c });
    if (hold && !me.bike.crashed && !it_.bike.crashed) { flat2(me.bike, it_.bike, gap); }
  };
  const wait = (s: number, hold = true) => { for (let i = 0; i < s * 120; i++) step({}, hold); };
  wait(1.4);
  for (const e of [me, it_]) { e.bike.wobble = e.bike.slide = e.bike.air = 0; }
  return { race, me, rival: it_, step, wait };
}
/** Puts b level with a, the given distance to the right, moving the same way. */
function flat2(a: Race['player']['bike'], b: Race['player']['bike'], gap: number) {
  b.x = a.x + Math.cos(a.yaw) * gap;
  b.z = a.z - Math.sin(a.yaw) * gap;
  b.y = a.y; b.yaw = a.yaw; b.vx = a.vx; b.vy = a.vy; b.vz = a.vz; b.pitch = a.pitch;
}

describe('kicking', () => {
  it('shakes a steady rider and shoves them away without dropping them', () => {
    const { race, me, rival, step } = duel();
    let shove = 0;
    step({ kick: true });
    for (let i = 0; i < 40; i++) { rival.bike.wobble = rival.bike.slide = rival.bike.air = 0; step({}, race.kicks === 0); shove = Math.max(shove, rival.bike.vL); }
    expect(race.kicks).toBe(1);
    expect(rival.bike.crashed).toBe(0);
    expect(rival.bike.shaken).toBeGreaterThan(0.2);
    expect(shove).toBeGreaterThan(2);
    expect(rival.foe).toBe(me);
    expect(rival.grudge).toBeGreaterThan(5);
  });

  const spree = (n: number, every: number) => {
    const { race, rival, step } = duel();
    for (let k = 0; k < n && !rival.bike.crashed; k++) {
      step({ kick: true });
      for (let i = 0; i < every * 120; i++) { rival.bike.wobble = rival.bike.slide = rival.bike.air = rival.bike.kickT = 0; rival.bike.kickLive = false; step(); }
    }
    return { race, down: rival.bike.crashed > 0 || race.knockoffs > 0 };
  };
  it('puts them down after several hits close together', () => {
    const { race, down } = spree(5, 0.9);
    expect(down).toBe(true);
    expect(race.kicks).toBeGreaterThanOrEqual(3);
    expect(race.knockoffs).toBe(1);
  });
  it('wears off if nobody follows it up', () => {
    const { race, rival, step, wait } = duel();
    step({ kick: true });
    for (let i = 0; i < 40; i++) { rival.bike.wobble = rival.bike.slide = rival.bike.air = 0; step(); }
    expect(race.kicks).toBe(1);
    expect(rival.bike.shaken).toBeGreaterThan(0.2);
    wait(7);
    expect(rival.bike.shaken).toBe(0);
  });

  it.each([['sliding', 'slide'], ['wobbling', 'wobble']] as const)('one hit is enough while they are %s', (_, field) => {
    const { race, rival, step } = duel();
    step({ kick: true });
    for (let i = 0; i < 40 && !race.kicks; i++) { rival.bike[field] = 0.9; step(); }
    expect(race.kicks).toBe(1);
    expect(rival.bike.crashed).toBeGreaterThan(0);
    expect(race.knockoffs).toBe(1);
  });

  it('one hit is enough in the air', () => {
    const { race, me, rival, step } = duel();
    me.bike.y += 3;
    me.bike.vy = 4;
    flat2(me.bike, rival.bike, 1.2);
    for (let i = 0; i < 30; i++) step();
    expect(me.bike.grounded).toBe(false);
    step({ kick: true });
    for (let i = 0; i < 40 && !race.kicks; i++) step();
    expect(rival.bike.crashed).toBeGreaterThan(0);
    expect(race.knockoffs).toBe(1);
  });

  it('misses anyone out of reach', () => {
    const { race, step } = duel(3);
    step({ kick: true });
    for (let i = 0; i < 60; i++) step();
    expect(race.kicks).toBe(0);
  });

  it('works on the player too, who gets back on and keeps a clean sheet', () => {
    const { race, me, rival, step } = duel();
    me.bike.wobble = 0.9;
    rival.bike.startKick(-1);
    for (let i = 0; i < 40 && !race.floored; i++) { me.bike.wobble = 0.9; step(); }
    expect(race.floored).toBe(1);
    expect(me.bike.crashed).toBeGreaterThan(0);
    for (let i = 0; i < 120 * 2.5; i++) race.step({ ...idle(), throttle: 1 });
    expect(me.bike.crashed).toBe(0);
    expect(me.bike.shaken).toBe(0);
    expect(race.crashes).toBe(0);
  });

  it('cannot hit a rider who has only just got back on', () => {
    const { race, me, rival, step } = duel();
    rival.bike.respawn(12);
    flat2(me.bike, rival.bike, 1.2);
    step({ kick: true });
    for (let i = 0; i < 40; i++) step();
    expect(race.kicks).toBe(0);
  });

  it('is something rivals do to each other in races, but never in lessons', () => {
    const count = (id: string) => {
      const race = makeRace(id, { autopilot: true });
      let hits = 0, falls = 0;
      while (race.state !== 'OVER' && race.clock < 200) {
        race.step(idle());
        for (const e of race.events) if (e.type === 'kick') { hits++; if (e.down) falls++; }
        race.events.length = race.bikeEvents.length = 0;
      }
      return { hits, falls };
    };
    const heat = count('MESA_HEAT');
    expect(heat.hits).toBeGreaterThan(5);
    expect(heat.falls).toBeGreaterThan(0);
    expect(count('LESSON_PASSING').hits).toBe(0);
  });

  it('leaves the ride itself alone when there is nobody to hit', () => {
    const go = (kick: boolean) => { const r = makeRace('MESA_QUALIFY'); ride(r, (_, c, t) => { c.kick = kick && Math.floor(t * 120) % 200 === 0; }, 60); return [r.player.prog, r.crashes]; };
    expect(go(true)).toEqual(go(false));
  });
  it('settles an old grudge once they have knocked the player off', () => {
    const { race, me, rival, step } = duel();
    rival.feud = 2;
    me.bike.wobble = 0.9;
    rival.bike.startKick(-1);
    for (let i = 0; i < 40 && !race.floored; i++) { me.bike.wobble = 0.9; step(); }
    expect([race.floored, rival.got, rival.feud, race.angry(rival)]).toEqual([1, 1, 0, false]);
  });
});
