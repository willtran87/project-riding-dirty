import type * as THREE from 'three';

/** Undo the column filter of tools/pack_models.mjs: byte planes of zig-zag differences back to plain vertex data. */
export function unfilter(glb: Uint8Array): Uint8Array {
  const dv = new DataView(glb.buffer, glb.byteOffset, glb.byteLength), n = dv.getUint32(12, true), start = 28 + n;
  const json = JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + n))) as { bufferViews: { byteOffset: number; byteLength: number; extras?: { f?: [number, number] } }[] };
  const out = glb.slice();
  for (const v of json.bufferViews) {
    if (!v.extras?.f) continue;
    const [w, size] = v.extras.f, count = v.byteLength / (w * size), a = start + v.byteOffset, stride = w * size;
    for (let c = 0; c < w; c++) {
      const src = a + c * size * count;
      for (let k = 0, o = a + c * size, last = 0; k < count; k++, o += stride) {
        let z = 0;
        for (let p = 0; p < size; p++) z |= glb[src + p * count + k] << (8 * p);
        last = (last + ((z >>> 1) ^ -(z & 1))) | 0;
        for (let p = 0; p < size; p++) out[o + p] = last >>> (8 * p);
      }
    }
  }
  return out;
}

export async function fetchModel(url: string): Promise<ArrayBuffer> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  let b = new Uint8Array(await r.arrayBuffer());
  // some servers unzip on the way
  if (b[0] === 0x1f && b[1] === 0x8b) b = new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  return unfilter(b).buffer as ArrayBuffer;
}

/** Whole steps back to metres and texture tiles, given [low..., step...] for each axis. */
export function restore(src: ArrayLike<number>, q: number[]): Float32Array {
  const w = q.length / 2, out = new Float32Array(src.length);
  for (let i = 0; i < out.length; i++) out[i] = q[i % w] + src[i] * q[w + (i % w)];
  return out;
}

export function restoreScene(root: THREE.Object3D, Attr: typeof THREE.BufferAttribute) {
  root.traverse((o) => {
    const g = (o as THREE.Mesh).geometry as THREE.BufferGeometry | undefined, q = g?.userData.q as Record<string, number[]> | undefined;
    if (!g || !q) return;
    for (const [n, k] of Object.entries(q)) g.setAttribute(n, new Attr(restore((g.getAttribute(n) as THREE.BufferAttribute).array, k), k.length / 2));
    delete g.userData.q;
    g.boundingBox = g.boundingSphere = null;
  });
}
