import { clamp, wrapPi } from '../src/core/math';
import { buildSpec } from '../src/data/career';
import { findEvent, type EventDef } from '../src/data/events';
import { TRACKS, type TrackId } from '../src/data/tracks';
import { ASSIST } from '../src/game/save';
import { idle, type BikeEvent, type Controls } from '../src/sim/bike';
import { Driver } from '../src/sim/driver';
import { Race } from '../src/sim/race';
import { Course } from '../src/world/course';
import { Scenery } from '../src/world/scenery';
import { buildTerrain } from '../src/world/terrain';

const worlds = new Map<TrackId, { course: Course; terrain: ReturnType<typeof buildTerrain>; scenery: Scenery }>();
/** Track, terrain and scenery, built once per test file. */
export function world(id: TrackId) {
  let w = worlds.get(id);
  if (!w) {
    const course = new Course(TRACKS[id]), terrain = buildTerrain(course);
    worlds.set(id, (w = { course, terrain, scenery: new Scenery(course, terrain) }));
  }
  return w;
}

export function makeRace(id: string | EventDef, o: { level?: 0 | 1 | 2; seed?: number; autopilot?: boolean; assist?: number } = {}) {
  const event = typeof id === 'string' ? findEvent(id)! : id, w = world(event.track);
  const spec = buildSpec('TYKE', [], 'BALANCED', ASSIST[o.assist ?? 1], !!event.lesson?.manual);
  return new Race({ event, spec, level: o.level ?? 1, name: 'Test', number: 21, gatePick: 3, seed: o.seed ?? 5, autopilot: o.autopilot ?? false }, w.course, w.terrain, w.scenery.colliders);
}

export type Hand = (race: Race, c: Controls, t: number) => void;
/** Runs until the race is over. `hand` edits the controls a competent rider would use. */
export function ride(race: Race, hand: Hand = () => {}, limit = 420) {
  const P = race.player, d = new Driver(P.bike, { pace: 0.93, corner: 0.95, jump: 0.9, consistency: 1, aggression: 0, start: 1 }, 3, race.opt.event.reverse), prof = P.bike.course.speedProfile(0.93);
  const mine: BikeEvent[] = [];
  let t = 0;
  for (; race.state !== 'OVER' && t < limit; t += 1 / 120) {
    let c: Controls = idle();
    if (!race.opt.autopilot) {
      c = { ...d.update(1 / 120, prof) };
      if (race.state === 'GATE') { c.throttle = race.revs > 0.73 ? 0 : 1; c.steer = 0; }
      hand(race, c, t);
    }
    race.step(c);
    for (const e of race.bikeEvents) if (e.who === P) mine.push(e.e);
    race.bikeEvents.length = race.events.length = 0;
  }
  return { t, mine };
}

/** Rides alongside the nearest rival and kicks, with a moment to notice they are in reach. */
export function brawler(): Hand {
  let reach = 0, wait = 0;
  return (race, c) => {
    const P = race.player, b = P.bike, k = b.course;
    if (race.state !== 'RUN') return;
    const gap = (s: number) => { const d = (s - b.proj.s) * b.dir; return k.closed ? d - Math.round(d / k.length) * k.length : d; };
    const near = race.entrants.filter((e) => e !== P && !e.out && !e.bike.crashed && !e.bike.safe).map((e) => ({ f: e.bike.proj, v: e.bike.vT, g: gap(e.bike.proj.s) })).filter((x) => x.g > -8 && x.g < 40).sort((x, y) => Math.abs(x.g) - Math.abs(y.g))[0];
    if (near && b.grounded) {
      const want = near.v + clamp(near.g * 0.5, -3, 4);
      if (Math.abs(near.g) < 10) {
        const s = b.proj.s + b.dir * 8, d = clamp(near.f.d + (b.proj.d >= near.f.d ? 1.2 : -1.2), -k.hw + 1, k.hw - 1), to = k.pointAt(s, d, { x: 0, z: 0 });
        c.steer = clamp(-wrapPi(Math.atan2(-(to.x - b.x), -(to.z - b.z)) - b.yaw) * 2.4, -1, 1);
      }
      if (b.vT > want) { c.throttle = 0; c.brake = b.vT > want + 3 ? 0.7 : 0; }
    }
    reach = race.target ? reach + 1 : 0;
    c.kick = reach > 30 && --wait < 0;
    if (c.kick) wait = 100;
  };
}

/** Points the bike at a place and drives there, whatever is in between. */
export function steerTo(race: Race, c: Controls, x: number, z: number, top = 15) {
  const b = race.player.bike, err = wrapPi(Math.atan2(-(x - b.x), -(z - b.z)) - b.yaw), d = Math.hypot(x - b.x, z - b.z);
  c.steer = clamp(-err * 2.2, -1, 1);
  const want = Math.abs(err) > 1 ? 5 : Math.min(top, 4 + d * 0.6);
  c.throttle = b.vT < want ? 1 : 0;
  c.brake = b.vT > want + 3 ? 0.8 : 0;
  c.lean = 0;
  c.preload = false;
}
