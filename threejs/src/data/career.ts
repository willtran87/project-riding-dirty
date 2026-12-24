import type { BikeSpec } from '../sim/bike';
import type { DriverSkill } from '../sim/driver';
import type { DecalId, Livery, SponsorId } from '../render/livery';

// ------------------------------------------------------------------ rivals
export interface Rider {
  id: string;
  name: string;
  number: number;
  trait: string;
  skill: DriverSkill;
  /** Preferred lane, metres from the racing line. */
  lane: number;
  livery: Livery;
}
const rider = (id: string, name: string, number: number, trait: string, s: [number, number, number, number, number, number], lane: number, paint: string, second: string, accent: string, helmet: string, decal: DecalId): Rider => ({
  id, name, number, trait, lane,
  skill: { pace: s[0], start: s[1], corner: s[2], jump: s[3], aggression: s[4], consistency: s[5] },
  livery: { number, name: name.split(' ')[1], paint, second, accent, plate: '#f6f4ec', ink: '#15191f', jersey: paint, jersey2: second, pants: second, helmet, decal, sponsor: (['DUSTLINE', 'WILDBRUSH', 'SUNDOWN', 'NONE'] as SponsorId[])[number % 4] },
});
export const RIDERS: Rider[] = [
  rider('ROOK', 'Rook Mercer', 17, 'Late on the brakes', [0.93, 0.88, 0.91, 0.9, 0.8, 0.9], -0.9, '#e5a126', '#191b20', '#f6f4ec', '#191b20', 'LIGHTNING'),
  rider('NOVA', 'Nova Reyes', 24, 'Fastest off the gate', [0.9, 0.94, 0.88, 0.82, 0.63, 0.94], -1.6, '#2f7de1', '#f2f0df', '#ffc61a', '#f2f0df', 'STRIPES'),
  rider('BRICK', 'Brick Dalton', 88, 'Clears it or cases it', [0.86, 0.92, 0.72, 0.94, 0.92, 0.68], 1.8, '#d8412e', '#f1ece0', '#1b2430', '#ffb52d', 'CLEAN'),
  rider('SABLE', 'Sable Kim', 6, 'Precise on the inside', [0.88, 0.8, 0.95, 0.78, 0.54, 0.96], -0.4, '#8547c4', '#14151b', '#56d6ff', '#56d6ff', 'TOPO'),
  rider('TANK', 'Tank Morrow', 51, 'Elbows out', [0.84, 0.96, 0.7, 0.88, 0.96, 0.66], 0.8, '#3f9f38', '#e8edf2', '#15191f', '#e8edf2', 'CLEAN'),
  rider('EMBER', 'Ember Vale', 31, 'Rails the outside', [0.87, 0.83, 0.87, 0.93, 0.66, 0.84], 2.2, '#db3f82', '#1f1a2a', '#f5d67b', '#f5d67b', 'LIGHTNING'),
  rider('DUST', 'Dusty Bell', 72, 'Never makes a mistake', [0.82, 0.76, 0.84, 0.76, 0.46, 0.92], 0.2, '#1f9891', '#f2f0df', '#e4322b', '#f2f0df', 'TOPO'),
  rider('AXLE', 'Axle Hart', 43, 'Scrubs every lip', [0.85, 0.86, 0.78, 0.91, 0.74, 0.75], -1.9, '#e0cb2f', '#1b1d22', '#ef5b43', '#ef5b43', 'CHECKERS'),
  rider('MICA', 'Mica Stone', 9, 'Charges late', [0.81, 0.79, 0.82, 0.83, 0.58, 0.88], 1.2, '#4d54c9', '#f1efe6', '#ffb52d', '#ffb52d', 'STRIPES'),
  rider('JETT', 'Jett Okafor', 27, 'Attacks the last lap', [0.89, 0.9, 0.86, 0.89, 0.84, 0.79], 0.5, '#e0601f', '#16181d', '#56d6ff', '#16181d', 'STRIPES'),
  rider('LARK', 'Lark Finch', 64, 'Tidy corner exits', [0.8, 0.74, 0.89, 0.72, 0.42, 0.95], -1.1, '#3aa6d8', '#f6f4ec', '#f5d67b', '#f5d67b', 'CLEAN'),
];

// ------------------------------------------------------------------ machines
export interface BikeModel {
  id: string;
  name: string;
  cc: number;
  price: number;
  rep: number;
  blurb: string;
  spec: Omit<BikeSpec, 'assist' | 'manual'>;
}
export const BIKES: BikeModel[] = [
  { id: 'TYKE', name: 'Tyke 125', cc: 125, price: 0, rep: 0, blurb: 'Light and forgiving. Flicks in the air, runs out of legs on the long straights.', spec: { accel: 8.2, vmax: 26.2, grip: 1.0, brake: 10.6, susp: 0.95, air: 1.1, stability: 1.08 } },
  { id: 'MESA', name: 'Mesa 250', cc: 250, price: 18000, rep: 80, blurb: 'The all-rounder. Enough motor to clear anything, still easy to place.', spec: { accel: 9.3, vmax: 28.4, grip: 1.03, brake: 11.4, susp: 1.08, air: 1.0, stability: 1.0 } },
  { id: 'ROOK', name: 'Rook 450', cc: 450, price: 34000, rep: 220, blurb: 'Brutal drive out of corners. Heavy in the air and happy to spit you off.', spec: { accel: 10.7, vmax: 31, grip: 1.0, brake: 12, susp: 1.16, air: 0.92, stability: 0.92 } },
];
export type PartSlot = 'Engine' | 'Tires' | 'Suspension' | 'Brakes' | 'Chassis';
export interface PartDef {
  id: string;
  name: string;
  slot: PartSlot;
  price: number;
  rep: number;
  effect: string;
  mod: Partial<Omit<BikeSpec, 'assist' | 'manual'>>;
}
export const PARTS: PartDef[] = [
  { id: 'TORQUE_PIPE', name: 'Torque pipe', slot: 'Engine', price: 1800, rep: 10, effect: 'Stronger drive, slightly lower top speed', mod: { accel: 0.55, vmax: -0.3 } },
  { id: 'HEAVY_FLYWHEEL', name: 'Heavy flywheel', slot: 'Engine', price: 2400, rep: 45, effect: 'Smoother power and more grip', mod: { accel: -0.15, grip: 0.035, stability: 0.08 } },
  { id: 'RACE_ECU', name: 'Race ECU', slot: 'Engine', price: 3200, rep: 90, effect: 'More drive and more top speed', mod: { accel: 0.35, vmax: 0.9 } },
  { id: 'HARDPACK_TIRES', name: 'Hardpack tires', slot: 'Tires', price: 1250, rep: 0, effect: 'More corner grip and braking', mod: { grip: 0.045, brake: 0.4, susp: -0.03 } },
  { id: 'MUD_TIRES', name: 'Deep-lug tires', slot: 'Tires', price: 1500, rep: 60, effect: 'Bites in the wet, costs top speed', mod: { grip: 0.035, accel: 0.25, vmax: -0.5 } },
  { id: 'PROGRESSIVE_FORK', name: 'Progressive fork', slot: 'Suspension', price: 2800, rep: 35, effect: 'Shrugs off heavy landings', mod: { susp: 0.14, stability: 0.05, air: 0.03 } },
  { id: 'PLUSH_SHOCK', name: 'Plush enduro shock', slot: 'Suspension', price: 3100, rep: 95, effect: 'Calm over roots and whoops', mod: { susp: 0.18, grip: 0.02, air: -0.02 } },
  { id: 'WAVE_ROTOR', name: 'Wave rotor', slot: 'Brakes', price: 1700, rep: 25, effect: 'Stops later, turns in sooner', mod: { brake: 1.3 } },
  { id: 'LIGHT_CHASSIS', name: 'Lightweight chassis', slot: 'Chassis', price: 4200, rep: 150, effect: 'Quicker everywhere, less settled', mod: { accel: 0.3, air: 0.09, stability: -0.07 } },
];
export interface Setup {
  id: 'BALANCED' | 'TRAIL' | 'ATTACK';
  name: string;
  price: number;
  blurb: string;
  mod: PartDef['mod'];
}
export const SETUPS: Setup[] = [
  { id: 'BALANCED', name: 'Balanced', price: 0, blurb: 'Neutral everywhere. Best place to learn a track.', mod: {} },
  { id: 'TRAIL', name: 'Trail', price: 750, blurb: 'Softer and grippier. For Pine Ridge and anything wet.', mod: { grip: 0.03, susp: 0.1, vmax: -0.7, stability: 0.06 } },
  { id: 'ATTACK', name: 'Attack', price: 1500, blurb: 'Stiff and fast. Rewards clean landings, punishes the rest.', mod: { accel: 0.3, vmax: 0.8, susp: -0.1, stability: -0.05 } },
];

export function buildSpec(bikeId: string, parts: string[], setup: string, assist: number, manual: boolean): BikeSpec {
  const b = BIKES.find((x) => x.id === bikeId) ?? BIKES[0], s = { ...b.spec };
  const add = (m: PartDef['mod']) => {
    for (const k of Object.keys(m) as (keyof typeof s)[]) s[k] += m[k] ?? 0;
  };
  for (const id of parts) {
    const p = PARTS.find((x) => x.id === id);
    if (p) add(p.mod);
  }
  add(SETUPS.find((x) => x.id === setup)?.mod ?? {});
  return { ...s, assist, manual };
}

// ------------------------------------------------------------------ looks
export interface Palette {
  id: string;
  name: string;
  paint: string;
  second: string;
  accent: string;
  jersey: string;
  jersey2: string;
  pants: string;
  helmet: string;
}
export const PALETTES: Palette[] = [
  { id: 'RACE_RED', name: 'Race red', paint: '#e4322b', second: '#1b2430', accent: '#ffc61a', jersey: '#e4322b', jersey2: '#1b2430', pants: '#1b2430', helmet: '#f6f4ec' },
  { id: 'DUSTLINE', name: 'Dustline amber', paint: '#e39a32', second: '#26333b', accent: '#f6f4ec', jersey: '#26333b', jersey2: '#e39a32', pants: '#26333b', helmet: '#e39a32' },
  { id: 'WILDBRUSH', name: 'Wildbrush forest', paint: '#397b55', second: '#e8d8a8', accent: '#e8d8a8', jersey: '#e8d8a8', jersey2: '#397b55', pants: '#2b4a37', helmet: '#397b55' },
  { id: 'SUNDOWN', name: 'Sundown heat', paint: '#d94c72', second: '#211d27', accent: '#ffb45a', jersey: '#211d27', jersey2: '#d94c72', pants: '#211d27', helmet: '#d94c72' },
  { id: 'NIGHTSHIFT', name: 'Nightshift cyan', paint: '#35b8d4', second: '#162128', accent: '#f6f4ec', jersey: '#35b8d4', jersey2: '#162128', pants: '#162128', helmet: '#162128' },
  { id: 'FACTORY_BLUE', name: 'Factory blue', paint: '#1f5fd6', second: '#f6f4ec', accent: '#ffc61a', jersey: '#1f5fd6', jersey2: '#f6f4ec', pants: '#f6f4ec', helmet: '#1f5fd6' },
  { id: 'PRIVATEER', name: 'Privateer white', paint: '#f1efe8', second: '#e4322b', accent: '#1f5fd6', jersey: '#f1efe8', jersey2: '#1f5fd6', pants: '#f1efe8', helmet: '#f1efe8' },
  { id: 'CHAMPION', name: 'Champion gold', paint: '#d5a62f', second: '#1d2025', accent: '#f6f4ec', jersey: '#1d2025', jersey2: '#d5a62f', pants: '#1d2025', helmet: '#d5a62f' },
];
export const DECALS: { id: DecalId; name: string }[] = [
  { id: 'CLEAN', name: 'Clean panels' }, { id: 'STRIPES', name: 'Speed stripes' }, { id: 'CHECKERS', name: 'Gate checkers' }, { id: 'TOPO', name: 'Topo lines' }, { id: 'LIGHTNING', name: 'Lightning cut' },
];

// ------------------------------------------------------------------ sponsors
export interface SponsorDef {
  id: SponsorId;
  name: string;
  blurb: string;
  /** What moves the contract forward. */
  goal: 'podium' | 'clean' | 'style' | 'dirty';
  goalText: string;
  payout: number;
}
export const SPONSORS: SponsorDef[] = [
  { id: 'DUSTLINE', name: 'Dustline Moto', blurb: 'Parts makers from the quarry side of town. They want results.', goal: 'podium', goalText: 'Finish on the podium', payout: 600 },
  { id: 'WILDBRUSH', name: 'Wildbrush Supply', blurb: 'Trail outfitters. They like riders who bring the bike home straight.', goal: 'clean', goalText: 'Finish without crashing', payout: 450 },
  { id: 'SUNDOWN', name: 'Sundown Racing', blurb: 'Fuel, noise and highlight reels.', goal: 'style', goalText: 'Score 4,000 style in one event', payout: 700 },
  { id: 'IRONHIDE', name: 'Ironhide Boots', blurb: 'Boots and gloves. They like to see their product put to use.', goal: 'dirty', goalText: 'Kick two riders off in one event', payout: 550 },
];
export const SPONSOR_RANKS = [
  { at: 0, name: 'Prospect' }, { at: 2, name: 'Signed' }, { at: 5, name: 'Factory' }, { at: 9, name: 'Icon' },
];
export const sponsorRank = (n: number) => SPONSOR_RANKS.filter((r) => n >= r.at).length - 1;
