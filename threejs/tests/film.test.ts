import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { lengthOf, packReel, readReel, sampleTake, type Reel } from '../src/film/reel';
import { ENDING } from '../src/film/ending';
import { BEAT, beatsOf, elapsed, OPENING, speedAt, startOf } from '../src/film/script';
import { POSE as P, POSE_N, STEPS, SURFACES } from '../src/sim/pose';
import { world } from './helpers';

describe.each([['the opening', OPENING, 45, 90], ['the ending', ENDING, 30, 60]])('%s', (_, film, least, most) => {
  const reel = readReel(new Uint8Array(gunzipSync(readFileSync(`public/${film.file}`))));
  const shots = film.acts.flatMap((a) => a.shots.map((s, i) => ({ a, s, name: `${a.id} ${i + 1}` })));

  it('has every take its shots need, for as long as they need it', () => {
    for (const { s, name } of shots) {
      const k = reel[s.take];
      expect(k, name).toBeTruthy();
      expect(k.mark + startOf(s), `${name} starts`).toBeGreaterThan(-0.02);
      expect(k.mark + startOf(s) + elapsed(s.rate, s.beats), `${name} ends`).toBeLessThan(lengthOf(k) + 0.02);
      for (const who of [s.who ?? 0, ...(s.cheer ?? []).map(([w]) => w)]) expect(who, name).toBeLessThan(k.cast.length);
    }
    for (const name of Object.keys(reel)) expect(shots.some(({ s }) => s.take === name), `${name} is used`).toBe(true);
  });

  // fails when a track or the way bikes sit has changed since the takes were recorded: run `npm run film`
  it('still rides on the ground', () => {
    const p = new Float32Array(POSE_N);
    for (const { a, s, name } of shots) {
      const k = reel[s.take], T = world(a.track).terrain, from = k.mark + startOf(s), sec = elapsed(s.rate, s.beats);
      const up: number[] = [];
      for (let q = 0; q <= 20; q++) k.cast.forEach((_, w) => {
        sampleTake(k, w, from + (sec * q) / 20, p);
        if (p[P.CRASH] <= 0 && p[P.GF] && p[P.GR]) up.push(p[P.Y] - T.height(p[P.X], p[P.Z]));
      });
      if (up.length < 3) continue;
      // the odd rider is squashed into a landing or just leaving a lip, so ask about the usual one
      up.sort((x, y) => x - y);
      expect(up[up.length >> 1], `${name}, usual height`).toBeGreaterThan(0.4);
      expect(up[up.length >> 1], `${name}, usual height`).toBeLessThan(0.75);
      expect(up[0], `${name}, lowest`).toBeGreaterThan(0.2);
    }
  }, 60000);

  it('does not outstay its welcome', () => {
    const sec = film.acts.reduce((n, a) => n + (a.hold + beatsOf(a)) * BEAT, 0);
    expect(sec).toBeGreaterThan(least);
    expect(sec).toBeLessThan(most);
  });
  it('ends on the name of the game', () => {
    expect(shots.filter(({ s }) => s.title !== undefined)).toEqual([shots.at(-1)]);
  });
});

describe('films', () => {
  it('add up one slow motion', () => {
    const r: [number, number][] = [[0, 1], [2, 0], [4, 0]];
    expect(elapsed(r, 2)).toBeCloseTo(BEAT);
    expect(elapsed(r, 9)).toBeCloseTo(BEAT);
    expect(speedAt(r, 1)).toBeCloseTo(0.5);
  });

  it('read back what was packed', () => {
    const w = 2, frames = 30, poses = new Float32Array(frames * w * POSE_N);
    for (let i = 0; i < poses.length; i++) poses[i] = STEPS.includes(i % POSE_N) ? Math.floor(i / 97) % SURFACES.length : Math.sin(i * 0.7) * 40;
    const one: Reel = { a: { cast: ['PLAYER', 'TANK'], hz: 60, frames, mark: 0.2, beats: [{ t: 0.1, who: 1, type: 'land', k: 0.5 }], poses } }, two = readReel(packReel(one)).a;
    expect(two.cast).toEqual(one.a.cast);
    expect(two.beats).toEqual(one.a.beats);
    let off = 0, odd = 0;
    poses.forEach((v, i) => {
      if (STEPS.includes(i % POSE_N)) odd += Number(two.poses[i] !== v);
      else off = Math.max(off, Math.abs(two.poses[i] - v));
    });
    expect(odd).toBe(0);
    expect(off).toBeLessThan(0.001);
  });
});
