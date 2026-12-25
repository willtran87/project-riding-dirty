// Records the riding in the films from real races and writes public/film/*.bin: npm run film.
// Do this again after changing the tracks or how bikes ride. tests/film.test.ts fails when the two no longer agree.
import { mkdirSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { clamp, lerp, sat } from '../src/core/math';
import { findEvent, type EventDef } from '../src/data/events';
import { packReel, type Beat, type Reel, type Take } from '../src/film/reel';
import type { Bike, Controls } from '../src/sim/bike';
import { Driver } from '../src/sim/driver';
import { POSE as P, POSE_N } from '../src/sim/pose';
import type { Race } from '../src/sim/race';
import { brawler, makeRace } from '../tests/helpers';

const HZ = 60, SUB = 120 / HZ;
type Hand = (r: Race, c: Controls, t: number) => void;
interface Cut {
  name: string;
  /** Hero first. Everyone when left out. */
  cast?: string[];
  /** The moment to cut around, then seconds to keep before and after it. */
  when: (r: Race, t: number) => boolean;
  before: number;
  after: number;
}
interface Run {
  event: EventDef;
  seed: number;
  pace: number;
  hand?: Hand;
  setup?: (r: Race) => void;
  cuts: Cut[];
}
const ev = (id: string, o: Partial<EventDef> = {}): EventDef => ({ ...findEvent(id)!, ...o });
const who = (r: Race, id: string) => r.entrants.find((e) => e.id === id)!;
const at = (id: string, s: number) => (r: Race) => who(r, id).bike.proj.s >= s;
const kicked = (by: string, to: string) => (r: Race) => r.events.some((e) => e.type === 'kick' && e.down && e.by.id === by && e.to.id === to);
const tricks: Hand = (r, c) => {
  const b = r.player.bike;
  if (b.air > 0.14 && b.toLand > 0.42) c.trick = 'SUPERMAN';
};

/** Metres one rider is up the road from another, + is ahead. */
const ahead = (a: Bike, b: Bike) => {
  const d = a.proj.s - b.proj.s, L = a.course.length;
  return a.course.closed ? d - Math.round(d / L) * L : d;
};
/** Riders who keep the hero company instead of racing: metres ahead of them, and across from their line. Too `keen` to hold their place and they overcook the corners. */
const together = (posts: Record<string, [number, number]>, pace: number, keen: number, from: (r: Race) => boolean = () => true) => (r: Race) => {
  const P = r.player, prof = P.bike.course.speedProfile(pace);
  for (const [id, [up, lane]] of Object.entries(posts)) {
    const e = who(r, id), d = e.driver, ride = d.update.bind(d), kick = e.bike.startKick.bind(e.bike);
    e.bike.startKick = (side) => !from(r) && kick(side);
    d.update = (dt, own) => {
      if (!from(r)) return ride(dt, own);
      d.skill = { ...d.skill, corner: 1, consistency: 1 };
      d.push = P.driver.push + clamp((up - ahead(e.bike, P.bike)) * keen, -3.5, 7);
      d.laneTarget = lane;
      P.driver.laneTarget = 0;
      return ride(dt, prof);
    };
  }
};
const won = (r: Race) => r.player.finish !== null;

const OPENING: Run[] = [
  // alone in the quarry
  { event: ev('QUARRY_TRAIL', { rivals: 0, format: 'CLIMB' }), seed: 5, pace: 0.98, hand: tricks, cuts: [
    { name: 'haul', when: at('PLAYER', 640), before: 6, after: 1.9 },
    { name: 'rim', when: at('PLAYER', 1000), before: 3.6, after: 6.9 },
    { name: 'leap', when: at('PLAYER', 1190), before: 3.2, after: 1 },
  ] },
  // the field in a storm
  { event: ev('PINE_STORM'), seed: 2, pace: 0.95, cuts: [
    { name: 'timber', when: at('PLAYER', 412), before: 3.6, after: 1.2 },
    { name: 'creek', when: at('PLAYER', 741), before: 2.1, after: 5.5 },
  ] },
  // everyone over the first jump
  { event: ev('MESA_MAIN'), seed: 2, pace: 0.95, cuts: [
    { name: 'pack', when: at('PLAYER', 102), before: 1.4, after: 1.4 },
    { name: 'brick', cast: ['BRICK'], when: at('BRICK', 566), before: 1, after: 1 },
    { name: 'rook', cast: ['ROOK'], when: at('ROOK', 420), before: 1.1, after: 0.9 },
  ] },
  // Tank takes the hero out
  { event: ev('MESA_MAIN'), seed: 1, pace: 0.9, setup: (r) => (who(r, 'TANK').feud = 3), cuts: [{ name: 'foul', when: kicked('TANK', 'PLAYER'), before: 5.4, after: 0.9 }] },
  // the gate, and what comes after it
  { event: ev('MESA_MAIN'), seed: 4, pace: 0.95, cuts: [{ name: 'gate', when: (r) => r.time >= 0, before: 5.9, after: 3.9 }] },
  { event: ev('MESA_MAIN'), seed: 182, pace: 0.93, hand: brawler(), setup: (r) => (who(r, 'TANK').feud = 3), cuts: [{ name: 'payback', cast: ['PLAYER', 'TANK'], when: kicked('PLAYER', 'TANK'), before: 4.6, after: 0.7 }] },
];

const ENDING: Run[] = [
  // over the line with Rook and Ember right behind, then Tank comes up alongside
  { event: ev('MESA_MAIN', { laps: 1 }), seed: 40, pace: 0.93, setup: together({ TANK: [0, 1.9], ROOK: [-2.4, -1.9], EMBER: [-5.5, 0.8] }, 0.93, 0.7, won), cuts: [
    { name: 'line', cast: ['PLAYER', 'ROOK', 'EMBER', 'SABLE', 'TANK', 'JETT', 'BRICK'], when: won, before: 3.8, after: 5 },
    { name: 'level', cast: ['PLAYER', 'TANK', 'ROOK', 'EMBER'], when: (r) => won(r) && Math.abs(ahead(who(r, 'TANK').bike, r.player.bike)) < 0.6, before: 1.5, after: 6 },
  ] },
  // everyone, on the road the opening began on
  { event: ev('QUARRY_TRAIL', { rivals: 7, featured: ['TANK', 'ROOK', 'EMBER', 'BRICK', 'NOVA', 'SABLE', 'JETT'] }), seed: 5, pace: 0.96, hand: tricks, setup: together({ TANK: [-3, 2.2], ROOK: [-6, -1.9], EMBER: [-9.5, 1.2], BRICK: [-13, -1.4], NOVA: [-16.5, 2.4], SABLE: [-20, 0], JETT: [-24, 1.8] }, 0.96, 0.4), cuts: [
    { name: 'road', when: at('PLAYER', 640), before: 6, after: 5 },
    { name: 'ridge', when: at('PLAYER', 1000), before: 1, after: 7 },
    { name: 'sky', when: at('PLAYER', 1190), before: 3.2, after: 1.8 },
  ] },
];

function record(run: Run): Reel {
  const r = makeRace(run.event, { seed: run.seed }), b = r.player.bike, out: Reel = {}, ids = r.entrants.map((e) => e.id);
  run.setup?.(r);
  const d = new Driver(b, { pace: run.pace, corner: 0.95, jump: 0.9, consistency: 1, aggression: 0, start: 1 }, 3), prof = b.course.speedProfile(run.pace);
  const frames: Float32Array[] = [], beats: Beat[] = [], marks = new Map<Cut, number>();
  const push = () => {
    const f = new Float32Array(ids.length * POSE_N);
    r.poses.forEach((p, i) => f.set(p, i * POSE_N));
    frames.push(f);
  };
  // a race waits on the gate for a few seconds; hold everyone there longer for a slower shot
  const wait = Math.max(0, ...run.cuts.map((c) => c.before)) + 0.1;
  push();
  for (let i = 0; i < wait * HZ; i++) frames.push(frames[0]);
  for (let n = 1; n < 120 * 130; n++) {
    const t = n / 120 + wait, c = { ...d.update(1 / 120, prof) };
    if (r.state === 'GATE') {
      c.throttle = r.revs > 0.73 ? 0 : 1;
      c.steer = 0;
    }
    run.hand?.(r, c, n / 120);
    r.step(c);
    for (const { e, who: w } of r.bikeEvents) {
      const i = r.entrants.indexOf(w);
      if (e.type === 'land' && e.air > 0.25) beats.push({ t, who: i, type: 'land', k: sat(e.impact / 13) });
      if (e.type === 'splash') beats.push({ t, who: i, type: 'splash', k: sat(e.speed / 14) });
    }
    for (const e of r.events) {
      if (e.type === 'kick') beats.push({ t, who: r.entrants.indexOf(e.to), by: r.entrants.indexOf(e.by), type: e.down ? 'down' : 'kick', k: 1 });
      if (e.type === 'gate') beats.push({ t, who: 0, type: 'gate', k: 1 });
    }
    for (const c of run.cuts) if (!marks.has(c) && c.when(r, n / 120)) marks.set(c, t);
    r.bikeEvents.length = r.events.length = 0;
    if (n % SUB === 0) push();
    if (marks.size === run.cuts.length && run.cuts.every((c) => t > marks.get(c)! + c.after + 0.1)) break;
  }
  for (const c of run.cuts) {
    const mark = marks.get(c);
    if (mark === undefined) throw new Error(`${c.name}: the moment never came`);
    const cast = c.cast ?? ids, from = Math.round((mark - c.before) * HZ), n = Math.round((c.before + c.after) * HZ) + 1, poses = new Float32Array(n * cast.length * POSE_N);
    for (let f = 0; f < n; f++) cast.forEach((id, w) => poses.set(frames[from + f].subarray(ids.indexOf(id) * POSE_N, (ids.indexOf(id) + 1) * POSE_N), (f * cast.length + w) * POSE_N));
    const t0 = from / HZ, near = (i: number | undefined) => (i === undefined ? undefined : cast.indexOf(ids[i]));
    const mine = beats.filter((q) => q.t >= t0 && q.t <= t0 + (n - 1) / HZ && near(q.who)! >= 0 && near(q.by) !== -1).map((q) => ({ ...q, t: Math.round((q.t - t0) * 1e3) / 1e3, k: Math.round(q.k * 100) / 100, who: near(q.who)!, by: near(q.by) }));
    out[c.name] = { cast, hz: HZ, frames: n, mark: Math.round((mark - t0) * 1e3) / 1e3, beats: mine, poses };
  }
  return out;
}

/** Riders on a gate blip the throttle; the race only works out revs for the player. */
function blip(k: Take) {
  for (let f = 0; f < k.frames; f++)
    k.cast.forEach((_, w) => {
      const o = (f * k.cast.length + w) * POSE_N, t = f / k.hz - k.mark;
      if (t >= 0) return;
      const near = sat(1 + t / 2.6), beat = Math.max(0, Math.sin(t * (2.1 + (w % 5) * 0.33) + w * 1.7)) ** 3, r = w ? lerp(0.16 + beat * 0.5, 0.78 + 0.08 * Math.sin(t * 11 + w), near ** 1.5) : lerp(0.14 + Math.max(0, Math.sin(t * 2.4 + 0.4)) ** 4 * 0.35, 0.8, near ** 2);
      k.poses[o + P.RPM] = r;
      k.poses[o + P.THR] = sat(r);
    });
}

mkdirSync('public/film', { recursive: true });
for (const [film, runs] of Object.entries({ opening: OPENING, ending: ENDING })) {
  const reel: Reel = Object.assign({}, ...runs.map(record));
  if (reel.gate) blip(reel.gate);
  const file = gzipSync(packReel(reel), { level: 9 });
  writeFileSync(`public/film/${film}.bin`, file);
  console.log(`${film}: ${(file.length / 1024).toFixed(0)} KB`);
  for (const [name, k] of Object.entries(reel)) console.log(' ', name.padEnd(9), `${((k.frames - 1) / k.hz).toFixed(1)} s, mark ${k.mark}, ${k.cast.length} riders, beats ${k.beats.filter((b) => b.type !== 'land').map((b) => `${b.type}@${b.t}`).slice(0, 8).join(' ')}`);
}
