import * as THREE from 'three';
import { bikeMaterial } from './bikeview';
import { foliageMaterial, solidMaterial } from './flora';
import { groundMaterial } from './ground';
import type { GroundTex } from './groundtex';
import type { Livery } from './livery';
import { STUB } from './precompile';
import { waterMaterial } from './water';

const blank = new THREE.Texture(), tex = { height: blank, nrmA: blank, nrmB: blank } as GroundTex;
const model = STUB.clone();
for (const [n, size] of [['color', 3], ['uv', 2], ['skinIndex', 4], ['skinWeight', 4], ['aAux', 2], ['aSurf', 2]] as const) model.setAttribute(n, new THREE.BufferAttribute(new Float32Array(size * 3), size));

/**
 * One empty mesh for every kind of material and mesh the game draws, so all the shaders can compile while the models
 * are still downloading. One that is missing here still works: it just compiles when it is first needed.
 */
export function standIns(a2c: boolean) {
  const g = new THREE.Group();
  const add = (m: THREE.Mesh, shadow = true) => {
    m.castShadow = shadow;
    g.add(m);
  };
  const many = (m: THREE.Material, tint = false) => {
    const i = new THREE.InstancedMesh(model, m, 1);
    if (tint) i.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(3), 3);
    add(i);
  };
  add(new THREE.Mesh(STUB, groundMaterial({ uH: { value: blank }, uNA: { value: blank }, uNB: { value: blank } })), false);
  add(new THREE.Mesh(STUB, waterMaterial(tex)), false);
  many(foliageMaterial(blank, 0.011, a2c, 0));
  many(foliageMaterial(blank, 0.16, a2c, 0));
  many(solidMaterial({ sway: 0.011 }));
  many(solidMaterial({ boulder: { top: 0, cover: 0, beds: 0 } }));
  many(solidMaterial(), true);
  many(solidMaterial({ crowd: true }), true);
  const sign = solidMaterial({ map: blank });
  sign.side = THREE.DoubleSide;
  many(sign);
  add(new THREE.Mesh(model, solidMaterial()));
  add(new THREE.Mesh(model, solidMaterial({ map: blank })));
  add(new THREE.Mesh(model, solidMaterial({ rock: tex })), false);
  for (const ghost of [false, true]) {
    const paint = bikeMaterial({} as Livery, blank, ghost).m, rider = new THREE.SkinnedMesh(model, paint);
    rider.bind(new THREE.Skeleton([new THREE.Bone()]));
    add(new THREE.Mesh(model, paint), !ghost);
    add(rider, !ghost);
  }
  return g;
}
