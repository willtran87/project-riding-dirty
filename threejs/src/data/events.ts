import { hashString, rng } from '../core/math';
import type { WeatherId } from '../render/sky';
import type { TrackId } from './tracks';

export type Format = 'RACE' | 'PRACTICE' | 'QUALIFY' | 'HEAT' | 'LCQ' | 'MAIN' | 'ELIMINATION' | 'RIVAL' | 'ENDURANCE' | 'CLIMB' | 'LESSON' | 'FREESTYLE' | 'SALVAGE' | 'TAKEDOWN';
export type MedalBy = 'place' | 'time' | 'lap' | 'score';

export interface EventDef {
  id: string;
  name: string;
  track: TrackId;
  format: Format;
  laps: number;
  rivals: number;
  /** Fixed weather, or one entry per lap for changing conditions. */
  weather: WeatherId | WeatherId[];
  medalBy: MedalBy;
  /** gold, silver, bronze. Places, seconds or points depending on medalBy. */
  medals: [number, number, number];
  /** 0 gentle .. 4 brutal */
  difficulty: number;
  rep: number;
  blurb: string;
  tip: string;
  cash: number;
  repGain: number;
  featured?: string[];
  reverse?: boolean;
  transfer?: number;
  airBonus?: boolean;
  duration?: number;
  startAt?: number;
  lesson?: LessonDef;
  /** Set up by the player: pays a little cash and keeps no medals. */
  custom?: boolean;
}

export interface LessonDef {
  id: string;
  name: string;
  track: TrackId;
  s0: number;
  s1: number;
  goal: 'finish' | 'launch' | 'shift' | 'perfect' | 'compose' | 'dab' | 'pass' | 'rail' | 'knock';
  count: number;
  /** Seconds for three, two and one star. */
  times: [number, number, number];
  brief: string;
  steps: string[];
  manual?: boolean;
  gate?: boolean;
  rivals?: number;
  weather?: WeatherId;
}

export const LESSONS: LessonDef[] = [
  { id: 'CONTROL', name: 'Throttle and brakes', track: 'QUARRY', s0: 560, s1: 900, goal: 'finish', count: 1, times: [18.5, 22, 30], brief: 'Get to the far flags without leaving the course.', steps: ['Hold throttle to drive', 'Brake before the corner, not in it', 'Look where the dark line goes'] },
  { id: 'SURFACES', name: 'Reading the ground', track: 'QUARRY', s0: 1380, s1: 1660, goal: 'finish', count: 1, times: [15.5, 18, 26], brief: 'Sand, then whoops, then a table. Keep the drive on.', steps: ['Sand drags you down: stay on the gas', 'Lean back through the whoops', 'Dark, packed dirt grips best'] },
  { id: 'GATE', name: 'Gate drop', track: 'MESA', s0: 36, s1: 180, goal: 'launch', count: 1, times: [8.4, 9.4, 12], gate: true, brief: 'Nail the launch and reach the first corner.', steps: ['Hold throttle to bring the revs up', 'Keep the needle in the green when the gate drops', 'Too many revs just spins the tire'] },
  { id: 'SHIFT', name: 'Manual gearbox', track: 'QUARRY', s0: 560, s1: 1300, goal: 'shift', count: 4, times: [11, 16, 28], manual: true, brief: 'Go from first to fifth with four clean upshifts.', steps: ['E shifts up, Q shifts down', 'Shift when the needle reaches the amber', 'Hitting the limiter costs drive'] },
  { id: 'BERMS', name: 'Berms and rail', track: 'MESA', s0: 150, s1: 340, goal: 'rail', count: 2, times: [14, 17, 26], brief: 'Use Flow in a corner twice to rail the berm.', steps: ['Turn hard, then press Flow', 'The banked outside carries more speed', 'Clean landings refill Flow'] },
  { id: 'LANDING', name: 'Preload and landing', track: 'MESA', s0: 60, s1: 700, goal: 'perfect', count: 2, times: [30, 38, 55], brief: 'Land two jumps perfectly.', steps: ['Hold preload up the face, let go at the lip', 'Lean to match the bike to the downslope', 'Both wheels together is a perfect landing'] },
  { id: 'RHYTHM', name: 'Rhythm lane', track: 'MESA', s0: 500, s1: 830, goal: 'finish', count: 1, times: [14.6, 16.5, 24], brief: 'Link the triple and the rollers without losing speed.', steps: ['Carry speed into the triple', 'Lean forward over the rollers to stay low', 'Flow gives you Surge on the straight'] },
  { id: 'AIR', name: 'Air control', track: 'QUARRY', s0: 900, s1: 2000, goal: 'compose', count: 2, times: [25, 40, 60], brief: 'Use Flow in the air twice to settle the bike.', steps: ['Press Flow while airborne to compose', 'It levels the bike and softens the landing', 'Lean forward with a steer at the lip to scrub'] },
  { id: 'RECOVER', name: 'Saving it', track: 'PINE', s0: 730, s1: 900, goal: 'dab', count: 2, times: [12, 18, 30], brief: 'Slow right down and dab a foot, twice.', steps: ['Brake to walking pace', 'Press Technique to dab and push off', 'A dab clears any wobble'] },
  { id: 'PASSING', name: 'Racecraft', track: 'MESA', s0: 36, s1: 1250, goal: 'pass', count: 3, times: [38, 48, 58], rivals: 5, brief: 'Pass three riders before the lap ends.', steps: ['Tuck in behind for a draft', 'Pull out late and brake inside', 'Contact makes both bikes wobble'] },
  { id: 'KICKING', name: 'Riding dirty', track: 'MESA', s0: 36, s1: 1250, goal: 'knock', count: 2, times: [30, 50, 80], rivals: 3, brief: 'Kick two riders off their bikes.', steps: ['Pull up level with a rider, or ease off and let one come to you', '{kick} when you are side by side', 'Kick again within three seconds to finish the job', 'Anyone sliding, wobbling or in the air goes down in one'] },
];

export const EVENTS: EventDef[] = [
  { id: 'QUARRY_TRAIL', name: 'Quarry Trail', track: 'QUARRY', format: 'RACE', laps: 1, rivals: 11, weather: 'CLEAR', medalBy: 'place', medals: [1, 3, 6], difficulty: 0, rep: 0, blurb: 'Full gate, 2.4 km from the yard to the rim and back down. The race everyone starts with.', tip: 'Balanced setup. The climb rewards momentum more than power.', cash: 1400, repGain: 30 },
  { id: 'PINE_RIDGE', name: 'Pine Ridge Enduro', track: 'PINE', format: 'RACE', laps: 1, rivals: 11, weather: 'MIST', medalBy: 'place', medals: [1, 3, 6], difficulty: 1, rep: 80, blurb: 'Three creeks, slick rock and a ridge line. Longest stage in the district.', tip: 'Trail setup and deep-lug tires take the sting out of the mud.', cash: 2200, repGain: 45, featured: ['DUST', 'SABLE', 'LARK', 'MICA', 'EMBER'] },
  { id: 'MESA_PRACTICE', name: 'Open practice', track: 'MESA', format: 'PRACTICE', laps: 2, rivals: 3, weather: 'CLEAR', medalBy: 'lap', medals: [58.5, 63, 72], difficulty: 0, rep: 30, blurb: 'Two laps in light traffic. Learn the loop and set a best lap.', tip: 'Medals go to your best single lap.', cash: 500, repGain: 10, featured: ['LARK', 'DUST', 'MICA'] },
  { id: 'MESA_QUALIFY', name: 'Qualifying', track: 'MESA', format: 'QUALIFY', laps: 2, rivals: 0, weather: 'CLEAR', medalBy: 'lap', medals: [57.5, 61, 69], difficulty: 1, rep: 30, blurb: 'Two laps alone against the clock. Your best lap sets your gate pick for the weekend.', tip: 'Save Flow for the start straight on lap two.', cash: 600, repGain: 12 },
  { id: 'MESA_HEAT', name: 'Heat race', track: 'MESA', format: 'HEAT', laps: 3, rivals: 11, weather: 'CLEAR', medalBy: 'place', medals: [1, 3, 6], difficulty: 1, rep: 30, transfer: 6, blurb: 'Three laps. The first six go straight to the main event.', tip: 'Sixth is as good as first here. Stay upright.', cash: 1200, repGain: 24 },
  { id: 'MESA_LCQ', name: 'Last chance qualifier', track: 'MESA', format: 'LCQ', laps: 2, rivals: 5, weather: 'DUSK', medalBy: 'place', medals: [1, 2, 4], difficulty: 1, rep: 30, transfer: 4, blurb: 'Two laps for the last four spots in the main.', tip: 'They have nothing to lose either. Expect contact.', cash: 900, repGain: 18, featured: ['BRICK', 'TANK', 'EMBER', 'AXLE', 'JETT'] },
  { id: 'MESA_MAIN', name: 'Main event', track: 'MESA', format: 'MAIN', laps: 3, rivals: 11, weather: 'SUNSET', medalBy: 'place', medals: [1, 3, 5], difficulty: 2, rep: 30, blurb: 'Championship points, a full gate and a packed grandstand.', tip: 'The first corner decides a lot. Practise the gate drop.', cash: 3600, repGain: 60 },
  { id: 'MESA_GRUDGE', name: 'Grudge match', track: 'MESA', format: 'TAKEDOWN', laps: 1, rivals: 7, weather: 'NIGHT', medalBy: 'place', medals: [1, 2, 3], difficulty: 1, rep: 45, duration: 90, blurb: 'Eight riders, ninety seconds, no finish line. Whoever kicks the most riders off wins.', tip: 'Go for whoever is sliding, wobbling or landing. One kick is enough then.', cash: 1800, repGain: 30, featured: ['TANK', 'BRICK', 'ROOK', 'JETT', 'AXLE', 'EMBER', 'NOVA'] },
  { id: 'MESA_ELIMINATION', name: 'Last rider out', track: 'MESA', format: 'ELIMINATION', laps: 5, rivals: 5, weather: 'DUSK', medalBy: 'place', medals: [1, 2, 3], difficulty: 2, rep: 100, blurb: 'Whoever is last across the line each lap goes home.', tip: 'You only need to beat one rider at a time.', cash: 2800, repGain: 44, featured: ['TANK', 'BRICK', 'JETT', 'ROOK', 'EMBER'] },
  { id: 'MESA_RIVAL', name: 'Head to head: Rook', track: 'MESA', format: 'RIVAL', laps: 2, rivals: 1, weather: 'SUNSET', medalBy: 'place', medals: [1, 1, 2], difficulty: 3, rep: 120, blurb: 'Two laps against Rook Mercer with no traffic to blame.', tip: 'Rook brakes late. Square off the corner and cut back under.', cash: 3000, repGain: 50, featured: ['ROOK'] },
  { id: 'MESA_SIX', name: 'Mesa six-lap', track: 'MESA', format: 'ENDURANCE', laps: 6, rivals: 11, weather: ['CLEAR', 'WIND', 'CLOUD', 'RAIN', 'STORM', 'CLOUD'], medalBy: 'place', medals: [1, 3, 6], difficulty: 2, rep: 170, blurb: 'Forecast: dry, wind, cloud, rain, storm, then drying. The track changes under you.', tip: 'Grip goes away on lap four. Brake earlier than feels right.', cash: 5200, repGain: 80, featured: ['DUST', 'SABLE', 'ROOK', 'NOVA', 'MICA'] },
  { id: 'QUARRY_CLIMB', name: 'Crusher hill climb', track: 'QUARRY', format: 'CLIMB', laps: 1, rivals: 0, weather: 'DUSK', medalBy: 'time', medals: [121, 131, 150], difficulty: 2, rep: 110, reverse: true, blurb: 'Quarry Trail backwards, alone, uphill first. Crests arrive blind.', tip: 'Jump faces are now landings. Roll the blind ones the first time.', cash: 2000, repGain: 36 },
  { id: 'PINE_STORM', name: 'Pine storm stage', track: 'PINE', format: 'RACE', laps: 1, rivals: 11, weather: 'STORM', medalBy: 'place', medals: [1, 3, 6], difficulty: 2, rep: 140, blurb: 'The enduro stage in driving rain, with the whole field hunting for grip.', tip: 'Brake in a straight line. Everything else is ice.', cash: 4000, repGain: 64, featured: ['DUST', 'SABLE', 'LARK', 'MICA', 'ROOK'] },
  { id: 'MESA_RHYTHM', name: 'Rhythm attack', track: 'MESA', format: 'RACE', laps: 1, rivals: 5, weather: 'NIGHT', medalBy: 'place', medals: [1, 2, 3], difficulty: 2, rep: 90, airBonus: true, blurb: 'One lap under the lights. Perfect landings knock time off your result.', tip: 'Each perfect landing is worth half a second.', cash: 2200, repGain: 36, featured: ['BRICK', 'EMBER', 'AXLE', 'JETT', 'ROOK'] },
  { id: 'FREESTYLE', name: 'Quarry freestyle', track: 'QUARRY', format: 'FREESTYLE', laps: 1, rivals: 0, weather: 'SUNSET', medalBy: 'score', medals: [16000, 9500, 4500], difficulty: 0, rep: 0, duration: 75, startAt: 870, blurb: 'Seventy-five seconds from the rim down. Score with air, rotation and variety.', tip: 'Repeating a trick pays less each time. Chain different ones.', cash: 1500, repGain: 24 },
  { id: 'SALVAGE', name: 'Salvage hunt', track: 'QUARRY', format: 'SALVAGE', laps: 1, rivals: 0, weather: 'CLOUD', medalBy: 'time', medals: [150, 200, 300], difficulty: 0, rep: 0, blurb: 'Six workshop crates are lying around the quarry. Follow the arrow, go off the course.', tip: 'Crates sit off the main line. Cutting across the hill is allowed.', cash: 1800, repGain: 16 },
];

const lessonEvent = (l: LessonDef): EventDef => ({
  id: `LESSON_${l.id}`, name: l.name, track: l.track, format: 'LESSON', laps: 1, rivals: l.rivals ?? 0, weather: l.weather ?? 'CLEAR', medalBy: 'time', medals: l.times, difficulty: 0, rep: 0,
  blurb: l.brief, tip: l.steps[0], cash: 250, repGain: 5, lesson: l, startAt: l.s0, featured: ['LARK', 'DUST', 'MICA', 'SABLE', 'EMBER'],
});
export const LESSON_EVENTS = LESSONS.map(lessonEvent);

const TRACK_IDS: TrackId[] = ['QUARRY', 'PINE', 'MESA'];
/** Same challenge for everyone on the same UTC day or week. */
export function rotating(kind: 'DAILY' | 'WEEKLY', now = new Date()): EventDef & { key: string } {
  const day = Math.floor(now.getTime() / 864e5), n = kind === 'DAILY' ? day : Math.floor((day + 3) / 7);
  const key = `${kind}_${n}`, r = rng(hashString(key));
  const track = r.pick(TRACK_IDS), weather = r.pick<WeatherId>(['CLEAR', 'WIND', 'DUSK', 'SUNSET', 'NIGHT', 'RAIN', 'CLOUD', 'MIST']);
  const mesa = track === 'MESA', laps = mesa ? (kind === 'DAILY' ? 2 : 4) : 1;
  const names = { QUARRY: 'quarry run', PINE: 'ridge run', MESA: `mesa ${laps}-lap` };
  return {
    key, id: kind, name: `${kind === 'DAILY' ? 'Daily' : 'Weekly'} ${names[track]}`, track, format: 'RACE', laps, rivals: kind === 'DAILY' ? r.int(4, 7) : 11, weather, medalBy: 'place', medals: [1, 3, 5], difficulty: kind === 'DAILY' ? 1 : 2, rep: 0,
    blurb: kind === 'DAILY' ? 'A new track, weather and field every day.' : 'One tougher race that stays up all week.', tip: 'Best result counts. Try it as often as you like.', cash: kind === 'DAILY' ? 1600 : 3400, repGain: kind === 'DAILY' ? 24 : 48,
  };
}

// ------------------------------------------------------------------ the player's own race
export type CustomKind = 'RACE' | 'ELIMINATION' | 'TAKEDOWN';
export interface CustomRace {
  track: TrackId;
  kind: CustomKind;
  /** CHANGING gives every lap its own. */
  weather: WeatherId | 'CHANGING';
  laps: number;
  reverse: boolean;
  rivals: number;
}
export const CUSTOM_WEATHER: WeatherId[] = ['CLEAR', 'WIND', 'CLOUD', 'MIST', 'RAIN', 'STORM', 'DUSK', 'SUNSET', 'NIGHT'];
export const CUSTOM_LAPS = [1, 2, 3, 5, 8];
const RIVALS: Record<CustomKind, number[]> = { RACE: [0, 1, 3, 5, 8, 11], ELIMINATION: [2, 3, 5, 8], TAKEDOWN: [3, 5, 8, 11] };
const CHANGES: WeatherId[] = ['CLEAR', 'WIND', 'CLOUD', 'RAIN', 'STORM', 'CLOUD', 'WIND', 'CLEAR'];
const FIGHT_TIME = 90;

/** Which settings still mean something once the track and the kind of race are chosen. */
export function customChoices(c: CustomRace) {
  const loop = c.track === 'MESA';
  return {
    kinds: (loop ? ['RACE', 'ELIMINATION', 'TAKEDOWN'] : ['RACE', 'TAKEDOWN']) as CustomKind[],
    laps: loop && c.kind === 'RACE' ? CUSTOM_LAPS : [],
    rivals: RIVALS[c.kind],
    changing: loop && (c.kind === 'ELIMINATION' || (c.kind === 'RACE' && c.laps > 1)),
  };
}
const near = (list: number[], v: unknown, d: number) => {
  const n = typeof v === 'number' && Number.isFinite(v) ? v : d;
  return list.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));
};
/** Accepts anything and returns a race that can be ridden. */
export function fixCustom(raw?: unknown): CustomRace {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<CustomRace>;
  const c: CustomRace = {
    track: TRACK_IDS.includes(r.track!) ? r.track! : 'MESA', kind: Object.keys(RIVALS).includes(r.kind!) ? r.kind! : 'RACE', weather: r.weather === 'CHANGING' || CUSTOM_WEATHER.includes(r.weather!) ? r.weather! : 'CLEAR',
    laps: near(CUSTOM_LAPS, r.laps, 3), reverse: r.reverse === true, rivals: 0,
  };
  if (!customChoices(c).kinds.includes(c.kind)) c.kind = 'RACE';
  c.rivals = near(RIVALS[c.kind], r.rivals, 8);
  if (c.weather === 'CHANGING' && !customChoices(c).changing) c.weather = 'CLEAR';
  return c;
}
/** Gold time for one trip on standard: from the gate, then for each lap after the first. */
const PAR: Record<TrackId, [number, number, number]> = { QUARRY: [118, 121, 0], PINE: [156, 160, 0], MESA: [60, 60.5, 57.5] };
export function customEvent(raw: CustomRace): EventDef {
  const c = fixCustom(raw), solo = c.rivals === 0, loop = c.track === 'MESA', fight = c.kind === 'TAKEDOWN', out = c.kind === 'ELIMINATION';
  // one rider goes each lap, so the field sets the distance
  const laps = !loop || fight ? 1 : out ? c.rivals : c.laps;
  const wet = c.weather === 'STORM' ? 1.09 : c.weather === 'RAIN' || c.weather === 'CHANGING' ? 1.06 : c.weather === 'MIST' ? 1.015 : 1;
  const gold = Math.round((PAR[c.track][c.reverse ? 1 : 0] + PAR[c.track][2] * (laps - 1)) * wet);
  // nobody gets a medal for coming last
  const n = c.rivals + 1, last = Math.max(1, n - 1);
  const km = { QUARRY: 2.4, PINE: 3.2, MESA: 1.3 }[c.track] * laps;
  return {
    // best times belong to the track, distance and direction, whoever else was there
    id: ['CUSTOM', c.track, c.kind, laps, c.reverse ? 'BACK' : 'OUT'].join('_'), custom: true, name: fight ? 'Your grudge match' : out ? 'Your elimination' : solo ? 'Your time trial' : 'Your race',
    track: c.track, format: fight ? 'TAKEDOWN' : out ? 'ELIMINATION' : solo ? 'CLIMB' : 'RACE', laps, rivals: c.rivals, weather: c.weather === 'CHANGING' ? Array.from({ length: laps }, (_, i) => CHANGES[i % CHANGES.length]) : c.weather,
    medalBy: solo ? 'time' : 'place', medals: solo ? [gold, Math.round(gold * 1.08), Math.round(gold * 1.22)] : [1, Math.min(last, Math.max(2, Math.round(n * 0.25))), Math.min(last, Math.max(2, Math.round(n * 0.5)))],
    difficulty: 1, rep: 0, reverse: c.reverse, duration: fight ? FIGHT_TIME : undefined,
    blurb: '', tip: fight ? 'Go for whoever is sliding, wobbling or landing.' : out ? 'You only need to beat one rider at a time.' : c.reverse ? 'Backwards, jump faces are landings. Crests arrive blind.' : 'Your track, your rules.',
    cash: Math.round(Math.min(1500, fight ? c.rivals * 60 : solo ? km * 45 : km * c.rivals * 15) / 10) * 10, repGain: 0,
  };
}
export const findEvent = (id: string): EventDef | undefined => (id === 'DAILY' || id === 'WEEKLY' ? rotating(id) : [...EVENTS, ...LESSON_EVENTS].find((e) => e.id === id));

export const POINTS = [25, 22, 20, 18, 16, 15, 14, 13, 12, 11, 10, 9];
