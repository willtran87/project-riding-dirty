// Shrink the models Blender exported (blender/out/*.glb) into the files the game downloads (public/models/*.bin):
//   node tools/pack_models.mjs [name ...]
// Positions and texture coordinates become 16-bit steps across each part, shading one byte, normals one or two bytes.
// Triangles are put in an order that is quick to draw where that saves work (src/render/reorder.ts), the shapes stay as they were.
// Every column is then stored as differences, split into byte planes, and the whole file is gzipped.
// src/render/unpack.ts and models.ts undo all of it.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { reorder, vertexCost } from '../src/render/reorder.ts';

const FROM = process.env.MODELS ?? 'blender/out', TO = 'public/models';
const SIZE = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 }, WIDE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
const READ = { 5120: 'getInt8', 5121: 'getUint8', 5122: 'getInt16', 5123: 'getUint16', 5125: 'getUint32', 5126: 'getFloat32' };
// a glossy bike shows steps in a coarse normal, scenery does not
const FINE = /^(bike|rider)/;
/** Models no course uses yet. */
const UNUSED = ['bridge'];

function parse(file) {
  const b = readFileSync(file), n = b.readUInt32LE(12);
  return { json: JSON.parse(b.toString('utf8', 20, 20 + n)), bin: b.subarray(28 + n) };
}

function column(g, i) {
  const a = g.json.accessors[i], v = g.json.bufferViews[a.bufferView], w = WIDE[a.type], s = SIZE[a.componentType];
  const dv = new DataView(g.bin.buffer, g.bin.byteOffset + (v.byteOffset ?? 0) + (a.byteOffset ?? 0)), stride = v.byteStride ?? w * s, out = new Float64Array(a.count * w);
  for (let k = 0; k < a.count; k++) for (let c = 0; c < w; c++) out[k * w + c] = dv[READ[a.componentType]](k * stride + c * s, true);
  if (a.normalized) for (let k = 0; k < out.length; k++) out[k] /= 2 ** (8 * s - (a.componentType % 2 ? 0 : 1)) - 1;
  return { a, w, out };
}

/** Differences between neighbours, one byte plane after another: what gzip likes best. */
function filter(vals, w, size) {
  const n = vals.length / w, out = Buffer.alloc(vals.length * size), sh = 32 - 8 * size;
  let o = 0;
  for (let c = 0; c < w; c++) {
    const d = new Uint32Array(n);
    for (let k = 0, last = 0; k < n; k++) {
      // wrap to the width of the column, then zig-zag so small steps either way keep their high bytes at zero
      const x = ((vals[k * w + c] - last) << sh) >> sh;
      d[k] = ((x << 1) ^ (x >> 31)) >>> 0;
      last = vals[k * w + c];
    }
    for (let p = 0; p < size; p++) for (let k = 0; k < n; k++) out[o++] = (d[k] >>> (8 * p)) & 255;
  }
  return out;
}

function pack(name) {
  const g = parse(`${FROM}/${name}.glb`), { json } = g, chunks = [], views = [], accessors = [];
  let at = 0;
  const put = (vals, w, size, acc) => {
    const data = filter(vals, w, size);
    views.push({ buffer: 0, byteOffset: at, byteLength: data.length, extras: { f: [w, size] } });
    chunks.push(data, Buffer.alloc((4 - (data.length % 4)) % 4));
    at += data.length + ((4 - (data.length % 4)) % 4);
    accessors.push({ bufferView: views.length - 1, count: vals.length / w, ...acc });
    return accessors.length - 1;
  };
  const steps = (c) => {
    // whole range of each axis in 65535 steps
    const lo = [], k = [];
    for (let i = 0; i < c.w; i++) {
      let a = Infinity, b = -Infinity;
      for (let j = i; j < c.out.length; j += c.w) { a = Math.min(a, c.out[j]); b = Math.max(b, c.out[j]); }
      lo.push(a);
      k.push((b - a) / 65535 || 1);
    }
    return { vals: Int32Array.from(c.out, (x, j) => Math.round((x - lo[j % c.w]) / k[j % c.w])), q: [...lo, ...k] };
  };
  for (const [i, o] of json.nodes.entries()) {
    if (!UNUSED.includes(o.name)) continue;
    for (const s of json.scenes) s.nodes = s.nodes.filter((k) => k !== i);
    json.meshes[o.mesh].primitives = [];
  }
  const done = new Map();
  for (const m of json.meshes ?? [])
    for (const p of m.primitives) {
      const A = {}, q = {};
      for (const [n, i] of Object.entries(p.attributes)) {
        const c = column(g, i);
        if (n === 'POSITION' || n.startsWith('TEXCOORD')) {
          const s = steps(c);
          q[n === 'POSITION' ? 'position' : 'uv'] = s.q;
          A[n] = put(s.vals, c.w, 2, { componentType: 5123, type: c.a.type, ...(n === 'POSITION' ? { min: [0, 0, 0], max: [65535, 65535, 65535] } : {}) });
        } else if (n === 'NORMAL') {
          const fine = FINE.test(name), top = fine ? 32767 : 127;
          A[n] = put(Int32Array.from(c.out, (x) => Math.round(Math.max(-1, Math.min(1, x)) * top)), 3, fine ? 2 : 1, { componentType: fine ? 5122 : 5120, normalized: true, type: 'VEC3' });
        } else if (n === 'COLOR_0') {
          A[n] = put(Int32Array.from({ length: c.a.count }, (_, k) => Math.round(Math.max(0, Math.min(1, c.out[k * c.w])) * 255)), 1, 1, { componentType: 5121, normalized: true, type: 'SCALAR' });
        } else if (n === 'WEIGHTS_0') {
          A[n] = put(Int32Array.from(c.out, (x) => Math.round(x * 65535)), 4, 2, { componentType: 5123, normalized: true, type: 'VEC4' });
        } else if (n === 'JOINTS_0') A[n] = put(Int32Array.from(c.out), 4, 1, { componentType: 5121, type: 'VEC4' });
      }
      p.attributes = A;
      p.extras = { q };
      if (p.indices !== undefined) {
        const c = column(g, p.indices), big = c.out.reduce((x, y) => Math.max(x, y), 0) > 65535;
        const i = p.indices, n = accessors[A.POSITION].count, better = reorder(c.out, n);
        // a new order makes the file a little bigger, so it has to be worth it
        const order = vertexCost(better, n) < vertexCost(c.out, n) * 0.88 ? better : c.out;
        if (!done.has(i)) done.set(i, put(Int32Array.from(order), 1, big ? 4 : 2, { componentType: big ? 5125 : 5123, type: 'SCALAR' }));
        p.indices = done.get(i);
      }
    }
  for (const s of json.skins ?? [])
    if (s.inverseBindMatrices !== undefined) {
      const c = column(g, s.inverseBindMatrices), raw = new Int32Array(Float32Array.from(c.out).buffer);
      s.inverseBindMatrices = put(raw, 16, 4, { componentType: 5126, type: 'MAT4' });
    }
  Object.assign(json, { accessors, bufferViews: views, buffers: [{ byteLength: at }] });
  let head = Buffer.from(JSON.stringify(json));
  head = Buffer.concat([head, Buffer.alloc((4 - (head.length % 4)) % 4, 32)]);
  const h = Buffer.alloc(20), t = Buffer.alloc(8);
  h.writeUInt32LE(0x46546c67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + head.length + at, 8); h.writeUInt32LE(head.length, 12); h.writeUInt32LE(0x4e4f534a, 16);
  t.writeUInt32LE(at, 0); t.writeUInt32LE(0x004e4942, 4);
  const out = gzipSync(Buffer.concat([h, head, t, ...chunks]), { level: 9, memLevel: 7 });
  writeFileSync(`${TO}/${name}.bin`, out);
  return out.length;
}

mkdirSync(TO, { recursive: true });
const all = readdirSync(FROM).filter((f) => f.endsWith('.glb')).map((f) => f.slice(0, -4)), want = process.argv.slice(2);
let total = 0;
for (const n of want.length ? want : all) {
  const was = readFileSync(`${FROM}/${n}.glb`).length, now = pack(n);
  total += now;
  console.log(`PACKED ${n} ${Math.round(was / 1024)} -> ${Math.round(now / 1024)} KB`);
}
console.log(`PACKED total ${Math.round(total / 1024)} KB`);
