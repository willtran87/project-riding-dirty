import * as THREE from 'three';
import type { Scenery, Inst } from '../world/scenery';
import { pickLod, type Assets } from './assets';
import { instMatrix, solidMaterial } from './flora';
import { gateTexture, signTexture } from './signs';

const SHIRTS = [0xe4322b, 0xf6f4ec, 0x1f5fd6, 0xffc61a, 0x2c3138, 0x35b8a4, 0xd97a2b, 0x6b7f8f, 0x8c3f6e, 0x4d7a44, 0xdad3c0, 0x27435f];
const DRUMS = [0x2f5f8f, 0xb5402c, 0x3c6b4b, 0xc99a2e, 0x8a8d90, 0x3a4048];
/** Chunk size in metres: small where the model has a light version, so the switch happens close to each object. */
const CHUNK = 190, CHUNK_LOD = 110, CHUNK_FANS = 56;

/** Instanced trackside objects, split into chunks so off-screen ones are culled. */
export class Props {
  readonly group = new THREE.Group();
  readonly lamp = { value: 0 };
  private readonly solid: THREE.MeshStandardMaterial;
  private readonly crowd: THREE.MeshStandardMaterial;
  private readonly vinyl = new Map<THREE.Texture, THREE.MeshStandardMaterial>();
  private readonly gateMats: THREE.Material[] = [];
  readonly gateBars: THREE.Group[] = [];
  private readonly lods: { mesh: THREE.InstancedMesh; at: number; far: number }[] = [];
  private gateT = 0;
  /** Corner signs for riders going round forwards, and backwards. */
  private readonly ways: [THREE.Object3D[], THREE.Object3D[]] = [[], []];

  constructor(private readonly assets: Assets, private readonly scenery: Scenery, crowdDetail: number, lodScale = 1, shadowMin = 0) {
    this.solid = solidMaterial({ lamp: this.lamp });
    this.crowd = solidMaterial({ crowd: true });
    const groups = new Map<string, Inst[]>();
    const push = (i: Inst, v: number) => {
      const size = i.k.startsWith('fan_') ? CHUNK_FANS : assets.props[i.k].solid?.userData.lod ? CHUNK_LOD : CHUNK;
      const k = `${i.k}|${v}|${Math.floor(i.x / size)}|${Math.floor(i.z / size)}`;
      (groups.get(k) ?? groups.set(k, []).get(k)!).push(i);
    };
    for (const p of scenery.props) push(p, assets.props[p.k].vinyl ? p.v : 0);
    scenery.fans.forEach((p, n) => n % 10 < crowdDetail * 10 && push(p, 0));
    const M = new THREE.Matrix4(), C = new THREE.Color();
    for (const [key, list] of groups) {
      const [k, v] = key.split('|');
      const a = assets.props[k], fan = k.startsWith('fan_'), dye = fan ? SHIRTS : DRUMS, big = Math.max(a.size.x, a.size.z) * a.size.y >= shadowMin;
      const make = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
        const m = new THREE.InstancedMesh(geo, mat, list.length);
        list.forEach((i, n) => {
          m.setMatrixAt(n, instMatrix(i, M));
          if (mat === this.solid || fan) m.setColorAt(n, C.set(dye[(fan ? i.v : Math.floor(Math.abs(i.x * 3 + i.z * 7))) % dye.length]));
        });
        // a banner's printed sheet already throws its shadow, the thin frame adds nothing
        m.castShadow = big && k !== 'stake' && k !== 'gate_base' && !(k === 'banner' && mat === this.solid);
        m.receiveShadow = true;
        m.computeBoundingSphere();
        m.name = k;
        if (k === 'arrow') (Number(v) < 2 ? this.ways[0] : this.ways[1]).push(m);
        this.group.add(m);
        return m;
      };
      if (a.solid) {
        const mesh = make(a.solid, fan ? this.crowd : this.solid);
        if (a.solid.userData.lod) {
          const g = a.solid, l = { mesh, at: (17 + 5 * g.boundingSphere!.radius) * lodScale, far: 0 };
          this.lods.push(l);
          // both versions share one buffer: pick the range just before each draw, and always the light one for shadows
          mesh.onBeforeRender = () => pickLod(g, l.far);
          mesh.onBeforeShadow = () => pickLod(g, 1);
        }
      }
      if (a.vinyl) make(a.vinyl, this.vinylMat(signTexture(k, Number(v), scenery.course.def)));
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
    const yaw = c.yawAt(c.startS);
    for (let i = 0; i < n; i++) {
      const d = -c.hw + 0.2 + w * (i + 0.5), p = c.pointAt(c.startS + 0.35, d, { x: 0, z: 0 });
      const g = new THREE.Group();
      g.position.set(p.x, this.scenery.terrain.height(p.x, p.z) + 0.05, p.z);
      g.rotation.set(0, yaw, 0, 'YXZ');
      g.scale.set(w / 0.98, 1.15, 1.15);
      const tex = gateTexture(i + 1), mat = solidMaterial({ map: tex });
      this.gateMats.push(mat);
      for (const [geo, m] of [[a.solid, this.solid], [a.vinyl, mat]] as const) {
        if (!geo) continue;
        const mesh = new THREE.Mesh(geo, m);
        mesh.castShadow = casts;
        mesh.receiveShadow = true;
        g.add(mesh);
      }
      this.gateBars.push(g);
      this.group.add(g);
    }
    this.setGate(0);
    this.setWay(false);
  }

  setWay(reverse: boolean) {
    this.ways.forEach((l, i) => l.forEach((m) => (m.visible = (i === 1) === reverse)));
  }

  /** 0 up, 1 dropped flat. */
  setGate(t: number) {
    this.gateT = t;
    for (const g of this.gateBars) {
      g.rotation.x = -t * 1.5;
      g.visible = t < 0.995;
    }
  }
  get gate() {
    return this.gateT;
  }

  dispose() {
    for (const o of this.group.children) if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose();
    for (const m of [this.solid, this.crowd, ...this.vinyl.values(), ...this.gateMats]) m.dispose();
  }
}
