import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { Scenery, Inst } from '../world/scenery';
import { pickLod, type Assets } from './assets';
import { instMatrix, solidMaterial } from './flora';
import { shadowKind } from './shadowmats';
import { GATES, gateTexture, signTexture } from './signs';
import { Still } from './still';

const SHIRTS = [0xe4322b, 0xf6f4ec, 0x1f5fd6, 0xffc61a, 0x2c3138, 0x35b8a4, 0xd97a2b, 0x6b7f8f, 0x8c3f6e, 0x4d7a44, 0xdad3c0, 0x27435f];
const DRUMS = [0x2f5f8f, 0xb5402c, 0x3c6b4b, 0xc99a2e, 0x8a8d90, 0x3a4048];
/** Chunk size in metres: small where the model has a light version, so the switch happens close to each object. */
const CHUNK = 190, CHUNK_LOD = 110, CHUNK_FANS = 56;
/** Simple things, up to `each` triangles, cost more to draw in many small lots than to draw a few too many. Those with up to `all` triangles on the whole course go in one, up to `wide` in squares twice the size. */
const SIMPLE = { each: 600, all: 15000, wide: 60000 };

/** The side of the squares a kind of prop is split into, or 0 to keep it together. */
export function chunkSize(kind: string, geo: THREE.BufferGeometry, count: number, casts: boolean) {
  if (kind.startsWith('fan_')) return CHUNK_FANS;
  if (geo.userData.lod) return CHUNK_LOD;
  // whatever throws a shadow is drawn about three times over
  const tris = (geo.index?.count ?? geo.getAttribute('position').count) / 3, all = tris * count * (casts ? 3 : 1);
  return tris > SIMPLE.each || all > SIMPLE.wide ? CHUNK : all > SIMPLE.all ? CHUNK * 2 : 0;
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

/** Instanced trackside objects, split into chunks so off-screen ones are culled. */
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
  private readonly lods: { mesh: THREE.InstancedMesh; at: number; far: number }[] = [];
  private gateT = 0;
  /** Corner signs for riders going round forwards, and backwards. */
  private readonly ways: [THREE.Object3D[], THREE.Object3D[]] = [[], []];

  constructor(private readonly assets: Assets, private readonly scenery: Scenery, crowdDetail: number, lodScale = 1, shadowMin = 0) {
    this.solid = solidMaterial({ lamp: this.lamp });
    this.crowd = solidMaterial({ crowd: true });
    const kinds = new Map<string, Inst[]>(), M = new THREE.Matrix4(), C = new THREE.Color();
    const push = (i: Inst) => void (kinds.get(i.k) ?? kinds.set(i.k, []).get(i.k)!).push(i);
    scenery.props.forEach(push);
    scenery.fans.forEach((p, n) => n % 10 < crowdDetail * 10 && push(p));
    for (const [k, all] of kinds) {
      const a = assets.props[k], fan = k.startsWith('fan_'), dye = fan ? SHIRTS : DRUMS, big = Math.max(a.size.x, a.size.z) * a.size.y >= shadowMin;
      const make = (geo: THREE.BufferGeometry, print: boolean) => {
        // a banner's printed sheet already throws its shadow, the thin frame adds nothing
        const casts = big && k !== 'stake' && k !== 'gate_base' && !(k === 'banner' && !print), size = chunkSize(k, geo, all.length, casts), lots = new Map<string, Inst[]>();
        // things that differ only in what is printed on them can share the rest, unless that would move where the light version takes over
        const sort = (i: Inst) => (print || (a.vinyl && geo.userData.lod) ? i.v : k === 'arrow' && i.v >= 2 ? 2 : 0);
        for (const i of all) {
          const key = `${sort(i)}|${size && Math.floor(i.x / size)}|${size && Math.floor(i.z / size)}`;
          (lots.get(key) ?? lots.set(key, []).get(key)!).push(i);
        }
        return [...lots.values()].map((list) => {
          const m = new THREE.InstancedMesh(geo, print ? this.vinylMat(signTexture(k, list[0].v, scenery.course.def)) : fan ? this.crowd : this.solid, list.length);
          list.forEach((i, n) => {
            m.setMatrixAt(n, instMatrix(i, M));
            if (!print) m.setColorAt(n, C.set(dye[(fan ? i.v : Math.floor(Math.abs(i.x * 3 + i.z * 7))) % dye.length]));
          });
          m.castShadow = casts;
          m.receiveShadow = true;
          m.computeBoundingSphere();
          m.name = k;
          if (k === 'arrow') this.ways[list[0].v < 2 ? 0 : 1].push(m);
          this.group.add(shadowKind(m));
          return m;
        });
      };
      if (a.solid) {
        const g = a.solid, meshes = make(g, false);
        if (g.userData.lod)
          for (const mesh of meshes) {
            const l = { mesh, at: (17 + 5 * g.boundingSphere!.radius) * lodScale, far: 0 };
            this.lods.push(l);
            // both versions share one buffer: pick the range just before each draw, and always the light one for shadows
            mesh.onBeforeRender = () => pickLod(g, l.far);
            mesh.onBeforeShadow = () => pickLod(g, 1);
          }
      }
      if (a.vinyl) make(a.vinyl, true);
    }
    this.buildGate(shadowMin);
  }

  /** Swap whole chunks to their light models once the nearest edge is far enough away. */
  update(eye: THREE.Vector3) {
    for (const l of this.lods) {
      const s = l.mesh.boundingSphere!;
      l.far = eye.distanceTo(s.center) - s.radius > l.at * (l.far ? 0.9 : 1) ? 1 : 0;
    }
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
    this.ways.forEach((l, i) => l.forEach((m) => (m.visible = (i === 1) === reverse)));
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
