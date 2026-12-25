import type * as THREE from 'three';

type Drawable = THREE.Object3D & { material?: THREE.Material | THREE.Material[]; isLight?: boolean; isGroup?: boolean };

/** Everything on show that you can see through, and the lights that fall on it, in the order they would be drawn. */
export function seeThrough(root: THREE.Object3D, out: THREE.Object3D[] = []): THREE.Object3D[] {
  for (const o of root.children as Drawable[]) {
    if (!o.visible) continue;
    if (o.isLight) out.push(o);
    // a group that is drawn out of turn has to stay whole, or its parts lose their place
    else if (o.isGroup && o.renderOrder) {
      out.push(o);
      continue;
    } else if (o.material) {
      if ((!Array.isArray(o.material) && o.material.transparent && !o.userData.treatAsOpaque) || o.userData.cannotReceiveAO) out.push(o);
      continue;
    }
    if (!o.isLight) seeThrough(o, out);
  }
  return out;
}

/** What n8ao keeps to itself. */
interface Occlusion {
  scene: THREE.Scene;
  configuration: { transparencyAware: boolean };
  renderTransparency(r: THREE.WebGLRenderer): void;
}

/**
 * The ambient occlusion pass draws see-through things twice more, to keep the shade off them. It finds them by walking the
 * whole scene seven times over. This hands it a scene with nothing else in it, which comes out the same.
 */
export function shortcut(pass: object) {
  const ao = pass as Occlusion, was = ao.renderTransparency;
  // there is always dust about, so do not look every frame
  ao.configuration.transparencyAware = true;
  ao.renderTransparency = function (r) {
    const { scene } = this, all = scene.children;
    // the same scene object, so that three keeps its lights and shaders as they are
    scene.children = seeThrough(scene);
    try {
      was.call(this, r);
    } finally {
      scene.children = all;
    }
  };
}
