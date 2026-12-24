import * as THREE from 'three';

/** Layers of textures/surface.webp, in the order blender/surfaces.py paints them. A model's material names its layer after a "|". */
const LAYERS = ['none', 'paint', 'steel', 'rust', 'wood', 'bark', 'birch', 'straw', 'concrete', 'tin', 'cloth', 'rubber', 'gravel', 'rock', 'shingle', 'rings', 'cactus'];
export const layerOf = (material: string) => Math.max(0, LAYERS.indexOf(material.split('|')[1] ?? 'none'));
export const ROCK_LAYER = LAYERS.indexOf('rock');

export async function loadSurfaces(url: string) {
  const depth = LAYERS.length;
  const { data, n } = await new Promise<{ data: Uint8Array; n: number }>((ok, fail) => {
    const w = new Worker(new URL('./surface.worker.ts', import.meta.url), { type: 'module' });
    w.onmessage = (e) => (w.terminate(), e.data.error ? fail(new Error(e.data.error)) : ok(e.data));
    w.onerror = (e) => (w.terminate(), fail(new Error(e.message || `could not unpack ${url}`)));
    w.postMessage({ url: new URL(url, location.href).href, depth });
  });
  const t = new THREE.DataArrayTexture(data as Uint8Array<ArrayBuffer>, n, n, depth);
  t.format = THREE.RGBAFormat;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

/** Colour in rgb (as a multiplier), and in `g` the slope of the relief. */
export const SURFACE_GLSL = /* glsl */ `
uniform sampler2DArray uSurf;
vec4 surfaceAt(vec2 uv, float layer, out vec2 g) {
  vec3 q = vec3(uv, layer); vec4 t = texture(uSurf, q);
  g = vec2(texture(uSurf, q + vec3(1. / 512., 0., 0.)).a, texture(uSurf, q + vec3(0., 1. / 512., 0.)).a) - t.a;
  return vec4(t.rgb * t.rgb * 2., t.a);
}
// tilt a normal by the relief, using how the picture lies on the surface
vec3 relief(vec3 n, vec3 view, vec2 uv, vec2 g) {
  vec3 px = dFdx(view), py = dFdy(view); vec2 ux = dFdx(uv), uy = dFdy(uv);
  vec3 a = cross(py, n), b = cross(n, px), t = a * ux.x + b * uy.x, s = a * ux.y + b * uy.y;
  float k = inversesqrt(max(max(dot(t, t), dot(s, s)), 1e-20));
  return normalize(n - (t * g.x + s * g.y) * k);
}`;
