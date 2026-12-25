import * as THREE from 'three';
import { rng, sat, smooth } from '../core/math';
import { Pace } from '../core/pace';
import { inSlices } from '../core/slices';
import type { TrackId } from '../data/tracks';
import type { World } from '../world/loader';
import { Assets } from './assets';
import { GLOBALS, patchChunks } from './chunks';
import { Flora, solidMaterial } from './flora';
import { Fx } from './fx';
import { Ground } from './ground';
import { bakeGround, type GroundTex } from './groundtex';
import type { Beam } from './headlights';
import { compileScene, precompile } from './precompile';
import { Post, QUALITY, type Quality, type QualityId } from './post';
import { Props, signJobs } from './props';
import { mixLook, Sky, type Look } from './sky';
import { standIns } from './standins';
import { Still } from './still';
import { RIDER_LAYER } from './sunshadow';
import { waterMaterial } from './water';

const DUST: Record<TrackId, number> = { QUARRY: 0xb08455, PINE: 0x7a5c40, MESA: 0xc4743f };

/** Floodlights lit at once, always the nearest ones. */
const LAMPS = 5;
const FLOOD = { colour: 0xffe9c6, distance: 130, angle: 1.3, penumbra: 0.85, decay: 0.45 };
const HEAD = { colour: 0xfff4e2, distance: 120, angle: 0.62, penumbra: 1, decay: 0.6 };
const LAMP = 27;
/** The real beam, which lights riders, trees and signs, and the extra each bike puts on the dirt alone. */
const HEADLIGHT = 26, BEAM = 44, BEAM_OTHERS = 17;

/** All the visuals for one loaded event. */
export class WorldView {
  readonly root = new THREE.Group();
  readonly ground: Ground;
  readonly flora: Flora;
  readonly props: Props;
  readonly dirt: THREE.Color;
  /** Water and the land on the horizon. */
  private readonly rest = new Still();
  private readonly water: THREE.Mesh[] = [];
  private readonly lamps: THREE.SpotLight[] = [];
  /** Headlights of the bikes, the one on screen first. Empty when the course is floodlit or it is day. */
  beams: Beam[] = [];
  private readonly mats: THREE.Material[] = [];

  constructor(readonly world: World, stage: Stage, look: Look, lamps: boolean) {
    const q = stage.quality;
    this.dirt = new THREE.Color(DUST[world.id]);
    GLOBALS.uDust.value.copy(this.dirt).multiplyScalar(0.85);
    this.ground = new Ground(world.terrain, stage.tex);
    this.ground.lodScale = q.lod;
    this.flora = new Flora(stage.assets, world.scenery, { a2c: q.msaa > 0, range: q.range, grass: q.grass, shadowFar: q.shadowFar, shadowMin: q.shadowMin });
    this.props = new Props(stage.assets, world.scenery, q.crowd, q.lod, q.shadowMin);
    this.props.lamp.value = look.lamps * 9;
    this.root.matrixAutoUpdate = false;
    this.root.add(this.ground.group, this.flora.group, this.props.group, this.rest);
    this.makeWater(stage.tex);
    this.horizon(stage.assets, stage.tex);
    if (lamps)
      for (let i = 0; i < LAMPS; i++) {
        const l = new THREE.SpotLight(FLOOD.colour, 0, FLOOD.distance, FLOOD.angle, FLOOD.penumbra, FLOOD.decay);
        this.lamps.push(l);
        this.root.add(l, l.target);
      }
  }

  private makeWater(tex: GroundTex) {
    const { course: c, terrain: T, scenery } = this.world;
    if (!scenery.water.length) return;
    const m = waterMaterial(tex);
    this.mats.push(m);
    for (const w of scenery.water) {
      const L = 24, A = w.s0 - 9, B = w.s1 + 9, n = Math.round(B - A);
      let y = 1e9;
      for (let s = w.s0; s < w.s1; s++) {
        const p = c.pointAt(s, 0, { x: 0, z: 0 });
        y = Math.min(y, T.height(p.x, p.z));
      }
      y += 0.26;
      const pos: number[] = [], e: number[] = [], idx: number[] = [];
      for (let i = 0; i <= n; i++)
        for (let j = 0; j <= L; j++) {
          const d = (j / L) * 2 - 1, p = c.pointAt(A + i, d * (c.hw + 3.4), { x: 0, z: 0 });
          pos.push(p.x, y, p.z);
          e.push(Math.min(1 - Math.abs(d), Math.min(i, n - i) / 5, (y - T.height(p.x, p.z)) * 1.6));
          if (i < n && j < L) {
            const o = i * (L + 1) + j;
            idx.push(o, o + 1, o + L + 1, o + 1, o + L + 2, o + L + 1);
          }
        }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
      g.setAttribute('aE', new THREE.Float32BufferAttribute(e, 1));
      g.setIndex(idx);
      const mesh = new THREE.Mesh(g, m);
      mesh.receiveShadow = true;
      mesh.renderOrder = 3;
      this.water.push(mesh);
      this.rest.add(mesh);
    }
  }

  /** Landmark buttes and ridges far outside the playable area. */
  private horizon(a: Assets, tex: GroundTex) {
    const { terrain: T, course: c, id } = this.world;
    if (id === 'PINE') return;
    const r = rng(c.def.seed + 3), m = solidMaterial({ rock: tex, rockScale: 0.022 });
    m.color.set(id === 'MESA' ? 0xb8603a : 0x8f7f6b).multiplyScalar(1.35);
    this.mats.push(m);
    const cx = (T.x0 + T.nx / 2) * 64, cz = (T.z0 + T.nz / 2) * 64, base = (Math.max(T.nx, T.nz) * 64) / 2;
    const n = id === 'MESA' ? 15 : 8;
    for (let i = 0; i < n; i++) {
      const an = (i / n) * 6.283 + r.range(-0.2, 0.2), d = base + r.range(150, 900), x = cx + Math.cos(an) * d, z = cz + Math.sin(an) * d;
      const g = a.nature[r.pick(id === 'MESA' ? ['butte_a', 'butte_b', 'butte_c', 'butte_a'] : ['butte_c', 'butte_c', 'butte_a'])].solid!;
      const o = new THREE.Mesh(g, m), s = r.range(0.75, 1.7) * (id === 'MESA' ? 1 : 0.8);
      // the quarry sits among worn, low ridges instead of standing cliffs
      const wide = id === 'MESA' ? 1 : 2.6;
      o.scale.set(s * wide * r.range(0.9, 1.3), s * (id === 'MESA' ? 1 : 0.6), s * wide * r.range(0.9, 1.3));
      o.rotation.y = r.range(0, 6.28);
      o.position.set(x, T.land(x, z) - 6 * s, z);
      this.rest.add(o);
    }
  }

  updateLamps(focus: THREE.Vector3, level: number) {
    if (!this.lamps.length) return;
    const all = this.world.scenery.lamps, near = all.map((l) => ({ ...l, share: LAMP * level, d: Math.hypot(l.x - focus.x, l.z - focus.z) })).sort((a, b) => a.d - b.d);
    // the bike on screen has a real headlight, which takes over the light that would go to the farthest lamp
    const own = this.beams[0], head = own ? this.lamps[LAMPS - 1] : null;
    if (own && head) {
      const ahead = 22, tx = own.x + own.fx * ahead, tz = own.z + own.fz * ahead;
      head.position.set(own.x - own.fx * 1.2, own.y + 2.3, own.z - own.fz * 1.2);
      head.target.position.set(tx, Math.max(own.y - 4, Math.min(own.y + 4, this.world.terrain.height(tx, tz) + 0.4)), tz);
      head.color.set(HEAD.colour);
      Object.assign(head, { distance: HEAD.distance, angle: HEAD.angle, penumbra: HEAD.penumbra, decay: HEAD.decay, intensity: own.fx || own.fz ? HEADLIGHT : 0 });
    }
    this.lamps.forEach((s, i) => {
      const n = near[i];
      if (s === head || !n) return;
      s.position.set(n.x, n.y, n.z);
      s.target.position.set(n.tx, n.y - 13.5, n.tz);
      s.intensity = LAMP * level * (1 - smooth(120, 190, n.d));
      n.share -= s.intensity;
    });
    const beams = this.beams.filter((b) => b.fx || b.fz).map((b) => ({ x: b.x, y: b.y + 1.9, z: b.z, tx: b.x + b.fx * 46, tz: b.z + b.fz * 46, share: b === own ? BEAM : BEAM_OTHERS }));
    this.ground.setLamps([...near, ...beams]);
  }

  dispose() {
    this.ground.dispose();
    this.flora.dispose();
    this.props.dispose();
    for (const w of this.water) w.geometry.dispose();
    this.mats.forEach((m) => m.dispose());
    this.lamps.forEach((l) => l.dispose());
  }
}

export class Stage {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(62, 1, 0.12, 5200);
  readonly assets = new Assets();
  readonly sky: Sky;
  tex!: GroundTex;
  post!: Post;
  fx!: Fx;
  view: WorldView | null = null;
  quality: Quality;
  qualityId: QualityId;
  time = 0;
  speedBlur = 0;
  fade = 1;
  /** Lightning, 0..1. */
  flash = 0;
  /** Lowers the resolution when frames run long. */
  readonly pace = new Pace();
  /** The scale the buffers were last sized for. */
  private fitted = 1;
  private effects: Promise<unknown> = Promise.resolve();
  private readonly amb = new THREE.Color();

  /** `pick` chooses the preset once the graphics hardware is known. */
  constructor(readonly canvas: HTMLCanvasElement, pick: (gpu: string) => QualityId) {
    patchChunks();
    // a frame draws the scene three times over, but things only move once, and `render` sees to that
    this.scene.matrixAutoUpdate = this.scene.matrixWorldAutoUpdate = false;
    this.camera.layers.enable(RIDER_LAYER);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.info.autoReset = false;
    // reading shader logs makes the page wait for the driver: add ?shaders to the address when working on them
    this.renderer.debug.checkShaderErrors = import.meta.env.DEV && new URLSearchParams(location.search).has('shaders');
    const gl = this.renderer.getContext() as WebGL2RenderingContext, ext = gl.getExtension('WEBGL_debug_renderer_info');
    // three asks the driver about these the first time it copies a texture, and the answer waits for everything else in the queue
    for (const p of [gl.UNPACK_ROW_LENGTH, gl.UNPACK_IMAGE_HEIGHT, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_ROWS, gl.UNPACK_SKIP_IMAGES]) this.renderer.state.pixelStorei(p, 0);
    const q = pick(String((ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) || gl.getParameter(gl.RENDERER) || ''));
    this.qualityId = q;
    this.quality = QUALITY[q];
    this.sky = new Sky(this.renderer, this.scene);
    addEventListener('resize', () => {
      this.resize();
      this.pace.settle();
    });
  }

  async init(progress: (f: number) => void) {
    this.setQuality(this.qualityId, true);
    // nothing draws until `warm`, so the effects and sky can go on compiling while the scene is built
    this.effects = Promise.all([this.effects, precompile(this.renderer, [this.sky.mat], this.post.composer.inputBuffer)]);
    const bake = bakeGround(this.renderer, this.quality.shadow >= 2048 ? 1024 : 512);
    const models = this.assets.load(progress);
    this.effects = Promise.all([this.effects, precompile(this.renderer, this.sky.filters(), this.post.composer.inputBuffer), this.warmStandIns()]).then(() => this.rehearse());
    await Promise.all([models, document.fonts?.load('900 40px "Archivo Variable"').catch(() => null)]);
    this.tex = await bake;
  }

  setQuality(id: QualityId, force = false) {
    if (id === this.qualityId && !force) return;
    this.qualityId = id;
    this.quality = QUALITY[id];
    this.sky.setShadow(this.quality.shadow, this.quality.shadowFar, this.quality.shadowMaps);
    this.post?.dispose();
    this.renderer.setPixelRatio(this.pixelRatio());
    this.renderer.setSize(innerWidth, innerHeight, false);
    this.post = new Post(this.renderer, this.scene, this.camera, this.quality);
    this.effects = this.post.precompile();
    if (this.fx) {
      this.scene.remove(this.fx.group);
      this.fx.dispose();
    }
    this.fx = new Fx(this.quality.particles);
    this.scene.add(this.fx.group);
    this.resize();
    if (this.sky.look) this.setLook(this.sky.look, false);
  }

  private pixelRatio() {
    const q = this.quality.scale;
    return Math.min(devicePixelRatio, 2) * (q > 1 && devicePixelRatio >= 1.5 ? 1 : q) * this.pace.scale;
  }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.fitted = this.pace.scale;
    this.renderer.setPixelRatio(this.pixelRatio());
    this.renderer.setSize(w, h, false);
    this.post?.setSize(w, h);
  }

  setLook(l: Look, env = true) {
    this.sky.apply(l, env);
    GLOBALS.uWet.value = l.wet;
    GLOBALS.uWind.value = l.wind;
    this.amb.set(l.horizon).lerp(new THREE.Color(l.zenith), 0.4);
    if (l.flood > 0) this.amb.lerp(new THREE.Color(0x8a7460), l.flood);
    this.fx.setLight(this.sky.sun.color, l.sunI, this.amb, l.stars > 0.5 ? 1.24 : l.envI * 1.5, this.scene.fog as THREE.FogExp2, l.rain);
    this.fx.dustiness = l.dust;
    if (this.view) this.view.props.lamp.value = l.lamps * 9;
  }
  /** Blend between two looks without rebuilding the environment every frame. */
  blendLook(a: Look, b: Look, t: number, env: boolean) {
    this.setLook(mixLook(a, b, t), env);
  }

  /** Paint a world's signs and send them to the graphics card a few at a time. All at once they would freeze the page. */
  prepare(w: World) {
    return inSlices(signJobs(this.assets, w.scenery).map((paint) => () => this.renderer.initTexture(paint())));
  }
  /** Send pictures ahead, a few at a time. Otherwise each goes when it first comes into view, and holds that frame up. */
  send(pictures: THREE.Texture[]) {
    return inSlices(pictures.map((t) => () => this.renderer.initTexture(t)));
  }
  /** Swap in a world. Its ground mesh follows through `view.ground.fill`. */
  enter(world: World, look: Look, lamps = look.lamps > 0.3) {
    this.leave();
    this.setLook(look);
    this.view = new WorldView(world, this, look, lamps);
    this.scene.add(this.view.root);
    this.fx.marks.clear();
    return this.view;
  }
  leave() {
    if (!this.view) return;
    this.scene.remove(this.view.root);
    this.view.dispose();
    this.view = null;
  }

  /** Compile every shader up front so the first lap does not stutter. */
  async warm() {
    this.camera.updateMatrixWorld();
    this.view?.flora.update(this.camera, true);
    await Promise.all([this.effects, compileScene(this.renderer, this.scene, this.camera, this.post.composer.inputBuffer)]);
  }
  /** Draw one hidden frame of stand-ins. A shader's first use is slow, and there is time for it while the land is on its way. */
  private rehearse() {
    if (this.view) return;
    this.sky.prime();
    const g = standIns(this.quality.msaa > 0);
    g.traverse((o) => (o.frustumCulled = false));
    this.scene.add(g);
    this.scene.updateMatrixWorld();
    this.post.render(0);
    this.scene.remove(g);
  }

  /** Compile the shaders of a whole scene that does not exist yet, for daylight or for floodlit nights. */
  async warmStandIns(night = false) {
    const g = standIns(this.quality.msaa > 0);
    // floodlights change every shader
    if (night) g.add(...Array.from({ length: LAMPS }, () => new THREE.SpotLight()));
    this.scene.add(g);
    const done = compileScene(this.renderer, this.scene, this.camera, this.post.composer.inputBuffer);
    this.scene.remove(g);
    await done;
  }

  render(dt: number, focus: THREE.Vector3) {
    this.time += dt;
    GLOBALS.uTime.value = this.time;
    this.camera.updateMatrixWorld();
    this.sky.update(this.time, this.camera);
    if (this.view) {
      this.view.ground.update(this.camera.position);
      this.view.flora.update(this.camera);
      this.view.props.update(this.camera);
      this.view.updateLamps(focus, sat(this.sky.look.lamps));
    }
    this.fx.update(this.camera);
    this.post.set(this.sky.look.exposure * (1 + this.flash * 1.6), this.sky.look.bloom, this.speedBlur, this.time);
    this.post.tune({ fade: this.fade });
    this.renderer.info.reset();
    if (this.fitted !== this.pace.scale) this.post.fit(this.pixelRatio());
    this.fitted = this.pace.scale;
    // everything is where it belongs by now
    this.scene.updateMatrixWorld();
    this.post.render(dt);
  }
}
