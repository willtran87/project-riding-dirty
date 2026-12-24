import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { inkOn, luminance } from '../src/core/colour';
import { Pace } from '../src/core/pace';
import { PALETTES } from '../src/data/career';

/** Play `secs` on a machine whose frame time depends on the scale. Returns every scale it settled on, in order. */
function play(p: Pace, secs: number, cost: (scale: number, t: number) => number) {
  const seen = [p.scale];
  let low = p.scale;
  for (let t = 0; t < secs; ) {
    const dt = cost(p.scale, t);
    p.frame(dt);
    t += dt;
    if (p.scale !== seen[seen.length - 1]) seen.push(p.scale);
    low = Math.min(low, p.scale);
  }
  return { seen, low };
}
const ms = (x: number) => x / 1000;
/** Graphics-limited: fixed work plus work per pixel, held to a 60 Hz screen. */
const gpu = (fixed: number, full: number) => (s: number) => ms(Math.max(1000 / 60, fixed + full * s * s));

describe('resolution scaling', () => {
  it('stays at full size while frames are on time', () => {
    for (const hz of [50, 60, 144]) expect(play(new Pace(), 60, () => 1 / hz).seen).toEqual([1]);
  });
  it('shrinks until a slow graphics card keeps up', () => {
    const p = new Pace();
    play(p, 8, gpu(4, 24));
    expect(p.scale).toBeLessThan(0.85);
    expect(gpu(4, 24)(p.scale)).toBeLessThan(1 / 47);
  });
  it('never goes below the smallest size', () => {
    const p = new Pace();
    expect(play(p, 60, (s) => ms(20 + 60 * s * s)).low).toBe(0.55);
  });
  it('comes back to full size during the race once there is room', () => {
    const p = new Pace(), heavy = gpu(4, 24), light = gpu(4, 8);
    play(p, 8, heavy);
    expect(p.scale).toBeLessThan(1);
    play(p, 30, light);
    expect(p.scale).toBe(1);
  });
  it('gives sharpness back when it buys nothing: a busy processor, or a screen capped at 30', () => {
    for (const cost of [ms(28), 1 / 30]) {
      const p = new Pace();
      let full = 0, all = 0;
      play(p, 120, (s) => ((all += cost), s === 1 && (full += cost), cost));
      expect(p.scale).toBe(1);
      expect(full / all).toBeGreaterThan(0.94);
    }
  });
  it('never touches the picture on a screen it has seen capped at 30', () => {
    const p = new Pace();
    // loading makes most frames late, and a few very late
    for (let i = 0; i < 80; i++) p.rest(i % 5 === 0 ? 1 / 30 : i % 7 === 0 ? 0.3 : 0.05);
    expect(play(p, 120, () => 1 / 30).seen).toEqual([1]);
    // it still helps when even that is too much
    play(p, 8, (s) => ms(Math.max(1000 / 30, 6 + 50 * s * s)));
    expect(p.scale).toBeLessThan(0.85);
  });
  it('notices when the window moves to a quicker screen', () => {
    const p = new Pace();
    for (let i = 0; i < 24; i++) p.rest(1 / 30);
    play(p, 5, () => 1 / 60);
    play(p, 8, gpu(4, 24));
    expect(p.scale).toBeLessThan(0.85);
  });
  it('does not keep hunting when only one size fits', () => {
    const p = new Pace();
    play(p, 20, gpu(4, 24));
    expect(play(p, 180, gpu(4, 24)).seen.length).toBeLessThan(12);
  });
  it('ignores hitches', () => {
    const p = new Pace();
    for (let i = 0; i < 6000; i++) p.frame(i % 90 ? 1 / 60 : 0.4);
    expect(p.scale).toBe(1);
  });
});

describe('colour sums', () => {
  it('match three.js', () => {
    const list = [...Object.values(PALETTES).flatMap((p) => Object.values(p)).filter((v): v is string => /^#[0-9a-f]{6}$/i.test(String(v))), '#000000', '#ffffff', '#010203'];
    expect(list.length).toBeGreaterThan(8);
    for (const h of list) {
      const c = new THREE.Color(h);
      expect(luminance(h)).toBeCloseTo(0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b, 6);
    }
    expect([inkOn('#ffffff'), inkOn('#000000'), luminance(undefined)]).toEqual(['#15191f', '#f6f4ec', 1]);
  });
});
