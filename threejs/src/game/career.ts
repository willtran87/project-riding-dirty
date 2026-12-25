import { SPONSORS, sponsorRank, SPONSOR_RANKS } from '../data/career';
import { EVENTS, LESSON_EVENTS, POINTS, rotating, type EventDef } from '../data/events';
import type { Classified, Entrant, Race } from '../sim/race';
import type { EventRecord, Profile } from './save';

export interface Outcome {
  medal: number;
  place: number;
  of: number;
  result: number | null;
  newBest: boolean;
  prevBest: number | null;
  rows: Classified[];
  lines: { label: string; cash: number; rep: number }[];
  cash: number;
  rep: number;
  notes: string[];
  crashes: number;
  knockoffs: number;
  /** Times the player was kicked off. */
  floored: number;
  perfects: number;
  style: number;
  topSpeed: number;
  bestLap: number | null;
  failed: boolean;
}

const keyOf = (e: EventDef) => (e as EventDef & { key?: string }).key ?? e.id;
export const recordFor = (p: Profile, e: EventDef): EventRecord | undefined => ('key' in e ? p.challenges[keyOf(e)] : p.records[e.id]);

/** Null when open, otherwise what the rider still has to do. */
export function lockReason(p: Profile, e: EventDef): string | null {
  if (e.id === 'PINE_RIDGE') {
    const quarry = EVENTS.filter((x) => x.track === 'QUARRY' && (p.records[x.id]?.medal ?? 0) > 0).length;
    return p.rep >= e.rep || quarry >= 2 ? null : `Earn medals in two quarry events, or reach ${e.rep} rep`;
  }
  if (p.rep < e.rep) return `Reach ${e.rep} rep (you have ${p.rep})`;
  if (e.id === 'MESA_MAIN' && !p.weekend.transferred && !p.records.MESA_MAIN) return 'Transfer from the heat race or the last chance qualifier';
  return null;
}

/** What to point a returning rider at. */
export function nextEvent(p: Profile): EventDef {
  const order = ['QUARRY_TRAIL', 'MESA_PRACTICE', 'MESA_QUALIFY', 'MESA_HEAT', 'MESA_MAIN', 'MESA_GRUDGE', 'PINE_RIDGE', 'FREESTYLE', 'MESA_RHYTHM', 'MESA_ELIMINATION', 'QUARRY_CLIMB', 'MESA_RIVAL', 'PINE_STORM', 'MESA_SIX', 'SALVAGE'];
  if (p.records.MESA_HEAT?.runs && !p.weekend.transferred && !p.records.MESA_MAIN) return EVENTS.find((x) => x.id === 'MESA_LCQ')!;
  // where only a win counts there is no easy first medal, so offer it once and come back to it with the golds
  const later = (e: EventDef) => e.medals[0] === e.medals[2] && (p.records[e.id]?.runs ?? 0) > 0;
  for (const min of [1, 3]) for (const id of order) {
    const e = EVENTS.find((x) => x.id === id)!;
    if (!lockReason(p, e) && (p.records[id]?.medal ?? 0) < min && !(min === 1 && later(e))) return e;
  }
  return rotating('DAILY');
}

const MEDAL_PAY = [0.3, 0.55, 0.75, 1], LEVEL_PAY = [0.8, 1, 1.25];
/** What the crowd pays for each rider kicked off, and how many it will pay for in one event. */
export const KNOCK_PAY = { cash: 100, rep: 1, max: 5 } as const;
/** More is better for points and riders kicked off, less for times. */
const higher = (e: EventDef) => e.medalBy === 'score' || e.format === 'TAKEDOWN';

const names = (l: Entrant[]) => {
  const n = l.map((e) => e.name.split(' ')[1]);
  return n.length > 3 ? `${n.length} riders` : n.length > 1 ? `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}` : n[0];
};
/** Riders remember being kicked off until they get even or a few races go by. Lessons and grudge matches are forgiven. */
function remember(p: Profile, race: Race, notes: string[]) {
  const ev = race.opt.event;
  if (ev.format === 'LESSON' || ev.format === 'TAKEDOWN') return;
  const sore: Entrant[] = [], even: Entrant[] = [];
  for (const e of race.entrants) {
    if (!e.rider) continue;
    const was = p.feuds[e.id] ?? 0, owed = e.hurt - e.got, now = owed > 0 ? Math.min(3, was + owed) : e.got > 0 ? 0 : was - 1;
    if (now > was) sore.push(e);
    else if (e.got > 0 && was + e.hurt > 0) even.push(e);
    if (now > 0) p.feuds[e.id] = now;
    else delete p.feuds[e.id];
  }
  if (sore.length) notes.push(`${names(sore)} will be after you next time`);
  if (even.length) notes.push(`You and ${names(even)} are even`);
}

/** Applies a finished event to the profile and explains what changed. */
export function settle(p: Profile, race: Race): Outcome {
  const ev = race.opt.event, rows = race.classify(), mine = rows.find((r) => r.player)!, medal = race.medal(), result = race.result(), notes: string[] = [];
  const daily = 'key' in ev, store = daily ? p.challenges : p.records, key = keyOf(ev), old = store[key];
  const better = result !== null && !race.aborted && (old?.best == null || (higher(ev) ? result > old.best : result < old.best));
  const failed = race.aborted || (ev.format === 'LESSON' && medal === 0);
  const lines: Outcome['lines'] = [], repBefore = p.rep;
  const paid = Math.min(KNOCK_PAY.max, race.knockoffs), knocks = { label: `Riders kicked off, ${race.knockoffs}`, cash: paid * KNOCK_PAY.cash, rep: ev.custom ? 0 : paid * KNOCK_PAY.rep };
  if (ev.custom) {
    if (!race.aborted) lines.push({ label: 'Prize money', cash: Math.round((ev.cash * MEDAL_PAY[medal] * LEVEL_PAY[race.opt.level]) / 10) * 10, rep: 0 });
    if (!race.aborted && paid) lines.push(knocks);
  } else if (!race.aborted) {
    const again = old && old.medal >= medal && old.runs > 0 ? (ev.format === 'LESSON' ? 0.15 : 0.5) : 1, k = MEDAL_PAY[medal] * LEVEL_PAY[race.opt.level] * again;
    lines.push({ label: again < 1 ? 'Prize money (repeat)' : 'Prize money', cash: Math.round((ev.cash * k) / 10) * 10, rep: Math.max(medal ? 1 : 0, Math.round(ev.repGain * k)) });
    const style = Math.round(race.style.score / 25 / 10) * 10;
    if (style > 0 && ev.format !== 'LESSON') lines.push({ label: `Style, ${race.style.score.toLocaleString('en')} points`, cash: Math.min(600, style), rep: 0 });
    if (race.crashes === 0 && ev.format !== 'LESSON' && ev.format !== 'SALVAGE') lines.push({ label: 'Clean run', cash: 150, rep: 2 });
    if (paid && ev.format !== 'LESSON') lines.push(knocks);
    const sp = SPONSORS.find((s) => s.id === p.sponsor);
    if (sp && ev.format !== 'LESSON') {
      const met = sp.goal === 'podium' ? race.entrants.length > 3 && mine.place <= 3 && ev.medalBy === 'place' : sp.goal === 'clean' ? race.crashes === 0 : sp.goal === 'dirty' ? race.knockoffs >= 2 : race.style.score >= 4000;
      if (met) {
        const n = (p.sponsors[sp.id] ?? 0) + 1, before = sponsorRank(n - 1), rank = sponsorRank(n);
        p.sponsors[sp.id] = n;
        lines.push({ label: `${sp.name}: ${sp.goalText.toLowerCase()}`, cash: Math.round(sp.payout * (1 + rank * 0.35)), rep: 3 });
        if (rank > before) notes.push(`${sp.name} moved you up to ${SPONSOR_RANKS[rank].name}`);
      }
    }
  }
  const cash = lines.reduce((s, l) => s + l.cash, 0), rep = lines.reduce((s, l) => s + l.rep, 0);
  const wasLocked = EVENTS.filter((e) => lockReason(p, e));
  p.cash += cash;
  p.rep += rep;
  store[key] = { best: better ? result : old?.best ?? null, medal: Math.max(old?.medal ?? 0, medal), place: ev.medalBy === 'place' && !race.aborted ? Math.min(old?.place ?? 99, mine.place) : old?.place ?? null, runs: (old?.runs ?? 0) + 1 };
  remember(p, race, notes);
  if (ev.id === 'MESA_QUALIFY' && race.player.best !== null) {
    p.weekend.gate = medal === 3 ? 0 : medal === 2 ? 2 : medal === 1 ? 5 : 8;
    notes.push(`Gate pick ${p.weekend.gate + 1} for the Mesa weekend`);
  }
  if (ev.transfer && !race.aborted) {
    if (mine.place <= ev.transfer) {
      p.weekend.transferred = true;
      notes.push('You are through to the main event');
    } else notes.push(ev.format === 'HEAT' ? 'No transfer. The last chance qualifier is open' : 'No transfer this time');
  }
  const opened = wasLocked.filter((e) => e.id !== ev.id && !lockReason(p, e));
  if (opened.length) notes.push(`Unlocked: ${opened.map((e) => e.name).join(', ')}`);
  void repBefore;
  return { medal, place: mine.place, of: rows.length, result, newBest: better, prevBest: old?.best ?? null, rows, lines, cash, rep, notes, crashes: race.crashes, knockoffs: race.knockoffs, floored: race.floored, perfects: race.perfects, style: race.style.score, topSpeed: race.topSpeed, bestLap: race.player.best, failed };
}

export const TOUR_ROUNDS = ['QUARRY_TRAIL', 'MESA_MAIN', 'PINE_RIDGE', 'PINE_STORM', 'MESA_SIX'];
export const TOUR_REP = 60;
export function startTour(p: Profile, rounds: number) {
  p.tour = { rounds: TOUR_ROUNDS.slice(0, Math.max(2, Math.min(5, rounds))), at: 0, points: {} };
}
/** Adds a round's points. Returns the champion's row once the last round is in. */
export function scoreTour(p: Profile, rows: Classified[]): { done: boolean; won: boolean; prize: number } {
  const t = p.tour!;
  rows.forEach((r, i) => (t.points[r.id] = (t.points[r.id] ?? 0) + (POINTS[i] ?? 0)));
  t.at++;
  const done = t.at >= t.rounds.length;
  if (!done) return { done, won: false, prize: 0 };
  const best = Object.entries(t.points).sort((a, b) => b[1] - a[1])[0][0] === 'PLAYER', prize = best ? 2500 * t.rounds.length : 0;
  p.cash += prize;
  if (best) {
    p.toursWon++;
    p.rep += 20 * t.rounds.length;
  }
  return { done, won: best, prize };
}

export function buy(p: Profile, kind: 'bikes' | 'parts' | 'setups', id: string, price: number, rep: number): string | null {
  if (p[kind].includes(id)) return 'Already owned';
  if (p.rep < rep) return `Needs ${rep} rep`;
  if (p.cash < price) return `$${(price - p.cash).toLocaleString('en')} short`;
  p.cash -= price;
  p[kind].push(id);
  return null;
}
export const medalCount = (p: Profile) => {
  const n = [0, 0, 0, 0];
  for (const e of [...EVENTS, ...LESSON_EVENTS]) n[p.records[e.id]?.medal ?? 0]++;
  return { gold: n[3], silver: n[2], bronze: n[1], total: EVENTS.length + LESSON_EVENTS.length };
};
