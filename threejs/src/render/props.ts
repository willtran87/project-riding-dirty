import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Scenery, Inst } from '../world/scenery';
import { pickLod, type Assets } from './assets';
import { instMatrix, solidMaterial } from './flora';
import { shadowKind } from './shadowmats';
import { shadowOf, shapeOf, type Caster } from './shadowshapes';
import { GATES, gateTexture, signTexture } from './signs';
import { Still } from './still';
import { SHADOW_LAYER } from './sunshadow';

const SHIRTS = [0xe4322b, 0xf6f4ec, 0x1f5fd6, 0xffc61a, 0x2c3138, 0x35b8a4, 0xd97a2b, 0x6b7f8f, 0x8c3f6e, 0x4d7a44, 0xdad3c0, 0x27435f];
const DRUMS = [0x2f5f8f, 0xb5402c, 0x3c6b4b, 0xc99a2e, 0x8a8d90, 0x3a4048];
/** Side in metres of the squares that props are shown or left out by. Models with a light version change over a square at a time, which is what sets those two. */
const LOT = 60, LOT_LOD = 110, LOT_FANS = 56;
/** The same for their shadows, where a square is a draw. */
const LOT_SHADOW = 150;

export const lotSize = (kind: string, geo: THREE.BufferGeometry) => (kind.startsWith('fan_') ? LOT_FANS : geo.userData.lod ? LOT_LOD : LOT);

/** A square's worth of one kind of prop. */
interface Lot {
  ball: THREE.Sphere;
  /** Where its places start in the list of all of them, and how many it has. */
  from: number;
  n: number;
  /** Corner signs are for riders going round forwards (0) or backwards (1). */
  way: number;
  far: boolean;
  /** Metres from the camera. */
  d: number;
  /** Left out, shown in full, or as the light version. */
  on: 0 | 1 | 2;
}

/**
 * Every prop of one kind on the course. Whatever is in view goes into a single draw, or two when some of it is close enough
 * for the full model. The list is only written again when a square comes into view, leaves it or changes version.
 */
class Kind {
  /** The full model, then the light one if there is one. */
  readonly meshes: THREE.InstancedMesh[];
  readonly lots: Lot[];
  private readonly mats: Float32Array;
  private readonly tints: Float32Array | null;

  /** Props closer than `near` metres are drawn in full. */
  constructor(name: string, geo: THREE.BufferGeometry, mat: THREE.Material, squares: Inst[][], way: (i: Inst) => number, tint: ((i: Inst) => number) | null, private readonly near: number) {
    const all = squares.flat(), n = all.length, M = new THREE.Matrix4(), C = new THREE.Color(), one = new THREE.Sphere();
    this.mats = new Float32Array(n * 16);
    this.tints = tint && new Float32Array(n * 3);
    let k = 0;
    this.lots = squares.map((list) => {
      const l: Lot = { ball: new THREE.Sphere().makeEmpty(), from: k, n: list.length, way: way(list[0]), far: false, d: 0, on: 0 };
      for (const i of list) {
        instMatrix(i, M).toArray(this.mats, k * 16);
        if (tint) C.set(tint(i)).toArray(this.tints!, k * 3);
        l.ball.union(one.copy(geo.boundingSphere!).applyMatrix4(M));
        k++;
      }
      return l;
    });
    this.meshes = (geo.userData.lod ? [0, 1] : [0]).map((light) => {
      const m = new THREE.InstancedMesh(geo, mat, n);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      if (tint) (m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3)).setUsage(THREE.DynamicDrawUsage);
      m.name = name;
      m.count = 0;
      m.visible = m.frustumCulled = false;
      m.receiveShadow = true;
      // three draws things that share a material from front to back, going by this
      m.boundingSphere = new THREE.Sphere();
      // both versions share one buffer: pick the range just before each draw
      if (geo.userData.lod) m.onBeforeRender = () => pickLod(geo, light);
      return m;
    });
  }

  /** The matrices of one square. */
  places(l: Lot) {
    return this.mats.subarray(l.from * 16, (l.from + l.n) * 16);
  }

  update(view: THREE.Frustum, eye: THREE.Vector3, way: number) {
    let stale = 0;
    for (const l of this.lots) {
      l.d = eye.distanceTo(l.ball.center) - l.ball.radius;
      if (this.meshes[1]) l.far = l.d > this.near * (l.far ? 0.9 : 1);
      const on = (l.way >= 0 && l.way !== way) || !view.intersectsSphere(l.ball) ? 0 : l.far ? 2 : 1;
      if (on === l.on) continue;
      stale |= on | l.on;
      l.on = on;
    }
    if (stale & 1) this.fill(this.meshes[0], 1);
    if (stale & 2) this.fill(this.meshes[1], 2);
  }

  private fill(m: THREE.InstancedMesh, on: number) {
    // what is close hides what is behind it
    const show = this.lots.filter((l) => l.on === on).sort((a, b) => a.d - b.d), put = (to: THREE.InstancedBufferAttribute, src: Float32Array, w: number) => {
      let k = 0;
      for (const l of show) {
        to.array.set(src.subarray(l.from * w, (l.from + l.n) * w), k * w);
        k += l.n;
      }
      to.clearUpdateRanges();
      to.addUpdateRange(0, k * w);
      to.needsUpdate = true;
      return k;
    };
    m.visible = show.length > 0;
    if (!m.visible) return;
    m.count = put(m.instanceMatrix, this.mats, 16);
    if (this.tints) put(m.instanceColor!, this.tints, 3);
    m.boundingSphere!.copy(show[0].ball);
  }
}

/** The pictures a course needs on its signs, each as a job, so they can be painted a few at a time. */
export function signJobs(assets: Assets, scenery: Scenery): (() => THREE.Texture)[] {
  const seen = new Map<string, () => THREE.Texture>();
  for (const p of scenery.props) if (assets.props[p.k].vinyl) seen.set(`${p.k}|${p.v}`, () => signTexture(p.k, p.v, scenery.course.def));
  return [...seen.values(), gateTexture];
}

/** The number plate of gate `i`, which takes its number from the picture with all of them on it. */
export function gatePlate(plate: THREE.BufferGeometry, i: number) {
  const g = plate.clone(), uv = g.getAttribute('uv') as THREE.BufferAttribute, { across, down } = GATES, row = Math.floor(i / across);
  for (let k = 0; k < uv.count; k++) uv.setXY(k, ((i % across) + uv.getX(k)) / across, (row + uv.getY(k)) / down);
  return g;
}

/** Trackside objects: one draw for each kind, and one for the shadows of everything in a part of the course. */
export class Props {
  readonly group = new Still();
  readonly lamp = { value: 0 };
  private readonly solid: THREE.MeshStandardMaterial;
  private readonly crowd: THREE.MeshStandardMaterial;
  private readonly vinyl = new Map<THREE.Texture, THREE.MeshStandardMaterial>();
  /** The start gate drawn as one while it stands, and bar by bar as it falls, because each has its own hinge. */
  private readonly gateUp: THREE.Mesh[] = [];
  private readonly gateBars: THREE.Group[] = [];
  private readonly spare: { dispose(): void }[] = [];
  private readonly kinds: Kind[] = [];
  /** Shadows of the corner signs for riders going round forwards, and backwards. The signs themselves are `Lot.way`. */
  private readonly wayShadows: THREE.Mesh[] = [];
  private way = 0;
  /** Shadows that have yet to be sent to the graphics card, and the one going now. */
  private readonly waiting: THREE.Mesh[] = [];
  private going: THREE.Mesh | null = null;
  private gateT = 0;

  constructor(private readonly assets: Assets, private readonly scenery: Scenery, crowdDetail: number, lodScale = 1, shadowMin = 0) {
    this.solid = solidMaterial({ lamp: this.lamp });
    this.crowd = solidMaterial({ crowd: true });
    const kinds = new Map<string, Inst[]>(), casters = new Map<string, Caster[]>();
    const push = (i: Inst) => void (kinds.get(i.k) ?? kinds.set(i.k, []).get(i.k)!).push(i);
    scenery.props.forEach(push);
    scenery.fans.forEach((p, n) => n % 10 < crowdDetail * 10 && push(p));
    for (const [k, all] of kinds) {
      const a = assets.props[k], fan = k.startsWith('fan_'), dye = fan ? SHIRTS : DRUMS, big = Math.max(a.size.x, a.size.z) * a.size.y >= shadowMin;
      const way = (i: Inst) => (k !== 'arrow' ? -1 : i.v < 2 ? 0 : 1);
      const make = (geo: THREE.BufferGeometry, print: boolean) => {
        if (!geo.boundingSphere) geo.computeBoundingSphere();
        // a banner's printed sheet already throws its shadow, the thin frame adds nothing
        const casts = big && k !== 'stake' && k !== 'gate_base' && !(k === 'banner' && !print), size = lotSize(k, geo), squares = new Map<string, Inst[]>(), looks = new Map<THREE.Material, Inst[][]>();
        // things that differ only in what is printed on them can share the rest, unless that would move where the light version takes over
        const sort = (i: Inst) => (print || (a.vinyl && geo.userData.lod) ? i.v : way(i));
        for (const i of all) {
          const key = `${sort(i)}|${Math.floor(i.x / size)}|${Math.floor(i.z / size)}`;
          (squares.get(key) ?? squares.set(key, []).get(key)!).push(i);
        }
        for (const list of squares.values()) {
          const m = print ? this.vinylMat(signTexture(k, list[0].v, scenery.course.def)) : fan ? this.crowd : this.solid;
          (looks.get(m) ?? looks.set(m, []).get(m)!).push(list);
        }
        for (const [mat, lists] of looks) {
          const kind = new Kind(k, geo, mat, lists, way, print ? null : (i) => dye[(fan ? i.v : Math.floor(Math.abs(i.x * 3 + i.z * 7))) % dye.length], (17 + 5 * geo.boundingSphere!.radius) * lodScale);
          this.kinds.push(kind);
          this.group.add(...kind.meshes);
          if (!casts) continue;
          for (const l of kind.lots) {
            const key = l.way < 0 ? `${Math.floor(l.ball.center.x / LOT_SHADOW)}|${Math.floor(l.ball.center.z / LOT_SHADOW)}` : `way ${l.way}`;
            (casters.get(key) ?? casters.set(key, []).get(key)!).push({ shape: shapeOf(geo), mats: kind.places(l), both: print });
          }
        }
      };
      if (a.solid) make(a.solid, false);
      if (a.vinyl) make(a.vinyl, true);
    }
    for (const [key, list] of casters) {
      const g = shadowOf(list), m = shadowKind(new THREE.Mesh(g, this.solid));
      m.name = 'shadows';
      m.castShadow = true;
      m.layers.set(SHADOW_LAYER);
      if (key.startsWith('way')) this.wayShadows[Number(key.slice(4))] = m;
      this.spare.push(g);
      this.waiting.push(m);
      this.group.add(m);
    }
    this.buildGate(shadowMin);
  }

  private readonly view = new THREE.Frustum();
  private readonly lens = new THREE.Matrix4();
  /** Put up what the camera sees. */
  update(cam: THREE.Camera) {
    this.view.setFromProjectionMatrix(this.lens.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    for (const k of this.kinds) k.update(this.view, cam.position, this.way);
    // one more each frame wherever it is, so that none is new when it comes into view
    if (this.going) this.going.frustumCulled = true;
    this.going = this.waiting.pop() ?? null;
    if (this.going) this.going.frustumCulled = false;
  }

  private vinylMat(t: THREE.Texture) {
    let m = this.vinyl.get(t);
    if (!m) {
      m = solidMaterial({ map: t });
      m.side = THREE.DoubleSide;
      this.vinyl.set(t, m);
    }
    return m;
  }

  /** Twelve drop-gate bars across the start line. */
  private buildGate(shadowMin: number) {
    const c = this.scenery.course, a = this.assets.props.gate_bar, casts = a.size.x * a.size.y >= shadowMin, n = 12, w = (c.hw * 2 - 0.4) / n;
    const yaw = c.yawAt(c.startS), scale = new THREE.Vector3(w / 0.98, 1.15, 1.15), at = Array.from({ length: n }, (_, i) => {
      const p = c.pointAt(c.startS + 0.35, -c.hw + 0.2 + w * (i + 0.5), { x: 0, z: 0 });
      return new THREE.Vector3(p.x, this.scenery.terrain.height(p.x, p.z) + 0.05, p.z);
    });
    const stand = <T extends THREE.Object3D>(o: T, p: THREE.Vector3) => {
      o.position.copy(p);
      o.rotation.set(0, yaw, 0, 'YXZ');
      o.scale.copy(scale);
      return o;
    };
    const shown = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
      const m = shadowKind(new THREE.Mesh(geo, mat));
      m.castShadow = casts;
      m.receiveShadow = true;
      m.name = 'gate_bar';
      return m;
    };
    this.gateBars.push(...at.map((p) => stand(new THREE.Group(), p)));
    for (const [geo, print] of [[a.solid, false], [a.vinyl, true]] as const) {
      if (!geo) continue;
      const mat = solidMaterial(print ? { map: gateTexture() } : { lamp: this.lamp }), each = at.map((_, i) => (print ? gatePlate(geo, i) : geo));
      each.forEach((g, i) => this.gateBars[i].add(shown(g, mat)));
      const moved = each.map((g, i) => {
        const o = at[i].clone().sub(at[0]).applyAxisAngle(new THREE.Vector3(0, 1, 0), -yaw).divide(scale);
        return g.clone().translate(o.x, o.y, o.z);
      });
      const whole = mergeGeometries(moved);
      this.gateUp.push(stand(shown(whole, mat), at[0]));
      this.spare.push(whole, mat, ...(print ? each : []));
    }
    this.group.add(...this.gateUp, ...this.gateBars);
    this.setGate(0);
    this.setWay(false);
  }

  setWay(reverse: boolean) {
    this.way = reverse ? 1 : 0;
    this.wayShadows.forEach((m, i) => (m.visible = i === this.way));
  }

  /** 0 up, 1 dropped flat. */
  setGate(t: number) {
    this.gateT = t;
    for (const m of this.gateUp) m.visible = t === 0;
    for (const g of this.gateBars) {
      g.visible = t > 0 && t < 0.995;
      if (!g.visible) continue;
      g.rotation.x = -t * 1.5;
      g.updateMatrix();
      g.updateMatrixWorld(true);
    }
  }
  get gate() {
    return this.gateT;
  }

  dispose() {
    for (const o of this.group.children) if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose();
    for (const o of [this.solid, this.crowd, ...this.vinyl.values(), ...this.spare]) o.dispose();
  }
}
