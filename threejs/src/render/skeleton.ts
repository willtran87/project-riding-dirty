import * as THREE from 'three';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const t1 = V(), t2 = V(), t3 = V(), m1 = new THREE.Matrix4(), m2 = new THREE.Matrix4();

/** Rotation taking the rest basis (dir, pole) to a new one. */
export function aim(out: THREE.Quaternion, r0: THREE.Vector3, p0: THREE.Vector3, r: THREE.Vector3, p: THREE.Vector3) {
  const basis = (m: THREE.Matrix4, d: THREE.Vector3, w: THREE.Vector3) => {
    t1.copy(d).normalize();
    t2.copy(w).addScaledVector(t1, -w.dot(t1)).normalize();
    t3.crossVectors(t1, t2);
    return m.makeBasis(t1, t2, t3);
  };
  basis(m1, r0, p0).transpose();
  basis(m2, r, p).multiply(m1);
  return out.setFromRotationMatrix(m2);
}

export interface Limb {
  root: THREE.Vector3;
  a: number;
  b: number;
  dir0: THREE.Vector3;
  pole0: THREE.Vector3;
}
export const REST = {
  hips: V(0, 0.95, 0), spine: V(0, 1.08, 0), chest: V(0, 1.26, 0), head: V(0, 1.5, 0),
  shoulder: V(0.19, 1.42, 0), hip: V(0.1, 0.92, 0),
};
export const ARM: Limb[] = [1, -1].map((s) => ({ root: V(0.19 * s, 1.42, 0), a: 0.27, b: 0.25, dir0: V(s, 0, 0), pole0: V(0, 0, 1) }));
export const LEG: Limb[] = [1, -1].map((s) => ({ root: V(0.1 * s, 0.92, 0), a: 0.42, b: 0.4, dir0: V(0, -1, 0), pole0: V(0, 0, -1) }));
export const BONE = ['hips', 'spine', 'chest', 'head', 'upperArmR', 'foreArmR', 'handR', 'upperArmL', 'foreArmL', 'handL', 'thighR', 'shinR', 'footR', 'thighL', 'shinL', 'footL'] as const;
export type BoneName = (typeof BONE)[number];
