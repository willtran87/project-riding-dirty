// A stand-in for a person on a keyboard: on/off keys, 0.2 s reactions, imperfect aim. keysim [event] [assist 0..2] [runs] [level 0..2]
import { findEvent } from '../src/data/events';
import { buildSpec } from '../src/data/career';
import { TRACKS } from '../src/data/tracks';
import { Course } from '../src/world/course';
import { buildTerrain } from '../src/world/terrain';
import { Scenery } from '../src/world/scenery';
import { Race } from '../src/sim/race';
import { idle } from '../src/sim/bike';
import { ASSIST } from '../src/game/save';
import { clamp, rng, wrapPi } from '../src/core/math';
const ev = findEvent(process.argv[2] ?? 'QUARRY_TRAIL')!, assist = Number(process.argv[3] ?? 1), runs = Number(process.argv[4] ?? 3), level = (Number(process.argv[5] ?? 1)) as 0 | 1 | 2;
const c = new Course(TRACKS[ev.track]), t = buildTerrain(c), sc = new Scenery(c, t), prof = c.speedProfile(0.9);
for (let run = 0; run < runs; run++) {
  const r = rng(run + 11), race = new Race({ event: ev, spec: buildSpec('TYKE', [], 'BALANCED', ASSIST[assist], false), level, name: 'K', number: 1, gatePick: 3, seed: run + 1 }, c, t, sc.colliders);
  const b = race.player.bike, out = idle(), queue: { t: number; steer: number; gas: number; brake: number; lean: number; pre: boolean }[] = [];
  let next = 0, aim = 0, crash: string[] = [], grades: Record<string, number> = {}, off = 0, n = 0, hold = 0;
  while (race.state !== 'OVER' && n++ < 120 * 260) {
    const T = n / 120;
    if (T >= next) {
      next = T + 0.09 + r.next() * 0.07;
      if (r.next() < 0.06) aim = (r.next() - 0.5) * 4;
      const s = b.proj.s, look = 9 + b.vT * 0.55, dir = b.dir, tg = c.pointAt(s + dir * look, c.sample(c.line, s + dir * look) * 0.7 + aim, { x: 0, z: 0 });
      const err = wrapPi(Math.atan2(-(tg.x - b.x), -(tg.z - b.z)) - b.yaw), want = prof[Math.floor(c.wrap(s + dir * (6 + b.vT * 0.35))) % prof.length];
      const steer = Math.abs(err) < 0.045 ? 0 : err > 0 ? -1 : 1;
      const slope = (c.sample(c.relief, s + dir * 5) - c.sample(c.relief, s)) / 5;
      queue.push({ t: T + 0.18, steer: Math.abs(err) < 0.1 && r.next() < 0.4 ? 0 : steer, gas: b.vT > want * 1.08 ? 0 : 1, brake: b.vT > want * 1.2 && b.grounded ? 1 : 0, lean: b.grounded ? 0 : b.pitch - b.landPitch > 0.14 ? 1 : b.pitch - b.landPitch < -0.14 ? -1 : 0, pre: slope > 0.16 && b.grounded });
    }
    while (queue.length && queue[0].t <= T) { const q = queue.shift()!; out.steer = q.steer; out.throttle = q.gas; out.brake = q.brake; out.lean = q.lean; out.preload = q.pre; }
    if (race.state === 'GATE') { out.throttle = race.revs > 0.74 ? 0 : 1; out.steer = 0; }
    out.flow = b.flow > 60 && b.grounded && out.steer === 0 && (hold = hold + 1) % 200 === 0;
    race.step(out);
    out.flow = false;
    for (const e of race.bikeEvents) if (e.who === race.player) { if (e.e.type === 'crash') { const o = [...sc.colliders.near(b.x, b.z)].sort((p, q) => Math.hypot(p.x - b.x, p.z - b.z) - p.r - Math.hypot(q.x - b.x, q.z - b.z) + q.r)[0]; crash.push(`${e.e.reason}@${b.proj.s | 0}/d${b.proj.d.toFixed(0)}` + (e.e.reason.includes('scenery') && o ? `[r${o.r.toFixed(1)} h${o.h.toFixed(1)}${o.soft ? ' soft' : ''}]` : '')); } if (e.e.type === 'land' && e.e.air > 0.4) grades[e.e.grade] = (grades[e.e.grade] ?? 0) + 1; }
    race.bikeEvents.length = race.events.length = 0;
    if (Math.abs(b.proj.d) > c.hw + 1) off += 1 / 120;
  }
  const res = race.classify(), me = res.find((x) => x.player)!;
  console.log(ev.id, 'assist', assist, 'level', level, 'place', me.place, 'time', me.time?.toFixed(1), 'leader', res[0].time?.toFixed(1), 'best', me.best?.toFixed(1), 'medal', race.medal(), 'off', off.toFixed(1), 'land', JSON.stringify(grades), 'crash', crash.join(' '));
}
void clamp;
