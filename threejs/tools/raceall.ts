// Runs every event headless with the autopilot in the player's seat. Usage: raceall [level] [filter]
import { EVENTS, LESSON_EVENTS } from '../src/data/events';
import { buildSpec } from '../src/data/career';
import { TRACKS } from '../src/data/tracks';
import { Course } from '../src/world/course';
import { buildTerrain } from '../src/world/terrain';
import { Scenery } from '../src/world/scenery';
import { Race } from '../src/sim/race';
import { idle } from '../src/sim/bike';
const level = Number(process.argv[2] ?? 1) as 0 | 1 | 2, filter = process.argv[3] ?? '';
const W: Record<string, { c: Course; t: ReturnType<typeof buildTerrain>; s: Scenery }> = {};
for (const ev of [...EVENTS, ...(filter === 'LESSON' ? LESSON_EVENTS : [])]) {
  if (filter && !ev.id.includes(filter)) continue;
  const w = (W[ev.track] ??= (() => { const c = new Course(TRACKS[ev.track]), t = buildTerrain(c); return { c, t, s: new Scenery(c, t) }; })());
  const a = performance.now();
  const r = new Race({ event: ev, spec: buildSpec('TYKE', [], 'BALANCED', 0.55, false), level, name: 'Auto', number: 1, gatePick: 3, seed: 7, autopilot: true }, w.c, w.t, w.s.colliders);
  let n = 0; const crash: Record<string, number> = {};
  while (r.state !== 'OVER' && n++ < 120 * 420) { r.step(idle()); for (const b of r.bikeEvents) if (b.e.type === 'crash') crash[b.who.id + ':' + b.e.reason] = (crash[b.who.id + ':' + b.e.reason] ?? 0) + 1; r.bikeEvents.length = 0; r.events.length = 0; }
  const rows = r.classify();
  console.log(ev.id.padEnd(17), `sim ${n / 120 | 0}s in ${(performance.now() - a).toFixed(0)}ms`, 'medal', r.medal(), 'style', r.style.score, 'res', r.result()?.toFixed(1), rows.map((x) => `${x.player ? '*' : ''}${x.id.slice(0, 5)} ${x.time?.toFixed(0) ?? 'out'}`).join(' '), JSON.stringify(crash));
}
