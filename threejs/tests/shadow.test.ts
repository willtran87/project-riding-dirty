import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { RIDER_LAYER, SHADOW_LAYER, SunShadow } from '../src/render/sunshadow';

const SCENERY = 1 | (1 << SHADOW_LAYER), RIDERS = 1 << RIDER_LAYER, ALL = SCENERY | RIDERS;

function setup(maps: 1 | 2, reach: number) {
  let copies = 0;
  const gl = { copyTextureToTexture: () => copies++, initRenderTarget() {}, setRenderTarget() {} } as unknown as THREE.WebGLRenderer;
  const s = new SunShadow(gl), cam = new THREE.PerspectiveCamera(62, 16 / 9, 0.12, 5200), sun = new THREE.Vector3(1, 2, 1).normalize(), light = new THREE.Object3D() as THREE.Light;
  light.position.copy(sun).multiplyScalar(500);
  light.updateMatrixWorld();
  s.setup(1024, reach, maps);
  /** One frame, calling the shadow in the order three's WebGLShadowMap does. Returns what each part draws. */
  const frame = () => {
    cam.updateMatrixWorld();
    s.request(cam, sun);
    s.map ??= new THREE.WebGLRenderTarget(1024 * maps, 1024, { depthTexture: new THREE.DepthTexture(1024 * maps, 1024) });
    const n = s.getViewportCount(), drawn: number[] = [];
    s.updateMatrices(light, cam);
    for (let i = 0; i < n; i++) {
      expect(s.getCamera(i)).toBeTruthy();
      expect(s.getViewport(i)).toBeTruthy();
      expect(s.getFrustum(i)).toBeTruthy();
      drawn.push(s.camera.layers.mask);
    }
    s.needsUpdate = false;
    // the shaders are built for two maps, whatever was drawn
    expect(s.getViewportCount()).toBe(2);
    return drawn;
  };
  return { s, cam, sun, frame, copies: () => copies };
}
const FULL = [ALL, SCENERY, RIDERS], KEPT = [ALL, RIDERS];

describe('sun shadows', () => {
  it('draw far scenery every other frame and riders every frame', () => {
    const { frame, copies } = setup(2, 170);
    expect([frame(), frame(), frame(), frame()]).toEqual([FULL, KEPT, FULL, KEPT]);
    expect(copies()).toBe(4);
  });

  it('keep the far map lined up with what was drawn in it', () => {
    const { s, cam, frame } = setup(2, 170), at = () => s.getMatrix(1).clone();
    frame();
    const drawn = at(), near = s.getMatrix(0).clone();
    cam.position.x += 1;
    frame();
    expect(at()).toEqual(drawn);
    expect(s.getMatrix(0)).not.toEqual(near);
    frame();
    expect(at()).not.toEqual(drawn);
  });

  it('start over when the view or the sun jumps', () => {
    const { s, cam, sun, frame } = setup(2, 170);
    frame();
    cam.position.x += 30;
    expect(frame()).toEqual(FULL);
    cam.rotation.y += 1;
    expect(frame()).toEqual(FULL);
    sun.set(0, 1, 0);
    expect(frame()).toEqual(FULL);
    s.setup(1024, 130, 2);
    expect(frame()).toEqual(FULL);
    expect(frame()).toEqual(KEPT);
  });

  it('make do with one map that ends where it should', () => {
    const { s, frame, copies } = setup(1, 45);
    expect([frame(), frame()]).toEqual([[ALL], [ALL]]);
    expect(copies()).toBe(0);
    expect(s._cascadeData[0].y).toBeCloseTo(45, 3);
    // the second is never looked up
    expect(s._cascadeData[1].x).toBe(s._cascadeData[1].y);
  });
});
