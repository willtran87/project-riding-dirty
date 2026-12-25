import * as THREE from 'three';
import { SunLight } from 'three/examples/jsm/lights/SunLight.js';
import type { TrackId } from '../data/tracks';
import { SunShadow } from './sunshadow';

export type WeatherId = 'CLEAR' | 'MIST' | 'WIND' | 'CLOUD' | 'DUSK' | 'SUNSET' | 'NIGHT' | 'RAIN' | 'STORM';

/** Everything that defines the light and air of an event. Colours are sRGB hex. */
export interface Look {
  /** Sun elevation and azimuth in degrees. */
  elev: number;
  azim: number;
  sun: number;
  sunI: number;
  zenith: number;
  horizon: number;
  ground: number;
  fog: number;
  /** Exponential fog density. */
  fogD: number;
  envI: number;
  exposure: number;
  clouds: number;
  cloudCol: number;
  stars: number;
  /** How much the dust in the air picks up from floodlights. */
  flood: number;
  rain: number;
  wet: number;
  wind: number;
  dust: number;
  lamps: number;
  bloom: number;
}

const CLEAR: Record<TrackId, Look> = {
  QUARRY: { elev: 34, azim: 215, sun: 0xffe2b4, sunI: 4.3, zenith: 0x1f5fae, horizon: 0xcfdbe0, ground: 0x8a6a4c, fog: 0xc6c8c0, fogD: 0.00105, envI: 0.62, exposure: 1.0, clouds: 0.42, cloudCol: 0xffffff, stars: 0, flood: 0, rain: 0, wet: 0, wind: 0.5, dust: 1, lamps: 0, bloom: 0.5 },
  PINE: { elev: 38, azim: 150, sun: 0xffe9c6, sunI: 4.0, zenith: 0x3c78b4, horizon: 0xd3dfdf, ground: 0x4a5136, fog: 0xb9cbc8, fogD: 0.0021, envI: 0.7, exposure: 1.06, clouds: 0.5, cloudCol: 0xffffff, stars: 0, flood: 0, rain: 0, wet: 0.05, wind: 0.45, dust: 0.6, lamps: 0, bloom: 0.55 },
  MESA: { elev: 29, azim: 240, sun: 0xffd9a0, sunI: 4.6, zenith: 0x1c5aa8, horizon: 0xdcdcd0, ground: 0xa35a34, fog: 0xdcc3a6, fogD: 0.0008, envI: 0.6, exposure: 0.98, clouds: 0.3, cloudCol: 0xfff6e6, stars: 0, flood: 0, rain: 0, wet: 0, wind: 0.6, dust: 1.15, lamps: 0, bloom: 0.5 },
};

const MOD: Record<WeatherId, Partial<Look>> = {
  CLEAR: {},
  MIST: { elev: 17, sun: 0xffdca8, sunI: 3.5, zenith: 0x7fa3b8, horizon: 0xe6e3d2, fog: 0xccd3c6, fogD: 0.0048, envI: 0.82, clouds: 0.65, wet: 0.18, wind: 0.2, dust: 0.45, bloom: 0.8 },
  WIND: { fogD: 0.0021, wind: 1.6, dust: 1.7, clouds: 0.5 },
  CLOUD: { sunI: 1.6, sun: 0xe9ecee, zenith: 0x6d8396, horizon: 0xc3c8c8, fog: 0xb4b8b4, fogD: 0.0023, envI: 0.95, clouds: 0.92, cloudCol: 0xd7dadb, wind: 0.8, dust: 0.8 },
  DUSK: { elev: 13, sun: 0xffb872, sunI: 3.9, zenith: 0x2f5a94, horizon: 0xf6c795, ground: 0x7d6b54, fog: 0xbfa585, fogD: 0.0012, envI: 0.72, exposure: 1.06, clouds: 0.5, cloudCol: 0xffdcb0, lamps: 0.5, bloom: 0.8 },
  SUNSET: { elev: 9, sun: 0xff9c52, sunI: 4.2, zenith: 0x2a568f, horizon: 0xffb066, ground: 0x86674a, fog: 0xc99b72, fogD: 0.0011, envI: 0.74, exposure: 1.1, clouds: 0.55, cloudCol: 0xffc890, lamps: 0.4, bloom: 0.85 },
  NIGHT: { elev: 42, sun: 0x9db8f2, sunI: 0.62, zenith: 0x060a19, horizon: 0x1c2946, ground: 0x101016, fog: 0x111a33, fogD: 0.0021, envI: 0.95, exposure: 1.35, clouds: 0.35, cloudCol: 0x36456b, stars: 1, lamps: 1, bloom: 1.0 },
  RAIN: { sunI: 0.9, sun: 0xd6dee6, zenith: 0x51606e, horizon: 0x9aa4a8, fog: 0x8d989b, fogD: 0.0042, envI: 1.0, clouds: 1, cloudCol: 0xa9b2b8, rain: 0.6, wet: 0.8, wind: 1, dust: 0.1, lamps: 0.55, bloom: 0.8 },
  STORM: { sunI: 0.95, sun: 0xc4d2e0, zenith: 0x47545f, horizon: 0x87949a, fog: 0x74828a, fogD: 0.0058, envI: 1.3, exposure: 1.36, clouds: 1, cloudCol: 0x79848c, rain: 1, wet: 1, wind: 1.8, dust: 0, lamps: 1, bloom: 1 },
};

/** Red Mesa races under floodlights, and the lit dirt throws light back up. The trails have the moon and the bikes' own headlights. */
const NIGHTS: Record<TrackId, Partial<Look>> = {
  MESA: { ground: 0x5c4028, flood: 0.6 },
  QUARRY: { sunI: 1.5, horizon: 0x2a3b5f, ground: 0x23262e, envI: 1.3 },
  PINE: { sunI: 1.7, horizon: 0x2c4058, ground: 0x20282a, envI: 1.5 }
};
export function lookFor(track: TrackId, weather: WeatherId): Look {
  return { ...CLEAR[track], ...MOD[weather], ...(weather === 'NIGHT' ? NIGHTS[track] : null) };
}

const C1 = new THREE.Color(), C2 = new THREE.Color();
const COLOURS = new Set(['sun', 'zenith', 'horizon', 'ground', 'fog', 'cloudCol']);
export function sunOf(l: Look) {
  const el = THREE.MathUtils.degToRad(l.elev), az = THREE.MathUtils.degToRad(l.azim);
  return new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
}
export function mixLook(a: Look, b: Look, t: number): Look {
  const o = { ...a };
  for (const k of Object.keys(a) as (keyof Look)[]) o[k] = COLOURS.has(k) ? C1.set(a[k]).lerp(C2.set(b[k]), t).getHex() : a[k] + (b[k] - a[k]) * t;
  return o;
}

const VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;
const FRAG = /* glsl */ `
varying vec3 vDir;
uniform vec3 uSunDir, uSun, uZenith, uHorizon, uGround, uCloud, uFog;
uniform float uTime, uClouds, uStars, uWind, uDisc, uLow;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 6; i++) { s += noise(p) * a; p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= .5; } return s; }
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  float mu = dot(d, uSunDir);
  // with the sun low, red gives way first and blue last, so orange turns to blue through pale green and not through mauve
  vec3 col = mix(uHorizon, uZenith, pow(vec3(clamp(h * 1.18 + .02, 0., 1.)), .52 * mix(vec3(1.), vec3(.6, .84, 1.06), uLow)));
  // sun-side warmth and forward scattering
  float low = exp(-max(h, 0.) * 5.);
  col += uSun * (pow(max(mu, 0.), 5.) * .16 * low + pow(max(mu, 0.), 48.) * .3 + pow(max(mu, 0.), 420.) * .8);
  if (uStars > 0. && h > 0.) {
    vec2 q = d.xz / (h + .35) * 130.; vec2 id = floor(q); vec2 f = fract(q) - .5;
    float r = hash(id); float tw = .6 + .4 * sin(uTime * 2. + r * 40.);
    col += vec3(.9, .95, 1.) * step(.986, r) * smoothstep(.22, 0., length(f + (vec2(hash(id + 3.), hash(id + 7.)) - .5) * .5)) * tw * uStars * smoothstep(.02, .35, h) * 1.4;
  }
  if (h > .005) {
    vec2 p = d.xz / (h + .11) * 1.35 + vec2(uTime * .0045 * (1. + uWind), uTime * .002);
    float n = fbm(p) + .22 * fbm(p * 3.1 + 9.);
    float cover = smoothstep(.98 - uClouds * .62, 1.18 - uClouds * .38, n + .1);
    float lit = fbm(p + uSunDir.xz * .16) + .22 * fbm(p * 3.1 + 9.);
    float shade = clamp(.72 + (n - lit) * 2.6, .32, 1.25);
    vec3 cc = uCloud * shade + uSun * pow(max(mu, 0.), 8.) * .35 * (1. - cover * .5);
    col = mix(col, cc * mix(.55, 1., clamp(length(uSun), 0., 1.)), cover * smoothstep(.005, .16, h) * .92);
  }
  col += uSun * uDisc * smoothstep(.99965, .99985, mu) * 28. * (1. - uClouds * .7);
  col = mix(col, uFog + uSun * pow(max(mu, 0.), 6.) * .3, exp(-max(h, 0.) * 22.) * .85);
  if (h < 0.) col = mix(uFog, uGround, smoothstep(-.02, -.3, h));
  gl_FragColor = vec4(col, 1.);
}`;

export class Sky {
  readonly mesh: THREE.Mesh;
  readonly mat: THREE.ShaderMaterial;
  readonly sun = new SunLight(0xffffff, 4);
  private readonly shadow: SunShadow;
  readonly sunDir = new THREE.Vector3(0, 1, 0);
  look!: Look;
  private env: THREE.WebGLRenderTarget | null = null;
  private readonly pm: THREE.PMREMGenerator;
  private readonly envScene = new THREE.Scene();

  constructor(private readonly renderer: THREE.WebGLRenderer, private readonly scene: THREE.Scene) {
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, side: THREE.BackSide, depthWrite: false, depthTest: true, fog: false, toneMapped: false,
      uniforms: {
        uSunDir: { value: this.sunDir }, uSun: { value: new THREE.Color() }, uZenith: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uGround: { value: new THREE.Color() },
        uCloud: { value: new THREE.Color() }, uFog: { value: new THREE.Color() }, uTime: { value: 0 }, uClouds: { value: 0 }, uStars: { value: 0 }, uWind: { value: 0 }, uDisc: { value: 1 }, uLow: { value: 0 },
      },
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 100;
    scene.add(this.mesh, this.sun);
    this.sun.shadow = this.shadow = new SunShadow(renderer);
    this.sun.castShadow = true;
    this.sun.shadow.bias = -0.0001;
    this.sun.shadow.normalBias = 0.015;
    this.pm = new THREE.PMREMGenerator(renderer);
    scene.fog = new THREE.FogExp2(0xffffff, 0.001);
  }

  /** One or two shadow maps fitted to the view out to `far` metres. */
  setShadow(size: number, far: number, maps: 1 | 2) {
    this.sun.castShadow = size > 0;
    if (size) this.shadow.setup(size, far, maps);
  }

  apply(l: Look, rebuildEnv = true) {
    this.look = l;
    this.sunDir.copy(sunOf(l));
    const u = this.mat.uniforms;
    u.uSun.value.set(l.sun).multiplyScalar(Math.min(1, l.sunI / 3.4));
    u.uZenith.value.set(l.zenith);
    u.uHorizon.value.set(l.horizon);
    u.uGround.value.set(l.ground);
    u.uCloud.value.set(l.cloudCol);
    u.uFog.value.set(l.fog);
    u.uClouds.value = l.clouds;
    u.uStars.value = l.stars;
    u.uWind.value = l.wind;
    u.uLow.value = THREE.MathUtils.smoothstep(24 - l.elev, 0, 12);
    this.sun.color.set(l.sun);
    this.sun.intensity = l.sunI;
    const f = this.scene.fog as THREE.FogExp2;
    f.color.set(l.fog);
    f.density = l.fogD;
    this.scene.environmentIntensity = l.envI * 2.1;
    this.renderer.toneMappingExposure = l.exposure;
    if (rebuildEnv) this.rebuildEnv();
    this.sun.position.copy(this.sunDir).multiplyScalar(500);
  }

  /**
   * The filters that turn a sky into reflections. three makes them the first time it needs them, and has the page wait while
   * they compile. Going through the motions without drawing brings them out early, so they can compile in the background.
   * Shaders can be built against the reflections from here on, but there is nothing in them before `prime` or `apply`.
   */
  filters(): THREE.Material[] {
    const pm = this.pm as unknown as { _renderer: THREE.WebGLRenderer }, real = pm._renderer, found = new Set<THREE.Material>(), dry = Object.create(real) as THREE.WebGLRenderer;
    dry.setRenderTarget = dry.clear = () => undefined;
    dry.render = (o) => o.traverse((m) => (m as THREE.Mesh).material && found.add((m as THREE.Mesh).material as THREE.Material));
    pm._renderer = dry;
    this.env ??= this.pm.fromScene(new THREE.Scene(), 0.015);
    pm._renderer = real;
    this.scene.environment = this.env.texture;
    return [...found];
  }
  /** Use the filters once, on an empty sky. */
  prime() {
    this.use(this.pm.fromScene(new THREE.Scene(), 0.015));
  }
  private use(next: THREE.WebGLRenderTarget) {
    this.scene.environment = next.texture;
    this.env?.dispose();
    this.env = next;
  }

  rebuildEnv() {
    this.mat.uniforms.uDisc.value = 0;
    this.envScene.add(this.mesh);
    const next = this.pm.fromScene(this.envScene, 0.015, 0.1, 50);
    this.scene.add(this.mesh);
    this.mat.uniforms.uDisc.value = 1;
    this.use(next);
  }

  update(time: number, cam: THREE.PerspectiveCamera) {
    this.mat.uniforms.uTime.value = time;
    this.shadow.request(cam, this.sunDir);
  }

  dispose() {
    this.env?.dispose();
    this.pm.dispose();
    this.scene.remove(this.mesh, this.sun);
    this.shadow.dispose();
    this.mat.dispose();
  }
}
