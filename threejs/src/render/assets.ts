import * as THREE from 'three';
import { GLOBALS } from './chunks';
import { JOBS, unpackModels, type BikePart, type Made, type Make, type Shape } from './models';
import type { Ask, Reply } from './models.worker';
import { loadSurfaces } from './surface';

export interface Part {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
}
export interface BikeAsset {
  geo: THREE.BufferGeometry;
  rest: Record<BikePart, Part>;
}
export interface RiderAsset {
  geo: THREE.BufferGeometry;
  /** Where each joint is at rest. */
  bones: { name: string; at: THREE.Vector3 }[];
}
export interface PropAsset {
  /** Everything that uses baked vertex colour. May hold a light version as well (see pickLod). */
  solid: THREE.BufferGeometry | null;
  /** Printed vinyl with UVs (banners, boards, vans). */
  vinyl: THREE.BufferGeometry | null;
  /** Clothing that takes the instance colour. */
  shirt: boolean;
  size: THREE.Vector3;
}

/** Draw the full version of a model that has two, or the light one that follows it. */
export const pickLod = (g: THREE.BufferGeometry, l: number) => (l ? g.setDrawRange(g.userData.lod[0], g.userData.lod[1]) : g.setDrawRange(0, g.userData.lod[0]));

/** What was unpacked, as three wants it. */
export function geometry(s: Shape) {
  const g = new THREE.BufferGeometry(), [x, y, z, r] = s.ball;
  for (const [n, [a, w]] of Object.entries(s.at)) g.setAttribute(n, new THREE.BufferAttribute(a, w));
  if (s.idx) g.setIndex(new THREE.BufferAttribute(s.idx, 1));
  g.boundingBox = new THREE.Box3(new THREE.Vector3().fromArray(s.box), new THREE.Vector3().fromArray(s.box, 3));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(x, y, z), r);
  if (s.lod) {
    g.userData.lod = s.lod;
    pickLod(g, 0);
  }
  return g;
}
const maybe = (s: Shape | null) => s && geometry(s);

/** Has a helper unpack models, or does it here when there is none. */
export class Unpacker {
  private helper: Worker | null = null;
  private readonly waiting = new Map<number, { ok: (m: Made) => void; fail: (e: Error) => void }>();
  private last = 0;

  constructor() {
    try {
      this.helper = new Worker(new URL('./models.worker.ts', import.meta.url), { type: 'module' });
      this.helper.onmessage = ({ data: r }: MessageEvent<Reply>) => {
        const w = this.waiting.get(r.id);
        this.waiting.delete(r.id);
        if ('error' in r) w?.fail(new Error(r.error));
        else w?.ok(r.made);
      };
      this.helper.onerror = (e) => {
        this.dispose();
        // whatever was still waiting is done in the page
        for (const w of this.waiting.values()) w.fail(new Error(e.message || 'the helper stopped'));
        this.waiting.clear();
      };
    } catch {
      // unpack them in the page
    }
  }

  async unpack(make: Make, files: ArrayBuffer[]): Promise<Made> {
    const { helper } = this;
    if (helper)
      try {
        return await new Promise<Made>((ok, fail) => {
          this.waiting.set(++this.last, { ok, fail });
          // the files are small while they are packed, and the page keeps its copy in case the helper breaks
          helper.postMessage({ id: this.last, make, files } satisfies Ask);
        });
      } catch (e) {
        console.warn('Unpacking models in the page:', e);
      }
    return unpackModels(make, files);
  }

  dispose() {
    this.helper?.terminate();
    this.helper = null;
  }
}

async function fetchModel(name: string): Promise<ArrayBuffer> {
  const url = `${import.meta.env.BASE_URL}models/${name}.bin`, r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.arrayBuffer();
}

export class Assets {
  bike!: BikeAsset;
  rider!: RiderAsset;
  props: Record<string, PropAsset> = {};
  nature: Record<string, { leaf: THREE.BufferGeometry | null; solid: THREE.BufferGeometry | null }> = {};
  foliage!: THREE.Texture;

  async load(progress: (f: number) => void) {
    const helper = new Unpacker();
    let done = 0;
    const tick = <T>(v: T) => (progress(++done / (JOBS.length + 2)), v);
    const [foliage, surfaces] = await Promise.all([
      new THREE.TextureLoader().loadAsync(import.meta.env.BASE_URL + 'textures/foliage.webp').then(tick),
      loadSurfaces(import.meta.env.BASE_URL + 'textures/surface.webp').then(tick),
      // the page downloads them, as it was told to before this code had arrived (see index.html)
      ...JOBS.map(async ({ make, files }) => tick(this.add(await helper.unpack(make, await Promise.all(files.map(fetchModel)))))),
    ]);
    helper.dispose();
    GLOBALS.uSurf.value = surfaces;
    foliage.colorSpace = THREE.SRGBColorSpace;
    foliage.flipY = false;
    foliage.anisotropy = 4;
    foliage.generateMipmaps = true;
    this.foliage = foliage;
  }

  private add({ bike, rider, nature, props }: Made) {
    if (bike) this.bike = { geo: geometry(bike.shape), rest: Object.fromEntries(Object.entries(bike.rest).map(([n, p]) => [n, { position: new THREE.Vector3().fromArray(p.position), quaternion: new THREE.Quaternion().fromArray(p.quaternion) }])) as BikeAsset['rest'] };
    if (rider) this.rider = { geo: geometry(rider.shape), bones: rider.bones.map((b) => ({ name: b.name, at: new THREE.Vector3().fromArray(b.at) })) };
    for (const [n, p] of Object.entries(nature ?? {})) this.nature[n] = { leaf: maybe(p.leaf), solid: maybe(p.solid) };
    for (const [n, p] of Object.entries(props ?? {})) this.props[n] = { solid: maybe(p.solid), vinyl: maybe(p.vinyl), shirt: p.shirt, size: new THREE.Vector3().fromArray(p.size) };
  }
}
