/** Undo the column filter of tools/pack_models.mjs: byte planes of zig-zag differences back to plain vertex data. */
export function unfilter(glb: Uint8Array): Uint8Array<ArrayBuffer> {
  const dv = new DataView(glb.buffer, glb.byteOffset, glb.byteLength), n = dv.getUint32(12, true), start = 28 + n;
  const json = JSON.parse(new TextDecoder().decode(glb.subarray(20, 20 + n))) as { bufferViews: { byteOffset: number; byteLength: number; extras?: { f?: [number, number] } }[] };
  const out = glb.slice();
  for (const v of json.bufferViews) {
    if (!v.extras?.f) continue;
    const [w, size] = v.extras.f, n = v.byteLength / size, count = n / w, a = start + v.byteOffset;
    // the packer lines every column up, so numbers can be written whole
    const to = size === 1 ? out.subarray(a, a + n) : size === 2 ? new Uint16Array(out.buffer, a, n) : new Uint32Array(out.buffer, a, n);
    for (let c = 0; c < w; c++) {
      // one byte plane after another
      let b0 = a + c * size * count, last = 0;
      const b1 = b0 + count, b2 = b1 + count, b3 = b2 + count, end = b1;
      if (size === 1) for (let o = c; b0 < end; o += w) {
        const z = glb[b0++];
        to[o] = last = last + ((z >>> 1) ^ -(z & 1));
      }
      else if (size === 2) for (let o = c, k = 0; k < count; k++, o += w) {
        const z = glb[b0 + k] | (glb[b1 + k] << 8);
        to[o] = last = last + ((z >>> 1) ^ -(z & 1));
      }
      else for (let o = c, k = 0; k < count; k++, o += w) {
        const z = glb[b0 + k] | (glb[b1 + k] << 8) | (glb[b2 + k] << 16) | (glb[b3 + k] << 24);
        to[o] = last = (last + ((z >>> 1) ^ -(z & 1))) | 0;
      }
    }
  }
  return out;
}

/** Some servers unzip on the way, so look before doing it. */
export async function gunzip(file: ArrayBuffer): Promise<Uint8Array> {
  const b = new Uint8Array(file);
  return b[0] === 0x1f && b[1] === 0x8b ? new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : b;
}
