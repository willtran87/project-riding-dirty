import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PALETTES } from '../src/data/career';
import { customEvent, EVENTS, findEvent, fixCustom, type EventDef } from '../src/data/events';
import { buy, KNOCK_PAY, lockReason, medalCount, nextEvent, scoreTour, settle, startTour, TOUR_ROUNDS } from '../src/game/career';
import { defaultProfile, loadGhost, loadProfile, packSave, playerLivery, readSave, restoreSave, sanitize, saveGhost, saveProfile, type Backup } from '../src/game/save';
import type { Classified, Race } from '../src/sim/race';

/** Just enough of a finished race for settle() to read. */
type Bump = { id: string; hurt?: number; got?: number };
function finished(id: string | EventDef, o: { bumps?: Bump[];  place?: number; medal?: number; result?: number | null; crashes?: number; score?: number; aborted?: boolean; best?: number } = {}): Race {
  const event = typeof id === 'string' ? findEvent(id)! : id, bumps = o.bumps ?? [], place = o.place ?? 1;
  const rows = Array.from({ length: event.rivals + 1 }, (_, i) => ({ id: i + 1 === place ? 'PLAYER' : `R${i}`, name: `R${i}`, place: i + 1, player: i + 1 === place, time: 100 + i, best: 50 })) as unknown as Classified[];
  return { opt: { event, level: 1 }, classify: () => rows, medal: () => o.medal ?? 3, result: () => (o.result === undefined ? place : o.result), aborted: !!o.aborted, crashes: o.crashes ?? 0, perfects: 0, style: { score: o.score ?? 0 }, topSpeed: 0, knockoffs: bumps.reduce((n, b) => n + (b.hurt ?? 0), 0), floored: bumps.reduce((n, b) => n + (b.got ?? 0), 0), entrants: [...rows, ...bumps.map((b) => ({ id: b.id, name: `X ${b.id}`, rider: {}, hurt: b.hurt ?? 0, got: b.got ?? 0 }))], player: { best: o.best ?? null } } as unknown as Race;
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
  it('does not bring a finished tour back when the page is closed on its results', () => {
    const p = defaultProfile(), rows = finished('QUARRY_TRAIL').classify(), again = () => sanitize(JSON.parse(JSON.stringify(p)));
    startTour(p, 2);
    scoreTour(p, rows);
    expect(again().tour).toEqual(p.tour);
    scoreTour(p, rows);
    expect(again()).toMatchObject({ tour: null, toursWon: 1 });
  });
  it('gives the champion another number plate, whatever the paint', () => {
    const p = defaultProfile(), look = () => playerLivery(p), before = look();
    p.toursWon = 1;
    expect(look()).toEqual({ ...before, plate: look().plate, ink: look().ink });
    expect(look().plate).not.toBe(before.plate);
    const plate = look().plate;
    p.palette = PALETTES[1].id;
    expect(look().plate).toBe(plate);
  });
  it('does not keep sending the rider back to a race only a win counts in', () => {
    const p = defaultProfile(), seen: string[] = [];
    for (let i = 0; i < 80 && nextEvent(p).id !== 'DAILY'; i++) {
      const e = nextEvent(p), rook = e.id === 'MESA_RIVAL';
      seen.push(e.id);
      settle(p, finished(e.id, rook && seen.filter((x) => x === e.id).length < 2 ? { place: 2, medal: 0 } : { place: e.transfer ?? 1, medal: rook ? 3 : seen.filter((x) => x === e.id).length > 1 ? 3 : 1 }));
    }
    const at = seen.indexOf('MESA_RIVAL');
    expect(at).toBeGreaterThan(-1);
    expect(seen[at + 1]).not.toBe('MESA_RIVAL');
    expect(p.records.MESA_RIVAL.medal).toBe(3);
  });
});

describe('riding dirty', () => {
  it('pays for riders kicked off, up to a limit', () => {
    const pay = (n: number, id: string | EventDef = 'QUARRY_TRAIL') => settle(defaultProfile(), finished(id, { bumps: [{ id: 'TANK', hurt: n }] })).lines.find((l) => l.label.startsWith('Riders kicked off'));
    expect(pay(0)).toBeUndefined();
    expect(pay(2)).toMatchObject({ cash: 2 * KNOCK_PAY.cash, rep: 2 * KNOCK_PAY.rep });
    expect(pay(40)!.cash).toBe(KNOCK_PAY.max * KNOCK_PAY.cash);
    expect(pay(3, 'LESSON_KICKING')).toBeUndefined();
  });
  it('is remembered in the next race, then settled or forgotten', () => {
    const p = defaultProfile(), race = (id: string, hurt = 0, got = 0) => settle(p, finished('QUARRY_TRAIL', { bumps: [{ id, hurt, got }] }));
    expect(race('TANK', 1).notes.join()).toMatch(/TANK will be after you/);
    expect(p.feuds).toEqual({ TANK: 1 });
    race('TANK', 9);
    expect(p.feuds.TANK).toBe(3);
    // someone who was not there keeps their temper
    race('BRICK', 1);
    expect(p.feuds).toEqual({ TANK: 3, BRICK: 1 });
    race('BRICK');
    expect(p.feuds).toEqual({ TANK: 3 });
    race('TANK');
    expect(p.feuds.TANK).toBe(2);
    expect(race('TANK', 0, 1).notes.join()).toMatch(/TANK are even/);
    expect(p.feuds).toEqual({});
  });
  it('is forgiven in lessons and grudge matches', () => {
    const p = defaultProfile();
    for (const id of ['LESSON_KICKING', 'MESA_GRUDGE']) settle(p, finished(id, { bumps: [{ id: 'TANK', hurt: 4 }] }));
    expect(p.feuds).toEqual({});
  });
  it('keeps the most riders kicked off as the grudge match record', () => {
    const p = defaultProfile();
    settle(p, finished('MESA_GRUDGE', { result: 3 }));
    expect(settle(p, finished('MESA_GRUDGE', { result: 5 })).newBest).toBe(true);
    expect(settle(p, finished('MESA_GRUDGE', { result: 1 })).newBest).toBe(false);
    expect(p.records.MESA_GRUDGE.best).toBe(5);
  });
  it('moves the boot sponsor along', () => {
    const p = defaultProfile();
    p.sponsor = 'IRONHIDE';
    settle(p, finished('QUARRY_TRAIL', { bumps: [{ id: 'TANK', hurt: 1 }] }));
    expect(p.sponsors.IRONHIDE ?? 0).toBe(0);
    settle(p, finished('QUARRY_TRAIL', { bumps: [{ id: 'TANK', hurt: 2 }] }));
    expect(p.sponsors.IRONHIDE).toBe(1);
  });
});

describe('custom races', () => {
  it('pay a little cash and never rep, medals or sponsor steps', () => {
    const p = defaultProfile(), before = medalCount(p);
    p.sponsor = 'DUSTLINE';
    const o = settle(p, finished(customEvent(fixCustom({ track: 'MESA', laps: 3, rivals: 11 })), { bumps: [{ id: 'TANK', hurt: 2 }] }));
    expect(o.cash).toBeGreaterThan(0);
    expect(o.cash).toBeLessThan(1200);
    expect(p.rep).toBe(0);
    expect(p.sponsors.DUSTLINE ?? 0).toBe(0);
    expect(medalCount(p)).toEqual(before);
  });
  it('remember the last one set up, whatever was stored', () => {
    const p = defaultProfile();
    p.custom = fixCustom({ track: 'PINE', weather: 'STORM', reverse: true, rivals: 5 });
    expect(sanitize(JSON.parse(JSON.stringify(p))).custom).toEqual(p.custom);
    expect(sanitize({ custom: { track: 'MOON', laps: 'many' } }).custom).toEqual(fixCustom());
  });
});

describe('save files', () => {
  const pose = btoa('0'.repeat(520)), ghost = JSON.stringify({ time: 60, splits: [0, 1], pose });
  let store: Map<string, string>, full = false;
  beforeEach(() => {
    store = new Map();
    full = false;
    const api = { getItem: (k: string) => store.get(k) ?? null, removeItem: (k: string) => void store.delete(k), setItem: (k: string, v: string) => { if (full && k.endsWith('profile') && v.includes('Borrowed')) throw new Error('full'); store.set(k, v); } };
    // Object.keys(localStorage) lists what is stored
    vi.stubGlobal('localStorage', new Proxy(api, { ownKeys: () => [...store.keys()], getOwnPropertyDescriptor: (_, k) => (store.has(String(k)) ? { enumerable: true, configurable: true, value: store.get(String(k)) } : undefined) }));
  });
  const rich = () => {
    const p = defaultProfile();
    Object.assign(p, { name: 'Borrowed', cash: 9000, rep: 123, feuds: { TANK: 2 } });
    p.records.MESA_HEAT = { best: 180, medal: 3, place: 1, runs: 4 };
    p.settings.units = 'MPH';
    return sanitize(p);
  };
  it('carry everything to another browser', () => {
    saveGhost('MESA_HEAT', ghost);
    const p = rich(), text = packSave(p, new Date('2026-12-24T10:00:00Z'));
    store.clear();
    saveGhost('PINE_RIDGE', ghost);
    const b = readSave(text) as Backup;
    expect(b.profile).toEqual(p);
    expect(b.saved?.toISOString()).toBe('2026-12-24T10:00:00.000Z');
    expect(restoreSave(b)).toBe(true);
    expect(loadProfile()).toEqual(p);
    expect(loadGhost('MESA_HEAT')).toBe(ghost);
    // the old rider's ghosts go with them
    expect(loadGhost('PINE_RIDGE')).toBeNull();
  });
  it('say what is wrong with a file that cannot be used', () => {
    const good = JSON.parse(packSave(rich()));
    for (const [text, why] of [['', /not a Riding Dirty save/], ['{"a":1}', /not a Riding Dirty save/], ['null', /not a Riding Dirty save/], [JSON.stringify({ ...good, v: 99 }), /newer version/], [JSON.stringify({ ...good, profile: { cash: 'lots' } }), /damaged/], [JSON.stringify({ ...good, profile: null }), /damaged/]] as const)
      expect(readSave(text), text.slice(0, 40)).toMatch(why);
  });
  it('drop ghosts that would not play', () => {
    const good = JSON.parse(packSave(rich()));
    const b = readSave(JSON.stringify({ ...good, ghosts: { A: 'junk', '../x': ghost, B: ghost, C: 5 } })) as Backup;
    expect(Object.keys(b.ghosts)).toEqual(['B']);
  });
  it('change nothing when the browser is full', () => {
    const mine = defaultProfile();
    mine.cash = 77;
    saveProfile(mine);
    saveGhost('PINE_RIDGE', ghost);
    const b = readSave(packSave(rich())) as Backup;
    full = true;
    expect(restoreSave(b)).toBe(false);
    expect(loadProfile().cash).toBe(77);
    expect(loadGhost('PINE_RIDGE')).toBe(ghost);
  });
});
