declare module 'three/examples/jsm/lights/SunLight.js' {
  import { Light } from 'three';
  import type { SunLightShadow } from 'three/examples/jsm/lights/SunLightShadow.js';
  /** Directional light with two view-fitted shadow cascades. Direction runs from its position to the origin. */
  export class SunLight extends Light {
    shadow: SunLightShadow;
  }
}
declare module 'three/examples/jsm/lights/SunLightShadow.js' {
  import { Camera, Frustum, Light, LightShadow, Matrix4, OrthographicCamera, Vector4 } from 'three';
  export class SunLightShadow extends LightShadow<OrthographicCamera> {
    constructor();
    _cameras: OrthographicCamera[];
    _matrices: Matrix4[];
    _frustums: Frustum[];
    /** Per cascade: where it begins, ends and starts to fade. */
    _cascadeData: Vector4[];
    getCamera(cascade?: number): OrthographicCamera;
    getFrustum(cascade?: number): Frustum;
    getMatrix(cascade?: number): Matrix4;
    updateMatrices(light: Light, viewCamera?: Camera): void;
  }
}
declare module 'n8ao' {
  import type { Pass } from 'postprocessing';
  import type { Camera, Color, Scene } from 'three';
  export class N8AOPostPass extends Pass {
    constructor(scene: Scene, camera: Camera, width: number, height: number);
    configuration: { aoRadius: number; distanceFalloff: number; intensity: number; color: Color; halfRes: boolean; aoSamples: number; denoiseSamples: number; denoiseRadius: number; gammaCorrection: boolean; screenSpaceRadius: boolean; transparencyAware: boolean };
    setQualityMode(mode: 'Performance' | 'Low' | 'Medium' | 'High' | 'Ultra'): void;
  }
}
interface ImportMeta {
  readonly env: { readonly BASE_URL: string; readonly DEV: boolean };
}
