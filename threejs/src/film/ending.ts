import { against, around, bolted, trackside } from './camera';
import { air, type Act, type Film } from './script';

const SUNSET = air('MESA', 'SUNSET');
/** The quarry the film began in, at the other end of the day. */
const EVENING = air('QUARRY', 'SUNSET', { elev: 11, azim: 250, sun: 0xff9a4e, sunI: 4.4, zenith: 0x35588c, horizon: 0xffbd78, fog: 0xd09a6c, fogD: 0.0021, envI: 0.76, exposure: 1.1, clouds: 0.5, cloudCol: 0xffc48c, dust: 1.2, bloom: 0.95 });

/**
 * Where winning the title leads: over the line at Red Mesa, then back to the road the opening began on. The hero was
 * alone there then. Now everyone has come along.
 */
const ACTS: Act[] = [
  {
    id: 'flag', track: 'MESA', look: SUNSET, hold: 2, crowd: 1, dirt: 0.45, shots: [
      { beats: 4, take: 'line', from: -3.36, cam: around(0, { turn: [2.75, 2.5], pitch: 0.07, dist: [6, 5], fov: 42, y: 0.1, z: -0.8 }), hand: 0.8 },
      { beats: 4, take: 'line', from: -1.68, cam: trackside(0, { s: 45, d: 0.5, h: 0.55, fov: [11, 44] }), hand: 0.5 },
      { beats: 4, take: 'line', from: 0, cheer: [[0, 1]], cam: around(0, { turn: [2.9, 3.05], pitch: 0.06, dist: [4.2, 3.8], fov: 44, y: 0.35 }), hand: 0.5, ear: 0.6 },
      { beats: 10, take: 'line', from: 0.9, cheer: [[0, 0]], rate: [[0, 1], [1.5, 0.3], [8, 0.22], [10, 0.6]], cam: around(0, { turn: [1.9, 2.5], pitch: [-0.12, -0.04], dist: [5.6, 6.4], fov: 42, y: [0.3, 0] }), hand: 0.2 },
      { beats: 10, take: 'level', from: -0.6, rate: 0.8, cheer: [[0, 5], [1, 3]], cam: around(0, { turn: [3.2, 2.95], pitch: [0.1, 0.14], dist: [4.6, 6.2], fov: 40, y: 0.2 }), hand: 0.3, ear: 0.3 },
    ],
  },
  {
    id: 'home', track: 'QUARRY', look: EVENING, hold: 2, wind: 2.4, dirt: 0.5, shots: [
      { beats: 16, take: 'road', from: -5, cam: around(0, { turn: [2.3, 1.7], pitch: [0.24, 0.12], dist: [62, 32], fov: 30, y: [4, 2.5] }), hand: 0.1, fade: { from: 0, to: 4, a: 0, b: 1 } },
      { beats: 6, take: 'road', from: -3.4, cam: around(0, { turn: [2.95, 3.1], pitch: 0.1, dist: [5, 5.6], fov: 40, y: 0.35 }), hand: 0.4, ear: 0.4 },
      { beats: 6, take: 'ridge', from: 1.3, cam: trackside(0, { s: 1062, d: 5.4, h: 0.35, fov: 46 }), hand: 0.5 },
      { beats: 4, take: 'ridge', from: 3.9, cam: bolted(0, [0.62, 0.62, -1.5], [-0.1, 0.4, 1.2], 58), ear: 1, blur: 0.2 },
      { beats: 4, take: 'sky', from: -2, who: 5, cam: around(5, { turn: [0.1, 0.25], pitch: 0.2, dist: 5, fov: 58, z: 3 }), ear: 0.8, blur: 0.4 },
      { beats: 8, take: 'sky', from: 0, rate: [[0, 1], [1.2, 0.24], [8, 0.16]], cam: against(0, { at: 0.9, dist: 17, fov: [28, 23], follow: 0.35, x: [-0.6, -1.9], y: -0.4 }), hand: 0.2 },
      { beats: 12, take: 'sky', from: 0.89, rate: [[0, 0.12], [0.5, 0.008], [12, 0.008]], cam: against(0, { at: 0.9, dist: 17, fov: [23, 22], follow: 0.35, x: [-1.9, -2.1], y: -0.4 }), hand: 0.1, title: 0, fade: { from: 0, to: 0.5, a: 1, b: 0.62 } },
    ],
  },
];
export const ENDING: Film = { file: './film/ending.bin', acts: ACTS };
