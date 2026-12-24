import * as THREE from 'three';
import type { GameAudio, Listen } from '../audio/audio';
import { damp, lerp, sat, smooth } from '../core/math';
import { BikeView } from '../render/bikeview';
import { CAM_MODES, CameraRig, type CamMode } from '../render/camera';
import { solidMaterial } from '../render/flora';
import { Headlights } from '../render/headlights';
import { lookFor, type Look } from '../render/sky';
import type { Stage } from '../render/stage';
import type { World } from '../world/loader';
import { COM_H } from '../sim/bike';
import { encodeGhost, Ghost, SPLIT, type GhostData } from '../sim/ghost';
import { lerpPose, POSE as P, POSE_N, Recorder, SURFACES, type Pose } from '../sim/pose';
import { Race, STEP, type RaceOptions } from '../sim/race';
import { SURFACE } from '../world/course';
import type { Input } from './input';
import { loadGhost, playerLivery, type Profile } from './save';
import type { Hud } from '../ui/hud';

export type Mode = 'LIVE' | 'REPLAY' | 'PHOTO';
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3(), C1 = new THREE.Color();
const TINT: Partial<Record<(typeof SURFACES)[number], number>> = { SAND: 0xd8b27a, MUD: 0x3d2b1c, GRASS: 0x6d6238, GRAVEL: 0x8d8478, ROCK: 0x8d8478 };

/** Events with nothing to race a ghost along. */
const NO_GHOST = ['LESSON', 'FREESTYLE', 'SALVAGE', 'ELIMINATION', 'TAKEDOWN'];

/** A running event on screen: steps the race, draws it, and turns what happens into sound, dirt and shake. */
export class Session {
  readonly race: Race;
  readonly rig: CameraRig;
  readonly rec: Recorder;
  readonly shown: Pose[] = [];
  mode: Mode = 'LIVE';
  paused = false;
  /** Replay clock and controls. */
  t = 0;
  rate = 1;
  playing = true;
  focus = 0;
  photo = { yaw: 0.6, pitch: 0.12, dist: 5, fov: 45, x: 0, y: 0, z: 0 };
  ghostDelta: number | null = null;
  readonly splits: number[] = [0];
  bestLap: { from: number; time: number; splits: number[] } | null = null;
  readonly ghost: Ghost | null;
  onOver: () => void = () => undefined;
  private readonly views: BikeView[] = [];
  private ghostView: BikeView | null = null;
  private readonly ghostPose: Pose = new Float32Array(POSE_N);
  private readonly looks: Look[];
  private acc = 0;
  private recAcc = 0;
  private slow = 0;
  private crowd = 0;
  private crowdT = 0;
  private envT = 0;
  private wetFrom = -1;
  private bolt = 6;
  private finishYaw = 0;
  /** Seconds of confetti left, and the finish line it is fired along: x, z, heading. */
  private party = 0;
  private readonly partyAt = [0, 0, 0];
  private readonly prevAir: number[] = [];
  private readonly prevX: number[] = [];
  private readonly lapSplits: number[] = [];
  private readonly props = new THREE.Group();
  /** Lights on the bikes, for a trail at night. */
  private readonly heads: Headlights | null = null;
  private readonly crates: THREE.Object3D[] = [];
  private readonly focusV = new THREE.Vector3();
  private readonly mats: THREE.Material[] = [];

  constructor(readonly stage: Stage, readonly world: World, readonly profile: Profile, readonly input: Input, readonly audio: GameAudio, readonly hud: Hud, opt: RaceOptions, cache: Map<string, BikeView>) {
    this.race = new Race(opt, world.course, world.terrain, world.scenery.colliders);
    this.rig = new CameraRig(stage.camera);
    this.applySettings();
    this.looks = this.race.weathers.map((w) => lookFor(world.id, w));
    this.rec = new Recorder(this.race.entrants.length);
    const dirt = stage.view!.dirt.getHex();
    for (const e of this.race.entrants) {
      const key = e.rider ? e.id : 'PLAYER';
      let v = cache.get(key);
      if (!v) cache.set(key, (v = new BikeView(stage.assets, e.rider ? e.rider.livery : playerLivery(profile), { texSize: e.rider ? 512 : 1024 })));
      v.mood = 'ride';
      v.dirt = 0.06;
      v.lodDist = 20 * stage.quality.lod;
      v.shadowDist = stage.quality.shadowRider;
      v.setDirtColour(dirt);
      v.root.visible = true;
      this.views.push(v);
      stage.scene.add(v.root);
      this.shown.push(new Float32Array(POSE_N));
      this.prevAir.push(0);
      this.prevX.push(e.bike.x);
    }
    this.ghost = profile.settings.ghost && !NO_GHOST.includes(opt.event.format) ? Ghost.parse(loadGhost(opt.event.id)) : null;
    if (this.ghost) {
      this.ghostView = new BikeView(stage.assets, playerLivery(profile), { ghost: true, texSize: 256 });
      stage.scene.add(this.ghostView.root);
    }
    if (this.looks[0].stars > 0.5 && world.id !== 'MESA') {
      this.heads = new Headlights(this.views.length);
      stage.scene.add(this.heads.mesh);
    }
    this.buildCrates();
    stage.scene.add(this.props);
    stage.view!.props.setGate(this.race.gate);
    stage.view!.props.setWay(!!opt.event.reverse);
    this.rec.push(this.race.poses);
    hud.start(this);
    audio.riding(true);
    audio.intensity(2);
  }

  applySettings() {
    const s = this.profile.settings;
    this.rig.mode = s.camera;
    this.rig.fovBase = s.fov;
    this.rig.shakeScale = s.motion ? s.shake : 0;
  }

  private buildCrates() {
    if (!this.race.crates.length) return;
    const mat = solidMaterial({}), a = this.stage.assets.props;
    const beam = new THREE.MeshBasicMaterial({ color: 0xffc61a, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    beam.customProgramCacheKey = () => 'beam';
    beam.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvH = position.y / 26. + .5;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <opaque_fragment>', 'diffuseColor.a *= pow(clamp(1. - vH, 0., 1.), 1.6);\n#include <opaque_fragment>');
    };
    this.mats.push(mat, beam);
    const cyl = new THREE.CylinderGeometry(0.7, 0.9, 26, 20, 1, true);
    for (const c of this.race.crates) {
      const g = new THREE.Group(), box = new THREE.Mesh((a.toolchest ?? a.barrel).solid!, mat), b = new THREE.Mesh(cyl, beam);
      box.castShadow = true;
      b.position.y = 13;
      g.add(box, b);
      g.position.set(c.x, c.y, c.z);
      this.props.add(g);
      this.crates.push(g);
    }
  }

  get live() {
    return this.mode === 'LIVE';
  }
  /** Race clock to recording clock. */
  private get recT() {
    return (this.rec.frames - 1) / this.rec.hz;
  }

  // -------------------------------------------------------------- frame
  frame(real: number) {
    const dt = Math.min(real, 0.1);
    if (this.mode === 'PHOTO') this.photoFrame(real);
    else if (this.mode === 'REPLAY') this.replayFrame(dt);
    else if (!this.paused) this.liveFrame(dt);
    else this.draw(0, 0);
  }

  private liveFrame(dt: number) {
    const race = this.race, me = race.player;
    this.slow = Math.max(0, this.slow - dt);
    const ts = this.slow > 0 ? lerp(1, 0.34, smooth(0, 0.7, this.slow)) : 1;
    this.acc = Math.min(this.acc + dt * ts, 0.11);
    const c = this.input.controls(dt, me.bike.grounded);
    while (this.acc >= STEP) {
      race.step(c);
      c.flow = c.tech = c.kick = false;
      c.shift = 0;
      this.acc -= STEP;
      this.recAcc += STEP;
      if (this.recAcc >= 1 / this.rec.hz) {
        this.recAcc -= 1 / this.rec.hz;
        this.rec.push(race.poses);
      }
      this.track();
    }
    const u = this.acc / STEP;
    for (let i = 0; i < this.shown.length; i++) lerpPose(race.prev[i], race.poses[i], u, this.shown[i]);
    race.gate = race.state === 'GATE' ? 0 : Math.min(1, race.gate + dt * 5);
    this.stage.view!.props.setGate(race.gate);
    this.events();
    this.camera(dt * ts);
    this.draw(dt, dt * ts);
    this.sound(dt);
    this.hud.update(this, dt);
  }

  /** Split times for the live gap to your best. */
  private track() {
    const me = this.race.player, lapMode = this.race.opt.event.medalBy === 'lap', list = lapMode ? this.lapSplits : this.splits;
    if (this.race.state !== 'RUN' || me.finish !== null) return;
    const prog = lapMode ? me.prog - (me.lap - 1) * this.race.lapLength : me.prog, time = lapMode ? this.race.time - me.lapStart : this.race.time;
    if (lapMode && prog < SPLIT && list.length > 3) list.length = 0;
    if (!list.length) list.push(0);
    while (prog >= list.length * SPLIT) list.push(time);
    this.ghostDelta = this.ghost ? this.ghost.delta(prog, time) : null;
  }

  private events() {
    const race = this.race, a = this.audio, rig = this.rig, h = this.hud, me = race.player, st = this.profile.settings;
    for (const { e, who } of race.bikeEvents) {
      const i = race.entrants.indexOf(who), mine = who === me;
      if (e.type === 'land' && e.air > 0.25) this.burst(i, sat(e.impact / 13));
      if (e.type === 'splash') this.splash(i, sat(e.speed / 14));
      if (e.type === 'crash') this.burst(i, 1);
      if (!mine) {
        if (e.type === 'crash') a.excite(0.25);
        continue;
      }
      switch (e.type) {
        case 'land':
          if (e.air < 0.16) break;
          a.land(e.impact, e.grade);
          rig.shake(e.grade === 'rough' ? 0.5 : 0.1 + sat(e.impact / 16) * 0.3);
          this.input.rumble(sat(e.impact / 12), 0.4, 110 + e.impact * 8);
          if (e.air > 1.1 && e.grade !== 'rough') a.excite(0.45);
          break;
        case 'crash': a.crash(); rig.shake(0.95); this.input.rumble(1, 1, 380); a.excite(0.5); break;
        case 'respawn': rig.reset(); break;
        case 'bump': a.thud(sat(e.speed / 9)); rig.shake(0.25); this.input.rumble(0.6, 0.3, 90); break;
        case 'boost': a.boost(e.mode); if (st.motion) rig.punch(e.mode === 'SURGE' ? 0.9 : 0.4); h.flow(e.mode); break;
        case 'denied': a.denied(); h.flowDenied(); break;
        case 'preload': a.preload(e.power); break;
        case 'tech': a.preload(0.5); h.tech(e.kind); break;
        case 'shift': a.shift(); break;
        case 'splash': a.splash(sat(e.speed / 12)); break;
        case 'kick': a.swing(); break;
      }
    }
    race.bikeEvents.length = 0;
    for (const e of race.events) {
      switch (e.type) {
        case 'gate': a.gateDrop(); this.input.rumble(0.8, 0.5, 200); break;
        case 'launch': if (e.quality > 0.9 && st.motion) rig.punch(1); break;
        case 'style': if (e.scored.points) a.score(e.scored.chain, e.scored.points > 1400); break;
        case 'lap': {
          a.lap();
          a.excite(0.5);
          if (e.best) this.keepLap(e.time);
          break;
        }
        case 'pass': a.pass(e.up); break;
        case 'pickup': a.score(e.n, true); this.crates.forEach((c, i) => (c.visible = !race.crates[i].got)); break;
        case 'contact': a.thud(sat(e.speed / 8)); rig.shake(0.22); this.input.rumble(0.5, 0.5, 80); break;
        case 'kick': {
          const p = this.shown[race.entrants.indexOf(e.to)], q = this.shown[race.entrants.indexOf(e.by)], me_ = e.by === me || e.to === me;
          const near = me_ ? 1 : 1 - sat(Math.hypot(p[P.X] - this.shown[0][P.X], p[P.Z] - this.shown[0][P.Z]) / 28);
          if (near <= 0) break;
          a.kick(near * (me_ ? 1 : 0.5), e.down);
          // dust off their gear where the boot lands
          V1.set(lerp(p[P.X], q[P.X], 0.35), p[P.Y] + 0.32, lerp(p[P.Z], q[P.Z], 0.35));
          this.stage.fx.burst(V1, e.down ? 0.4 : 0.22, this.tintFor(p, this.tint), 0.75);
          if (!me_) break;
          if (e.down) a.excite(0.4);
          rig.shake(e.to === me ? 0.55 : 0.22);
          this.input.rumble(e.to === me ? 0.9 : 0.5, 0.4, e.to === me ? 180 : 90);
          break;
        }
        case 'finish': {
          const won = race.opt.event.medalBy === 'place' ? e.place === 1 : race.medal() > 0;
          if (me.best !== null && me.laps[me.laps.length - 1] === me.best) this.keepLap(me.best);
          a.finish(won);
          this.finishYaw = 0;
          if (st.motion) this.slow = 1.2;
          if (st.motion && (race.opt.event.medalBy === 'place' ? won : race.medal() === 3) && race.opt.event.format !== 'LESSON') {
            this.party = 0.55;
            this.partyAt.splice(0, 3, me.bike.x, me.bike.z, me.bike.yaw);
          }
          this.views[0].mood = race.opt.event.medalBy === 'place' && e.place > 3 ? 'ride' : 'cheer';
          break;
        }
        case 'over': this.onOver(); break;
      }
      h.event(e, this);
    }
    race.events.length = 0;
    const close = race.gaps(), final = race.totalLaps > 1 && me.lap === race.totalLaps;
    const hot = me.bike.boost > 0 || race.opt.event.format === 'TAKEDOWN' || final || race.style.chain > 2 || (race.time > 12 && ((close.ahead && close.ahead.gap < 0.7) || (close.behind && close.behind.gap < 0.6)));
    a.intensity(me.finish !== null ? 2 : hot ? 3 : 2);
  }
  private keepLap(time: number) {
    const me = this.race.player;
    if (this.race.opt.event.medalBy !== 'lap') return;
    this.bestLap = { from: this.recT - time, time, splits: this.lapSplits.slice() };
    void me;
  }

  /** The run to race against next time, if this one was worth keeping. */
  ghostData(): GhostData | null {
    const r = this.race;
    if (NO_GHOST.includes(r.opt.event.format)) return null;
    if (r.opt.event.medalBy === 'lap') return this.bestLap ? encodeGhost(this.rec, 0, this.bestLap.from, this.bestLap.time, this.bestLap.splits) : null;
    const t = r.player.finish;
    return t === null ? null : encodeGhost(this.rec, 0, r.dropAt, t + 0.4, this.splits);
  }

  // -------------------------------------------------------------- camera
  private camera(dt: number) {
    const race = this.race, p = this.shown[0], { terrain, course } = this.world, cam = this.stage.camera, st = this.profile.settings;
    const head = this.rig.mode === 'HELMET' ? this.views[0].boneWorld('head', V3) : null;
    this.views.forEach((v, i) => (v.hideHead = i === 0 && !!head));
    this.rig.lookBack = this.input.looking && race.player.finish === null;
    if (race.player.finish !== null || race.player.out) {
      // drift around the rider after the flag
      this.finishYaw += dt * 0.42;
      const yaw = p[P.YAW] + 0.5 + this.finishYaw, d = 4.6 + Math.min(2, this.finishYaw);
      V1.set(p[P.X] + Math.sin(yaw) * d, p[P.Y] + 0.9, p[P.Z] + Math.cos(yaw) * d);
      V1.y = Math.max(V1.y, terrain.height(V1.x, V1.z) + 0.6);
      const k = 1 - Math.exp(-3.4 * dt);
      cam.position.lerp(V1, k);
      cam.position.y = Math.max(cam.position.y, terrain.height(cam.position.x, cam.position.z) + 0.4);
      cam.up.set(0, 1, 0);
      cam.lookAt(p[P.X], p[P.Y] + 0.35, p[P.Z]);
      cam.fov = damp(cam.fov, 52, 2, dt);
      cam.updateProjectionMatrix();
      return;
    }
    this.rig.follow(p, dt, terrain, course, head, this.views[0].thrown);
    const intro = race.dropAt - 1.3;
    if (st.motion && race.state === 'GATE' && race.clock < intro && this.rig.mode !== 'HELMET') {
      // walk down the gate, then settle in behind
      const u = smooth(0, 1, race.clock / intro), w = 1 - u, yaw = p[P.YAW] + w * 2.5, d = lerp(3.4, 4.55, u);
      // the riders either side are in the way: go over their heads
      const over = Math.exp(-(((w * 2.5 - Math.PI / 2) / 0.62) ** 2)) * 1.55;
      V1.set(p[P.X] + Math.sin(yaw) * d, p[P.Y] + lerp(0.25, 1.72, u) + over, p[P.Z] + Math.cos(yaw) * d);
      V1.y = Math.max(V1.y, terrain.height(V1.x, V1.z) + 0.35);
      cam.getWorldDirection(V2).multiplyScalar(6).add(cam.position);
      cam.position.lerpVectors(cam.position, V1, sat(w * 6));
      V2.lerp(V3.set(p[P.X], p[P.Y] + 0.5, p[P.Z]), sat(w * 2.5));
      cam.lookAt(V2);
      cam.fov = lerp(cam.fov, 48, w);
      cam.updateProjectionMatrix();
    }
  }
  nextCamera() {
    const list: CamMode[] = this.live ? CAM_MODES.filter((m) => m !== 'TV') : ['TV', 'CHASE', 'CLOSE', 'HELMET'];
    this.rig.mode = list[(list.indexOf(this.rig.mode) + 1) % list.length];
    this.rig.reset();
    if (this.live) this.profile.settings.camera = this.rig.mode as 'CHASE' | 'CLOSE' | 'HELMET';
    return this.rig.mode;
  }

  // -------------------------------------------------------------- drawing
  private draw(dt: number, sdt: number) {
    const { stage } = this, cam = stage.camera, H = (x: number, z: number) => this.world.terrain.height(x, z);
    cam.updateMatrixWorld();
    for (let i = 0; i < this.views.length; i++) {
      const p = this.shown[i], v = this.views[i], d = Math.hypot(p[P.X] - cam.position.x, p[P.Z] - cam.position.z);
      const gone = this.live && this.race.entrants[i].out > 0 && i > 0 && Math.abs(p[P.VT]) < 1.5;
      v.root.visible = !gone && d < 520;
      if (!v.root.visible) continue;
      if (sdt > 0 || !this.live) v.update(p, sdt, d, H);
      if (sdt > 0) this.dirtFx(i, p, sdt, d);
    }
    this.drawGhost(sdt);
    this.weather(dt);
    if (this.heads) {
      this.heads.update(this.shown, (i) => this.views[i].root.visible && !this.views[i].thrown, this.looks[0].fogD, innerHeight);
      // the bike the camera is on comes first: its headlight is the real one
      stage.view!.beams = this.heads.beams.filter((_, i) => i !== this.focus);
      stage.view!.beams.unshift(this.heads.beams[this.focus]);
    }
    const me = this.shown[this.focus];
    this.focusV.set(me[P.X], me[P.Y], me[P.Z]);
    for (const c of this.crates) c.children[0].rotation.y += dt * 0.9;
    const v = me[P.VT], blur = this.profile.settings.motion && this.rig.mode !== 'TV' ? sat((v - 18) / 22) * 0.55 + (me[P.BOOST] === 1 ? 0.6 : 0) : 0;
    stage.speedBlur = this.mode === 'PHOTO' ? 0 : damp(stage.speedBlur, blur, 6, dt);
    if (this.party > 0 && sdt > 0) {
      // pairs of cannons down the straight, so the winner rides through the paper
      this.party -= sdt;
      const [x, z, yaw] = this.partyAt, fx = -Math.sin(yaw), fz = -Math.cos(yaw);
      for (let d = 9; d < 40; d += 7.5) {
        for (const side of [-1, 1]) {
          V1.set(x + fx * d - fz * 5 * side, 0, z + fz * d + fx * 5 * side);
          V1.y = H(V1.x, V1.z) + 0.3;
          stage.fx.confetti(V1, fz * side, -fx * side, sdt);
        }
      }
    }
    if (this.looks[0].wind > 1.2 && dt > 0) stage.fx.drift(cam.position, this.looks[0].wind - 1, stage.view!.dirt, dt, H);
    stage.render(dt, this.focusV);
  }

  private drawGhost(dt: number) {
    const g = this.ghost, v = this.ghostView, r = this.race;
    if (!g || !v) return;
    const lap = r.opt.event.medalBy === 'lap', t = lap ? r.time - r.player.lapStart : r.time;
    v.root.visible = this.live && r.state === 'RUN' && t < g.data.time && r.player.finish === null;
    if (!v.root.visible) return;
    g.sample(t, this.ghostPose);
    const me = this.shown[0], d = Math.hypot(this.ghostPose[P.X] - me[P.X], this.ghostPose[P.Z] - me[P.Z]);
    v.root.visible = d > 1.4;
    v.update(this.ghostPose, dt, 30);
  }

  private weather(dt: number) {
    const w = this.race.weather(), s = this.stage;
    if (this.live && this.race.weathers.length > 1 && this.race.weatherT < 1) {
      const i = this.race.weatherIx;
      this.envT -= dt;
      const env = this.envT <= 0;
      if (env) this.envT = 1.2;
      s.blendLook(this.looks[Math.max(0, i - 1)], this.looks[i], w.t, env);
      this.wetFrom = i;
    } else if (this.wetFrom >= 0 && this.race.weatherT >= 1) {
      s.setLook(this.looks[this.race.weatherIx]);
      this.wetFrom = -1;
    }
    s.flash = Math.max(0, s.flash - dt * 3.4);
    if (w.to === 'STORM' && dt > 0) {
      this.bolt -= dt;
      if (this.bolt < 0) {
        this.bolt = 7 + Math.random() * 12;
        if (this.profile.settings.flashes) s.flash = 0.7 + Math.random() * 0.4;
        this.audio.thunder();
      }
    }
  }

  private tintFor(p: Pose, out: THREE.Color) {
    const t = TINT[SURFACES[p[P.SURF]]];
    out.copy(this.stage.view!.dirt);
    return t === undefined ? out : out.lerp(C1.set(t), 0.75);
  }
  private readonly tint = new THREE.Color();
  private get dry() {
    return 1 - this.stage.sky.look.wet;
  }

  private dirtFx(i: number, p: Pose, dt: number, dist: number) {
    const moved = Math.abs(p[P.X] - this.prevX[i]);
    this.prevX[i] = p[P.X];
    const air = p[P.AIR];
    if (!this.live && this.prevAir[i] > 0.35 && air === 0) this.burst(i, sat(this.prevAir[i] / 1.6));
    this.prevAir[i] = air;
    if (dist > 95 || moved > 4) return;
    const surf = SURFACES[p[P.SURF]], fx = this.stage.fx, v = this.views[i], sp = SURFACE[surf], vt = p[P.VT], tint = this.tintFor(p, this.tint);
    const T = this.world.terrain, yaw = p[P.YAW], far = dist > 45 ? 0.4 : 1;
    if (p[P.GR] && vt > 1.5 && p[P.CRASH] <= 0) {
      v.point(0, -COM_H, 0.8, V1);
      V1.y = T.height(V1.x, V1.z) + 0.03;
      V2.set(Math.sin(yaw) - Math.cos(yaw) * p[P.SLIDE] * Math.sign(p[P.VL]) * 0.6, 0, Math.cos(yaw) + Math.sin(yaw) * p[P.SLIDE] * Math.sign(p[P.VL]) * 0.6);
      const amt = sat(p[P.SPIN] * 0.85 + p[P.THR] * 0.2 * sat(vt / 7) + p[P.SLIDE] * 0.55) * sp.roost;
      if (surf === 'WATER') {
        if (Math.random() < dt * 24 * far) fx.splash(V1, sat(vt / 16) * 0.5);
      } else if (amt > 0.05) fx.roost(V1, V2, amt * far, tint, surf === 'MUD' ? 0 : this.dry, dt);
      if (surf !== 'MUD' && surf !== 'WATER') fx.puff(V1, V2, sat(vt / 24) * 0.2 * this.dry * sp.roost * far, tint, dt, 1);
      if (surf !== 'WATER' && surf !== 'ROCK') fx.marks.add(i * 2, V1.x, V1.y, V1.z, Math.cos(yaw), -Math.sin(yaw), 0.065 + p[P.SLIDE] * 0.03, 0.55 + amt * 0.4);
      v.dirt = Math.min(0.6, v.dirt + dt * 0.0035 * sp.roost * (surf === 'MUD' ? 6 : 1));
      if (surf === 'WATER') v.dirt = Math.max(0.05, v.dirt - dt * 0.25);
    }
    if (p[P.GF] && vt > 1.5 && p[P.CRASH] <= 0 && dist < 45 && surf !== 'WATER') {
      v.point(0, -COM_H, -0.72, V1);
      fx.marks.add(i * 2 + 1, V1.x, T.height(V1.x, V1.z) + 0.03, V1.z, Math.cos(yaw), -Math.sin(yaw), 0.045, 0.5);
    }
    if (p[P.CRASH] > 0 && p[P.CRASH] < 0.9 && vt > 3) {
      V1.set(p[P.X], T.height(p[P.X], p[P.Z]) + 0.1, p[P.Z]);
      fx.puff(V1, V2.set(0, 0, 0), 0.9 * this.dry, tint, dt, 1);
    }
  }
  private burst(i: number, k: number) {
    const p = this.shown[i], c = this.stage.camera.position;
    if (Math.hypot(p[P.X] - c.x, p[P.Z] - c.z) > 80) return;
    V1.set(p[P.X], this.world.terrain.height(p[P.X], p[P.Z]) + 0.05, p[P.Z]);
    if (SURFACES[p[P.SURF]] === 'WATER') this.stage.fx.splash(V1, 0.4 + k);
    else this.stage.fx.burst(V1, 0.25 + k * 0.8, this.tintFor(p, this.tint), this.dry);
  }
  private splash(i: number, k: number) {
    const p = this.shown[i];
    this.stage.fx.splash(V1.set(p[P.X], p[P.Y] - 0.5, p[P.Z]), 0.4 + k);
  }

  // -------------------------------------------------------------- sound
  private readonly listen: Listen = { rpm: 0, throttle: 0, speed: 0, grounded: true, surface: 'PACKED', spin: 0, slide: 0, boost: false, crashed: false, helmet: false, crowd: 0, rain: 0, wind: 0, others: [] };
  private sound(dt: number) {
    const f = this.shown[this.focus], l = this.listen, cam = this.stage.camera;
    this.crowdT -= dt;
    if (this.crowdT <= 0) {
      this.crowdT = 0.25;
      let c = 0;
      for (const q of this.world.scenery.fans) c += 1 / (1 + ((q.x - f[P.X]) ** 2 + (q.z - f[P.Z]) ** 2) / 260);
      this.crowd = sat(c / 26);
    }
    const race = this.race, gate = this.live && race.state === 'GATE';
    l.rpm = gate ? 0.12 + race.revs * 0.85 : f[P.RPM];
    l.throttle = f[P.THR];
    l.speed = Math.abs(f[P.VT]);
    l.grounded = f[P.AIR] < 0.05;
    l.surface = SURFACES[f[P.SURF]] ?? 'PACKED';
    l.spin = f[P.SPIN];
    l.slide = f[P.SLIDE];
    l.boost = f[P.BOOST] === 1;
    l.crashed = f[P.CRASH] > 0;
    l.helmet = this.rig.mode === 'HELMET';
    l.crowd = this.crowd;
    l.rain = this.stage.sky.look.rain;
    l.wind = this.stage.sky.look.wind;
    const rx = cam.matrixWorld.elements[0], rz = cam.matrixWorld.elements[2];
    l.others = this.shown
      .map((p, i) => {
        const dx = p[P.X] - f[P.X], dz = p[P.Z] - f[P.Z], d = Math.hypot(dx, dz) || 1;
        const rvx = -Math.sin(f[P.YAW]) * f[P.VT] + Math.sin(p[P.YAW]) * p[P.VT], rvz = -Math.cos(f[P.YAW]) * f[P.VT] + Math.cos(p[P.YAW]) * p[P.VT];
        return { i, rpm: gate ? 0.45 + 0.25 * Math.sin(race.clock * (3 + i * 0.7) + i) : p[P.RPM], throttle: gate ? 0.7 : p[P.THR], dist: d, pan: (dx * rx + dz * rz) / d, closing: (rvx * dx + rvz * dz) / d };
      })
      .filter((o) => o.i !== this.focus)
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 3);
    this.audio.update(l, dt);
  }

  // -------------------------------------------------------------- replay and photo
  startReplay() {
    this.mode = 'REPLAY';
    this.t = Math.max(0, this.race.dropAt - 0.8);
    this.rate = 1;
    this.playing = true;
    this.focus = 0;
    this.rig.mode = 'TV';
    this.rig.reset();
    this.stage.fx.marks.clear();
    if (this.race.weathers.length > 1) this.stage.setLook(this.looks[0]);
    this.views.forEach((v) => (v.mood = 'ride'));
    this.muck ??= this.views.map((v) => v.dirt);
    this.audio.riding(true);
    this.audio.intensity(1);
  }
  /** How dirty everyone was when the race ended. A replay starts clean again. */
  private muck: number[] | null = null;
  seek(t: number) {
    this.t = Math.max(0, Math.min(this.rec.duration, t));
    this.rig.reset();
  }
  setFocus(d: number) {
    const n = this.views.length;
    this.focus = (this.focus + d + n) % n;
    this.rig.reset();
  }
  private replayFrame(dt: number) {
    const k = this.playing ? this.rate : 0;
    this.t += dt * k;
    if (this.t >= this.rec.duration) this.t = Math.max(0, this.race.dropAt - 0.8);
    for (let i = 0; i < this.shown.length; i++) this.rec.sample(i, this.t, this.shown[i]);
    this.stage.view!.props.setGate(sat((this.t - this.race.dropAt) * 5));
    const f = this.shown[this.focus], head = this.rig.mode === 'HELMET' ? this.views[this.focus].boneWorld('head', V3) : null;
    this.views.forEach((v, i) => {
      v.hideHead = i === this.focus && !!head;
      v.dirt = lerp(0.06, this.muck![i], this.t / this.rec.duration);
    });
    this.rig.lookBack = false;
    this.rig.follow(f, dt * Math.max(k, 0.001), this.world.terrain, this.world.course, head);
    this.draw(dt, dt * k);
    if (k > 0) this.sound(dt);
  }

  startPhoto() {
    const p = this.shown[this.focus], c = this.stage.camera.position, dx = c.x - p[P.X], dy = c.y - p[P.Y], dz = c.z - p[P.Z], d = Math.min(12, Math.hypot(dx, dy, dz));
    this.photo = { yaw: Math.atan2(dx, dz), pitch: Math.asin(Math.max(-0.4, Math.min(1, dy / (d || 1)))), dist: Math.max(1.6, d), fov: 45, x: 0, y: 0, z: 0 };
    this.mode = 'PHOTO';
    this.audio.riding(false);
  }
  /** For showing off a frozen moment without the interface. */
  private photoFrame(dt: number) {
    const p = this.shown[this.focus], q = this.photo, cam = this.stage.camera, T = this.world.terrain;
    const x = p[P.X] + q.x, y = p[P.Y] + 0.2 + q.y, z = p[P.Z] + q.z, c = Math.cos(q.pitch);
    cam.position.set(x + Math.sin(q.yaw) * q.dist * c, y + Math.sin(q.pitch) * q.dist, z + Math.cos(q.yaw) * q.dist * c);
    cam.position.y = Math.max(cam.position.y, T.height(cam.position.x, cam.position.z) + 0.2);
    cam.up.set(0, 1, 0);
    cam.lookAt(x, y, z);
    cam.fov = q.fov;
    cam.updateProjectionMatrix();
    this.draw(0, 0);
    void dt;
  }

  dispose() {
    const s = this.stage.scene;
    for (const v of this.views) s.remove(v.root);
    if (this.ghostView) {
      s.remove(this.ghostView.root);
      this.ghostView.dispose();
    }
    s.remove(this.props);
    if (this.heads) {
      s.remove(this.heads.mesh);
      this.heads.dispose();
      if (this.stage.view) this.stage.view.beams = [];
    }
    this.mats.forEach((m) => m.dispose());
    this.stage.flash = this.stage.speedBlur = 0;
    this.audio.riding(false);
    this.hud.stop();
  }
}
