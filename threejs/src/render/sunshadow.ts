import * as THREE from 'three';
import { SunLightShadow } from 'three/examples/jsm/lights/SunLightShadow.js';

/** Riders are on a layer of their own, so shadow passes can draw them apart from the scenery. */
export const RIDER_LAYER = 1;
/** Things on this layer are never seen themselves, only their shadows are. */
export const SHADOW_LAYER = 2;
const SCENERY = 1 | (1 << SHADOW_LAYER), RIDERS = 1 << RIDER_LAYER, ALL = SCENERY | RIDERS;
/** How far the camera may move (metres) or turn (cosine) before kept shadows no longer cover the view. */
const MOVED = 3, TURNED = Math.cos(THREE.MathUtils.degToRad(4));

type Pass = 'near' | 'scenery' | 'riders' | 'all';
type Fit = [THREE.OrthographicCamera, THREE.Matrix4, THREE.Frustum];

/**
 * three's pair of view-fitted sun shadow maps, drawn with fewer calls. Far scenery stands still, so it is drawn every
 * other frame and kept in between. Riders are put on top of it every frame, so their shadows never trail behind them.
 */
export class SunShadow extends SunLightShadow {
  /** What the next drawing consists of. three reads its length to know how many parts there are. */
  private plan: Pass[] = [];
  /** The far map without any riders. */
  private kept: THREE.WebGLRenderTarget | null = null;
  private fresh = false;
  private spare: Fit = [new THREE.OrthographicCamera(), new THREE.Matrix4(), new THREE.Frustum()];
  private readonly eye = new THREE.Matrix4();
  private readonly sun = new THREE.Vector3();
  private fov = 0;
  private reach = 0;

  constructor(private readonly renderer: THREE.WebGLRenderer) {
    super();
    // drawn when asked: the ambient occlusion pass renders the scene twice more, and would empty and redraw the maps each time
    this.autoUpdate = false;
    this.needsUpdate = true;
  }

  /** `reach` is how far from the camera shadows go. One map alone cannot go as far and stay sharp. */
  setup(size: number, reach: number, maps: 1 | 2) {
    if (this.mapSize.x !== size || this.getFrameExtents().x !== maps) {
      this.mapSize.set(size, size);
      this.getFrameExtents().set(maps, 1);
      this.map?.dispose();
      this.map = null;
    }
    this.reach = reach;
    this.fresh = false;
    this.needsUpdate = true;
  }

  /** Have the maps drawn with the next frame. */
  request(cam: THREE.PerspectiveCamera, sun: THREE.Vector3) {
    this.needsUpdate = true;
    const near = this.camera, one = this.getFrameExtents().x === 1;
    near.near = 1;
    // three ends the first map part way, depending on the whole distance: work back from where it should end
    near.far = one ? (2 * Math.sqrt(this.reach) - Math.sqrt(cam.near)) ** 2 : this.reach;
    if (one) return void (this.plan = ['all']);
    const a = cam.matrixWorld.elements, b = this.eye.elements;
    const still = Math.hypot(a[12] - b[12], a[13] - b[13], a[14] - b[14]) < MOVED && a[8] * b[8] + a[9] * b[9] + a[10] * b[10] > TURNED && Math.abs(cam.fov - this.fov) < 2 && sun.equals(this.sun);
    if (this.fresh && still) this.plan = ['near', 'riders'];
    else {
      this.plan = ['near', 'scenery', 'riders'];
      this.eye.copy(cam.matrixWorld);
      this.sun.copy(sun);
      this.fov = cam.fov;
    }
    this.fresh = this.plan.length === 3;
  }

  // From here on three is drawing. It asks for the number of parts, has the cameras fitted, then takes the parts one by
  // one. Afterwards it asks again, this time for the number of maps to light the scene with, which its shaders fix at two.
  private parts: Pass[] = [];
  getViewportCount() {
    return this.plan.length || 2;
  }
  getCamera(i = 0) {
    return super.getCamera(Math.min(i, 1));
  }
  getFrustum(i = 0) {
    return super.getFrustum(Math.min(i, 1));
  }
  updateMatrices(light: THREE.Light, cam: THREE.Camera) {
    this.parts = this.plan;
    this.plan = [];
    // riders have to line up with the scenery that was kept, so leave the far camera where it is
    const keep = this.parts[1] === 'riders';
    if (keep) this.swap();
    super.updateMatrices(light, cam);
    if (keep) this.swap();
    // never lit from
    if (this.parts[0] === 'all') this._cascadeData[1].set(0, 0, 0, 0);
    this.camera.layers.mask = ALL;
  }
  private swap() {
    const s = this.spare;
    this.spare = [this._cameras[1], this._matrices[1], this._frustums[1]];
    [this._cameras[1], this._matrices[1], this._frustums[1]] = s;
  }
  getViewport(i: number) {
    const part = this.parts[i];
    if (part === 'riders') this.carry(i === 1);
    this.camera.layers.mask = part === 'scenery' ? SCENERY : part === 'riders' ? RIDERS : ALL;
    return super.getViewport(Math.min(i, 1));
  }

  /** Far map to the kept one, or back. */
  private carry(back: boolean) {
    const r = this.renderer, n = this.mapSize.x, map = this.map as THREE.WebGLRenderTarget;
    if (this.kept?.width !== n) {
      this.kept?.dispose();
      this.kept = new THREE.WebGLRenderTarget(n, n, { format: THREE.RedFormat, depthTexture: new THREE.DepthTexture(n, n, THREE.UnsignedIntType) });
      r.initRenderTarget(this.kept);
    }
    const far = new THREE.Vector2(n, 0), a = map.depthTexture!, b = this.kept.depthTexture!;
    if (back) r.copyTextureToTexture(b, a, null, far);
    else r.copyTextureToTexture(a, b, new THREE.Box2(far, new THREE.Vector2(n * 2, n)));
    r.setRenderTarget(map);
  }

  dispose() {
    super.dispose();
    this.kept?.dispose();
    this.kept = null;
  }
}
