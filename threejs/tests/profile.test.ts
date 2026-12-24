import { describe, expect, it } from 'vitest';
import { EVENTS, findEvent } from '../src/data/events';
import { buy, lockReason, nextEvent, scoreTour, settle, startTour, TOUR_ROUNDS } from '../src/game/career';
import { defaultProfile, sanitize } from '../src/game/save';
import type { Classified, Race } from '../src/sim/race';

/** Just enough of a finished race for settle() to read. */
function finished(id: string, o: { place?: number; medal?: number; result?: number | null; crashes?: number; score?: number; aborted?: boolean; best?: number } = {}): Race {
  const event = findEvent(id)!, place = o.place ?? 1;
  const rows = Array.from({ length: event.rivals + 1 }, (_, i) => ({ id: i + 1 === place ? 'PLAYER' : `R${i}`, name: `R${i}`, place: i + 1, player: i + 1 === place, time: 100 + i, best: 50 })) as unknown as Classified[];
  return { opt: { event, level: 1 }, classify: () => rows, medal: () => o.medal ?? 3, result: () => (o.result === undefined ? place : o.result), aborted: !!o.aborted, crashes: o.crashes ?? 0, perfects: 0, style: { score: o.score ?? 0 }, topSpeed: 0, entrants: rows, player: { best: o.best ?? null } } as unknown as Race;
}

describe('saved profile', () => {
  it('survives junk', () => {
    for (const x of [null, 5, 'x', [], {}, { settings: 4 }, { cash: 'lots', bikes: 7, records: [1], settings: { binds: { gas: 3 } } }, { cash: NaN, rep: -5, number: 1e9, name: '<img src=x>' }]) {
      const p = sanitize(x);
      expect(Number.isFinite(p.cash) && p.cash >= 0).toBe(true);
      expect(p.rep).toBeGreaterThanOrEqual(0);
      expect(p.number).toBeLessThanOrEqual(999);
      expect(p.name).not.toMatch(/[<>]/);
      expect(p.bikes).toContain('TYKE');
      expect(Object.values(p.settings.binds).every((b) => Array.isArray(b))).toBe(true);
    }
  });
  it('round-trips through JSON', () => {
    const p = defaultProfile();
    p.cash = 4321; p.rep = 77; p.bikes.push('MESA'); p.bike = 'MESA'; p.records.QUARRY_TRAIL = { best: 2, medal: 2, place: 2, runs: 3 };
    startTour(p, 3);
    p.tour!.at = 1;
    const q = sanitize(JSON.parse(JSON.stringify(p)));
    expect(q).toMatchObject({ cash: 4321, rep: 77, bike: 'MESA', records: p.records, tour: p.tour });
  });
  it('never fits a bike or part the rider does not own', () => {
    const q = sanitize({ bike: 'ROOK', bikes: ['TYKE'], parts: [], fitted: { TYKE: ['ANYTHING'] } });
    expect(q.bike).toBe('TYKE');
    expect(q.fitted.TYKE).toEqual([]);
  });
});

describe('career', () => {
  it('opens with something to ride and can reach every event', () => {
    const p = defaultProfile();
    expect(lockReason(p, findEvent('QUARRY_TRAIL')!)).toBeNull();
    for (let i = 0; i < 80; i++) {
      const e = nextEvent(p);
      expect(lockReason(p, e), e.id).toBeNull();
      if (e.id === 'DAILY') break;
      settle(p, finished(e.id, { place: e.transfer ?? 1 }));
    }
    expect(EVENTS.filter((e) => lockReason(p, e)).map((e) => e.id)).toEqual([]);
    // the last chance race only comes up after a missed transfer
    expect(EVENTS.filter((e) => !p.records[e.id]?.medal).map((e) => e.id)).toEqual(['MESA_LCQ']);
  });
  it('needs a transfer before the main event', () => {
    const p = defaultProfile(), main = findEvent('MESA_MAIN')!;
    p.rep = 500;
    expect(lockReason(p, main)).toMatch(/Transfer/);
    settle(p, finished('MESA_HEAT', { place: 7, medal: 0 }));
    expect(lockReason(p, main)).toMatch(/Transfer/);
    expect(nextEvent(p).id).toBe('MESA_LCQ');
    settle(p, finished('MESA_LCQ', { place: 4, medal: 1 }));
    expect(lockReason(p, main)).toBeNull();
  });
  it('pays less for repeats and nothing for quitting', () => {
    const p = defaultProfile(), a = settle(p, finished('QUARRY_TRAIL')), b = settle(p, finished('QUARRY_TRAIL')), before = p.cash, c = settle(p, finished('QUARRY_TRAIL', { aborted: true, medal: 0 }));
    expect(b.cash).toBeLessThan(a.cash);
    expect(c.cash).toBe(0);
    expect(p.cash).toBe(before);
  });
  it('keeps the best result, not the latest', () => {
    const p = defaultProfile();
    settle(p, finished('QUARRY_CLIMB', { result: 125, medal: 2 }));
    const worse = settle(p, finished('QUARRY_CLIMB', { result: 140, medal: 1 }));
    expect(worse.newBest).toBe(false);
    expect(p.records.QUARRY_CLIMB).toMatchObject({ best: 125, medal: 2, runs: 2 });
    settle(p, finished('FREESTYLE', { result: 5000, medal: 1 }));
    expect(settle(p, finished('FREESTYLE', { result: 9000, medal: 1 })).newBest).toBe(true);
  });
  it('refuses purchases the rider cannot make', () => {
    const p = defaultProfile();
    p.cash = 100;
    expect(buy(p, 'bikes', 'MESA', 5000, 0)).toMatch(/short/);
    expect(buy(p, 'bikes', 'MESA', 50, 10)).toMatch(/rep/);
    expect(p.cash).toBe(100);
    expect(buy(p, 'bikes', 'MESA', 50, 0)).toBeNull();
    expect(buy(p, 'bikes', 'MESA', 50, 0)).toMatch(/owned/);
    expect(p.cash).toBe(50);
  });
  it('adds up a tour and pays the champion once', () => {
    const p = defaultProfile();
    startTour(p, 9);
    expect(p.tour!.rounds).toHaveLength(TOUR_ROUNDS.length);
    startTour(p, 2);
    const cash = p.cash, rows = finished('QUARRY_TRAIL').classify();
    expect(scoreTour(p, rows).done).toBe(false);
    const end = scoreTour(p, rows);
    expect(end).toMatchObject({ done: true, won: true });
    expect(p.cash).toBe(cash + end.prize);
    expect(p.toursWon).toBe(1);
  });
});
