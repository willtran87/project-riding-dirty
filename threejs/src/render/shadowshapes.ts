import * as THREE from 'three';
import { bounds } from './models';

/** A model as its shadow sees it: corners that differ only in colour, shading or texture are one. */
export interface Shape {
  pos: Float32Array;
  idx: Uint32Array;
}
const known = new WeakMap<THREE.BufferGeometry, Shape>();

/** The outline of a model, from its light version if it has one. */
export function shapeOf(geo: THREE.BufferGeometry): Shape {
  const was = known.get(geo);
  if (was) return was;
  const ix = geo.index, at = geo.getAttribute('position').array as Float32Array, [from, n] = (geo.userData.lod as [number, number] | undefined) ?? [0, (ix ?? geo.getAttribute('position')).count];
  // corners are the same when every bit of them is, and a table finds the ones that are
  const bits = new Int32Array(at.buffer, at.byteOffset, at.length), size = 2 ** Math.ceil(Math.log2(n * 2 + 2)), table = new Int32Array(size).fill(-1), own: number[] = [], idx = new Uint32Array(n);
  for (let k = 0; k < n; k++) {
    const v = (ix ? ix.getX(from + k) : from + k) * 3, x = bits[v], y = bits[v + 1], z = bits[v + 2];
    let h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791);
    h = Math.imul(h ^ (h >>> 16), 73244475);
    for (h = (h ^ (h >>> 16)) & (size - 1); ; h = (h + 1) & (size - 1)) {
      const o = table[h];
      if (o >= 0 && (bits[own[o]] !== x || bits[own[o] + 1] !== y || bits[own[o] + 2] !== z)) continue;
      idx[k] = o < 0 ? (table[h] = own.push(v) - 1) : o;
      break;
    }
  }
  const pos = new Float32Array(own.length * 3);
  own.forEach((v, i) => pos.set(at.subarray(v, v + 3), i * 3));
  const s = { pos, idx };
  known.set(geo, s);
  return s;
}

/** Models to throw shadows, `mats` holding a matrix for each place one stands. `both` is for sheets, which are solid from either side. */
export interface Caster {
  shape: Shape;
  mats: Float32Array;
  both: boolean;
}

/** Everything that throws a shadow in one part of the course, in place and in one piece. */
export function shadowOf(list: Caster[]): THREE.BufferGeometry {
  let nv = 0, ni = 0;
  for (const { shape: s, mats, both } of list) {
    nv += (s.pos.length * mats.length) / 16;
    ni += (s.idx.length * (both ? 2 : 1) * mats.length) / 16;
  }
  const pos = new Float32Array(nv), idx = nv / 3 > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  let v = 0, k = 0;
  for (const { shape: { pos: p, idx: ix }, mats: m, both } of list)
    for (let o = 0; o < m.length; o += 16) {
      const base = v / 3, a = m[o], b = m[o + 1], c = m[o + 2], d = m[o + 4], e = m[o + 5], f = m[o + 6], g = m[o + 8], h = m[o + 9], j = m[o + 10], X = m[o + 12], Y = m[o + 13], Z = m[o + 14];
      for (let i = 0; i < p.length; i += 3, v += 3) {
        const x = p[i], y = p[i + 1], z = p[i + 2];
        pos[v] = a * x + d * y + g * z + X;
        pos[v + 1] = b * x + e * y + h * z + Y;
        pos[v + 2] = c * x + f * y + j * z + Z;
      }
      for (let i = 0; i < ix.length; i++) idx[k++] = base + ix[i];
      if (both) for (let i = ix.length - 1; i >= 0; i--) idx[k++] = base + ix[i];
    }
  const g = new THREE.BufferGeometry(), [x, y, z, r] = bounds(pos).ball;
  const at = new THREE.BufferAttribute(pos, 3);
  g.setAttribute('position', at);
  // never looked at, but three picks another shader for a mesh without any
  g.setAttribute('normal', at);
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(x, y, z), r);
  return g;
}
