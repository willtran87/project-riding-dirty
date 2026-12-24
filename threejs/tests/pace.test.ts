import { describe, expect, it } from 'vitest';
import { rng } from '../src/core/math';
import { Pace } from '../src/render/pace';

/** Plays `sec` seconds on a screen of `hz`, with drawing that takes `draw` seconds at full sharpness and `fixed` at any. */
function play(p: Pace, sec: number, hz: number, draw: number, fixed = 0, res = 1) {
  const seen = [res];
  for (let t = 0; t < sec; ) {
    const dt = Math.max(1, Math.ceil((fixed + draw * res * res) * hz - 1e-6)) / hz;
    t += dt;
    const to = p.frame(dt, res);
    if (to !== res) seen.push(to);
    res = to;
  }
  return seen;
}
const rest = (p: Pace, hz: number) => {
  for (let i = 0; i < 60; i++) p.rest(i % 3 ? 1 / hz : 2 / hz);
};

describe('how sharp the picture is', () => {
  it('stays sharp on a machine that keeps up, whatever the screen', () => {
    for (const hz of [30, 50, 60, 120, 144]) {
      const p = new Pace();
      rest(p, hz);
      expect(play(p, 60, hz, 0.005), `${hz} Hz`).toEqual([1]);
    }
  });
  it('gives up pixels on a machine that cannot, and stops once it can', () => {
    const p = new Pace();
    rest(p, 60);
    const seen = play(p, 60, 60, 0.024);
    expect(seen.length).toBeGreaterThan(1);
    expect(seen.at(-1)).toBeLessThan(0.85);
    expect(seen.at(-1)).toBeGreaterThan(0.6);
  });
  it('stays low when that helps but is not enough', () => {
    const p = new Pace();
    rest(p, 60);
    expect(play(p, 60, 60, 0.09).at(-1)).toBeCloseTo(0.55);
  });
  it('goes back to sharp for good when drawing less changed nothing', () => {
    // a slow screen nobody measured, and a machine busy with something else
    expect(play(new Pace(), 120, 30, 0.005).slice(-2)).toEqual([0.55, 1]);
    expect(play(new Pace(), 120, 60, 0.002, 0.03).slice(-2)).toEqual([0.55, 1]);
  });
  it('tries only once when other programs are hogging the machine', () => {
    const p = new Pace(), r = rng(4);
    rest(p, 30);
    let res = 1, changes = 0, sharp = 0;
    for (let t = 0; t < 90; ) {
      const k = r.next(), dt = (k < 0.45 ? 1 : k < 0.94 ? 2 : 5) / 30, to = p.frame(dt, res);
      t += dt;
      changes += Number(to !== res);
      res = to;
      if (res === 1) sharp += dt;
    }
    expect(changes).toBeLessThan(8);
    expect(sharp).toBeGreaterThan(60);
    // and once they are done it is a 30 Hz screen again, not a slow machine
    expect(play(p, 60, 30, 0.005, 0, res)).toEqual([res]);
  });
  it('notices a move from a slow screen to a fast one', () => {
    const p = new Pace();
    rest(p, 30);
    play(p, 10, 30, 0.005);
    play(p, 1, 60, 0.005);
    expect(play(p, 60, 60, 0.024).at(-1)).toBeLessThan(0.85);
  });
});
