import { describe, expect, it } from 'vitest';
import { customEvent, EVENTS, fixCustom } from '../src/data/events';
import type { TrackId } from '../src/data/tracks';
import { Ghost, encodeGhost } from '../src/sim/ghost';
import { capture, POSE, POSE_N, Recorder } from '../src/sim/pose';
import { makeRace, ride } from './helpers';

export function raceSuite(track: TrackId) {
  const events = EVENTS.filter((e) => e.track === track && !['FREESTYLE', 'SALVAGE'].includes(e.format));
  describe(`${track} events`, () => {
    for (const e of events)
      it(`${e.id} runs to a full, consistent result`, () => {
        const race = makeRace(e), { t } = ride(race), rows = race.classify();
        expect(race.state).toBe('OVER');
        expect(t).toBeLessThan(400);
        expect(rows).toHaveLength(e.rivals + 1);
        expect(new Set(rows.map((r) => r.id)).size).toBe(rows.length);
        expect(rows.map((r) => r.place)).toEqual(rows.map((_, i) => i + 1));
        const times = rows.filter((r) => r.time !== null).map((r) => r.time!);
        if (e.format === 'TAKEDOWN') expect(rows.map((r) => r.downs)).toEqual(rows.map((r) => r.downs).sort((a, b) => b - a));
        if (e.format !== 'ELIMINATION' && !e.airBonus) expect(times).toEqual([...times].sort((a, b) => a - b));
        for (const x of race.entrants) expect([x.bike.x, x.bike.y, x.bike.z, x.bike.yaw, x.bike.speed].every(Number.isFinite), x.id).toBe(true);
        expect(race.crashes, 'a careful rider should stay up').toBeLessThanOrEqual(3);
      });
  });

  describe(`${track} custom races`, () => {
    it('can be raced backwards against a field', () => {
      const e = customEvent(fixCustom({ track, reverse: true, rivals: 5, laps: 1 })), race = makeRace(e), { t } = ride(race), rows = race.classify();
      expect(race.state).toBe('OVER');
      expect(t).toBeLessThan(260);
      expect(rows.filter((r) => r.time !== null)).toHaveLength(6);
      // nobody wins by turning round at the start
      expect(Math.min(...rows.map((r) => r.time!))).toBeGreaterThan(40);
      expect(race.crashes).toBeLessThanOrEqual(3);
    });
    const big = { QUARRY: 1706, MESA: 566, PINE: null }[track];
    if (big !== null)
      it('has no jump that floors the field when it is ridden backwards', () => {
        let falls = 0;
        for (const seed of [1, 2]) {
          const race = makeRace(customEvent(fixCustom({ track, reverse: true, rivals: 11, laps: 1 })), { seed }), down = new Set<string>(), step = race.step.bind(race);
          race.step = (c) => {
            step(c);
            for (const e of race.entrants) {
              if (e.bike.crashed <= 0) down.delete(e.id);
              else if (!down.has(e.id)) {
                down.add(e.id);
                if (Math.abs(e.bike.proj.s - big) < 45) falls++;
              }
            }
          };
          ride(race);
        }
        expect(falls).toBeLessThanOrEqual(2);
      });
  });

  describe(`${track} rules`, () => {
    const first = events.find((e) => e.rivals > 0)!;
    it('gives the same race for the same seed', () => {
      const a = makeRace(first, { seed: 9 }), b = makeRace(first, { seed: 9 });
      for (let i = 0; i < 120 * 25; i++) { const c = { ...idleRide }; a.step(c); b.step({ ...c }); }
      expect(a.entrants.map((e) => [e.id, e.bike.x, e.bike.z])).toEqual(b.entrants.map((e) => [e.id, e.bike.x, e.bike.z]));
    });
    it('ends even if the player never moves', () => {
      const race = makeRace(first);
      for (let i = 0; i < 120 * 400 && race.state !== 'OVER'; i++) { race.step({ ...idleRide, throttle: 0, brake: 1 }); race.bikeEvents.length = race.events.length = 0; }
      const me = race.classify().find((r) => r.player)!;
      expect(race.state).toBe('OVER');
      expect(me.place).toBe(first.rivals + 1);
      expect(race.medal()).toBe(0);
    });
    it('gets harder with the difficulty setting', () => {
      const lead = ([0, 1, 2] as const).map((level) => {
        const r = makeRace(first, { level, autopilot: true });
        ride(r);
        return Math.min(...r.classify().filter((x) => !x.player && x.time).map((x) => x.time!));
      });
      expect(lead[0]).toBeGreaterThan(lead[1]);
      expect(lead[1]).toBeGreaterThan(lead[2]);
    });
    it('records a ghost that follows the ride', () => {
      const race = makeRace(first), rec = new Recorder(1), path: number[][] = [], splits: number[] = [], pose = capture(race.player.bike, new Float32Array(POSE_N));
      while (race.state === 'GATE') race.step({ ...idleRide });
      for (let i = 0; i < 120 * 20; i++) {
        if (i % 4 === 0) { rec.push([capture(race.player.bike, pose)]); path.push([race.player.bike.x, race.player.bike.z]); splits[Math.floor(i / 120)] = i / 120; }
        race.step({ ...idleRide });
      }
      const g = Ghost.parse(JSON.stringify(encodeGhost(rec, 0, 0, 19, splits)))!, out = new Float32Array(POSE_N);
      for (const s of [1, 5, 9.5, 17]) {
        g.sample(s, out);
        const p = path[Math.round(s * 30)];
        expect(Math.hypot(out[POSE.X] - p[0], out[POSE.Z] - p[1]), `at ${s} s`).toBeLessThan(1);
      }
      expect(Ghost.parse('{"broken":1}')).toBeNull();
      expect(Ghost.parse('not json')).toBeNull();
    });
  });
}
const idleRide = { throttle: 0.6, brake: 0, steer: 0, lean: 0, preload: false, flow: false, tech: false, kick: false, trick: null, shift: 0 } as const;
