import { BPM } from '../audio/music';
import type { TrackId } from '../data/tracks';
import { lookFor, type Look } from '../render/sky';
import { against, around, bolted, trackside, type Cam } from './camera';

/** Every cut lands on a beat of the score. */
export const BEAT = 60 / BPM;

export interface Shot {
  beats: number;
  take: string;
  /** Where the take starts, in seconds from the moment it was cut around... */
  from?: number;
  /** ...or the beat of the shot that moment should land on. */
  hit?: number;
  /** Speed of time: one number, or [beat, speed] points to glide between. 0 is a freeze frame. */
  rate?: number | [number, number][];
  cam: Cam;
  /** Who the shot is about. */
  who?: number;
  /** 0 hears it from the camera, 1 from the saddle. */
  ear?: number;
  /** Handheld movement, 1 is a lot. */
  hand?: number;
  blur?: number;
  mood?: 'ride' | 'idle';
  /** Words over the picture, from one beat to another. */
  line?: { text: string; from: number; to: number };
  /** A rival's name, number and habit, from a beat to the end of the shot. */
  plate?: { id: string; from: number };
  /** Brightness, from `a` to `b` between two beats. */
  fade?: { from: number; to: number; a: number; b: number };
  /** The beat the game's name comes up on. */
  title?: number;
}
export interface Act {
  id: 'dawn' | 'storm' | 'rivals' | 'gate';
  track: TrackId;
  look: Look;
  /** Words on black while the scene is set, and how long they stay at least. */
  card?: string;
  hold: number;
  shots: Shot[];
}

/** No floodlights: they need a second set of shaders, and the first race in daylight should not wait for one. */
const air = (t: TrackId, w: Parameters<typeof lookFor>[1], o: Partial<Look> = {}): Look => ({ ...lookFor(t, w), lamps: 0, ...o });

const DAWN = air('QUARRY', 'MIST', { elev: 10, azim: 118, sun: 0xffb877, sunI: 4.1, zenith: 0x4f77a6, horizon: 0xf3cda2, fog: 0xd9b691, fogD: 0.0031, envI: 0.74, exposure: 1.08, clouds: 0.5, cloudCol: 0xffdcb8, dust: 1.1, wet: 0, bloom: 0.9 });
const STORM = air('PINE', 'STORM');
const SUNSET = air('MESA', 'SUNSET');

export const ACTS: Act[] = [
  {
    id: 'dawn', track: 'QUARRY', look: DAWN, hold: 2, shots: [
      { beats: 16, take: 'haul', from: -5, cam: around(0, { turn: [2.2, 1.7], pitch: [0.3, 0.16], dist: [78, 44], fov: 30, y: 4 }), hand: 0.1, line: { text: 'Learn the ground.', from: 8, to: 15 }, fade: { from: 0, to: 6, a: 0, b: 1 } },
      { beats: 6, take: 'rim', from: -2.6, cam: bolted(0, [0.75, 0.42, 1.35], [0.1, 0.36, -0.9], 46), ear: 1, blur: 0.35 },
      { beats: 6, take: 'rim', from: 1.1, cam: trackside(0, { s: 1062, d: 3.2, h: 0.3, fov: 40 }), hand: 0.7 },
      { beats: 8, take: 'rim', from: 3.4, cam: around(0, { turn: [1.25, 2.0], pitch: 0.05, dist: [4.4, 3.6], fov: 40, y: 0.1 }), hand: 0.5 },
      { beats: 4, take: 'leap', from: -2.2, cam: around(0, { turn: 0.25, pitch: 0.16, dist: 3.4, fov: 62, z: 2 }), ear: 1, blur: 0.5 },
      { beats: 8, take: 'leap', from: 0.1, rate: [[0, 1], [1.2, 0.2], [8, 0.06]], cam: against(0, { at: 0.75, dist: 15, fov: [24, 19], follow: 0.55 }), hand: 0.2 },
    ],
  },
  {
    id: 'storm', track: 'PINE', look: STORM, card: 'It won’t stay dry.', hold: 6, shots: [
      { beats: 6, take: 'timber', from: -2.6, cam: trackside(0, { s: 402, d: -4.2, h: 1.1, fov: 36 }), hand: 0.6 },
      { beats: 6, take: 'creek', from: -1.05, rate: [[0, 1], [2.5, 1], [3, 0.4], [6, 0.4]], cam: trackside(0, { s: 757, d: 1.4, h: 0.45, fov: [36, 42] }), hand: 0.4 },
      { beats: 4, take: 'creek', from: 1.6, cam: around(0, { turn: 0.1, pitch: 0.18, dist: 3.8, fov: 70, z: 3 }), ear: 1, blur: 0.4 },
      { beats: 4, take: 'creek', from: 3.6, cam: around(0, { turn: [3.5, 3.7], pitch: 0.06, dist: 3.8, fov: 38, y: 0.2 }), hand: 0.8 },
      { beats: 4, take: 'timber', from: 0, rate: 0.6, cam: trackside(0, { s: 428, d: 1.8, h: 0.35, fov: 58, y: [1.6, 0] }), hand: 0.5 },
    ],
  },
  {
    id: 'rivals', track: 'MESA', look: SUNSET, hold: 3, shots: [
      { beats: 8, take: 'pack', from: -0.35, rate: [[0, 1], [1, 0.42], [8, 0.42]], cam: trackside(0, { s: 146, d: -2, h: 0.7, fov: 40 }), hand: 0.3 },
      { beats: 4, take: 'rook', from: 0, rate: [[0, 1], [1.5, 1], [1.8, 0], [4, 0]], cam: around(0, { turn: [2.5, 2.2], pitch: 0.06, dist: [4.4, 3.6], fov: 38, y: 0.15 }), plate: { id: 'ROOK', from: 1.5 } },
      { beats: 4, take: 'gate', who: 3, from: 1.5, rate: [[0, 1], [1.5, 1], [1.8, 0], [4, 0]], cam: around(3, { turn: [2.8, 3.05], pitch: 0.04, dist: [4.6, 3.3], fov: 38, y: 0.15 }), plate: { id: 'NOVA', from: 1.5 } },
      { beats: 4, take: 'brick', from: 0.1, rate: [[0, 1], [1.5, 1], [1.8, 0], [4, 0]], cam: around(0, { turn: [2.0, 1.75], pitch: -0.14, dist: [4.6, 3.8], fov: 40 }), plate: { id: 'BRICK', from: 1.5 } },
      { beats: 4, take: 'foul', who: 10, from: -2, rate: [[0, 1], [1.5, 1], [1.8, 0], [4, 0]], cam: around(10, { turn: [3.3, 3.55], pitch: 0.06, dist: [4.2, 3.3], fov: 38, x: [-0.4, -0.9], y: 0.15 }), plate: { id: 'TANK', from: 1.5 } },
      { beats: 6, take: 'foul', from: -4.4, cam: around(0, { turn: [0.5, 0.2], pitch: 0.2, dist: 5, fov: 56, z: 3 }), hand: 0.6, line: { text: 'They won’t ride clean.', from: 1, to: 6 } },
      { beats: 10, take: 'foul', hit: 4, rate: [[0, 1], [1, 0.3], [6, 0.24], [10, 0.4]], cam: around(0, { turn: [3.0, 3.3], pitch: 0.04, dist: [5.4, 6.4], fov: 46, y: [0.3, -0.5], x: [0, -1.1] }), hand: 0.2 },
    ],
  },
  {
    id: 'gate', track: 'MESA', look: SUNSET, card: 'Neither should you.', hold: 6, shots: [
      { beats: 6, take: 'gate', from: -4.9, mood: 'idle', cam: around(0, { turn: [2.75, 2.95], pitch: 0.05, dist: [2.2, 1.6], fov: 30, y: 0.62 }), ear: 0.6 },
      { beats: 4, take: 'gate', from: -3.4, mood: 'idle', cam: around(0, { turn: 2.2, pitch: 0.08, dist: 6, fov: 34, x: [-3, 3], y: 0.3 }), ear: 0.3 },
      { beats: 2, take: 'gate', from: -2, mood: 'idle', cam: bolted(0, [0.5, 0.5, 1.5], [0, 0.34, 0.6], 34), ear: 0.6 },
      { beats: 2, take: 'gate', from: -1.3, mood: 'idle', cam: around(0, { turn: 2.95, pitch: 0.03, dist: 2.7, fov: 28, y: -0.22, z: 0.5 }), ear: 0.6 },
      { beats: 4, take: 'gate', hit: 2, cam: trackside(0, { s: 46, d: 0, h: 0.45, fov: 40 }), hand: 0.4 },
      { beats: 6, take: 'gate', from: 1.2, cam: around(0, { turn: 0.15, pitch: 0.14, dist: 4.4, fov: 66, z: 3 }), ear: 0.8, blur: 0.5 },
      { beats: 6, take: 'payback', from: -3.6, cam: around(0, { turn: [2.9, 2.5], pitch: 0.07, dist: 5, fov: 40 }), hand: 0.6 },
      { beats: 6, take: 'payback', hit: 4, rate: [[0, 1], [1, 0.3], [4, 0.3], [4.4, 0.13], [6, 0.13]], cam: around(0, { turn: [0.08, -0.12], pitch: [0.1, 0.05], dist: [4.5, 4.7], fov: 44, x: -0.7, y: [0.4, 0.5] }), hand: 0.2 },
      { beats: 12, take: 'payback', from: 0.16, rate: [[0, 0.1], [0.5, 0.008], [12, 0.008]], cam: around(0, { turn: [3.05, 2.97], pitch: -0.05, dist: [6.5, 7], fov: 40, x: 0.72, y: 0.75 }), hand: 0.1, title: 0, fade: { from: 0, to: 0.5, a: 1, b: 0.62 } },
    ],
  },
];

export const beatsOf = (a: Act) => a.shots.reduce((n, s) => n + s.beats, 0);
/** Seconds of the take used up `b` beats into a shot. */
export function elapsed(r: Shot['rate'], b: number): number {
  if (r === undefined || typeof r === 'number') return (r ?? 1) * b * BEAT;
  let sum = 0;
  for (let i = 0; i < r.length; i++) {
    const [b0, v0] = r[i], [b1, v1] = r[i + 1] ?? [Infinity, v0];
    if (b <= b0) break;
    const e = Math.min(b, b1), k = b1 === Infinity ? 0 : (e - b0) / (b1 - b0);
    sum += (e - b0) * (v0 + (v0 + (v1 - v0) * k)) * 0.5;
  }
  return sum * BEAT;
}
/** Where in its take a shot begins, in seconds from the mark. */
export const startOf = (s: Shot) => s.from ?? -elapsed(s.rate, s.hit ?? 0);
/** How fast time runs at that moment. */
export function speedAt(r: Shot['rate'], b: number): number {
  if (r === undefined || typeof r === 'number') return r ?? 1;
  for (let i = r.length - 1; i >= 0; i--) if (b >= r[i][0]) {
    const n = r[i + 1];
    return n ? r[i][1] + (n[1] - r[i][1]) * ((b - r[i][0]) / (n[0] - r[i][0])) : r[i][1];
  }
  return r[0][1];
}
