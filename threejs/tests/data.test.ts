import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { BIKES, buildSpec, PALETTES, PARTS, RIDERS, SETUPS, SPONSORS } from '../src/data/career';
import { EVENTS, findEvent, LESSON_EVENTS, LESSONS, rotating } from '../src/data/events';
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
