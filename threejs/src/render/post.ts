import { precompile, SCREEN } from './precompile';
import { BlendFunction, BloomEffect, Effect, EffectAttribute, EffectComposer, EffectPass, RenderPass, SMAAEffect, SMAAPreset, type Pass } from 'postprocessing';
import type { N8AOPostPass } from 'n8ao';
import * as THREE from 'three';
import { shortcut } from './seethrough';

export type QualityId = 'LOW' | 'MEDIUM' | 'HIGH' | 'ULTRA';
export interface Quality {
  shadow: number;
  shadowFar: number;
  /** Two maps keep close shadows sharp while others reach far. One is cheaper. */
  shadowMaps: 1 | 2;
  /** Things with a smaller outline than this (square metres) throw no shadow. */
  shadowMin: number;
  /** Riders further off than this (metres) throw no shadow. */
  shadowRider: number;
  msaa: number;
  ao: 0 | 1 | 2;
  scale: number;
  grass: number;
  range: number;
  particles: number;
  crowd: number;
  lod: number;
}
export const QUALITY: Record<QualityId, Quality> = {
  LOW: { shadow: 1536, shadowFar: 45, shadowMaps: 1, shadowMin: 4.5, shadowRider: 28, msaa: 0, ao: 0, scale: 0.8, grass: 0.35, range: 230, particles: 0.45, crowd: 0.4, lod: 0.7 },
  MEDIUM: { shadow: 2048, shadowFar: 130, shadowMaps: 2, shadowMin: 0, shadowRider: Infinity, msaa: 0, ao: 0, scale: 1, grass: 0.65, range: 320, particles: 0.7, crowd: 0.7, lod: 0.85 },
  HIGH: { shadow: 2048, shadowFar: 170, shadowMaps: 2, shadowMin: 0, shadowRider: Infinity, msaa: 4, ao: 1, scale: 1, grass: 1, range: 440, particles: 1, crowd: 1, lod: 1 },
  ULTRA: { shadow: 4096, shadowFar: 230, shadowMaps: 2, shadowMin: 0, shadowRider: Infinity, msaa: 4, ao: 2, scale: 1.25, grass: 1.25, range: 640, particles: 1.3, crowd: 1, lod: 1.4 },
};

/** Radial streaking toward the edges at speed. Skips itself when idle. */
class SpeedEffect extends Effect {
  constructor() {
    super('SpeedEffect', /* glsl */ `
      uniform float uAmt; uniform vec2 uC;
      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        vec2 d = uv - uC; float r = dot(d, d); float k = uAmt * smoothstep(.09, .55, r);
        if (k < .0015) { outputColor = inputColor; return; }
        vec3 s = inputColor.rgb; float j = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584))));
        for (int i = 1; i < 9; i++) s += texture2D(inputBuffer, uv - d * k * ((float(i) + j - .5) / 9.)).rgb;
        outputColor = vec4(s / 9., inputColor.a);
      }`, { attributes: EffectAttribute.CONVOLUTION, uniforms: new Map<string, THREE.Uniform>([['uAmt', new THREE.Uniform(0)], ['uC', new THREE.Uniform(new THREE.Vector2(0.5, 0.52))]]) });
  }
}

/** Exposure, filmic curve, split tone, vignette and a little grain. */
class GradeEffect extends Effect {
  constructor() {
    super('GradeEffect', /* glsl */ `
      uniform float uExp, uSat, uCon, uVig, uGrain, uT, uFade; uniform vec3 uShadow, uHigh;
      vec3 filmic(vec3 x) { x = max(x, 0.); return clamp(x * (1. + x / 14.) / (1. + x), 0., 1.); }
      void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
        vec3 c = min(inputColor.rgb, vec3(60.)) * uExp;
        float pk = max(c.r, max(c.g, c.b));
        c = mix(c, vec3(dot(c, vec3(.2126, .7152, .0722))), smoothstep(1.2, 9., pk) * .55);
        c = filmic(c * 1.5);
        float l = dot(c, vec3(.2126, .7152, .0722));
        c = mix(vec3(l), c, uSat);
        c = mix(c * uShadow, c * uHigh, smoothstep(.04, .7, l));
        c = clamp((c - .18) * uCon + .18, 0., 1.);
        vec2 q = uv - .5; q.x *= .82;
        c *= mix(1., smoothstep(.86, .28, length(q)), uVig);
        c += (fract(sin(dot(uv * (1. + uT), vec2(12.9898, 78.233))) * 43758.5) - .5) * uGrain * (1. - l);
        outputColor = vec4(c * uFade, inputColor.a);
      }`, {
      blendFunction: BlendFunction.NORMAL,
      uniforms: new Map<string, THREE.Uniform>([
        ['uExp', new THREE.Uniform(1)], ['uSat', new THREE.Uniform(1.2)], ['uCon', new THREE.Uniform(1.16)], ['uVig', new THREE.Uniform(0.34)], ['uGrain', new THREE.Uniform(0.012)], ['uT', new THREE.Uniform(0)], ['uFade', new THREE.Uniform(1)],
        ['uShadow', new THREE.Uniform(new THREE.Vector3(0.94, 0.98, 1.06))], ['uHigh', new THREE.Uniform(new THREE.Vector3(1.03, 1.0, 0.965))],
      ]),
    });
  }
}

/** Shading in corners is a quarter of all the code and only some settings have it, so it is not fetched until one of those is picked. */
let corners: Promise<typeof N8AOPostPass | null> | null = null;
const loadCorners = () => (corners ??= import('n8ao').then((m) => m.N8AOPostPass).catch((e) => {
  console.warn('Playing without shading in corners:', e);
  // the next change of settings can try again
  return (corners = null);
}));

/** The composer's own buffers, which its type leaves out. */
interface Buffers {
  inputBuffer: THREE.WebGLRenderTarget;
  outputBuffer: THREE.WebGLRenderTarget;
  depthRenderTarget: THREE.WebGLRenderTarget | null;
}

export class Post {
  readonly composer: EffectComposer;
  private refit: Generator<void, void> | null = null;
  private readonly renderPass: RenderPass;
  private ao: N8AOPostPass | null = null;
  /** Done once everything that had to be fetched is in place. */
  private readonly fetched: Promise<unknown>;
  private gone = false;
  private readonly speed = new SpeedEffect();
  private readonly grade = new GradeEffect();
  private readonly bloom: BloomEffect;
  constructor(private readonly renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, readonly q: Quality) {
    this.composer = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, multisampling: q.msaa });
    // only full-screen passes draw to the second buffer, and they have no edges to smooth
    this.composer.outputBuffer.samples = 0;
    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);
    this.bloom = new BloomEffect({ intensity: 0.5, luminanceThreshold: 1.15, luminanceSmoothing: 0.5, mipmapBlur: true, radius: 0.72 });
    this.composer.addPass(new EffectPass(camera, this.speed, this.bloom, this.grade));
    const late: Promise<unknown>[] = [];
    if (q.ao) late.push(loadCorners().then((Corners) => Corners && !this.gone && this.addCorners(new Corners(scene, camera, 1, 1))));
    if (!q.msaa) {
      const smooth = new SMAAEffect({ preset: q.scale < 1 ? SMAAPreset.LOW : SMAAPreset.HIGH });
      this.composer.addPass(new EffectPass(camera, smooth));
      // it looks things up in a picture. Without that it does nothing, so there is no point in waiting for ever
      late.push(new Promise<void>((ok) => ((smooth as THREE.EventDispatcher<{ load: object }>).addEventListener('load', () => ok()), setTimeout(ok, 5000))));
    }
    this.fetched = Promise.all(late);
  }
  private addCorners(ao: N8AOPostPass) {
    // the buffers have to be of one size when it joins
    while (this.refit && !this.refit.next().done);
    this.refit = null;
    ao.configuration.aoRadius = 1.6;
    ao.configuration.distanceFalloff = 0.7;
    ao.configuration.intensity = 2.6;
    ao.configuration.color.set(0x1a0f08);
    ao.configuration.gammaCorrection = false;
    ao.configuration.halfRes = this.q.ao === 1;
    ao.setQualityMode(this.q.ao === 1 ? 'Low' : 'Medium');
    shortcut(ao);
    // straight after the scene, before anything else is done to the picture
    this.composer.addPass(ao, 1);
    this.ao = ao;
  }
  /** Compile every pass ahead of the first frame, and those still on their way as soon as they are here. */
  precompile(): Promise<unknown> {
    return Promise.all([this.compile(this.composer.passes), this.fetched.then(() => this.ao && this.compile([this.ao]))]);
  }
  private compile(passes: Pass[]) {
    const found = new Set<THREE.Material>(), seen = new Set<unknown>([this.renderer]), last: THREE.Material[] = [];
    const look = (o: unknown) => {
      if (!o || typeof o !== 'object' || seen.has(o)) return;
      seen.add(o);
      const x = o as Record<string, unknown>;
      if (x.isMaterial) return void found.add(o as THREE.Material);
      if (x.isMesh) return look(x.material);
      if (x.isObject3D || x.isTexture || x.isRenderTarget || x.isWebGLRenderer || ArrayBuffer.isView(o)) return;
      for (const v of o instanceof Map ? o.values() : Object.values(o)) look(v);
    };
    for (const p of passes) {
      if (p === this.renderPass) continue;
      look(p);
      // the pass that reaches the screen needs a different program from the ones that fill buffers
      if (p.renderToScreen && found.delete(p.fullscreenMaterial)) last.push(p.fullscreenMaterial);
    }
    return Promise.all([precompile(this.renderer, found, this.composer.inputBuffer, SCREEN), precompile(this.renderer, last, null, SCREEN)]);
  }
  setScene(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    this.renderPass.mainScene = scene;
    this.renderPass.mainCamera = camera;
    if (this.ao) {
      const a = this.ao as unknown as { scene: THREE.Scene; camera: THREE.Camera };
      a.scene = scene;
      a.camera = camera;
    }
  }
  set(exposure: number, bloom: number, speed: number, time: number, focusX = 0.5, focusY = 0.52) {
    const g = this.grade.uniforms;
    g.get('uExp')!.value = exposure;
    g.get('uT')!.value = time % 7;
    this.bloom.intensity = bloom;
    this.speed.uniforms.get('uAmt')!.value = speed;
    (this.speed.uniforms.get('uC')!.value as THREE.Vector2).set(focusX, focusY);
  }
  tune(o: { sat?: number; con?: number; vig?: number; fade?: number; grain?: number }) {
    const g = this.grade.uniforms;
    if (o.sat !== undefined) g.get('uSat')!.value = o.sat;
    if (o.con !== undefined) g.get('uCon')!.value = o.con;
    if (o.vig !== undefined) g.get('uVig')!.value = o.vig;
    if (o.fade !== undefined) g.get('uFade')!.value = o.fade;
    if (o.grain !== undefined) g.get('uGrain')!.value = o.grain;
  }
  /** Match the canvas at once. */
  setSize(w: number, h: number) {
    this.refit?.return();
    this.composer.setSize(w, h);
  }
  /** Move to another pixel ratio over the next few frames. Making every buffer in one go freezes the picture. */
  fit(ratio: number) {
    this.refit?.return();
    this.refit = this.resizeSlowly(ratio);
  }
  private *resizeSlowly(ratio: number): Generator<void, void> {
    const r = this.renderer, c = this.composer as unknown as Buffers, { x, y } = r.getSize(new THREE.Vector2()).multiplyScalar(ratio).floor(), made: THREE.WebGLRenderTarget[] = [];
    const make = (like: THREE.WebGLRenderTarget) => {
      const t = like.clone();
      t.setSize(x, y);
      made.push(t);
      // the graphics card only makes room for it on first use
      r.setRenderTarget(t);
      r.clear();
      r.setRenderTarget(null);
      return t;
    };
    try {
      const input = make(c.inputBuffer);
      yield;
      const output = make(c.outputBuffer);
      yield;
      const depth = c.depthRenderTarget && make(c.depthRenderTarget);
      if (depth) yield;
      for (const t of [c.inputBuffer, c.outputBuffer, c.depthRenderTarget]) t?.dispose();
      Object.assign(c, { inputBuffer: input, outputBuffer: output, depthRenderTarget: depth });
      made.length = 0;
      // passes that read depth go pixel by pixel and have to change along with it, the rest can follow
      for (const p of this.composer.passes)
        if (p.needsDepthTexture) {
          p.setDepthTexture(depth!.depthTexture!);
          p.setSize(x, y);
        }
      for (const p of this.composer.passes)
        if (!p.needsDepthTexture) {
          if (p !== this.renderPass) yield;
          p.setSize(x, y);
        }
      yield;
      r.setPixelRatio(ratio);
    } finally {
      for (const t of made) t.dispose();
    }
  }
  render(dt: number) {
    if (this.refit?.next().done) this.refit = null;
    this.composer.render(dt);
  }
  dispose() {
    this.gone = true;
    this.refit?.return();
    this.composer.dispose();
  }
}
