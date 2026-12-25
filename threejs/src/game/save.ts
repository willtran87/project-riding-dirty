import { inkOn } from '../core/colour';
import { clamp } from '../core/math';
import { BIKES, PALETTES, PARTS, RIDERS, SETUPS, SPONSORS, type Palette } from '../data/career';
import { fixCustom, type CustomRace } from '../data/events';
import type { DecalId, Livery, SponsorId } from '../render/livery';
import type { QualityId } from '../render/post';
import { Ghost } from '../sim/ghost';
import { DEFAULT_BINDS, type Action } from './input';

export interface Settings {
  quality: QualityId | 'AUTO';
  master: number;
  music: number;
  sfx: number;
  units: 'KMH' | 'MPH';
  /** 0 relaxed, 1 standard, 2 pro */
  level: 0 | 1 | 2;
  /** Steering help: 0 off, 1 standard, 2 strong. */
  assist: 0 | 1 | 2;
  manual: boolean;
  camera: 'CHASE' | 'CLOSE' | 'HELMET';
  fov: number;
  shake: number;
  /** Speed streaks, slow motion and camera kicks. */
  motion: boolean;
  flashes: boolean;
  textScale: number;
  ghost: boolean;
  hints: boolean;
  autoGas: boolean;
  rumble: boolean;
  binds: Record<Action, string[]>;
}
export interface EventRecord {
  best: number | null;
  medal: number;
  place: number | null;
  runs: number;
}
export interface TourState {
  rounds: string[];
  at: number;
  /** Points by rider id. */
  points: Record<string, number>;
}
export interface Profile {
  v: 1;
  name: string;
  number: number;
  palette: string;
  decal: DecalId;
  sponsor: SponsorId;
  bike: string;
  bikes: string[];
  parts: string[];
  fitted: Record<string, string[]>;
  setups: string[];
  setup: string;
  cash: number;
  rep: number;
  records: Record<string, EventRecord>;
  sponsors: Partial<Record<SponsorId, number>>;
  /** Best daily and weekly results, keyed by challenge. */
  challenges: Record<string, EventRecord>;
  weekend: { gate: number | null; transferred: boolean };
  tour: TourState | null;
  toursWon: number;
  /** Riders holding a grudge against the player, 1..3. */
  feuds: Record<string, number>;
  /** The last race the player set up. */
  custom: CustomRace;
  lastEvent: string;
  hintsSeen: string[];
  settings: Settings;
}

const KEY = 'riding-dirty/profile', GHOST = 'riding-dirty/ghost/';
export const defaultSettings = (): Settings => ({
  quality: 'AUTO', master: 0.8, music: 0.55, sfx: 0.9, units: 'KMH', level: 1, assist: 1, manual: false, camera: 'CHASE', fov: 62, shake: 1,
  motion: typeof matchMedia === 'undefined' || !matchMedia('(prefers-reduced-motion: reduce)').matches, flashes: true, textScale: 1, ghost: true, hints: true, autoGas: false, rumble: true,
  binds: structuredClone(DEFAULT_BINDS),
});
export const defaultProfile = (): Profile => ({
  v: 1, name: 'Rider', number: 21, palette: 'RACE_RED', decal: 'STRIPES', sponsor: 'NONE', bike: 'TYKE', bikes: ['TYKE'], parts: [], fitted: {}, setups: ['BALANCED'], setup: 'BALANCED',
  cash: 1200, rep: 0, records: {}, sponsors: {}, challenges: {}, weekend: { gate: null, transferred: false }, tour: null, toursWon: 0, feuds: {}, custom: fixCustom(), lastEvent: 'QUARRY_TRAIL', hintsSeen: [], settings: defaultSettings(),
});

const oneOf = <T,>(v: unknown, list: readonly T[], d: T): T => (list.includes(v as T) ? (v as T) : d);
const num = (v: unknown, a: number, b: number, d: number) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, a, b) : d);
const strs = (v: unknown, ok: readonly string[]) => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => ok.includes(x as string)))] : []);

/** Accepts anything and always returns a usable profile. */
export function sanitize(raw: unknown): Profile {
  const d = defaultProfile();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Partial<Profile>, s = (r.settings ?? {}) as Partial<Settings>, D = d.settings;
  const bikes = [...new Set(['TYKE', ...strs(r.bikes, BIKES.map((b) => b.id))])], parts = strs(r.parts, PARTS.map((p) => p.id));
  const fitted: Profile['fitted'] = {};
  for (const b of bikes) fitted[b] = strs(r.fitted?.[b], parts);
  const recs = (o: unknown) => {
    const out: Record<string, EventRecord> = {};
    if (o && typeof o === 'object') for (const [k, v] of Object.entries(o as Record<string, Partial<EventRecord>>)) if (v && typeof v === 'object') out[k] = { best: typeof v.best === 'number' ? v.best : null, medal: num(v.medal, 0, 3, 0), place: typeof v.place === 'number' ? v.place : null, runs: num(v.runs, 0, 1e6, 0) };
    return out;
  };
  const binds = structuredClone(DEFAULT_BINDS);
  if (s.binds) for (const k of Object.keys(binds) as Action[]) if (Array.isArray(s.binds[k]) && s.binds[k].every((x) => typeof x === 'string')) binds[k] = s.binds[k].slice(0, 3);
    // an action added since this was saved must not take a key the rider already uses
    else binds[k] = binds[k].filter((c) => !Object.values(s.binds!).some((v) => Array.isArray(v) && v.includes(c)));
  // a finished tour has been paid out: closing the page on its results must not bring the last round back
  const t = r.tour && num(r.tour.at, 0, 5, 0) < (r.tour.rounds?.length ?? 0) ? r.tour : null;
  return {
    v: 1,
    name: (typeof r.name === 'string' ? r.name : d.name).replace(/[^\p{L}\p{N} .'-]/gu, '').slice(0, 14).trim() || d.name,
    number: Math.round(num(r.number, 1, 999, d.number)), palette: oneOf(r.palette, PALETTES.map((p) => p.id), d.palette), decal: oneOf(r.decal, ['CLEAN', 'STRIPES', 'CHECKERS', 'TOPO', 'LIGHTNING'] as const, d.decal),
    sponsor: oneOf(r.sponsor, ['NONE', ...SPONSORS.map((x) => x.id)] as SponsorId[], 'NONE'), bike: oneOf(r.bike, bikes, 'TYKE'), bikes, parts, fitted,
    setups: [...new Set(['BALANCED', ...strs(r.setups, SETUPS.map((x) => x.id))])], setup: oneOf(r.setup, ['BALANCED', ...strs(r.setups, SETUPS.map((x) => x.id))], 'BALANCED'),
    cash: Math.round(num(r.cash, 0, 1e9, d.cash)), rep: Math.round(num(r.rep, 0, 1e7, 0)), records: recs(r.records), challenges: recs(r.challenges),
    sponsors: Object.fromEntries(SPONSORS.map((x) => [x.id, Math.round(num(r.sponsors?.[x.id], 0, 1e5, 0))])),
    weekend: { gate: typeof r.weekend?.gate === 'number' ? Math.round(clamp(r.weekend.gate, 0, 11)) : null, transferred: !!r.weekend?.transferred },
    tour: t && Array.isArray(t.rounds) && t.rounds.length > 1 && t.rounds.length <= 5 && t.rounds.every((x) => typeof x === 'string') ? { rounds: t.rounds, at: Math.round(num(t.at, 0, t.rounds.length - 1, 0)), points: t.points && typeof t.points === 'object' ? t.points : {} } : null,
    toursWon: Math.round(num(r.toursWon, 0, 1e6, 0)), feuds: Object.fromEntries(RIDERS.map((x) => [x.id, Math.round(num(r.feuds?.[x.id], 0, 3, 0))] as const).filter(([, n]) => n > 0)), custom: fixCustom(r.custom), lastEvent: typeof r.lastEvent === 'string' ? r.lastEvent : d.lastEvent, hintsSeen: Array.isArray(r.hintsSeen) ? r.hintsSeen.filter((x) => typeof x === 'string') : [],
    settings: {
      quality: oneOf(s.quality, ['AUTO', 'LOW', 'MEDIUM', 'HIGH', 'ULTRA'] as const, 'AUTO'), master: num(s.master, 0, 1, D.master), music: num(s.music, 0, 1, D.music), sfx: num(s.sfx, 0, 1, D.sfx), units: oneOf(s.units, ['KMH', 'MPH'] as const, 'KMH'),
      level: oneOf(s.level, [0, 1, 2] as const, 1), assist: oneOf(s.assist, [0, 1, 2] as const, 1), manual: !!s.manual, camera: oneOf(s.camera, ['CHASE', 'CLOSE', 'HELMET'] as const, 'CHASE'), fov: num(s.fov, 50, 85, 62), shake: num(s.shake, 0, 1, 1),
      motion: s.motion ?? D.motion, flashes: s.flashes ?? true, textScale: num(s.textScale, 0.85, 1.4, 1), ghost: s.ghost ?? true, hints: s.hints ?? true, autoGas: !!s.autoGas, rumble: s.rumble ?? true, binds,
    },
  };
}

export function loadProfile(): Profile {
  try {
    return sanitize(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    return defaultProfile();
  }
}
/** False when the browser refuses to store (private mode, full disk). */
export function saveProfile(p: Profile): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}
export function wipe() {
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith('riding-dirty/')) localStorage.removeItem(k);
  } catch {
    /* storage unavailable */
  }
}
export function saveGhost(id: string, data: string) {
  try {
    localStorage.setItem(GHOST + id, data);
  } catch {
    /* a missing ghost is harmless */
  }
}
export function loadGhost(id: string): string | null {
  try {
    return localStorage.getItem(GHOST + id);
  } catch {
    return null;
  }
}

// ------------------------------------------------------------------ save files
export interface Backup {
  profile: Profile;
  ghosts: Record<string, string>;
  /** When the file was written, if it says. */
  saved: Date | null;
}
const GAME = 'riding-dirty', FILE_V = 1;
const ghostKeys = () => Object.keys(localStorage).filter((k) => k.startsWith(GHOST));

/** The whole career as text: profile, settings and ghosts. */
export function packSave(p: Profile, now = new Date()): string {
  const ghosts: Backup['ghosts'] = {};
  try {
    for (const k of ghostKeys()) ghosts[k.slice(GHOST.length)] = localStorage.getItem(k)!;
  } catch {
    /* a save without ghosts is still worth having */
  }
  return JSON.stringify({ game: GAME, v: FILE_V, saved: now.toISOString(), profile: p, ghosts });
}
/** Reads a save file, or says in plain words why it cannot be used. */
export function readSave(text: string): Backup | string {
  let r: { game?: unknown; v?: unknown; saved?: unknown; profile?: unknown; ghosts?: unknown } | null;
  try {
    r = JSON.parse(text);
  } catch {
    return 'That is not a Riding Dirty save file, or it is damaged';
  }
  if (!r || typeof r !== 'object' || r.game !== GAME) return 'That is not a Riding Dirty save file';
  if (typeof r.v !== 'number' || r.v > FILE_V) return 'That save comes from a newer version of the game';
  const p = r.profile as Partial<Profile> | null;
  if (!p || typeof p !== 'object' || typeof p.cash !== 'number' || typeof p.rep !== 'number' || !p.records || !Array.isArray(p.bikes)) return 'That save file is damaged';
  const ghosts: Backup['ghosts'] = {}, at = new Date(String(r.saved));
  if (r.ghosts && typeof r.ghosts === 'object') for (const [k, v] of Object.entries(r.ghosts)) if (/^\w{1,60}$/.test(k) && typeof v === 'string' && Ghost.parse(v)) ghosts[k] = v;
  return { profile: sanitize(p), ghosts, saved: Number.isNaN(at.getTime()) ? null : at };
}
/** Swaps what is stored for a save file. Puts everything back and returns false if the browser will not take it. */
export function restoreSave(b: Backup): boolean {
  const old: [string, string][] = [];
  try {
    for (const k of [KEY, ...ghostKeys()]) {
      const v = localStorage.getItem(k);
      if (v !== null) old.push([k, v]);
    }
    for (const [k] of old) localStorage.removeItem(k);
    localStorage.setItem(KEY, JSON.stringify(b.profile));
  } catch {
    try {
      for (const [k, v] of old) localStorage.setItem(k, v);
    } catch {
      /* it fitted a moment ago */
    }
    return false;
  }
  for (const [k, v] of Object.entries(b.ghosts)) saveGhost(k, v);
  return true;
}

export function playerLivery(p: Profile): Livery {
  // the champion's plate is black and gold, whatever the paint
  const c: Palette = PALETTES.find((x) => x.id === p.palette) ?? PALETTES[0], champ = p.toursWon > 0, plate = champ ? '#15191f' : c.id === 'PRIVATEER' ? '#ffc61a' : '#f6f4ec';
  return { number: p.number, name: p.name, paint: c.paint, second: c.second, accent: c.accent, plate, ink: champ ? '#ffc61a' : inkOn(plate), jersey: c.jersey, jersey2: c.jersey2, pants: c.pants, helmet: c.helmet, decal: p.decal, sponsor: p.sponsor };
}
export const ASSIST = [0.12, 0.55, 0.85];
