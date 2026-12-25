import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BIKES, buildSpec, PALETTES, PARTS, RIDERS, SETUPS, SPONSORS } from '../src/data/career';
import { CUSTOM_LAPS, CUSTOM_WEATHER, customChoices, customEvent, EVENTS, findEvent, fixCustom, LESSON_EVENTS, LESSONS, rotating, type CustomKind } from '../src/data/events';
import { TRACKS } from '../src/data/tracks';
import { TOUR_ROUNDS } from '../src/game/career';

const unique = (a: (string | number)[]) => new Set(a).size === a.length;

describe('catalogue', () => {
  it('has unique ids and rider numbers', () => {
    expect(unique([...EVENTS, ...LESSON_EVENTS].map((e) => e.id))).toBe(true);
    for (const list of [RIDERS, BIKES, PARTS, SETUPS, PALETTES, SPONSORS]) expect(unique(list.map((x) => x.id))).toBe(true);
    expect(unique([21, ...RIDERS.map((r) => r.number)])).toBe(true);
  });
  it('only refers to riders, tracks and events that exist', () => {
    for (const e of EVENTS) {
      expect(TRACKS[e.track], e.id).toBeDefined();
      expect(e.rivals).toBeLessThanOrEqual(RIDERS.length);
      for (const f of e.featured ?? []) expect(RIDERS.some((r) => r.id === f), `${e.id} ${f}`).toBe(true);
    }
    for (const id of TOUR_ROUNDS) expect(findEvent(id), id).toBeDefined();
  });
  it('orders medals from hardest to easiest', () => {
    for (const e of [...EVENTS, ...LESSON_EVENTS]) {
      const [g, s, b] = e.medals;
      if (e.medalBy === 'score') expect(g > s && s > b, e.id).toBe(true);
      else expect(g <= s && s <= b, e.id).toBe(true);
    }
  });
  it('has no medal for coming last', () => {
    for (const e of EVENTS) if (e.medalBy === 'place') expect(e.medals[2], e.id).toBeLessThanOrEqual(e.rivals);
  });
  it('keeps every lesson inside its track', () => {
    for (const l of LESSONS) {
      expect(l.s1, l.id).toBeGreaterThan(l.s0);
      expect(l.steps.length).toBeGreaterThan(0);
    }
  });
  it('changes the daily at midnight UTC and the weekly on Monday', () => {
    const a = rotating('DAILY', new Date('2026-12-24T00:00:01Z')), b = rotating('DAILY', new Date('2026-12-24T23:59:59Z')), c = rotating('DAILY', new Date('2026-12-25T00:00:01Z'));
    expect(a).toEqual(b);
    expect(c.key).not.toBe(a.key);
    const w = (d: string) => rotating('WEEKLY', new Date(d)).key;
    expect(w('2026-12-21T00:00:01Z')).toBe(w('2026-12-27T23:59:00Z'));
    expect(w('2026-12-28T00:00:01Z')).not.toBe(w('2026-12-27T23:59:00Z'));
  });
  it('turns any custom choice into a race that makes sense', () => {
    const ids = new Set<string>();
    for (const track of ['QUARRY', 'PINE', 'MESA'] as const) for (const kind of ['RACE', 'ELIMINATION', 'TAKEDOWN'] as CustomKind[]) for (const laps of CUSTOM_LAPS) for (const rivals of [0, 1, 2, 3, 5, 8, 11]) for (const weather of [...CUSTOM_WEATHER, 'CHANGING'] as const) {
      const c = fixCustom({ track, kind, laps, rivals, weather, reverse: rivals % 2 === 1 }), can = customChoices(c), e = customEvent(c), wx = [e.weather].flat();
      ids.add(e.id);
      // settling twice changes nothing, and everything chosen is on offer
      expect(fixCustom(c)).toEqual(c);
      expect(can.kinds).toContain(c.kind);
      expect(can.rivals).toContain(c.rivals);
      if (c.kind !== 'RACE') expect(c.rivals).toBeGreaterThan(1);
      if (c.kind === 'ELIMINATION') expect(e.laps).toBe(e.rivals);
      expect(wx.length === 1 || wx.length === e.laps).toBe(true);
      expect(e.rivals).toBeLessThanOrEqual(RIDERS.length);
      const [g, s, b] = e.medals;
      expect(g <= s && s <= b).toBe(true);
      if (e.medalBy === 'place') expect(b, 'last place earns nothing').toBeLessThanOrEqual(Math.max(1, e.rivals));
      expect(e.cash).toBeGreaterThan(0);
      expect([e.repGain, e.rep, e.custom]).toEqual([0, 0, true]);
    }
    for (const id of ids) expect(findEvent(id)).toBeUndefined();
    for (const junk of [undefined, null, 4, 'x', [], { track: 'toString', kind: 'toString', laps: NaN, rivals: 'lots', weather: {}, reverse: 'yes' }]) expect(fixCustom(junk)).toEqual({ track: 'MESA', kind: 'RACE', weather: 'CLEAR', laps: 3, reverse: false, rivals: 8 });
  });
  it('makes every part an actual change', () => {
    const base = JSON.stringify(buildSpec('TYKE', [], 'BALANCED', 0.5, false));
    for (const p of PARTS) expect(JSON.stringify(buildSpec('TYKE', [p.id], 'BALANCED', 0.5, false)), p.id).not.toBe(base);
  });
});

describe('shipped files', () => {
  it('has every model the game loads', () => {
    const src = readFileSync('src/render/assets.ts', 'utf8');
    const files = [...src.matchAll(/['"`]((?:models|textures)\/[\w./-]+\.(?:glb|png|jpg|webp))['"`]/g)].map((m) => m[1]);
    for (const f of files) expect(existsSync(`public/${f}`), f).toBe(true);
  });
});
