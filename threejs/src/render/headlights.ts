import * as THREE from 'three';
import { POSE as P, type Pose } from '../sim/pose';

/** Where a headlight is and the ground it is aimed at. */
export interface Beam {
  x: number;
  y: number;
  z: number;
  /** Way the bike faces. */
  fx: number;
  fz: number;
}

/** Lens and tail light of every bike, for tracks with no floodlights to race under. */
export class Headlights {
  readonly mesh: THREE.Points;
  readonly beams: Beam[];
  private readonly at: THREE.BufferAttribute;
  private readonly face: THREE.BufferAttribute;
  private readonly mat: THREE.ShaderMaterial;

  constructor(n: number) {
    const g = new THREE.BufferGeometry(), kind = new Float32Array(n * 2).map((_, i) => i % 2);
    this.at = new THREE.BufferAttribute(new Float32Array(n * 6), 3).setUsage(THREE.DynamicDrawUsage);
    this.face = new THREE.BufferAttribute(new Float32Array(n * 6), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.at);
    g.setAttribute('aFace', this.face);
    g.setAttribute('aTail', new THREE.BufferAttribute(kind, 1));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uFog: { value: 0.002 }, uH: { value: 720 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, premultipliedAlpha: true,
      vertexShader: `attribute vec3 aFace; attribute float aTail; uniform float uFog, uH; varying vec3 vC;
      void main() {
        vec4 mv = viewMatrix * vec4(position, 1.);
        float d = length(mv.xyz), look = max(0., dot(aFace, normalize(cameraPosition - position)));
        // the lens is a narrow beam, the tail light glows all round the back
        float k = aTail > .5 ? sqrt(look) : look * look * look;
        vC = (aTail > .5 ? vec3(3.2, .16, .08) : vec3(5.5, 5.1, 4.3)) * k * exp(-pow(d * uFog, 2.));
        mv.xyz *= 1. - min(.35, d * .2) / d; // clear of the bodywork it is set in
        gl_Position = projectionMatrix * mv;
        gl_PointSize = k <= 0. ? 0. : clamp((aTail > .5 ? .26 : .95) * uH * projectionMatrix[1][1] * .5 / d, 3., uH * .3);
      }`,
      fragmentShader: `varying vec3 vC;
      void main() {
        float r = length(gl_PointCoord - .5) * 2., glow = pow(max(0., 1. - r), 3.) * .35 + smoothstep(.34, .16, r);
        gl_FragColor = vec4(vC * glow, 0.);
      }`
    });
    this.mesh = new THREE.Points(g, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 11;
    this.beams = Array.from({ length: n }, () => ({ x: 0, y: 0, z: 0, fx: 0, fz: -1 }));
  }

  /** `on` says which bikes are still about. */
  update(poses: readonly Pose[], on: (i: number) => boolean, fog: number, height: number) {
    this.mat.uniforms.uFog.value = fog;
    this.mat.uniforms.uH.value = height;
    poses.forEach((p, i) => {
      const c = Math.cos(p[P.PITCH]), fx = -Math.sin(p[P.YAW]) * c, fz = -Math.cos(p[P.YAW]) * c, fy = Math.sin(p[P.PITCH]), lit = on(i) ? 1 : 0;
      // sideways lean carries both lamps out over the wheels
      const lean = Math.sin(p[P.ROLL]) * 0.4, lx = -fz * lean, lz = fx * lean;
      this.at.setXYZ(i * 2, p[P.X] + fx * 0.66 + lx, p[P.Y] + 0.42 + fy * 0.66, p[P.Z] + fz * 0.66 + lz);
      this.at.setXYZ(i * 2 + 1, p[P.X] - fx * 0.98 + lx, p[P.Y] + 0.38 - fy * 0.98, p[P.Z] - fz * 0.98 + lz);
      this.face.setXYZ(i * 2, fx * lit, fy * lit, fz * lit);
      this.face.setXYZ(i * 2 + 1, -fx * lit, -fy * lit, -fz * lit);
      Object.assign(this.beams[i], { x: p[P.X], y: p[P.Y], z: p[P.Z], fx: lit * fx, fz: lit * fz });
    });
    this.at.needsUpdate = this.face.needsUpdate = true;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mat.dispose();
  }
}
