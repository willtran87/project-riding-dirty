import * as THREE from 'three';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Post, QUALITY, type QualityId } from '../src/render/post';

/** What was asked for, and when it turns up. */
const net = vi.hoisted(() => ({ asked: 0, broken: false, smooth: [] as { dispatchEvent(e: { type: string }): void }[] }));
vi.mock('postprocessing', async () => {
  const { EventDispatcher } = await import('three');
  class Pass {
    renderToScreen = false;
    fullscreenMaterial = null;
  }
  class Effect {
    constructor(_: string, __: string, o?: { uniforms?: Map<string, unknown> }) {
      this.uniforms = o?.uniforms ?? new Map();
    }
    uniforms: Map<string, unknown>;
  }
  class SMAAEffect extends EventDispatcher<{ load: object }> {
    constructor() {
      super();
      net.smooth.push(this as never);
    }
  }
  return {
    Pass, Effect, SMAAEffect, RenderPass: class RenderPass extends Pass {}, EffectPass: class EffectPass extends Pass {}, BloomEffect: class {},
    EffectComposer: class {
      passes: Pass[] = [];
      inputBuffer = {};
      outputBuffer = {};
      addPass(p: Pass, at = this.passes.length) {
        this.passes.splice(at, 0, p);
      }
      dispose() {}
    },
    BlendFunction: {}, EffectAttribute: {}, SMAAPreset: {},
  };
});
vi.mock('n8ao', async () => {
  const { Color } = await import('three');
  class N8AOPostPass {
    configuration = { color: new Color() };
    fullscreenMaterial = null;
    setQualityMode() {}
  }
  return {
    get N8AOPostPass() {
      net.asked++;
      if (net.broken) throw new Error('offline');
      return N8AOPostPass;
    },
  };
});
vi.mock('../src/render/seethrough', () => ({ shortcut: () => undefined }));

const card = { compileAsync: () => Promise.resolve(), getRenderTarget: () => null, setRenderTarget: () => undefined } as unknown as THREE.WebGLRenderer;
const make = (q: QualityId) => new Post(card, new THREE.Scene(), new THREE.PerspectiveCamera(), QUALITY[q]);
const passes = (p: Post) => p.composer.passes.map((x) => x.constructor.name);
const settled = async (work: Promise<unknown>) => {
  let done = false;
  void work.then(() => (done = true));
  await new Promise((r) => setTimeout(r, 20));
  return done;
};

describe('effects', () => {
  beforeEach(() => void Object.assign(net, { asked: 0, broken: false, smooth: [] }));

  it('of low settings do without shading in corners, and wait for the picture that smooths edges', async () => {
    for (const q of ['LOW', 'MEDIUM'] as const) {
      const p = make(q), ready = p.precompile();
      expect(await settled(ready), q).toBe(false);
      net.smooth.pop()!.dispatchEvent({ type: 'load' });
      expect(await settled(ready), q).toBe(true);
      expect(passes(p), q).toEqual(['RenderPass', 'EffectPass', 'EffectPass']);
    }
    expect(net.asked).toBe(0);
  });

  it('carry on without shading in corners when it cannot be fetched, and try again next time', async () => {
    const quiet = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    net.broken = true;
    const p = make('HIGH');
    await p.precompile();
    expect(passes(p)).toEqual(['RenderPass', 'EffectPass']);
    expect(quiet).toHaveBeenCalledOnce();
    quiet.mockRestore();
    net.broken = false;
    const again = make('HIGH');
    await again.precompile();
    expect(passes(again)).toEqual(['RenderPass', 'N8AOPostPass', 'EffectPass']);
  });

  it('of high settings shade corners straight after the scene, before the first picture', async () => {
    for (const q of ['HIGH', 'ULTRA'] as const) {
      const p = make(q);
      await p.precompile();
      expect(passes(p), q).toEqual(['RenderPass', 'N8AOPostPass', 'EffectPass']);
    }
    expect(net.smooth).toEqual([]);
  });

  it('that arrive after the settings have changed again are left out', async () => {
    const p = make('HIGH'), ready = p.precompile();
    p.dispose();
    await ready;
    expect(passes(p)).toEqual(['RenderPass', 'EffectPass']);
  });
});
