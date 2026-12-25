import * as THREE from 'three';

/**
 * Global shader tweaks shared by every lit material:
 * fog glows toward the sun so distance reads as air rather than grey paint.
 */
let done = false;
export function patchChunks() {
  if (done) return;
  done = true;
  const C = THREE.ShaderChunk as Record<string, string>;
  C.fog_fragment = /* glsl */ `
#ifdef USE_FOG
  float fogFactor = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  vec3 fogTint = fogColor;
  #if defined(STANDARD) && NUM_SUN_LIGHTS > 0
    float fogMu = max(dot(-normalize(vViewPosition), sunLights[0].direction), 0.0);
    fogTint += min(sunLights[0].color, vec3(3.4)) * 0.09 * pow(fogMu, 6.0);
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogTint, fogFactor);
#endif`;
  // a floodlight that is out, or pointing elsewhere, adds nothing: do not work out how the surface would reflect it
  const [before, spots] = C.lights_fragment_begin.split('SpotLight spotLight;');
  if (spots) C.lights_fragment_begin = `${before}SpotLight spotLight;${spots.replace('RE_Direct( directLight,', 'if ( directLight.visible ) RE_Direct( directLight,')}`;
}

/** Values every animated shader reads. One object, updated once per frame. */
export const GLOBALS = {
  uTime: { value: 0 },
  uWind: { value: 0.5 },
  uWet: { value: 0 },
  /** Tiling wood, bark, rust, cloth and so on. */
  uSurf: { value: null as THREE.Texture | null },
  /** Colour of the loose dirt that settles on everything. */
  uDust: { value: new THREE.Color(0x9a7450) },
};
