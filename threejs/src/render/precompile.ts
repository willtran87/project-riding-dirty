import * as THREE from 'three';

const cam = new THREE.Camera();
// Invisible triangles to compile shaders with. three picks a program partly by which attributes a mesh has, so they must match.
const stub = (...names: string[]) => {
  const g = new THREE.BufferGeometry();
  for (const n of names) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(9), 3));
  return g;
};
export const STUB = stub('position', 'normal');
/** What full-screen passes draw. */
export const SCREEN = stub('position');

/**
 * Start compiling shaders that belong to no scene object, all at once and without holding up the page.
 * `target` must be the kind of surface they will draw to: the screen (null) and buffers need different programs.
 */
export function precompile(r: THREE.WebGLRenderer, mats: Iterable<THREE.Material>, target: THREE.WebGLRenderTarget | null, geo = STUB) {
  const s = new THREE.Scene();
  for (const m of mats) s.add(new THREE.Mesh(geo, m));
  return compileFor(r, s, cam, target);
}

/** `lit` is the scene whose lights and fog fall on these things, when they are not a whole scene themselves. */
function compileFor(r: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, target: THREE.WebGLRenderTarget | null, lit: THREE.Scene | null = null) {
  const prev = r.getRenderTarget();
  r.setRenderTarget(target);
  const done = r.compileAsync(scene, camera, lit);
  r.setRenderTarget(prev);
  return done.then(() => undefined, () => undefined);
}

const shadowSide = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide } as Record<THREE.Side, THREE.Side>;
const twins = new Map<string, THREE.MeshDepthMaterial>();
/** The material three draws this one's shadow with. Kept for good, which also keeps its shader. */
function shadowTwin(m: THREE.MeshStandardMaterial) {
  const cut = m.alphaToCoverage ? 0.5 : m.alphaTest, key = `${m.side}/${m.map?.channel ?? '-'}/${cut > 0}`;
  let t = twins.get(key);
  if (!t) twins.set(key, (t = new THREE.MeshDepthMaterial({ side: shadowSide[m.side], map: m.map, alphaTest: cut })));
  return t;
}

/** Compile everything a scene needs to draw, shadows included. */
export async function compileScene(r: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, target: THREE.WebGLRenderTarget) {
  const jobs = [compileFor(r, scene, camera, target)], casters: [THREE.Mesh, THREE.Material][] = [];
  if (r.shadowMap.enabled)
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && m.castShadow && !Array.isArray(m.material)) casters.push([m, m.material]);
    });
  // shadows are drawn without the scene's fog
  const fog = scene.fog;
  scene.fog = null;
  for (const [m, mat] of casters) m.material = shadowTwin(mat as THREE.MeshStandardMaterial);
  // only what throws one: the rest would be compiled a second time, without fog, and never drawn like that
  const some = new THREE.Scene();
  some.children = casters.map(([m]) => m);
  jobs.push(compileFor(r, some, camera, target, scene));
  scene.fog = fog;
  for (const [m, mat] of casters) m.material = mat;
  keepPrograms(r);
  await Promise.all(jobs);
}

const kept = new WeakSet<object>();
/** three drops a shader with its last material. Hold on to them, so the next track does not compile the same ones again. */
function keepPrograms(r: THREE.WebGLRenderer) {
  for (const p of r.info.programs ?? []) {
    // custom shaders get a new identity with every material, so an old copy would never be found again
    if (kept.has(p) || (p as unknown as { type: string }).type === 'ShaderMaterial') continue;
    kept.add(p);
    (p as unknown as { usedTimes: number }).usedTimes++;
  }
}
