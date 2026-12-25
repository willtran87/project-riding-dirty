import * as THREE from 'three';

const make = () => new THREE.MeshDepthMaterial();
/**
 * What shadows are drawn with, one material for each kind of mesh. three uses a single one for all of them, and has to look
 * its shader up again every time a skinned mesh follows an instanced one, which is hundreds of times a frame. Kept for good.
 */
const MATS = { single: make(), many: make(), tinted: make(), skinned: make() };

/** Give a mesh the shadow material of its kind. Not for leaves: those are cut out of a picture and three has to see to them. */
export function shadowKind<T extends THREE.Mesh>(m: T): T {
  const i = m as unknown as THREE.InstancedMesh;
  m.customDepthMaterial = (m as unknown as THREE.SkinnedMesh).isSkinnedMesh ? MATS.skinned : !i.isInstancedMesh ? MATS.single : i.instanceColor ? MATS.tinted : MATS.many;
  return m;
}
