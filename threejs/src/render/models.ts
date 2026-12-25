import { gunzip, unfilter } from './unpack';

// Turns the files in public/models into what the game draws. Knows nothing of the page or of three, so that a helper can do it
// (models.worker.ts) while the page gets on with shaders and the sky. `Assets` makes three's objects of the result.

/** Palette slots shared by the bike and rider shader. Order matters. */
export const SLOTS = [
  'paint1', 'paint2', 'paint3', 'plastic', 'rubber', 'engine', 'alloy', 'frame', 'anodized', 'steel', 'titanium', 'seat', 'plate',
  'jersey', 'jersey2', 'pants', 'pants2', 'boot', 'boot2', 'glove', 'helmet', 'helmet2', 'goggle', 'lens', 'strap', 'peak',
] as const;
export type Slot = (typeof SLOTS)[number];
/** The pieces of the bike that move on their own. Each is one bone of the bike's mesh, in this order. */
export const BIKE_PARTS = ['chassis', 'steer', 'forkLower', 'wheelF', 'swingarm', 'wheelR'] as const;
export type BikePart = (typeof BIKE_PARTS)[number];
/** Layers of textures/surface.webp, in the order blender/surfaces.py paints them. A model's material names its layer after a "|". */
export const LAYERS = ['none', 'paint', 'steel', 'rust', 'wood', 'bark', 'birch', 'straw', 'concrete', 'tin', 'cloth', 'rubber', 'gravel', 'rock', 'shingle', 'rings', 'cactus'];
const layerOf = (material: string) => Math.max(0, LAYERS.indexOf(material.split('|')[1] ?? 'none'));

type Nums = Float32Array<ArrayBuffer> | Uint8Array<ArrayBuffer>;
/** A mesh as plain numbers. */
export interface Shape {
  /** The values of each corner, and how many of them belong to one. */
  at: Record<string, [Nums, number]>;
  idx: Uint16Array<ArrayBuffer> | Uint32Array<ArrayBuffer> | null;
  /** How much of `idx` is the full version, and how much is the light one that follows it (see joinLod). */
  lod?: [number, number];
  /** Lowest corner, then highest. */
  box: number[];
  /** Middle, then reach. */
  ball: number[];
}
export interface Bike {
  shape: Shape;
  rest: Record<BikePart, { position: number[]; quaternion: number[] }>;
}
export interface Rider {
  shape: Shape;
  /** Where each joint is at rest. */
  bones: { name: string; at: number[] }[];
}
export interface Prop {
  /** Everything that uses baked vertex colour. */
  solid: Shape | null;
  /** Printed vinyl with UVs (banners, boards, vans). */
  vinyl: Shape | null;
  /** Clothing that takes the instance colour. */
  shirt: boolean;
  size: number[];
}
export interface Plant {
  leaf: Shape | null;
  solid: Shape | null;
}

interface Prim {
  attributes: Record<string, number>;
  indices: number;
  material: number;
  /** For each axis the lowest value, then the size of a step. */
  extras: { q: { position: number[]; uv: number[] } };
}
interface Node {
  name: string;
  mesh?: number;
  skin?: number;
  children?: number[];
  translation?: number[];
  rotation?: number[];
  scale?: number[];
}
interface Json {
  nodes: Node[];
  scenes: { nodes: number[] }[];
  meshes: { primitives: Prim[] }[];
  materials: { name: string; pbrMetallicRoughness?: { baseColorFactor?: number[]; metallicFactor?: number; roughnessFactor?: number } }[];
  accessors: { bufferView: number; componentType: number; count: number; type: string }[];
  bufferViews: { byteOffset: number }[];
  skins?: { joints: number[] }[];
}
const KINDS = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array } as Record<number, new (b: ArrayBuffer, at: number, n: number) => ArrayLike<number>>;
const WIDE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 } as Record<string, number>;
/** What stands for 1 in a column that holds parts of 1. */
const ONE = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 } as Record<number, number>;

/** One file, ready to read. */
class Kit {
  readonly json: Json;
  private readonly start: number;

  constructor(private readonly glb: Uint8Array<ArrayBuffer>) {
    const n = new DataView(glb.buffer, glb.byteOffset).getUint32(12, true);
    this.json = JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + n)));
    this.start = glb.byteOffset + 28 + n;
  }

  column(i: number) {
    const a = this.json.accessors[i], w = WIDE[a.type];
    return { v: new KINDS[a.componentType](this.glb.buffer, this.start + this.json.bufferViews[a.bufferView].byteOffset, a.count * w), w, n: a.count, one: ONE[a.componentType] };
  }

  /** The models in it, by name, each a list of parts that have a material of their own. */
  get models() {
    const { nodes, meshes, scenes } = this.json;
    return scenes[0].nodes.map((n) => ({ node: nodes[n], prims: nodes[n].mesh === undefined ? [] : meshes[nodes[n].mesh].primitives }));
  }
  name = (p: Prim) => this.json.materials[p.material].name;
}

interface Channel {
  rgb: number[];
  a: number;
  b: number;
  layer?: number;
}
type Mat = Json['materials'][number];
const slotChannel = (m: Mat): Channel => ({ rgb: [1, 1, 1], a: Math.max(0, SLOTS.indexOf(m.name as Slot)), b: 0 });
const propChannel = (m: Mat): Channel => {
  // what a file leaves out is 1
  const { baseColorFactor: c = [1, 1, 1], metallicFactor = 1, roughnessFactor = 1 } = m.pbrMetallicRoughness ?? {};
  // roughness, plus 2 for each kind of part that is coloured per instance (see solidMaterial)
  const own = ['', 'p_shirt', 'p_skin', 'p_pants', 'p_hair'].indexOf(m.name.split('|')[0]);
  return { rgb: own > 1 ? [1, 1, 1] : c, a: m.name.startsWith('p_lamp') ? -1 : Math.max(0, own) * 2 + Math.min(0.98, roughnessFactor), b: metallicFactor, layer: layerOf(m.name) };
};

const indices = (corners: number, n: number) => (corners > 65535 ? new Uint32Array(n) : new Uint16Array(n));
/** The room some corners take up. The same sums as three's own, so nothing comes into view sooner or later, only without its detours. */
export function bounds(p: ArrayLike<number>): Pick<Shape, 'box' | 'ball'> {
  let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity, r = 0;
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i], y = p[i + 1], z = p[i + 2];
    if (x < x0) x0 = x;
    if (y < y0) y0 = y;
    if (z < z0) z0 = z;
    if (x > x1) x1 = x;
    if (y > y1) y1 = y;
    if (z > z1) z1 = z;
  }
  const x = (x0 + x1) * 0.5, y = (y0 + y1) * 0.5, z = (z0 + z1) * 0.5;
  for (let i = 0; i < p.length; i += 3) {
    const a = x - p[i], b = y - p[i + 1], c = z - p[i + 2], d = a * a + b * b + c * c;
    if (d > r) r = d;
  }
  return { box: [x0, y0, z0, x1, y1, z1], ball: [x, y, z, Math.sqrt(r)] };
}
const measured = (s: Omit<Shape, 'box' | 'ball'>): Shape => ({ ...s, ...bounds(s.at.position[0]) });

/** Join the parts of a model into one mesh, with what their materials say written into every corner. */
function merge(kit: Kit, prims: Prim[], channel: (m: Mat) => Channel): Shape {
  const count = (i: number) => kit.json.accessors[i].count;
  let nv = 0, ni = 0;
  for (const p of prims) {
    nv += count(p.attributes.POSITION);
    ni += count(p.indices);
  }
  const chans = prims.map((p) => channel(kit.json.materials[p.material])), skinned = 'JOINTS_0' in prims[0].attributes;
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), col = new Float32Array(nv * 3), aux = new Float32Array(nv * 2);
  const surf = chans[0].layer === undefined ? null : new Float32Array(nv * 2), si = new Uint8Array(skinned ? nv * 4 : 0), sw = new Float32Array(skinned ? nv * 4 : 0), idx = indices(nv, ni);
  /** Whole steps back to metres and texture tiles. */
  const steps = (to: Float32Array, o: number, v: ArrayLike<number>, q: number[]) => {
    const w = q.length / 2;
    for (let i = 0; i < v.length; i++) to[o + i] = q[i % w] + v[i] * q[w + (i % w)];
  };
  const parts = (to: Float32Array, o: number, { v, one }: { v: ArrayLike<number>; one: number }) => {
    for (let i = 0; i < v.length; i++) to[o + i] = v[i] / one;
  };
  let v = 0, k = 0;
  prims.forEach(({ attributes: a, indices: ix, extras: { q } }, j) => {
    const n = count(a.POSITION), { rgb: [r, g, b], a: a0, b: a1, layer } = chans[j], shade = a.COLOR_0 === undefined ? null : kit.column(a.COLOR_0);
    steps(pos, v * 3, kit.column(a.POSITION).v, q.position);
    parts(nor, v * 3, kit.column(a.NORMAL));
    if (a.TEXCOORD_0 !== undefined) steps(uv, v * 2, kit.column(a.TEXCOORD_0).v, q.uv);
    for (let i = 0, o = v; i < n; i++, o++) {
      const ao = shade ? Math.fround(shade.v[i * shade.w] / shade.one) : 1;
      col[o * 3] = r * ao;
      col[o * 3 + 1] = g * ao;
      col[o * 3 + 2] = b * ao;
      aux[o * 2] = a0;
      aux[o * 2 + 1] = a1;
      if (surf) {
        surf[o * 2] = layer!;
        surf[o * 2 + 1] = ao;
      }
    }
    if (skinned) {
      si.set(kit.column(a.JOINTS_0).v, v * 4);
      const { v: w, one } = kit.column(a.WEIGHTS_0);
      // rounding them for the file has left some a hair over or under 1 in all
      for (let i = 0, o = v * 4; i < w.length; i += 4) {
        const sum = w[i] + w[i + 1] + w[i + 2] + w[i + 3];
        for (let c = 0; c < 4; c++) sw[o++] = sum ? Math.round((w[i + c] / sum) * one) / one : c ? 0 : 1;
      }
    }
    const { v: from } = kit.column(ix);
    for (let i = 0; i < from.length; i++) idx[k++] = from[i] + v;
    v += n;
  });
  return measured({ at: { position: [pos, 3], normal: [nor, 3], uv: [uv, 2], color: [col, 3], aAux: [aux, 2], ...(surf && { aSurf: [surf, 2] }), ...(skinned && { skinIndex: [si, 4], skinWeight: [sw, 4] }) }, idx });
}

/** Meshes with the same columns, one after another in one. */
function chain(list: Shape[]): Omit<Shape, 'box' | 'ball'> {
  const at: Shape['at'] = {}, corners = (s: Shape) => s.at.position[0].length / 3, idx = indices(list.reduce((n, s) => n + corners(s), 0), list.reduce((n, s) => n + s.idx!.length, 0));
  for (const [name, [a, w]] of Object.entries(list[0].at)) {
    const n = list.reduce((sum, s) => sum + s.at[name][0].length, 0), out = a instanceof Uint8Array ? new Uint8Array(n) : new Float32Array(n);
    let o = 0;
    for (const s of list) {
      out.set(s.at[name][0], o);
      o += s.at[name][0].length;
    }
    at[name] = [out, w];
  }
  let k = 0, v = 0;
  for (const s of list) {
    for (const i of s.idx!) idx[k++] = i + v;
    v += corners(s);
  }
  return { at, idx };
}

/** Full and light versions in one buffer, so a draw can pick either with a range (shadows always take the light one). */
export const joinLod = (hi: Shape, lo: Shape): Shape => ({ ...measured(chain([hi, lo])), lod: [hi.idx!.length, lo.idx!.length] });

/** Join pieces into one mesh. Every piece keeps its own coordinates and hangs from the bone with its number. */
function joinParts(list: Shape[]): Shape {
  const s = chain(list), n = s.at.position[0].length / 3, si = new Uint8Array(n * 4), sw = new Float32Array(n * 4);
  let v = 0;
  list.forEach((p, i) => {
    for (const end = v + p.at.position[0].length / 3; v < end; v++) {
      si[v * 4] = i;
      sw[v * 4] = 1;
    }
  });
  return measured({ ...s, at: { ...s.at, skinIndex: [si, 4], skinWeight: [sw, 4] } });
}

/** Panels are printed on both sides: make the back read forwards too. That takes corners of their own for every triangle. */
function unmirror({ at, idx }: Shape): Shape {
  const own: Shape['at'] = {};
  for (const [name, [a, w]] of Object.entries(at)) {
    const out = new Float32Array(idx!.length * w);
    for (let i = 0, o = 0; i < idx!.length; i++) for (let c = 0; c < w; c++) out[o++] = a[idx![i] * w + c];
    own[name] = [out, w];
  }
  const uv = own.uv[0];
  for (let o = 0; o < uv.length; o += 6) {
    const x = uv[o], y = uv[o + 1], area = (uv[o + 2] - x) * (uv[o + 5] - y) - (uv[o + 3] - y) * (uv[o + 4] - x);
    if (area > 1e-9) for (let k = 0; k < 6; k += 2) uv[o + k] = 1 - uv[o + k];
  }
  return measured({ at: own, idx: null });
}

function bikeParts(kit: Kit) {
  const out: Record<string, Shape> = {};
  for (const { node, prims } of kit.models) out[node.name] = merge(kit, prims, slotChannel);
  // side graphics were authored mirrored; flip them inside their atlas cell so lettering reads forward
  const uv = out.chassis.at.uv[0], aux = out.chassis.at.aAux[0], plate = SLOTS.indexOf('plate');
  for (let o = 0; o < uv.length; o += 2) if (aux[o] === plate) uv[o] = uv[o] < 0.5 ? 0.5 - uv[o] : 1.5 - uv[o];
  return out;
}
function bike([full, lite]: Kit[]): Bike {
  const a = bikeParts(full), b = bikeParts(lite), rest = {} as Bike['rest'];
  for (const { node } of full.models) rest[node.name as BikePart] = { position: node.translation ?? [0, 0, 0], quaternion: node.rotation ?? [0, 0, 0, 1] };
  return { shape: joinLod(joinParts(BIKE_PARTS.map((n) => a[n])), joinParts(BIKE_PARTS.map((n) => b[n] ?? a[n]))), rest };
}

function rider([full, lite]: Kit[]): Rider {
  const body = ({ json }: Kit) => {
    const n = json.nodes.find((x) => x.skin !== undefined)!;
    return { prims: json.meshes[n.mesh!].primitives, joints: json.skins![n.skin!].joints.map((j) => json.nodes[j]) };
  }, { prims, joints } = body(full), rig = full.json.nodes[full.json.scenes[0].nodes[0]];
  // the joints all hang straight from the rig, which stands at the origin
  if (joints.some((j) => j.children) || rig.translation || rig.rotation || rig.scale) throw new Error('the rider has joints that hang from others');
  return { shape: joinLod(merge(full, prims, slotChannel), merge(lite, body(lite).prims, slotChannel)), bones: joints.map((j) => ({ name: j.name, at: j.translation ?? [0, 0, 0] })) };
}

function props([kit]: Kit[]): Record<string, Prop> {
  const out: Record<string, Prop> = {};
  for (const { node, prims } of kit.models) {
    const [vinyl, solid] = [true, false].map((v) => prims.filter((p) => kit.name(p).startsWith('p_vinyl') === v));
    const s = solid.length ? merge(kit, solid, propChannel) : null, v = vinyl.length ? unmirror(merge(kit, vinyl, propChannel)) : null, all = [s, v].flatMap((x) => (x ? [x.box] : []));
    const size = [0, 1, 2].map((k) => (all.length ? Math.max(...all.map((b) => b[k + 3])) - Math.min(...all.map((b) => b[k])) : 0));
    out[node.name] = { solid: s, vinyl: v, shirt: prims.some((p) => kit.name(p).startsWith('p_shirt')), size };
  }
  for (const n of Object.keys(out)) {
    const low = out[n + '_lod'], p = out[n];
    if (!low) continue;
    if (low.solid && p.solid) p.solid = joinLod(p.solid, low.solid);
    delete out[n + '_lod'];
  }
  return out;
}

function nature([kit]: Kit[]): Record<string, Plant> {
  const out: Record<string, Plant> = {};
  for (const { node, prims } of kit.models) {
    const [leaf, solid] = [true, false].map((l) => prims.filter((p) => (kit.name(p) === 'foliage') === l));
    out[node.name] = { leaf: leaf.length ? merge(kit, leaf, () => ({ rgb: [1, 1, 1], a: 0.8, b: 0 })) : null, solid: solid.length ? merge(kit, solid, propChannel) : null };
  }
  return out;
}

const MAKE = { bike, rider, nature, props };
/** What each job makes, and the files it takes. */
export const JOBS = [
  { make: 'nature', files: ['nature'] },
  { make: 'props', files: ['buildings'] },
  { make: 'props', files: ['machines'] },
  { make: 'bike', files: ['bike', 'bike_lod'] },
  { make: 'rider', files: ['rider', 'rider_lod'] },
  { make: 'props', files: ['people'] },
  { make: 'props', files: ['props'] },
] satisfies { make: keyof typeof MAKE; files: string[] }[] as { make: Make; files: string[] }[];
export type Make = keyof typeof MAKE;
export type Made = { [K in Make]?: ReturnType<(typeof MAKE)[K]> };

export async function unpackModels(make: Make, files: ArrayBuffer[]): Promise<Made> {
  return { [make]: MAKE[make]((await Promise.all(files.map(gunzip))).map((b) => new Kit(unfilter(b)))) };
}

/** Every array in there, for handing over to another thread without a copy. */
export function buffersOf(o: unknown, out: ArrayBuffer[] = []): ArrayBuffer[] {
  if (ArrayBuffer.isView(o)) out.push(o.buffer as ArrayBuffer);
  else if (o && typeof o === 'object') for (const v of Object.values(o)) buffersOf(v, out);
  return out;
}
