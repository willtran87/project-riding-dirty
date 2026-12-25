import * as THREE from 'three';
import { damp } from '../core/math';
import { RIDERS } from '../data/career';
import { BikeView } from '../render/bikeview';
import type { Stage } from '../render/stage';
import type { World } from '../world/loader';
import { Bike, STOCK } from '../sim/bike';
import { capture, POSE as P, POSE_N, type Pose } from '../sim/pose';
import { playerLivery, type Profile } from './save';

/** Riders waiting on the start line behind the menus. The garage uses the same scene, closer in. */
export class Paddock {
  private readonly items: { v: BikeView; p: Pose }[] = [];
  yaw = 2.5;
  private yawV = 0;
  private d = 6;
  garage = false;
  /** Fraction of the screen covered by the panel on the left. */
  panel = 0.42;
  private pan = 0.42;
  private t = 0;
  private readonly at = new THREE.Vector3();

  constructor(private readonly stage: Stage, private readonly world: World, profile: Profile, private readonly cache: Map<string, BikeView>) {
    const c = world.course, dirt = stage.view!.dirt.getHex(), w = (c.hw * 2 - 0.4) / 12;
    const add = (key: string, make: () => BikeView, slot: number) => {
      let v = cache.get(key);
      if (!v) cache.set(key, (v = make()));
      const b = new Bike({ ...STOCK }, c, world.terrain, null);
      b.place(c.startS - 1.35, -c.hw + 0.2 + w * (slot + 0.5));
      v.mood = 'idle';
      v.dirt = 0.05;
      v.setDirtColour(dirt);
      v.root.visible = true;
      stage.scene.add(v.root);
      this.items.push({ v, p: capture(b, new Float32Array(POSE_N)) });
    };
    add('PLAYER', () => new BikeView(stage.assets, playerLivery(profile), { texSize: 1024 }), 7);
    [2, 4, 9, 11].forEach((s, i) => {
      const r = RIDERS[(i * 3 + 1) % RIDERS.length];
      add(r.id, () => new BikeView(stage.assets, r.livery, { texSize: 512 }), s);
    });
    stage.view!.props.setGate(0);
    this.yaw = this.items[0].p[P.YAW] + 2.55;
  }

  get pictures() {
    return this.items.flatMap(({ v }) => v.pictures);
  }
  repaint(p: Profile) {
    this.cache.get('PLAYER')?.setLivery(playerLivery(p));
  }
  spin(dx: number) {
    this.yawV = dx * 0.006;
    this.yaw += this.yawV;
  }

  frame(dt: number, motion: boolean) {
    this.t += dt;
    const { stage } = this, cam = stage.camera, p = this.items[0].p;
    this.items.forEach(({ v, p: q }, i) => {
      v.root.visible = i === 0 || !this.garage;
      if (v.root.visible) v.update(q, dt, i ? 12 : 0, (x, z) => this.world.terrain.height(x, z));
    });
    this.yaw += this.garage ? (motion ? dt * 0.16 : 0) : 0;
    const base = p[P.YAW] + 2.55 + (motion ? Math.sin(this.t * 0.11) * 0.22 : 0);
    if (!this.garage) this.yaw += Math.atan2(Math.sin(base - this.yaw), Math.cos(base - this.yaw)) * (1 - Math.exp(-2.5 * dt));
    const portrait = innerHeight > innerWidth;
    this.d = damp(this.d, (this.garage ? 3.5 : 4.4) * (portrait ? 1.35 : 1), 4, dt);
    this.pan = damp(this.pan, portrait ? 0 : this.panel, 5, dt);
    this.at.set(p[P.X], p[P.Y] + 0.18, p[P.Z]);
    const H = this.garage ? 0.75 : 0.42;
    cam.position.set(this.at.x + Math.sin(this.yaw) * this.d, this.at.y + H, this.at.z + Math.cos(this.yaw) * this.d);
    cam.position.y = Math.max(cam.position.y, this.world.terrain.height(cam.position.x, cam.position.z) + 0.35);
    cam.up.set(0, 1, 0);
    cam.lookAt(this.at);
    cam.fov = 40;
    const w = innerWidth, h = innerHeight;
    cam.setViewOffset(w, h, -w * this.pan * 0.5, portrait ? h * 0.24 : 0, w, h);
    stage.speedBlur = 0;
    stage.render(dt, this.at);
  }
  dispose() {
    for (const { v } of this.items) {
      this.stage.scene.remove(v.root);
      v.mood = 'ride';
    }
    this.stage.camera.clearViewOffset();
  }
}
