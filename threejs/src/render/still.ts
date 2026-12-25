import * as THREE from 'three';

/**
 * A group for things that are placed once. three works out where every object is before each drawing of the scene, even
 * for the hundreds that never move. Here it is done when something is added, or when the group itself is moved.
 */
export class Still extends THREE.Group {
  constructor() {
    super();
    this.matrixAutoUpdate = false;
  }
  /** Put things where they belong before adding them. */
  add(...list: THREE.Object3D[]) {
    super.add(...list);
    for (const o of list)
      o.traverse((c) => {
        c.updateMatrix();
        c.matrixAutoUpdate = false;
      });
    this.matrixWorldNeedsUpdate = true;
    return this;
  }
  updateMatrixWorld(force?: boolean) {
    if (force || this.matrixWorldNeedsUpdate) super.updateMatrixWorld(true);
  }
}
