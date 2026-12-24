declare module 'three/examples/jsm/lights/SunLight.js' {
  import { DirectionalLight } from 'three';
  /** Directional light with two view-fitted shadow cascades. Direction runs from its position to the origin. */
  export class SunLight extends DirectionalLight {}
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
