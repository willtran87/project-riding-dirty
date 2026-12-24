import * as THREE from 'three';
import type { GameAudio, Listen } from '../audio/audio';
import { Score } from '../audio/score';
import { clamp, damp, lerp, sat } from '../core/math';
import { RIDERS } from '../data/career';
import type { TrackId } from '../data/tracks';
import { playerLivery, type Profile } from '../game/save';
import { BikeView } from '../render/bikeview';
import { GLOBALS } from '../render/chunks';
import { Dirt } from '../render/dirt';
import type { Look } from '../render/sky';
import type { Stage } from '../render/stage';
import { POSE as P, POSE_N, SURFACES, type Pose } from '../sim/pose';
import type { FilmUi } from '../ui/film';
import type { World } from '../world/loader';
import { fitFov, type Frame, type Lens } from './camera';
import { fetchReel, lengthOf, sampleTake, type Reel, type Take } from './reel';
import { ACTS, BEAT, beatsOf, elapsed, speedAt, startOf, type Act, type Shot } from './script';

export interface Host {
  stage: Stage;
  audio: GameAudio;
  profile: Profile;
  riders: Map<string, BikeView>;
  /** Swap the scene for another place, ready to draw. */
  scene: (track: TrackId, look: Look) => Promise<World>;
  /** Start building a place that will be needed soon. */
  ahead: (track: TrackId, look: Look) => void;
}
const V = new THREE.Vector3(), X = new THREE.Vector3(0, 1, 0);
/** Film stock, and what the game goes back to. */
const STOCK = { sat: 1.12, con: 1.2, vig: 0.5, grain: 0.03 }, PLAIN = { sat: 1.2, con: 1.16, vig: 0.34, grain: 0.012 };

/** Plays the opening: recorded riding, filmed live by the cameras in script.ts, in time with the score. */
export class Opening {
  /** Skipped or finished: nothing more will be drawn. */
  over = false;
  private reel!: Reel;
  private world!: World;
  private dirt!: Dirt;
  private act: Act | null = null;
  private score: Score | null = null;
  private shot = -1;
  /** Seconds into the act, and when it started on the audio clock. */
  private t = 0;
  private t0 = 0;
  private take: Take | null = null;
  private at = 0;
  private readonly poses: Pose[] = [];
  private readonly before: Pose[] = [];
  private readonly yaw: number[] = [];
  private views: BikeView[] = [];
  private readonly lens: Lens = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 40, roll: 0, fixed: false };
  private readonly focus = new THREE.Vector3();
  private trauma = 0;
  private bolt = 1.4;
  /** Real seconds, so a slow machine does not hold the black cards for longer. */
  private clock = 0;
  private done: () => void = () => undefined;
  private waits: { at: number; go: () => void }[] = [];

  constructor(private readonly host: Host, private readonly ui: FilmUi) {}

  /** Everything the first act needs. The rest is fetched while it plays. */
  async load() {
    const [reel] = await Promise.all([fetchReel('./film/opening.bin'), this.place(ACTS[0])]);
    this.reel = reel;
    this.warmUp(ACTS[0]);
  }
  private async place(a: Act) {
    this.world = await this.host.scene(a.track, a.look);
    this.dirt = new Dirt(this.host.stage, this.world);
  }
  /** Draw each act once behind the black, so its first frame is not a slow one. The words on the black stay up. */
  private warmUp(a: Act) {
    this.act = a;
    this.shot = -1;
    this.t = 0;
    this.draw(0, true);
    this.shot = -1;
  }

  async play() {
    const { audio, stage } = this.host;
    this.score = audio.lend((c, out) => new Score(c, out));
    audio.riding(true);
    stage.post.tune(STOCK);
    this.ui.open();
    try {
      for (const [i, a] of ACTS.entries()) {
        if (!this.over) await this.set(a);
        if (this.over) break;
        const next = ACTS[i + 1];
        if (next && next.track !== a.track) this.host.ahead(next.track, next.look);
        await this.roll(a);
      }
    } finally {
      // leave the stage as the game expects it
      this.over = true;
      audio.riding(false);
      stage.post.tune(PLAIN);
      stage.fade = 1;
      stage.speedBlur = stage.flash = 0;
      for (const v of this.host.riders.values()) {
        stage.scene.remove(v.root);
        v.mood = 'ride';
      }
    }
  }
  skip() {
    if (this.over) return;
    this.over = true;
    this.score?.cut();
    this.ui.dark(true, true);
    this.waits.splice(0).forEach((w) => w.go());
    this.done();
  }

  private wait(sec: number) {
    return this.over ? Promise.resolve() : new Promise<void>((go) => this.waits.push({ at: performance.now() / 1000 + sec, go }));
  }

  /** Black, with a line on it if the act has one, for as long as the next place takes to build. */
  private async set(a: Act) {
    const first = a === ACTS[0];
    this.act = null;
    this.ui.dark(true);
    this.ui.plate('');
    this.ui.line('');
    if (a.id === 'storm') this.host.audio.thunder();
    const held = this.wait(a.hold * BEAT);
    await this.wait(first ? 0 : BEAT);
    if (a.card) this.ui.line(a.card, true);
    if (!first) {
      if (a.track !== this.world.id) await this.place(a);
      // one painter at a time, or the words stutter. Not one a frame: a still, half-hidden page may only get one a second.
      for (const id of new Set(a.shots.flatMap((s) => this.reel[s.take].cast))) if (!this.host.riders.has(id)) {
        this.view(id);
        await new Promise((r) => setTimeout(r, 12));
        if (this.over) return;
      }
      if (!this.over) this.warmUp(a);
      this.act = null;
    }
    await held;
  }
  private roll(a: Act) {
    if (this.over) return Promise.resolve();
    const c = this.host.audio.ctx;
    this.act = a;
    this.shot = -1;
    this.t = 0;
    this.t0 = c ? c.currentTime + 0.05 : 0;
    this.score?.act(a.id, this.t0, beatsOf(a));
    this.ui.line('');
    this.ui.dark(false);
    return new Promise<void>((go) => (this.done = go));
  }

  private view(id: string) {
    const { riders, profile, stage } = this.host;
    let v = riders.get(id);
    if (!v) riders.set(id, (v = new BikeView(stage.assets, id === 'PLAYER' ? playerLivery(profile) : RIDERS.find((r) => r.id === id)!.livery, { texSize: id === 'PLAYER' ? 1024 : 512 })));
    return v;
  }

  // ------------------------------------------------------------------ frame
  frame(real: number) {
    this.clock = performance.now() / 1000;
    for (const w of this.waits.filter((x) => x.at <= this.clock)) {
      this.waits.splice(this.waits.indexOf(w), 1);
      w.go();
    }
    if (!this.act || this.over) return;
    // the band keeps time: drift toward its clock, or jump if a frame took far too long
    const c = this.host.audio.ctx;
    this.t += Math.min(real, 0.1);
    if (this.score && c?.state === 'running') {
      let off = c.currentTime - this.t0 - this.t;
      if (off < -1) {
        // sound came on late: carry on without it
        this.score.cut();
        this.t0 += off;
        off = 0;
      }
      this.t = Math.max(0, this.t + (Math.abs(off) > 0.12 ? off : off * 0.08));
    }
    if (this.t >= beatsOf(this.act) * BEAT) {
      if (this.act !== ACTS[ACTS.length - 1]) this.ui.dark(true);
      this.act = null;
      return this.done();
    }
    this.draw(real);
  }

  /** The shot on screen `t` seconds into an act, and how many beats into it we are. */
  private find(a: Act, t: number) {
    let b = t / BEAT, i = 0;
    while (i < a.shots.length - 1 && b >= a.shots[i].beats) b -= a.shots[i++].beats;
    return { i, b };
  }

  private draw(real: number, hidden = false) {
    const a = this.act!, { i, b } = this.find(a, this.t), s = a.shots[i], { stage, profile } = this.host;
    const cut = i !== this.shot;
    if (cut) this.cutTo(i, s);
    const k = this.take!, was = this.at, now = clamp(k.mark + startOf(s) + elapsed(s.rate, b), 0, lengthOf(k)), dt = Math.max(0, now - was), speed = speedAt(s.rate, b);
    this.at = now;
    const f = this.frameAt(s, b);
    this.pose(now);
    this.views.forEach((v, w) => this.show(v, w, dt));
    this.beats(k, was, now, speed);
    this.film(s, f, real, profile.settings.motion);
    this.effects(s, b, a, dt, speed);
    if (!hidden) {
      this.words(s, b);
      this.listen(s, speed, real);
    }
    const p = this.poses[s.who ?? 0];
    this.focus.set(p[P.X], p[P.Y], p[P.Z]);
    stage.render(dt, this.focus);
  }

  private frameAt(s: Shot, b: number): Frame {
    return { u: sat(b / s.beats), t: b * BEAT, world: this.world, poses: this.poses, views: this.views, yaw: this.yaw, sun: this.host.stage.sky.sunDir, peek: this.peek };
  }
  private readonly there = new Float32Array(POSE_N);
  private readonly peek = (who: number, t: number) => {
    const p = sampleTake(this.take!, who, this.take!.mark + t, this.there);
    return new THREE.Vector3(p[P.X], p[P.Y], p[P.Z]);
  };
  /** Where everyone is, with the twitches taken out of the way they face. */
  private pose(t: number) {
    const k = this.take!;
    for (let w = 0; w < k.cast.length; w++) {
      sampleTake(k, w, t, this.poses[w]);
      let x = 0, z = 0;
      for (const d of [-0.24, -0.12, 0, 0.12, 0.24]) {
        const y = sampleTake(k, w, t + d, this.before[w])[P.YAW];
        x += Math.sin(y);
        z += Math.cos(y);
      }
      this.yaw[w] = Math.atan2(x, z);
    }
  }

  private cutTo(i: number, s: Shot) {
    const { stage } = this.host, k = this.reel[s.take], dirt = stage.view!.dirt.getHex();
    for (const v of this.views) stage.scene.remove(v.root);
    this.shot = i;
    this.take = k;
    this.trauma = 0;
    this.views = k.cast.map((id, w) => {
      const v = this.view(id);
      this.poses[w] ??= new Float32Array(POSE_N);
      this.before[w] ??= new Float32Array(POSE_N);
      v.mood = s.mood ?? 'ride';
      v.dirt = this.act!.id === 'storm' ? 0.3 : 0.1;
      v.setDirtColour(dirt);
      stage.scene.add(v.root);
      return v;
    });
    stage.fx.clear();
    // run the last second before the cut, so bodies have settled and dust is already hanging
    const at = clamp(k.mark + startOf(s), 0, lengthOf(k)), n = 24, from = Math.max(0, at - 1);
    const now = stage.time;
    for (let q = 0; q <= n; q++) {
      const t = lerp(from, at, q / n), dt = q ? (at - from) / n : 0;
      this.pose(t);
      GLOBALS.uTime.value = now - (at - t);
      this.views.forEach((v, w) => this.show(v, w, dt));
    }
    GLOBALS.uTime.value = now;
    this.at = at;
    this.lens.fixed = false;
    s.cam(this.frameAt(s, 0), this.lens);
    this.focus.copy(this.lens.look);
  }

  private show(v: BikeView, w: number, dt: number) {
    const p = this.poses[w], c = this.lens, d = Math.hypot(p[P.X] - c.pos.x, p[P.Y] - c.pos.y, p[P.Z] - c.pos.z), T = this.world.terrain;
    v.root.visible = d < 420;
    if (!v.root.visible) return;
    // a long lens brings everything closer
    const seen = d * Math.tan((c.fov * Math.PI) / 360) * 1.66;
    v.lodDist = 26 * this.host.stage.quality.lod;
    v.update(p, dt, seen, (x, z) => T.height(x, z));
    if (dt > 0 && seen < 80) this.dirt.ride(w, p, v, dt, seen);
  }

  private beats(k: Take, was: number, now: number, speed: number) {
    const a = this.host.audio;
    for (const q of k.beats) {
      if (q.t <= was || q.t > now) continue;
      const p = this.poses[q.who], d = this.lens.pos.distanceTo(V.set(p[P.X], p[P.Y], p[P.Z])), near = 1 - sat(d / 26);
      if (q.type === 'land') {
        this.dirt.burst(p, q.k);
        if (near > 0.45) {
          a.land(q.k * 13 * near, 'clean');
          this.trauma = Math.max(this.trauma, q.k * near * 0.5);
        }
      } else if (q.type === 'splash') {
        this.dirt.splash(p, q.k);
        if (near > 0) a.splash(q.k * near);
      } else if (q.type === 'gate') {
        a.gateDrop();
        this.trauma = 0.35;
      } else {
        this.dirt.boot(this.poses[q.by ?? q.who], p, q.type === 'down');
        if (near <= 0) continue;
        a.kick(near, q.type === 'down' && speed > 0.5);
        if (q.type === 'down') this.trauma = 0.8 * near;
      }
    }
  }

  private film(s: Shot, f: Frame, real: number, motion: boolean) {
    const { camera } = this.host.stage, o = this.lens;
    o.roll = 0;
    o.fixed = false;
    s.cam(f, o);
    o.pos.y = Math.max(o.pos.y, this.world.terrain.height(o.pos.x, o.pos.z) + (o.fixed ? 0.16 : 0.24));
    camera.position.copy(o.pos);
    camera.up.copy(X);
    camera.lookAt(o.look);
    if (o.roll) camera.rotateZ(-o.roll);
    this.trauma = Math.max(0, this.trauma - real * 1.6);
    if (motion) {
      // someone is holding this
      const t = this.clock, n = (a: number, b: number) => Math.sin(t * a + b) * 0.6 + Math.sin(t * a * 2.17 + b * 3.1) * 0.4, h = (s.hand ?? 0.15) * 0.0055 * (o.fov / 40), q = this.trauma * this.trauma * this.host.profile.settings.shake * 0.02;
      camera.rotateX(n(2.3, 1) * h + n(37, 2) * q);
      camera.rotateY(n(1.9, 4) * h + n(41, 5) * q);
      camera.rotateZ(n(1.3, 7) * h * 0.7 + n(31, 9) * q);
    }
    const fov = fitFov(o.fov, camera.aspect);
    if (Math.abs(camera.fov - fov) > 1e-3 || camera.near !== 0.08) {
      camera.fov = fov;
      camera.near = 0.08;
      camera.updateProjectionMatrix();
    }
  }

  private effects(s: Shot, b: number, a: Act, dt: number, speed: number) {
    const { stage, profile, audio } = this.host, st = profile.settings, k = this.take!;
    stage.fade = s.fade ? lerp(s.fade.a, s.fade.b, sat((b - s.fade.from) / (s.fade.to - s.fade.from))) : 1;
    stage.speedBlur = st.motion ? (s.blur ?? 0) * sat(speed) : 0;
    if (s.take === 'gate') stage.view!.props.setGate(sat((this.at - k.mark) * 5));
    else stage.view!.props.setGate(1);
    stage.flash = damp(stage.flash, 0, 5, dt);
    if (a.id !== 'storm') return;
    this.bolt -= dt;
    if (this.bolt > 0) return;
    this.bolt = 3.4;
    if (st.flashes) stage.flash = 1;
    audio.thunder();
  }

  private words(s: Shot, b: number) {
    this.ui.line(s.line && b >= s.line.from && b < s.line.to ? s.line.text : '');
    this.ui.plate(s.plate && b >= s.plate.from ? s.plate.id : '');
    this.ui.title(s.title !== undefined && b >= s.title);
  }

  private readonly ears: Listen = { rpm: 0, throttle: 0, speed: 0, grounded: true, surface: 'PACKED', spin: 0, slide: 0, boost: false, crashed: false, helmet: false, crowd: 0, rain: 0, wind: 0, others: [], own: 0 };
  /** What the camera hears. Slowed time sounds slower, and a frozen frame is silent. */
  private listen(s: Shot, speed: number, real: number) {
    const l = this.ears, stage = this.host.stage, who = s.who ?? 0, p = this.poses[who], e = stage.camera.matrixWorld.elements, c = this.lens.pos, slow = sat(speed) ** 0.6, own = (s.ear ?? 0) * sat(speed * 2);
    l.own = own;
    l.rpm = p[P.RPM] * slow;
    l.throttle = p[P.THR];
    l.speed = Math.abs(p[P.VT]) * own * speed;
    l.grounded = p[P.AIR] < 0.05;
    l.surface = SURFACES[p[P.SURF]] ?? 'PACKED';
    l.spin = p[P.SPIN];
    l.slide = p[P.SLIDE];
    l.crashed = p[P.CRASH] > 0;
    l.rain = stage.sky.look.rain;
    l.wind = this.act!.id === 'dawn' ? 3.2 : stage.sky.look.wind;
    l.crowd = this.act!.id === 'gate' && speed > 0.5 ? 0.5 : 0;
    l.others = this.poses.slice(0, this.take!.cast.length).map((q, i) => {
      const dx = q[P.X] - c.x, dz = q[P.Z] - c.z, d = Math.hypot(dx, dz) || 1;
      return { i, rpm: q[P.RPM] * slow, throttle: q[P.THR], dist: speed > 0.05 && q[P.CRASH] <= 0 ? d : 999, pan: (dx * e[0] + dz * e[2]) / d, closing: ((Math.sin(q[P.YAW]) * dx + Math.cos(q[P.YAW]) * dz) / d) * q[P.VT] * speed };
    }).filter((o) => own < 0.5 || o.i !== who).sort((x, y) => x.dist - y.dist).slice(0, 3);
    this.host.audio.update(l, real);
  }

  /** Stops on one frame, for checking a shot: act, then beats into it. Plays the shot up to there, so falls look right. */
  still(act: number, beat: number) {
    const a = (this.act = ACTS[act]), to = beat * BEAT, { i, b } = this.find(a, to);
    if (i !== this.shot || to < this.t) {
      this.shot = -1;
      this.t = to - b * BEAT + 1e-4;
      this.draw(0);
    }
    const n = Math.ceil((to - this.t) * 60), dt = (to - this.t) / n;
    for (let q = 0; q < n; q++) {
      this.t += dt;
      this.draw(dt);
    }
    this.act = null;
  }
}
