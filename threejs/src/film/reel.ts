import { lerpPose, POSE_N, STEPS, type Pose } from '../sim/pose';

/** Something that happened during a take, for the sound and the dirt. */
export interface Beat {
  t: number;
  /** Which rider, by their place in the cast. */
  who: number;
  type: 'land' | 'kick' | 'down' | 'splash' | 'gate';
  /** Whose boot it was. */
  by?: number;
  /** How hard, 0..1. */
  k: number;
}
/** A stretch of a real race, recorded so that everyone sees the same film. */
export interface Take {
  cast: string[];
  hz: number;
  frames: number;
  /** When the moment the take was cut around happens. */
  mark: number;
  beats: Beat[];
  poses: Float32Array;
}
export type Reel = Record<string, Take>;

export const lengthOf = (k: Take) => (k.frames - 1) / k.hz;

/** Everyone's place at time `t`, in the same form a live race uses. */
export function sampleTake(k: Take, who: number, t: number, out: Pose) {
  const f = Math.max(0, Math.min(k.frames - 1.001, t * k.hz)), i = Math.floor(f), w = k.cast.length, at = (n: number) => (n * w + who) * POSE_N;
  return lerpPose(k.poses, k.poses, f - i, out, at(i), at(Math.min(k.frames - 1, i + 1)));
}

interface Head {
  takes: ({ name: string; low: number[]; step: number[] } & Omit<Take, 'poses'>)[];
}

/**
 * One file for the lot: a JSON list, then every value as a 16-bit step across its range, kept as differences from the
 * frame before and split into byte planes. That is what gzip likes best, the same as tools/pack_models.mjs.
 */
export function packReel(reel: Reel): Uint8Array {
  const head: Head = { takes: [] }, body: Uint8Array[] = [];
  for (const [name, k] of Object.entries(reel)) {
    const { poses, ...rest } = k, w = k.cast.length, n = k.frames, low: number[] = [], step: number[] = [];
    for (let c = 0; c < POSE_N; c++) {
      let a = Infinity, b = -Infinity;
      for (let i = c; i < poses.length; i += POSE_N) {
        a = Math.min(a, poses[i]);
        b = Math.max(b, poses[i]);
      }
      low.push(a);
      step.push((b - a) / 65535);
    }
    const out = new Uint8Array(poses.length * 2), half = poses.length;
    let o = 0;
    for (let c = 0; c < POSE_N; c++)
      for (let who = 0; who < w; who++)
        for (let f = 0, last = 0; f < n; f++) {
          const v = step[c] ? Math.round((poses[(f * w + who) * POSE_N + c] - low[c]) / step[c]) : 0, d = ((v - last) << 16) >> 16, z = ((d << 1) ^ (d >> 15)) & 65535;
          out[o] = z & 255;
          out[half + o++] = z >> 8;
          last = v;
        }
    head.takes.push({ name, low, step, ...rest });
    body.push(out);
  }
  const json = new TextEncoder().encode(JSON.stringify(head)), all = new Uint8Array(4 + json.length + body.reduce((n, b) => n + b.length, 0));
  new DataView(all.buffer).setUint32(0, json.length, true);
  all.set(json, 4);
  let at = 4 + json.length;
  for (const b of body) {
    all.set(b, at);
    at += b.length;
  }
  return all;
}

export function readReel(all: Uint8Array): Reel {
  const n = new DataView(all.buffer, all.byteOffset).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(all.subarray(4, 4 + n))) as Head, reel: Reel = {};
  let at = 4 + n;
  for (const { name, low, step, ...k } of head.takes) {
    const w = k.cast.length, half = k.frames * w * POSE_N, poses = new Float32Array(half);
    let o = at;
    for (let c = 0; c < POSE_N; c++) {
      const whole = STEPS.includes(c);
      for (let who = 0; who < w; who++)
        for (let f = 0, last = 0; f < k.frames; f++, o++) {
          const z = all[o] | (all[half + o] << 8);
          last = (last + ((z >>> 1) ^ -(z & 1))) & 65535;
          const v = low[c] + last * step[c];
          poses[(f * w + who) * POSE_N + c] = whole ? Math.round(v) : v;
        }
    }
    at += half * 2;
    reel[name] = { ...k, poses };
  }
  return reel;
}

export async function fetchReel(url: string): Promise<Reel> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  let b = new Uint8Array(await r.arrayBuffer());
  // some servers unzip on the way
  if (b[0] === 0x1f && b[1] === 0x8b) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  return readReel(b);
}
