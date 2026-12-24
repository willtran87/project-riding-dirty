import * as THREE from 'three';
import { GLOBALS } from './chunks';
import type { GroundTex } from './groundtex';

/** Shallow, muddy crossings. `aE` is how far a point is from the bank. */
export function waterMaterial(tex: GroundTex) {
  const m = new THREE.MeshStandardMaterial({ color: 0x2b2f22, roughness: 0.06, metalness: 0, transparent: true });
  m.customProgramCacheKey = () => 'water';
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = GLOBALS.uTime;
    s.uniforms.uNA = { value: tex.nrmA };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aE; varying float vE; varying vec3 vWp;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvE = aE; vWp = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vE; varying vec3 vWp; uniform float uTime; uniform sampler2D uNA;')
      .replace('#include <normal_fragment_maps>', `{ vec2 p = vWp.xz; float t = uTime;
        vec2 g = (texture2D(uNA, p * .21 + t * vec2(.05, .03)).xy + texture2D(uNA, p * .34 - t * vec2(.04, -.06)).xy + texture2D(uNA, p * .83 + t * vec2(.09, -.07)).xy - 1.5) * .34;
        normal = normalize((viewMatrix * vec4(g.x, 1., g.y, 0.)).xyz); }`)
      .replace('#include <opaque_fragment>', 'float fr = pow(1. - max(dot(normal, normalize(vViewPosition)), 0.), 3.); diffuseColor.a = (.62 + .36 * fr) * smoothstep(0., .22, vE);\n#include <opaque_fragment>');
  };
  m.side = THREE.DoubleSide;
  return m;
}
