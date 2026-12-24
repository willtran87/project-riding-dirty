export type TrackId = 'QUARRY' | 'PINE' | 'MESA';
export type SurfaceKind = 'PACKED' | 'LOAM' | 'LOOSE' | 'GRAVEL' | 'MUD' | 'SAND' | 'GRASS' | 'ROCK' | 'WATER';

export type Feature =
  | { type: 'table'; s: number; h: number; up?: number; top: number; down?: number }
  | { type: 'double'; s: number; h: number; up?: number; gap: number; down?: number; bump?: number }
  | { type: 'whoops'; s: number; n: number; gap?: number; h?: number }
  | { type: 'rollers'; s: number; n: number; gap?: number; h?: number }
  | { type: 'stepup'; s: number; h: number; up?: number; run: number }
  | { type: 'drop'; s: number; h: number; run: number }
  | { type: 'dip'; s: number; h: number; len: number };

export interface TrackDef {
  id: TrackId;
  name: string;
  blurb: string;
  closed: boolean;
  /** Half the width of the prepared racing surface, metres. */
  hw: number;
  seed: number;
  points: [number, number, number][]; // x, y, z
  /** Lead-in before the start line / run-out past the finish (open courses). */
  lead: number;
  tail: number;
  features: Feature[];
  zones: { s: number; len: number; kind: SurfaceKind }[];
  gates: number;
  margin: number;
  /** Extra lateral wander so long legs keep the rider busy. */
  sway?: { amp: number; len: number };
}

/** Same district geography as the original game; surfaces and jumps are redesigned. */
export const TRACKS: Record<TrackId, TrackDef> = {
  QUARRY: {
    id: 'QUARRY',
    name: 'Quarry Trail',
    blurb: 'Climb the haul road, clear the rim, then drop through loose clay sweepers back to the yard.',
    closed: false,
    hw: 7.2,
    seed: 1987,
    lead: 34,
    tail: 70,
    margin: 170,
    points: [
      [-318, 6, 292], [-314, 7.5, 205], [-272, 13, 146], [-165, 20, 138], [-112, 24, 104], [-152, 29, 70], [-256, 35.5, 64], [-302, 40, 28],
      [-262, 45, -8], [-172, 50, -14], [-122, 53.5, -54], [-112, 58, -118], [-66, 62.5, -166], [18, 64, -172], [82, 62, -142], [146, 58, -168],
      [216, 52, -152], [262, 47, -104], [232, 42.5, -54], [184, 39, -14], [196, 36, 34], [262, 33, 52], [306, 30, 98], [284, 27.2, 152],
      [212, 24.6, 164], [150, 22, 192], [132, 20, 248], [178, 17.6, 292], [250, 15.2, 312], [290, 13, 362], [258, 11, 414], [180, 9.6, 432], [96, 8.6, 448], [-24, 8, 456],
    ],
    features: [
      { type: 'table', s: 112, h: 1.8, top: 9 },
      { type: 'double', s: 226, h: 2.2, gap: 14 },
      { type: 'table', s: 284, h: 2.4, top: 13 },
      { type: 'whoops', s: 452, n: 9, h: 0.5 },
      { type: 'stepup', s: 664, h: 2.3, run: 40 },
      { type: 'table', s: 748, h: 1.9, top: 8 },
      { type: 'rollers', s: 876, n: 3, h: 1.0 },
      { type: 'table', s: 950, h: 3.0, top: 18 },
      { type: 'double', s: 1180, h: 2.4, gap: 27 },
      { type: 'drop', s: 1345, h: 1.6, run: 12 },
      { type: 'whoops', s: 1500, n: 8, h: 0.48 },
      { type: 'table', s: 1550, h: 2.0, top: 17 },
      { type: 'double', s: 1706, h: 2.6, gap: 29, bump: 1.2 },
      { type: 'rollers', s: 1904, n: 3, gap: 12, h: 1.1 },
      { type: 'table', s: 1960, h: 2.6, top: 23 },
      { type: 'double', s: 2172, h: 1.7, gap: 21 },
      { type: 'table', s: 2222, h: 1.8, top: 8 },
      { type: 'whoops', s: 2264, n: 10, h: 0.5 },
      { type: 'table', s: 2348, h: 3.2, top: 23 },
    ],
    zones: [
      { s: 440, len: 90, kind: 'GRAVEL' },
      { s: 1074, len: 80, kind: 'LOOSE' },
      { s: 1410, len: 88, kind: 'SAND' },
      { s: 1801, len: 100, kind: 'LOOSE' },
      { s: 2060, len: 62, kind: 'MUD' },
    ],
    gates: 18,
  },
  PINE: {
    id: 'PINE',
    name: 'Pine Ridge',
    blurb: 'Switchbacks through old timber: creek crossings, roots and a ridge line with nowhere to hide.',
    closed: false,
    hw: 5.4,
    seed: 42017,
    sway: { amp: 17, len: 50 },
    lead: 34,
    tail: 60,
    margin: 150,
    points: [
      [-350, 8, 300], [-220, 18, 275], [-70, 30, 300], [90, 42, 265], [245, 36, 295], [345, 32, 232], [312, 42, 156],
      [175, 55, 172], [20, 71, 135], [-140, 82, 165], [-285, 71, 130], [-346, 62, 58], [-298, 72, -18], [-155, 87, 12],
      [10, 98, -30], [170, 86, 0], [310, 71, -40], [346, 60, -118], [292, 66, -190], [145, 79, -165], [-20, 70, -205],
      [-175, 58, -175], [-300, 44, -222], [-400, 34, -300],
    ],
    features: [
      { type: 'rollers', s: 84, n: 3, gap: 10, h: 0.8 },
      { type: 'stepup', s: 262, h: 1.4, run: 26 },
      { type: 'table', s: 412, h: 1.6, top: 6 },
      { type: 'rollers', s: 470, n: 4, gap: 8, h: 0.55 },
      { type: 'drop', s: 588, h: 1.4, run: 10 },
      { type: 'dip', s: 736, h: 1.0, len: 24 },
      { type: 'table', s: 872, h: 1.7, top: 8 },
      { type: 'whoops', s: 1036, n: 7, gap: 4.2, h: 0.38 },
      { type: 'stepup', s: 1088, h: 1.6, run: 24 },
      { type: 'rollers', s: 1206, n: 3, gap: 10, h: 0.9 },
      { type: 'table', s: 1290, h: 2.0, top: 15 },
      { type: 'drop', s: 1392, h: 1.6, run: 12 },
      { type: 'dip', s: 1546, h: 1.1, len: 24 },
      { type: 'rollers', s: 1846, n: 4, gap: 8, h: 0.5 },
      { type: 'whoops', s: 1890, n: 6, gap: 4.2, h: 0.36 },
      { type: 'drop', s: 2080, h: 1.5, run: 10 },
      { type: 'double', s: 2130, h: 1.8, gap: 25 },
      { type: 'table', s: 2188, h: 1.7, top: 18 },
      { type: 'dip', s: 2386, h: 1.0, len: 24 },
      { type: 'stepup', s: 2494, h: 1.6, run: 22 },
      { type: 'table', s: 2601, h: 1.9, top: 10 },
      { type: 'double', s: 2700, h: 2.0, gap: 24 },
      { type: 'rollers', s: 2866, n: 3, gap: 9, h: 0.7 },
      { type: 'table', s: 3136, h: 2.2, top: 23 },
    ],
    zones: [
      { s: 560, len: 60, kind: 'GRAVEL' },
      { s: 741, len: 14, kind: 'WATER' },
      { s: 755, len: 60, kind: 'MUD' },
      { s: 1200, len: 170, kind: 'ROCK' },
      { s: 1551, len: 14, kind: 'WATER' },
      { s: 1565, len: 50, kind: 'MUD' },
      { s: 1980, len: 60, kind: 'GRAVEL' },
      { s: 2391, len: 14, kind: 'WATER' },
      { s: 2405, len: 60, kind: 'MUD' },
      { s: 2920, len: 70, kind: 'ROCK' },
    ],
    gates: 23,
  },
  MESA: {
    id: 'MESA',
    name: 'Red Mesa MX',
    blurb: 'A purpose-built motocross loop. Rhythm lanes, a triple, and berms deep enough to lean on.',
    closed: true,
    hw: 6.8,
    seed: 7319,
    lead: 36,
    tail: 0,
    margin: 190,
    points: [
      [-92, 4, 106], [0, 4.2, 107], [74, 5, 100], [116, 6.5, 70], [108, 7.5, 32], [66, 7, 16], [8, 6.4, 34], [-42, 6, 44],
      [-78, 6.5, 24], [-74, 7.5, -10], [-36, 8.5, -26], [20, 9, -16], [76, 8.5, -24], [122, 8, -46], [132, 7.5, -88],
      [92, 7, -116], [28, 6.5, -102], [-34, 6, -88], [-88, 5.6, -108], [-138, 5.2, -92], [-152, 5, -38], [-138, 4.6, 14], [-150, 4.3, 62], [-134, 4, 98],
    ],
    features: [
      { type: 'table', s: 102, h: 2.2, top: 22 },
      { type: 'double', s: 328, h: 2.4, gap: 25 },
      { type: 'double', s: 566, h: 2.9, gap: 28, bump: 1.3 },
      { type: 'rollers', s: 632, n: 3, gap: 11, h: 1.0 },
      { type: 'whoops', s: 830, n: 12, h: 0.55 },
      { type: 'table', s: 1066, h: 1.9, top: 11 },
      { type: 'double', s: 1113, h: 1.4, gap: 12 },
    ],
    zones: [
      { s: 700, len: 100, kind: 'SAND' },
      { s: 1014, len: 46, kind: 'LOOSE' },
    ],
    gates: 10,
  },
};
