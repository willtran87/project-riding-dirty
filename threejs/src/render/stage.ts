import * as THREE from 'three';
import { rng, sat, smooth } from '../core/math';
import { TRACKS, type TrackId } from '../data/tracks';
import { Course } from '../world/course';
import { Scenery } from '../world/scenery';
import { Terrain } from '../world/terrain';
import { Assets } from './assets';
import { GLOBALS, patchChunks } from './chunks';
import { Flora, solidMaterial } from './flora';
import { Fx } from './fx';
import { Ground } from './ground';
import { bakeGround, type GroundTex } from './groundtex';
import { Post, QUALITY, type Quality, type QualityId } from './post';
import { Props } from './props';
import { mixLook, Sky, type Look } from './sky';

export interface World {
  id: TrackId;
  course: Course;
  terrain: Terrain;
  scenery: Scenery;
}

/** Physics-side world, cached so switching events on the same track is instant. */
const worlds = new Map<TrackId, World>();
export function* loadWorld(id: TrackId): Generator<number, World> {
  const hit = worlds.get(id);
  if (hit) return hit;
  const course = new Course(TRACKS[id]);
  yield 0.05;
  const terrain = new Terrain(course);
  for (const p of terrain.build()) yield 0.05 + p * 0.8;
  const scenery = new Scenery(course, terrain);
  yield 1;
  const w = { id, course, terrain, scenery };
  worlds.set(id, w);
  return w;
}

const DUST: Record<TrackId, number> = { QUARRY: 0xb08455, PINE: 0x7a5c40, MESA: 0xc4743f };

/** All the visuals for one loaded event. */
export class WorldView {
  readonly root = new THREE.Group();
  readonly ground: Ground;
  readonly flora: Flora;
  readonly props: Props;
  readonly dirt: THREE.Color;
  private readonly water: THREE.Mesh[] = [];
  private readonly lamps: THREE.SpotLight[] = [];
  private readonly mats: THREE.Material[] = [];

  constructor(readonly world: World, stage: Stage, look: Look, lamps: boolean) {
    const q = stage.quality;
    this.dirt = new THREE.Color(DUST[world.id]);
    this.ground = new Ground(world.terrain, stage.tex, stage.sky.sunDir);
    this.ground.lodScale = q.lod;
    this.flora = new Flora(stage.assets, world.scenery, stage.tex, { a2c: q.msaa > 0, range: q.range, grass: q.grass, shadowFar: q.shadowFar });
    this.props = new Props(stage.assets, world.scenery, q.crowd);
    this.props.lamp.value = look.lamps * 9;
    this.root.add(this.ground.group, this.flora.group, this.props.group);
    this.makeWater(stage.tex);
    this.horizon(stage.assets, stage.tex);
    if (lamps)
      for (let i = 0; i < 5; i++) {
        const l = new THREE.SpotLight(0xffe9c6, 0, 130, 1.12, 0.85, 0.45);
        this.lamps.push(l);
        this.root.add(l, l.target);
      }
  }
  *build(): Generator<number> {
    yield* this.ground.build(this.world.scenery);
  }

  private makeWater(tex: GroundTex) {
    const { course: c, terrain: T, scenery } = this.world;
    if (!scenery.water.length) return;
    const m = new THREE.MeshStandardMaterial({ color: 0x2b2f22, roughness: 0.06, metalness: 0, transparent: true });
    m.customProgramCacheKey = () => 'water';
    m.onBeforeCompile = (s) => {
      s.uniforms.uTime = GLOBALS.uTime;
      s.uniforms.uNA = { value: tex.nrmA };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aE; varying float vE; varying vec3 vWp;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvE = aE; vWp = (modelMatrix * vec4(transformed, 1.)).xyz;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vE; varying vec3 vWp; uniform float uTime; uniform sampler2D uNA;')
        .replace('#include <normal_fragment_maps>', `{ vec2 p = vWp.xz; float t = uTime;
          vec2 g = (texture2D(uNA, p * .21 + t * vec2(.05, .03)).xy + texture2D(uNA, p * .34 - t * vec2(.04, -.06)).xy + texture2D(uNA, p * .83 + t * vec2(.09, -.07)).xy - 1.5) * .34;
          normal = normalize((viewMatrix * vec4(g.x, 1., g.y, 0.)).xyz); }`)
        .replace('#include <opaque_fragment>', 'float fr = pow(1. - max(dot(normal, normalize(vViewPosition)), 0.), 3.); diffuseColor.a = (.62 + .36 * fr) * smoothstep(0., .22, vE);\n#include <opaque_fragment>');
    };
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
      m.side = THREE.DoubleSide;
      const mesh = new THREE.Mesh(g, m);
      mesh.receiveShadow = true;
      mesh.renderOrder = 3;
      this.water.push(mesh);
      this.root.add(mesh);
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
      o.scale.set(s * r.range(0.9, 1.3), s, s * r.range(0.9, 1.3));
      o.rotation.y = r.range(0, 6.28);
      o.position.set(x, T.land(x, z) - 6 * s, z);
      this.root.add(o);
    }
  }

  updateLamps(focus: THREE.Vector3, level: number) {
    if (!this.lamps.length) return;
    const near = this.world.scenery.lamps.map((l) => ({ l, d: Math.hypot(l.x - focus.x, l.z - focus.z) })).sort((a, b) => a.d - b.d);
    this.lamps.forEach((s, i) => {
      const n = near[i];
      if (!n) return;
      s.position.set(n.l.x, n.l.y, n.l.z);
      s.target.position.set(n.l.tx, n.l.y - 13.5, n.l.tz);
      s.intensity = 17 * level * (1 - smooth(120, 190, n.d));
    });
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
  /** Resolution multiplier, lowered automatically when frames run long. */
  res = 1;
  private slow = 0;
  private readonly amb = new THREE.Color();

  constructor(readonly canvas: HTMLCanvasElement, q: QualityId) {
    patchChunks();
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.info.autoReset = false;
    this.qualityId = q;
    this.quality = QUALITY[q];
    this.sky = new Sky(this.renderer, this.scene);
    addEventListener('resize', () => this.resize());
  }

  async init(progress: (f: number) => void) {
    await Promise.all([this.assets.load(progress), document.fonts?.load('900 40px "Archivo Variable"').catch(() => null)]);
    this.tex = bakeGround(this.renderer, this.quality.shadow > 1024 ? 1024 : 512);
    this.setQuality(this.qualityId, true);
  }

  setQuality(id: QualityId, force = false) {
    if (id === this.qualityId && !force) return;
    this.qualityId = id;
    this.quality = QUALITY[id];
    this.sky.setShadow(this.quality.shadow, this.quality.shadowFar);
    this.post?.dispose();
    this.renderer.setPixelRatio(this.pixelRatio());
    this.renderer.setSize(innerWidth, innerHeight, false);
    this.post = new Post(this.renderer, this.scene, this.camera, this.quality);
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
    return Math.min(devicePixelRatio, 2) * (q > 1 && devicePixelRatio >= 1.5 ? 1 : q) * this.res;
  }
  /** Drop render resolution when the machine cannot hold frame rate. */
  adapt(dt: number) {
    if (dt > 0.2) return;
    this.slow = Math.max(0, this.slow + (dt > 1 / 47 ? dt : -dt * 0.5));
    if (this.slow > 1.6 && this.res > 0.56) {
      this.res = Math.max(0.55, this.res - 0.12);
      this.slow = 0;
      this.renderer.setPixelRatio(this.pixelRatio());
      this.resize();
    }
  }

  resize() {
    const w = innerWidth, h = innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.post?.setSize(w, h);
  }

  setLook(l: Look, env = true) {
    this.sky.apply(l, env);
    GLOBALS.uWet.value = l.wet;
    GLOBALS.uWind.value = l.wind;
    this.amb.set(l.horizon).lerp(new THREE.Color(l.zenith), 0.4);
    if (l.stars > 0.5) this.amb.lerp(new THREE.Color(0x8a7460), 0.6); // dust picks up the floodlights
    this.fx.setLight(this.sky.sun.color, l.sunI, this.amb, l.envI * (l.stars > 0.5 ? 1.3 : 1.5), this.scene.fog as THREE.FogExp2, l.rain);
    this.fx.dustiness = l.dust;
    if (this.view) this.view.props.lamp.value = l.lamps * 9;
  }
  /** Blend between two looks without rebuilding the environment every frame. */
  blendLook(a: Look, b: Look, t: number, env: boolean) {
    this.setLook(mixLook(a, b, t), env);
  }

  *enter(world: World, look: Look, lamps = look.lamps > 0.3): Generator<number> {
    this.leave();
    this.setLook(look);
    this.view = new WorldView(world, this, look, lamps);
    yield* this.view.build();
    this.scene.add(this.view.root);
    this.fx.marks.clear();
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
    // programs differ by output colour space, so compile against the buffer we really draw into
    const prev = this.renderer.getRenderTarget();
    this.renderer.setRenderTarget(this.post.composer.inputBuffer);
    const done = this.renderer.compileAsync(this.scene, this.camera);
    this.renderer.setRenderTarget(prev);
    await done.catch(() => undefined);
  }

  render(dt: number, focus: THREE.Vector3) {
    this.time += dt;
    GLOBALS.uTime.value = this.time;
    this.camera.updateMatrixWorld();
    this.sky.update(this.time);
    if (this.view) {
      this.view.ground.update(this.camera.position);
      this.view.flora.update(this.camera);
      this.view.updateLamps(focus, sat(this.sky.look.lamps));
    }
    this.fx.update(this.camera);
    this.post.set(this.sky.look.exposure * (1 + this.flash * 1.6), this.sky.look.bloom, this.speedBlur, this.time);
    this.post.tune({ fade: this.fade });
    this.renderer.info.reset();
    this.post.render(dt);
  }
}
