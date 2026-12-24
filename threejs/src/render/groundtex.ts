import * as THREE from 'three';
import { precompile } from './precompile';

/**
 * Tileable ground detail, baked on the GPU once at start-up.
 * height: r fine grain, g clods and pebbles, b fractured rock, a litter/grass blades
 * nrmA:   rg clod normal, ba grain normal
 * nrmB:   rg rock normal, ba litter normal
 */
const COMMON = /* glsl */ `
precision highp float;
varying vec2 vUv;
uint h1(uvec2 q) { q = 1103515245u * ((q >> 1u) ^ (q.yx)); return 1103515245u * ((q.x) ^ (q.y >> 3u)); }
float rnd(vec2 p, float per, float seed) { p = mod(p, per); return float(h1(uvec2(p + vec2(seed * 17. + 11., seed * 5. + 3.))) & 0xffffffu) / float(0xffffff); }
float vn(vec2 p, float per, float seed) {
  vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(rnd(i, per, seed), rnd(i + vec2(1, 0), per, seed), f.x), mix(rnd(i + vec2(0, 1), per, seed), rnd(i + vec2(1, 1), per, seed), f.x), f.y);
}
float fbm(vec2 uv, float per, float seed, int oct) { float s = 0., a = .5, n = 0.; for (int i = 0; i < oct; i++) { s += vn(uv * per, per, seed + float(i)) * a; n += a; a *= .5; per *= 2.; } return s / n; }
// x: nearest distance, y: second nearest, z: cell id
vec3 cell(vec2 uv, float per, float seed) {
  vec2 p = uv * per, i = floor(p), f = fract(p); vec3 r = vec3(9., 9., 0.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y); vec2 o = vec2(rnd(i + g, per, seed), rnd(i + g, per, seed + 9.));
    float d = length(g + o - f); float id = rnd(i + g, per, seed + 4.);
    if (d < r.x) r = vec3(d, r.x, id); else if (d < r.y) r.y = d;
  }
  return r;
}
float stones(vec2 uv, float per, float seed, float keep) { vec3 c = cell(uv + (vec2(fbm(uv, 8., seed, 3), fbm(uv, 8., seed + 2., 3)) - .5) * .03, per, seed); float r = .16 + .3 * c.z; return step(1. - keep, fract(c.z * 7.31)) * sqrt(max(0., 1. - (c.x / r) * (c.x / r))) * r * 2.; }
// short bent blades and needles lying every way
float blades(vec2 uv, float seed) {
  float m = 0.;
  for (int k = 0; k < 3; k++) {
    float per = k == 0 ? 25. : k == 1 ? 38. : 54., sd = seed + float(k) * 3.; vec2 p = uv * per, i = floor(p), f = fract(p);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(x, y), q = i + g; float a = rnd(q, per, sd) * 6.2832, r = rnd(q, per, sd + 5.);
      vec2 d = f - g - vec2(rnd(q, per, sd + 1.), rnd(q, per, sd + 2.)), e = vec2(cos(a), sin(a));
      float u = dot(d, e), v = dot(d, vec2(-e.y, e.x)) + (r - .5) * .6 * u * u;
      m = max(m, (1. - smoothstep(.01, .075, abs(v))) * (1. - smoothstep(.45, .95, abs(u))) * (.35 + .65 * r));
    }
  }
  return m;
}
vec4 heights(vec2 uv) {
  float grain = .55 * fbm(uv, 64., 1., 4) + .45 * vn(uv * 256., 256., 8.);
  float clod = fbm(uv, 9., 21., 6) * .62 + stones(uv, 26., 31., .16) * .42 + stones(uv, 60., 41., .3) * .22 + grain * .16;
  vec3 c = cell(uv + (vec2(fbm(uv, 6., 51., 4), fbm(uv, 6., 61., 4)) - .5) * .16, 7., 71.);
  float crack = smoothstep(0., .11, c.y - c.x);
  float strata = fbm(uv * vec2(1., 1.), 5., 81., 6);
  float rock = crack * .35 + c.z * .28 * crack + strata * .5 + grain * .08;
  float litter = fbm(uv, 14., 91., 4) * .4 + blades(uv, 2.) * .6;
  return clamp(vec4(grain, clod, rock, litter), 0., 1.);
}`;
const H_FRAG = COMMON + `void main() { gl_FragColor = heights(vUv); }`;
/** Normals come from the rendered heights: evaluating the noise four times over took seconds to compile. Mode 2 copies the heights as they are. */
const N_FRAG = /* glsl */ `
precision highp float;
uniform float uMode; uniform sampler2D uSrc; uniform int uSize;
vec4 at(ivec2 p) { return texelFetch(uSrc, ivec2((p.x + uSize) % uSize, (p.y + uSize) % uSize), 0); }
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (uMode > 1.5) { gl_FragColor = at(p); return; }
  vec4 dx = at(p - ivec2(1, 0)) - at(p + ivec2(1, 0)), dy = at(p - ivec2(0, 1)) - at(p + ivec2(0, 1));
  vec2 a = uMode < .5 ? vec2(dx.g, dy.g) * 9. : vec2(dx.b, dy.b) * 9.;
  vec2 b = uMode < .5 ? vec2(dx.r, dy.r) * 4. : vec2(dx.a, dy.a) * 4.;
  a /= sqrt(1. + dot(a, a)); b /= sqrt(1. + dot(b, b));
  gl_FragColor = vec4(a * .5 + .5, b * .5 + .5);
}`;

export interface GroundTex {
  height: THREE.Texture;
  nrmA: THREE.Texture;
  nrmB: THREE.Texture;
  dispose(): void;
}

/**
 * Paints the tiling dirt maps on the graphics card. Slopes need the heights in full precision, but the finished maps are plain 8-bit:
 * they look the same, the ground shader reads them several times a pixel, and not every phone can filter float textures.
 */
export async function bakeGround(renderer: THREE.WebGLRenderer, size = 1024): Promise<GroundTex> {
  const mat = (frag: string, mode = 0, src: THREE.Texture | null = null) =>
    new THREE.ShaderMaterial({ vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: frag, uniforms: { uMode: { value: mode }, uSrc: { value: src }, uSize: { value: size } }, toneMapped: false, depthTest: false });
  const target = () => new THREE.WebGLRenderTarget(size, size, {
    wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter,
    anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()), depthBuffer: false,
  });
  const exact = new THREE.WebGLRenderTarget(size, size, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, type: THREE.FloatType });
  const maps = [target(), target(), target()], rts = [exact, ...maps];
  const mats = [mat(H_FRAG), mat(N_FRAG, 2, exact.texture), mat(N_FRAG, 0, exact.texture), mat(N_FRAG, 1, exact.texture)];
  await precompile(renderer, mats, exact);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), prev = renderer.getRenderTarget();
  scene.add(quad);
  mats.forEach((m, i) => {
    quad.material = m;
    renderer.setRenderTarget(rts[i]);
    renderer.render(scene, cam);
    m.dispose();
  });
  renderer.setRenderTarget(prev);
  quad.geometry.dispose();
  exact.dispose();
  return { height: maps[0].texture, nrmA: maps[1].texture, nrmB: maps[2].texture, dispose: () => maps.forEach((r) => r.dispose()) };
}
