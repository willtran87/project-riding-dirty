import * as THREE from 'three';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../src/game/app';
import { RIDERS } from '../src/data/career';
import { gearTexture } from '../src/render/gear';
import { liveryTexture } from '../src/render/livery';
import { canvasTex, pixelsOf } from '../src/render/signs';
import { Stage } from '../src/render/stage';

/** A canvas that notes what is asked of it. Each pixel it gives back is its own number. */
const reads: [number, number][] = [];
class Canvas {
  width = 0;
  height = 0;
  getContext() {
    const nothing = () => undefined, c: Record<string, unknown> = {
      measureText: () => ({ width: 50 }),
      createLinearGradient: () => ({ addColorStop: nothing }),
      getImageData: (_x: number, _y: number, w: number, h: number) => {
        reads.push([w, h]);
        return { data: Uint8ClampedArray.from({ length: w * h * 4 }, (_, i) => i % 251) };
      },
    };
    return new Proxy(c, { get: (o, k) => o[k as string] ?? nothing, set: () => true });
  }
}
beforeEach(() => {
  reads.length = 0;
  vi.stubGlobal('document', { createElement: () => new Canvas() });
});
afterEach(() => vi.unstubAllGlobals());

describe('painted pictures', () => {
  it('are read off the canvas once, and only when they are sent', () => {
    const t = canvasTex(8, 4, () => undefined);
    expect(reads).toEqual([]);
    const { data, width, height } = t.image as ReturnType<typeof pixelsOf>;
    expect([width, height]).toEqual([8, 4]);
    expect([...data]).toEqual(Array.from({ length: 8 * 4 * 4 }, (_, i) => i % 251));
    expect(data).toBeInstanceOf(Uint8Array);
    // again after the graphics card has lost everything, when the canvas is long gone
    expect((t.image as typeof t.image & { data: Uint8Array }).data).toBe(data);
    expect(reads).toEqual([[8, 4]]);
  });

  it('look the way a canvas would: smooth, in the same colours and the right way up', () => {
    const t = canvasTex(8, 4, () => undefined), as = new THREE.CanvasTexture(new Canvas() as unknown as HTMLCanvasElement);
    expect((t as THREE.DataTexture).isDataTexture, 'sent as plain pixels').toBe(true);
    for (const k of ['magFilter', 'minFilter', 'wrapS', 'wrapT', 'format', 'type', 'premultiplyAlpha', 'generateMipmaps', 'channel'] as const) expect(t[k], k).toBe(as[k]);
    expect([t.colorSpace, t.flipY, t.anisotropy, t.version]).toEqual([THREE.SRGBColorSpace, false, 8, 1]);
    const flat = canvasTex(8, 4, () => undefined, false);
    expect([flat.generateMipmaps, flat.minFilter]).toEqual([false, THREE.LinearFilter]);
  });

  it('of riders are all made this way', () => {
    for (const t of [liveryTexture(RIDERS[0].livery, 64), gearTexture(RIDERS[0].livery, 64)]) {
      expect((t as THREE.DataTexture).isDataTexture).toBe(true);
      expect((t.image as { data: Uint8Array }).data.length).toBe(64 * 64 * 4);
    }
  });

  it('go to the graphics card one by one, with a breath when that takes long', async () => {
    const sent: THREE.Texture[] = [], list = [1, 2, 3, 4].map(() => new THREE.Texture());
    const renderer = { initTexture: (t: THREE.Texture) => {
      for (const from = performance.now(); performance.now() - from < 6; );
      sent.push(t);
    } };
    const done = Stage.prototype.send.call({ renderer } as unknown as Stage, list);
    expect(sent.length, 'before the first breath').toBeLessThan(4);
    await done;
    expect(sent).toEqual(list);
  });
});

describe('a race', () => {
  /** Just enough of a game to start one in, writing down what happens. */
  const game = (quick: boolean) => {
    const log: string[] = [], worn = [new THREE.Texture()];
    const app: App = Object.assign(Object.create(App.prototype), {
      stamp: 0, seed: 0, weather: quick ? 'QUARRY/CLEAR/false/HIGH' : '', profile: {}, riders: new Map(), paddock: null, session: null,
      ui: { loading: () => log.push('loading screen'), close: () => log.push('shown') },
      stage: { qualityId: 'HIGH', setLook: () => undefined, send: async (p: THREE.Texture[]) => {
        await Promise.resolve();
        log.push(p === worn ? 'pictures sent' : 'something else sent');
      } },
      save: () => undefined, enter: async () => undefined, setting: () => ({ first: 'CLEAR', many: false, lamps: false }),
      warm: async () => void log.push('shaders ready'),
      begin(this: { session: unknown }) {
        this.session = { pictures: worn, frame: () => log.push('first frame'), dispose: () => undefined };
      },
    });
    return { app, log };
  };

  it.each([['from the menu of another place', false], ['again on the same course', true]])('%s sends what its riders wear before the first frame', async (_, quick) => {
    vi.stubGlobal('requestAnimationFrame', (f: () => void) => setTimeout(f, 0));
    const { app, log } = game(quick);
    await app.start({ id: 'X', track: 'QUARRY', name: 'X', tip: '', custom: true } as never);
    expect(log).toContain('pictures sent');
    expect(log.indexOf('pictures sent')).toBeLessThan(log.indexOf('first frame'));
    expect(log.slice(-2)).toEqual(['first frame', 'shown']);
    expect(log.includes('loading screen')).toBe(!quick);
    expect(app.state).toBe('RACE');
  });
});
