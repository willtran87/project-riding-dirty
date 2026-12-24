import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GLOBALS } from './chunks';
import { layerOf, loadSurfaces } from './surface';
import { fetchModel, restoreScene } from './unpack';

/** Palette slots shared by the bike and rider shader. Order matters. */
export const SLOTS = [
  'paint1', 'paint2', 'paint3', 'plastic', 'rubber', 'engine', 'alloy', 'frame', 'anodized', 'steel', 'titanium', 'seat', 'plate',
  'jersey', 'jersey2', 'pants', 'pants2', 'boot', 'boot2', 'glove', 'helmet', 'helmet2', 'goggle', 'lens', 'strap', 'peak',
] as const;
export type Slot = (typeof SLOTS)[number];

export interface Part {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
}
/** The pieces of the bike that move on their own. Each is one bone of the bike's mesh, in this order. */
export const BIKE_PARTS = ['chassis', 'steer', 'forkLower', 'wheelF', 'swingarm', 'wheelR'] as const;
export interface BikeAsset {
  geo: THREE.BufferGeometry;
  rest: Record<(typeof BIKE_PARTS)[number], Part>;
}
export interface RiderAsset {
  geo: THREE.BufferGeometry;
  bones: { name: string; world: THREE.Matrix4; inverse: THREE.Matrix4 }[];
}
export interface PropAsset {
  /** Everything that uses baked vertex colour. May hold a light version as well (see joinLod). */
  solid: THREE.BufferGeometry | null;
  /** Printed vinyl with UVs (banners, boards, vans). */
  vinyl: THREE.BufferGeometry | null;
  /** Clothing that takes the instance colour. */
  shirt: boolean;
  size: THREE.Vector3;
}

const attr = (g: THREE.BufferGeometry, name: string) => g.getAttribute(name) as THREE.BufferAttribute | undefined;

/** Attribute values as plain numbers, whatever they are stored as. */
function plain(a: THREE.BufferAttribute): ArrayLike<number> {
  if (!a.normalized) return a.array;
  const k = { 1: a.array instanceof Uint8Array ? 255 : 127, 2: a.array instanceof Uint16Array ? 65535 : 32767 }[a.array.BYTES_PER_ELEMENT] ?? 1, out = new Float32Array(a.array.length);
  for (let i = 0; i < out.length; i++) out[i] = a.array[i] / k;
  return out;
}

/** Join a node's per-material primitives into one geometry with float colour + material channels. */
function mergePrims(prims: { geo: THREE.BufferGeometry; mat: THREE.MeshStandardMaterial }[], channel: (m: THREE.MeshStandardMaterial) => { rgb: [number, number, number]; a: number; b: number; layer?: number }) {
  let nv = 0, ni = 0;
  for (const p of prims) {
    nv += attr(p.geo, 'position')!.count;
    ni += p.geo.index ? p.geo.index.count : attr(p.geo, 'position')!.count;
  }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), col = new Float32Array(nv * 3), aux = new Float32Array(nv * 2);
  const surf = channel(prims[0].mat).layer === undefined ? null : new Float32Array(nv * 2);
  const skinned = !!attr(prims[0].geo, 'skinIndex');
  const si = skinned ? new Uint8Array(nv * 4) : null, sw = skinned ? new Float32Array(nv * 4) : null;
  const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  let v = 0, k = 0;
  for (const { geo, mat } of prims) {
    const P = attr(geo, 'position')!, U = attr(geo, 'uv'), C = attr(geo, 'color'), n = P.count;
    const ch = channel(mat);
    pos.set(plain(P), v * 3);
    nor.set(plain(attr(geo, 'normal')!), v * 3);
    if (U) uv.set(plain(U), v * 2);
    const shade = C ? plain(C) : null, cs = C?.itemSize ?? 1, [r, g, b] = ch.rgb;
    for (let i = 0, o = v; i < n; i++, o++) {
      const ao = shade ? shade[i * cs] : 1;
      col[o * 3] = r * ao; col[o * 3 + 1] = g * ao; col[o * 3 + 2] = b * ao;
      aux[o * 2] = ch.a; aux[o * 2 + 1] = ch.b;
      if (surf) { surf[o * 2] = ch.layer!; surf[o * 2 + 1] = ao; }
    }
    if (si && sw) {
      si.set(attr(geo, 'skinIndex')!.array, v * 4);
      sw.set(plain(attr(geo, 'skinWeight')!), v * 4);
    }
    if (geo.index) for (let i = 0; i < geo.index.count; i++) idx[k++] = geo.index.getX(i) + v;
    else for (let i = 0; i < n; i++) idx[k++] = i + v;
    v += n;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aAux', new THREE.BufferAttribute(aux, 2));
  if (surf) g.setAttribute('aSurf', new THREE.BufferAttribute(surf, 2));
  if (si && sw) {
    g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  }
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  g.computeBoundingBox();
  return g;
}

/** Full and light versions in one buffer, so a draw can pick either with a range (shadows always take the light one). */
export function joinLod(hi: THREE.BufferGeometry, lo: THREE.BufferGeometry) {
  const g = new THREE.BufferGeometry(), nh = attr(hi, 'position')!.count, nl = attr(lo, 'position')!.count, a = hi.index!, b = lo.index!;
  for (const n of Object.keys(hi.attributes)) {
    const x = attr(hi, n)!, y = attr(lo, n)!, out = new (x.array.constructor as Float32ArrayConstructor)((nh + nl) * x.itemSize);
    out.set(x.array as Float32Array);
    out.set(y.array as Float32Array, nh * x.itemSize);
    g.setAttribute(n, new THREE.BufferAttribute(out, x.itemSize, x.normalized));
  }
  const idx = nh + nl > 65535 ? new Uint32Array(a.count + b.count) : new Uint16Array(a.count + b.count);
  idx.set(a.array);
  for (let i = 0; i < b.count; i++) idx[a.count + i] = b.getX(i) + nh;
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.userData.lod = [a.count, b.count];
  g.computeBoundingSphere();
  g.computeBoundingBox();
  pickLod(g, 0);
  return g;
}
export const pickLod = (g: THREE.BufferGeometry, l: number) => (l ? g.setDrawRange(g.userData.lod[0], g.userData.lod[1]) : g.setDrawRange(0, g.userData.lod[0]));

/** Join pieces into one mesh. Every piece keeps its own coordinates and hangs from the bone with its number. */
function joinParts(geos: THREE.BufferGeometry[]) {
  const g = mergeGeometries(geos), n = attr(g, 'position')!.count, si = new Uint8Array(n * 4), sw = new Float32Array(n * 4);
  let v = 0;
  geos.forEach((p, i) => {
    for (const end = v + attr(p, 'position')!.count; v < end; v++) {
      si[v * 4] = i;
      sw[v * 4] = 1;
    }
  });
  g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  return g;
}

function collect(root: THREE.Object3D) {
  const prims: { geo: THREE.BufferGeometry; mat: THREE.MeshStandardMaterial }[] = [];
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) prims.push({ geo: m.geometry, mat: m.material as THREE.MeshStandardMaterial });
  });
  return prims;
}

const slotChannel = (m: THREE.MeshStandardMaterial) => ({ rgb: [1, 1, 1] as [number, number, number], a: Math.max(0, SLOTS.indexOf(m.name as Slot)), b: 0 });
const propChannel = (m: THREE.MeshStandardMaterial) => {
  const c = m.color;
  // roughness, plus 2 for each kind of part that is coloured per instance (see solidMaterial)
  const own = ['', 'p_shirt', 'p_skin', 'p_pants', 'p_hair'].indexOf(m.name.split('|')[0]);
  const rgb: [number, number, number] = own > 1 ? [1, 1, 1] : [c.r, c.g, c.b];
  return { rgb, a: m.name.startsWith('p_lamp') ? -1 : Math.max(0, own) * 2 + Math.min(0.98, m.roughness), b: m.metalness, layer: layerOf(m.name) };
};

/** Panels are printed on both sides: make the back read forwards too. */
function unmirror(src: THREE.BufferGeometry) {
  const g = src.index ? src.toNonIndexed() : src, uv = attr(g, 'uv');
  if (!uv) return g;
  for (let i = 0; i < uv.count; i += 3) {
    const x = uv.getX(i), y = uv.getY(i), area = (uv.getX(i + 1) - x) * (uv.getY(i + 2) - y) - (uv.getY(i + 1) - y) * (uv.getX(i + 2) - x);
    if (area > 1e-9) for (let k = i; k < i + 3; k++) uv.setX(k, 1 - uv.getX(k));
  }
  return g;
}

export class Assets {
  bike!: BikeAsset;
  rider!: RiderAsset;
  props: Record<string, PropAsset> = {};
  nature: Record<string, { leaf: THREE.BufferGeometry | null; solid: THREE.BufferGeometry | null }> = {};
  foliage!: THREE.Texture;

  async load(progress: (f: number) => void) {
    const manager = new THREE.LoadingManager();
    const gl = new GLTFLoader(manager);
    const base = import.meta.env.BASE_URL + 'models/';
    const files = ['bike', 'bike_lod', 'rider', 'rider_lod', 'nature', 'props', 'buildings', 'machines', 'people'] as const;
    let done = 0;
    const tick = <T>(v: T) => (progress(++done / (files.length + 2)), v);
    const [bike, bikeLod, rider, riderLod, nature, props, buildings, machines, people, foliage, surfaces] = await Promise.all([
      ...files.map((f) => fetchModel(`${base}${f}.bin`).then((b) => gl.parseAsync(b, '')).then((g) => (restoreScene(g.scene, THREE.BufferAttribute), tick(g)))),
      new THREE.TextureLoader(manager).loadAsync(import.meta.env.BASE_URL + 'textures/foliage.webp').then(tick),
      loadSurfaces(import.meta.env.BASE_URL + 'textures/surface.webp').then(tick),
    ] as [...Promise<any>[], Promise<THREE.Texture>, Promise<THREE.DataArrayTexture>]);
    GLOBALS.uSurf.value = surfaces;
    const full = this.parts(bike.scene), lite = this.parts(bikeLod.scene);
    this.bike = { geo: joinLod(joinParts(BIKE_PARTS.map((n) => full[n].geo)), joinParts(BIKE_PARTS.map((n) => (lite[n] ?? full[n]).geo))), rest: full as BikeAsset['rest'] };
    this.rider = this.skin(rider.scene);
    this.rider.geo = joinLod(this.rider.geo, this.skin(riderLod.scene).geo);
    for (const kit of [props, buildings, machines, people]) for (const o of [...kit.scene.children]) this.prop(o);
    for (const n of Object.keys(this.props)) {
      const low = this.props[n + '_lod'];
      if (!low) continue;
      const p = this.props[n];
      if (low.solid && p.solid) p.solid = joinLod(p.solid, low.solid);
      delete this.props[n + '_lod'];
    }
    for (const o of [...nature.scene.children]) {
      const prims = collect(o);
      const leaf = prims.filter((p) => p.mat.name === 'foliage'), solid = prims.filter((p) => p.mat.name !== 'foliage');
      this.nature[o.name] = { leaf: leaf.length ? mergePrims(leaf, () => ({ rgb: [1, 1, 1], a: 0.8, b: 0 })) : null, solid: solid.length ? mergePrims(solid, propChannel) : null };
    }
    foliage.colorSpace = THREE.SRGBColorSpace;
    foliage.flipY = false;
    foliage.anisotropy = 4;
    foliage.generateMipmaps = true;
    this.foliage = foliage;
  }

  private parts(scene: THREE.Object3D) {
    const out: Record<string, Part & { geo: THREE.BufferGeometry }> = {};
    scene.updateMatrixWorld(true);
    const plate = SLOTS.indexOf('plate');
    for (const o of scene.children) out[o.name] = { geo: mergePrims(collect(o), slotChannel), position: o.position.clone(), quaternion: o.quaternion.clone() };
    // side graphics were authored mirrored; flip them inside their atlas cell so lettering reads forward
    const uv = attr(out.chassis.geo, 'uv')!, aux = attr(out.chassis.geo, 'aAux')!;
    for (let i = 0; i < uv.count; i++) if (aux.getX(i) === plate) uv.setX(i, uv.getX(i) < 0.5 ? 0.5 - uv.getX(i) : 1.5 - uv.getX(i));
    return out;
  }

  private skin(scene: THREE.Object3D): RiderAsset {
    scene.updateMatrixWorld(true);
    let skel: THREE.Skeleton | null = null;
    scene.traverse((o) => {
      const s = o as THREE.SkinnedMesh;
      if (s.isSkinnedMesh && !skel) skel = s.skeleton;
    });
    const sk = skel as unknown as THREE.Skeleton;
    return {
      geo: mergePrims(collect(scene), slotChannel),
      bones: sk.bones.map((b, i) => ({ name: b.name, world: b.matrixWorld.clone(), inverse: sk.boneInverses[i].clone() })),
    };
  }

  private prop(o: THREE.Object3D) {
    const prims = collect(o);
    const vinyl = prims.filter((p) => p.mat.name.startsWith('p_vinyl')), solid = prims.filter((p) => !p.mat.name.startsWith('p_vinyl'));
    const s = solid.length ? mergePrims(solid, propChannel) : null, v = vinyl.length ? unmirror(mergePrims(vinyl, propChannel)) : null, box = new THREE.Box3();
    for (const g of [s, v]) if (g) box.union(g.boundingBox ?? (g.computeBoundingBox(), g.boundingBox!));
    this.props[o.name] = { solid: s, vinyl: v, shirt: prims.some((p) => p.mat.name.startsWith('p_shirt')), size: box.getSize(new THREE.Vector3()) };
  }
}
