import { approach, clamp, damp, lerp, sat, smooth, wrapPi } from '../core/math';
import type { SurfaceKind } from '../data/tracks';
import type { Colliders } from '../world/colliders';
import { SURFACE, type Course, type Proj } from '../world/course';
import type { Terrain } from '../world/terrain';

export const G = 15;
export const WHEELBASE = 1.48;
const HALF = WHEELBASE / 2;
export const COM_H = 0.62;
const R_F = 0.352;
const R_R = 0.342;
export const TRAVEL = 0.32;
export const SAG = 0.1;
const K = G / 2 / SAG;
const INERTIA = 0.44;

export type TrickId = 'NO_HANDER' | 'CAN_CAN' | 'SUPERMAN' | 'SEAT_GRAB' | 'SPIN';

export interface Controls {
  throttle: number;
  brake: number;
  /** + steers right. */
  steer: number;
  /** + leans forward (nose down in the air). */
  lean: number;
  preload: boolean;
  trick: TrickId | null;
  /** Edge-triggered. */
  flow: boolean;
  tech: boolean;
  /** Boot out at whoever is alongside. Edge-triggered. */
  kick: boolean;
  shift: number;
}
export const idle = (): Controls => ({ throttle: 0, brake: 0, steer: 0, lean: 0, preload: false, trick: null, flow: false, tech: false, kick: false, shift: 0 });

export interface BikeSpec {
  accel: number;
  vmax: number;
  grip: number;
  brake: number;
  /** Suspension quality: absorbs rough ground and bad landings. */
  susp: number;
  air: number;
  stability: number;
  /** 0 pro .. 1 fully assisted */
  assist: number;
  manual: boolean;
}
export const STOCK: BikeSpec = { accel: 8.6, vmax: 27.5, grip: 1, brake: 11, susp: 1, air: 1, stability: 1, assist: 0.55, manual: false };

export type BikeEvent =
  | { type: 'takeoff'; vy: number }
  | { type: 'land'; quality: number; grade: 'perfect' | 'clean' | 'rough'; air: number; impact: number; dist: number; flips: number; spins: number; trick: TrickId | null; whip: number; scrub: boolean }
  | { type: 'crash'; reason: string; speed: number; kicked: boolean }
  | { type: 'respawn' }
  | { type: 'kick' }
  | { type: 'bump'; speed: number; soft: boolean; id: number }
  | { type: 'boost'; mode: FlowMode }
  | { type: 'denied' }
  | { type: 'preload'; power: number }
  | { type: 'tech'; kind: 'pump' | 'clutch' | 'dab' }
  | { type: 'shift'; gear: number; clean: boolean }
  | { type: 'wheelie'; time: number }
  | { type: 'slide'; time: number }
  | { type: 'splash'; speed: number };

export type FlowMode = 'SURGE' | 'RAIL' | 'COMPOSE';
export const FLOW_COST: Record<FlowMode, number> = { SURGE: 35, RAIL: 24, COMPOSE: 18 };

/**
 * Kicking, in seconds: the boot lands between HIT and LATE, is back on the peg at TIME, and can go again after WAIT.
 * A clean hit is worth KNOCK toward falling off (1). It sticks for HOLD, then fades at FADE a second.
 */
export const KICK = { HIT: 0.16, LATE: 0.25, TIME: 0.46, WAIT: 0.8, KNOCK: 0.38, HOLD: 3, FADE: 0.13 } as const;

const GEAR_TOP = [0.27, 0.45, 0.64, 0.83, 1.06];

/**
 * Arcade motocross chassis. Heave and pitch come from two real spring/damper
 * wheels on the heightfield, so lips, whoops and landings behave by themselves.
 * Yaw and roll are steered directly against a grip budget to stay readable.
 */
export class Bike {
  x = 0; y = 0; z = 0;
  vx = 0; vy = 0; vz = 0;
  yaw = 0; pitch = 0; roll = 0;
  wYaw = 0; wPitch = 0; wRoll = 0;
  /** Suspension compression, metres. */
  cF = SAG; cR = SAG;
  gF = true; gR = true;
  air = 0;
  wheelF = 0; wheelR = 0;
  steer = 0;
  speed = 0;
  /** Signed forward and sideways speeds on the ground plane. */
  vT = 0; vL = 0;
  load = G;
  slide = 0;
  spinUp = 0;
  surface: SurfaceKind = 'PACKED';
  slopePitch = 0;
  proj: Proj = { s: 0, d: 0, i: 0 };
  gear = 1; rpm = 0.12; private shiftCut = 0;
  flow = 0;
  boost = 0; rail = 0; compose = 0;
  preload = 0;
  crashed = 0;
  crashTime = 0;
  wobble = 0;
  /** Time into a kick, 0 with both boots on the pegs. */
  kickT = 0; kickSide: 1 | -1 = 1; private kickCd = 0;
  /** The boot is out and has not landed on anyone yet. */
  kickLive = false;
  /** Built up by being kicked: 0 steady, 1 off the bike. */
  shaken = 0; private shakenHold = 0;
  /** Which way the last kick threw the rider, fading to 0. + is right. */
  flinch = 0;
  lean = 0;
  throttle = 0; brake = 0;
  trick: TrickId | null = null; trickHold = 0;
  frozen = false;
  /** External multiplier used by gate launches, weather and catch-up. */
  drive = 1;
  gripMod = 1;
  toLand = 0; landPitch = 0;
  safeS = 0;
  noCrash = false;
  events: BikeEvent[] = [];
  airPitch = 0; private airYaw = 0; private offX = 0; private offZ = 0; private whipMax = 0; private scrub = false;
  private bestTrick: TrickId | null = null; private bestTrickT = 0;
  private coyote = 0; private wheelieT = 0; private slideT = 0; private tick = 0; private safeT = 0; private techCd = 0; private invuln = 0; private wet = false;
  private readonly nF = { x: 0, y: 1, z: 0 };
  private readonly nR = { x: 0, y: 1, z: 0 };

  constructor(public spec: BikeSpec, readonly course: Course, readonly terrain: Terrain, readonly colliders: Colliders | null = null) {}

  get grounded() {
    return this.gF || this.gR;
  }

  /** 1 runs the course forwards, -1 backwards. */
  dir: 1 | -1 = 1;

  place(s: number, d: number, speed = 0) {
    const p = this.course.pointAt(s, d, { x: 0, z: 0 });
    this.placeAt(p.x, p.z, this.course.yawAt(s) + (this.dir < 0 ? Math.PI : 0), speed);
    this.safeS = this.course.wrap(s);
  }

  placeAt(x: number, z: number, yaw: number, speed = 0) {
    this.x = x;
    this.z = z;
    this.yaw = wrapPi(yaw);
    const hx = -Math.sin(yaw), hz = -Math.cos(yaw);
    const a = this.terrain.height(x + hx * HALF, z + hz * HALF), b = this.terrain.height(x - hx * HALF, z - hz * HALF);
    this.pitch = Math.atan2(a - b, WHEELBASE);
    this.y = Math.max((a + b) / 2, this.terrain.height(x, z)) + COM_H / Math.max(0.6, Math.cos(this.pitch));
    this.roll = this.wYaw = this.wPitch = this.wRoll = 0;
    this.vx = hx * speed * Math.cos(this.pitch);
    this.vz = hz * speed * Math.cos(this.pitch);
    this.vy = Math.sin(this.pitch) * speed;
    this.cF = this.cR = SAG;
    this.gF = this.gR = true;
    this.air = this.crashed = this.wobble = this.boost = this.rail = this.compose = this.preload = this.slide = this.steer = 0;
    this.kickT = this.kickCd = this.shaken = this.flinch = 0;
    this.kickLive = false;
    this.trick = null;
    this.speed = speed;
    this.load = G;
    this.invuln = 1.2;
    this.project(true);
  }

  private project(full = false) {
    this.course.project(this.x, this.z, full ? -1 : this.proj.i, this.proj, 14);
    // lost the ribbon (long shortcut or off-map wander): search everywhere
    if (!full && Math.abs(this.proj.d) > 45 && this.tick % 30 === 0) this.course.project(this.x, this.z, -1, this.proj);
  }

  crash(reason: string, kicked = false) {
    if (this.crashed > 0 || this.invuln > 0) return;
    this.crashed = 0.0001;
    this.crashTime = 0;
    this.flow *= 0.5;
    this.boost = 0;
    this.trick = null;
    this.kickT = this.shaken = 0;
    this.kickLive = false;
    this.events.push({ type: 'crash', reason, speed: this.speed, kicked });
  }

  /** Just back on the bike: nothing can knock it over yet. */
  get safe() {
    return this.invuln > 0;
  }
  /** Off balance, so one good kick is enough: in the air, on one wheel, sliding, or already wobbling. */
  get unsteady() {
    return this.air > 0.15 || this.wobble > 0.3 || this.slide > 0.5 || (this.gR && !this.gF && wrapPi(this.pitch - this.slopePitch) > 0.3);
  }

  /** Ready to put a boot out. */
  get canKick() {
    return this.kickT <= 0 && this.kickCd <= 0 && this.crashed <= 0 && !this.frozen && !this.trick;
  }
  /** Throw a boot out to one side, + right. False if the rider is busy. */
  startKick(side: 1 | -1) {
    if (!this.canKick) return false;
    this.kickT = 1e-4;
    this.kickCd = KICK.WAIT;
    this.kickSide = side;
    this.kickLive = true;
    this.events.push({ type: 'kick' });
    return true;
  }

  /** Kicked along the ground direction (nx, nz). True if it put the rider on the floor. */
  takeKick(nx: number, nz: number, power: number, tough: number, reason: string) {
    const off = this.unsteady, side = nx * Math.cos(this.yaw) - nz * Math.sin(this.yaw) >= 0 ? 1 : -1, shove = 3.5 * power;
    this.vx += nx * shove;
    this.vz += nz * shove;
    this.vL = side * shove;
    this.wYaw -= side * 1.1 * power;
    this.roll += side * 0.2 * power;
    this.flinch = side;
    this.wobble = Math.max(this.wobble, 0.45);
    this.shaken = Math.min(1, this.shaken + (KICK.KNOCK * power) / tough);
    this.shakenHold = KICK.HOLD;
    if ((off || this.shaken >= 1) && !this.noCrash) this.crash(reason, true);
    return this.crashed > 0;
  }

  respawn(speed = 7) {
    const s = this.course.wrap(this.safeS);
    this.place(s, clamp(this.course.sample(this.course.line, s), -3, 3), speed);
    this.events.push({ type: 'respawn' });
  }

  addFlow(v: number) {
    this.flow = clamp(this.flow + v, 0, 100);
  }

  flowMode(steer = this.steer): FlowMode {
    if (!this.grounded && this.air > 0.12) return 'COMPOSE';
    return Math.abs(steer) > 0.45 && this.speed > 7 ? 'RAIL' : 'SURGE';
  }

  step(dt: number, c: Controls) {
    this.tick++;
    this.invuln = Math.max(0, this.invuln - dt);
    if (this.crashed > 0) return this.tumble(dt);
    const T = this.terrain, sp = this.spec, assist = sp.assist;
    this.throttle = c.throttle;
    this.brake = c.brake;
    const sRate = c.steer === 0 ? 9.5 : Math.sign(c.steer) !== Math.sign(this.steer) ? 11 : 6;
    this.steer = approach(this.steer, c.steer, sRate * dt);
    this.lean = approach(this.lean, c.lean, 7 * dt);
    if (this.frozen) {
      this.rpm = damp(this.rpm, 0.12 + c.throttle * 0.8, 9, dt);
      return;
    }
    this.boost = Math.max(0, this.boost - dt);
    this.rail = Math.max(0, this.rail - dt);
    this.compose = Math.max(0, this.compose - dt);
    this.wobble = Math.max(0, this.wobble - dt);
    this.techCd = Math.max(0, this.techCd - dt);
    this.kickCd = Math.max(0, this.kickCd - dt);
    if (this.kickT > 0 && (this.kickT += dt) > KICK.TIME) this.kickT = 0;
    this.flinch = approach(this.flinch, 0, 2.2 * dt);
    if (this.shakenHold > 0) this.shakenHold -= dt;
    else this.shaken = Math.max(0, this.shaken - KICK.FADE * dt);

    const cosP = Math.cos(this.pitch), sinP = Math.sin(this.pitch);
    const hx = -Math.sin(this.yaw), hz = -Math.cos(this.yaw), rx = -hz, rz = hx; // horizontal forward / right
    const Fx = hx * cosP, Fy = sinP, Fz = hz * cosP;
    const Ux = -hx * sinP, Uy = cosP, Uz = -hz * sinP;
    let ax = 0, ay = -G, az = 0, torque = 0;

    // ------------------------------------------------ suspension
    const extra = c.preload && this.grounded ? 0.055 : 0;
    let load = 0;
    const wheel = (front: boolean) => {
      const sgn = front ? HALF : -HALF, r = front ? R_F : R_R, n = front ? this.nF : this.nR;
      const drop = COM_H - r + SAG;
      const wx = this.x + Fx * sgn - Ux * drop, wy = this.y + Fy * sgn - Uy * drop, wz = this.z + Fz * sgn - Uz * drop;
      const hg = T.height(wx, wz);
      T.normal(wx, wz, n);
      const pen = r - (wy - hg) * n.y;
      const un = Math.max(0.45, Ux * n.x + Uy * n.y + Uz * n.z);
      let comp = pen / un;
      const prev = front ? this.cF : this.cR, was = front ? this.gF : this.gR;
      if (comp <= 0) {
        if (front) {
          this.gF = false;
          this.cF = Math.max(0, prev - 2.6 * dt);
        } else {
          this.gR = false;
          this.cR = Math.max(0, prev - 2.6 * dt);
        }
        return 0;
      }
      const over = comp - TRAVEL;
      const rate = clamp((comp - (was ? prev : Math.min(prev, comp))) / dt, -9, 9);
      const eff = Math.max(0, comp - extra);
      let f = K * eff + 420 * Math.max(0, comp - 0.2) ** 2 * (0.8 + 0.4 * sp.susp) + rate * (rate > 0 ? 4.6 : 8.5) * (0.85 + 0.15 * sp.susp);
      if (over > 0) {
        f += over * 900 + Math.max(0, rate) * 9;
        comp = TRAVEL;
        this.x += n.x * over * 0.4;
        this.y += n.y * over * 0.4;
        this.z += n.z * over * 0.4;
      }
      f = clamp(f, 0, 230);
      if (front) {
        this.cF = comp;
        this.gF = true;
      } else {
        this.cR = comp;
        this.gR = true;
      }
      ax += n.x * f;
      ay += n.y * f;
      az += n.z * f;
      const fU = f * (n.x * Ux + n.y * Uy + n.z * Uz), fF = f * (n.x * Fx + n.y * Fy + n.z * Fz);
      torque += (sgn * fU + drop * 0.35 * fF) / INERTIA;
      return f;
    };
    const wasGround = this.grounded;
    const nF = wheel(true), nR = wheel(false);
    load = nF + nR;
    const ground = this.gF || this.gR;
    this.project();

    // average contact plane
    let nx = this.nF.x * (this.gF ? 1 : 0.001) + this.nR.x * (this.gR ? 1 : 0.001);
    let ny = this.nF.y * (this.gF ? 1 : 0.001) + this.nR.y * (this.gR ? 1 : 0.001);
    let nz = this.nF.z * (this.gF ? 1 : 0.001) + this.nR.z * (this.gR ? 1 : 0.001);
    const nl = 1 / Math.hypot(nx, ny, nz);
    nx *= nl; ny *= nl; nz *= nl;
    const hn = hx * nx + hz * nz, rn = rx * nx + rz * nz;
    let tx = hx - nx * hn, ty = -ny * hn, tz = hz - nz * hn;
    const tl = 1 / Math.hypot(tx, ty, tz);
    tx *= tl; ty *= tl; tz *= tl;
    let lx = rx - nx * rn, ly = -ny * rn, lz = rz - nz * rn;
    const ll = 1 / Math.hypot(lx, ly, lz);
    lx *= ll; ly *= ll; lz *= ll;
    this.slopePitch = Math.asin(clamp(ty, -1, 1));
    this.surface = T.surfaceAt(this.proj, 1 - ny);
    const surf = SURFACE[this.surface];

    if (ground && !wasGround && this.air > 0.16) this.onLand(nx, ny, nz);
    if (this.crashed > 0) return;
    if (!ground && wasGround) this.onTakeoff();

    const vT = this.vx * tx + this.vy * ty + this.vz * tz;
    const vL = this.vx * lx + this.vy * ly + this.vz * lz;
    this.vT = ground ? vT : this.vx * hx + this.vz * hz;
    this.vL = vL;
    this.speed = Math.hypot(this.vx, this.vy, this.vz);
    this.engine(dt, c);
    if (c.flow) this.useFlow(c);
    if (c.tech) this.technique(nx, ny, nz, tx, ty, tz);

    if (ground) {
      this.coyote = 0.13;
      this.air = 0;
      this.load = damp(this.load, load, 14, dt);
      const eff = clamp(this.load, G * 0.45, G * 1.9);
      let mu = sp.grip * lerp(surf.grip, 1, this.rail > 0 ? 0.6 : 0) * this.gripMod * (this.rail > 0 ? 1.45 : 1);
      // -------- drive and brakes
      const boost = this.boost > 0 ? 1 : 0;
      const top = sp.vmax * (1 + 0.16 * boost) * (this.drive > 1 ? 1 + (this.drive - 1) * 0.5 : 1);
      const curve = Math.max(0, 1 - Math.pow(Math.max(0, vT) / top, 2.1));
      let drive = 0;
      if (this.gR) {
        const want = c.throttle * sp.accel * this.drive * curve * (this.shiftCut > 0 ? 0.25 : 1) * this.powerband() + boost * 9.5 * curve;
        const cap = mu * eff * 0.62 * (1.12 + 0.12 * boost);
        drive = Math.min(want, cap);
        this.spinUp = damp(this.spinUp, sat((want - cap * 0.72) / 5) * (0.35 + 0.65 * surf.roost) + (c.throttle > 0.5 && vT < 9 ? 0.35 : 0), 8, dt);
      } else this.spinUp = damp(this.spinUp, c.throttle * 0.4, 8, dt);
      let drag = 0.35 + 0.018 * vT + surf.drag * sat(vT / 9) * (0.55 + vT * 0.055) + (c.throttle < 0.05 ? 1.1 : 0) + surf.rough * 0.4 * (2 - sp.susp);
      if (this.slide > 0.2) drag += 1.4 * this.slide;
      let brake = c.brake * sp.brake * Math.min(1, mu + 0.12);
      if (c.brake > 0.3 && vT < 0.8 && c.throttle < 0.1) {
        // paddle backwards
        drive = -3.2 * c.brake * sat((vT + 3) / 1.5);
        brake = 0;
        drag = 0;
      }
      const slow = Math.min((brake + drag) * dt, Math.abs(vT)) * Math.sign(vT);
      const along = drive * dt - slow;
      this.vx += tx * along;
      this.vy += ty * along;
      this.vz += tz * along;
      torque += ((drive - (vT > 1 ? brake : 0)) * 0.12) / INERTIA;

      // -------- lateral grip and steering
      const sliding = c.brake > 0.25 && Math.abs(this.steer) > 0.35 && vT > 6;
      this.slide = damp(this.slide, sliding ? 1 : c.throttle > 0.7 && this.slide > 0.15 && Math.abs(vL) > 1.2 ? 0.5 : 0, sliding ? 7 : 4, dt);
      mu *= 1 - 0.3 * this.slide;
      const latCap = mu * eff;
      const dvL = clamp(-vL / 0.055, -latCap, latCap) * dt;
      const fix = Math.abs(dvL) > Math.abs(vL) ? -vL : dvL;
      this.vx += lx * fix;
      this.vy += ly * fix;
      this.vz += lz * fix;
      const bank = G * Math.max(0, rn * Math.sign(this.steer));
      const rMax = Math.min(Math.abs(vT) / 3.6, ((latCap + bank * 0.8) / Math.max(Math.abs(vT), 3.5)) * (1 + 0.55 * this.slide), 3.0);
      let wT = -this.steer * rMax * (this.gF ? 1 : 0.45);
      if (vT < -0.2) wT = -wT;
      const beta = Math.atan2(vL, Math.max(Math.abs(vT), 2));
      wT -= beta * (2.4 - 1.6 * this.slide) * sat(vT / 5);
      if (assist > 0 && Math.abs(c.steer) < 0.2 && Math.abs(this.proj.d) < this.course.hw + 1 && vT > 6) {
        const want = wrapPi(this.course.yawAt(this.proj.s + this.dir * vT * 0.25) + (this.dir < 0 ? Math.PI : 0) - this.yaw);
        if (Math.abs(want) < 0.6) wT += want * assist * 1.5;
      }
      if (this.wobble > 0) wT += Math.sin(this.tick * 0.22) * this.wobble * 0.9;
      this.wYaw = damp(this.wYaw, wT, 9.5, dt);
      const leanWant = clamp(-Math.atan((this.wYaw * vT) / G) * 1.02, -0.98, 0.98) + (this.wobble > 0 ? Math.sin(this.tick * 0.19) * this.wobble * 0.25 : 0);
      this.wRoll = 0;
      this.roll = damp(this.roll, leanWant, 8.5, dt);

      // -------- weight shift, wheelies
      const rel = wrapPi(this.pitch - this.slopePitch);
      torque += -this.lean * 5.5;
      if (this.lean < -0.35 && c.throttle > 0.6 && vT > 2 && vT < 19) torque += 11 * -this.lean * sat(1.2 - rel);
      if (!this.gF && rel > 0.12) torque -= (4 + assist * 5) * smooth(0.25, 0.85, rel) * (this.lean < -0.3 ? 1 : 2.4);
      torque -= (this.wPitch * (this.gF && this.gR ? 5.5 : 3.0)) ;
      if (rel > 1.32) this.crash('Looped out');
      if (rel < -1.05 && !this.gR) this.crash('Over the bars');
      if (!this.gF && this.gR && rel > 0.18 && vT > 3) this.wheelieT += dt;
      else {
        if (this.wheelieT > 0.9) this.events.push({ type: 'wheelie', time: this.wheelieT });
        this.wheelieT = 0;
      }
      if (this.slide > 0.5 && Math.abs(vL) > 1.6) this.slideT += dt;
      else if (this.slide < 0.25) {
        if (this.slideT > 0.35) this.events.push({ type: 'slide', time: this.slideT });
        this.slideT = 0;
      }
      if (this.surface === 'WATER' !== this.wet) {
        this.wet = this.surface === 'WATER';
        if (this.wet && vT > 4) this.events.push({ type: 'splash', speed: vT });
      }
      this.trick = null;
      this.trickHold = 0;
    } else this.fly(dt, c);

    // ------------------------------------------------ preload hop
    if (c.preload && this.grounded) this.preload = Math.min(1, this.preload + dt / 0.42);
    else if (this.preload > 0) {
      this.coyote -= dt;
      if (this.preload > 0.12 && (this.grounded || this.coyote > 0)) {
        const lip = sat((this.slopePitch - 0.08) / 0.25);
        const pop = this.preload * (2.3 + 1.9 * lip) * (0.92 + 0.08 * sp.air);
        this.vy += pop;
        this.wPitch += 0.35 * this.preload;
        this.events.push({ type: 'preload', power: this.preload });
      }
      this.preload = 0;
    }

    // ------------------------------------------------ integrate
    this.vx += ax * dt;
    this.vy += ay * dt;
    this.vz += az * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.z += this.vz * dt;
    this.wPitch = clamp(this.wPitch + torque * dt, -9, 9);
    this.pitch = this.pitch + this.wPitch * dt;
    this.yaw = wrapPi(this.yaw + this.wYaw * dt);
    this.wheelF += (this.gF ? this.vT : this.wheelSpin(dt, true)) * dt / R_F;
    this.wheelR += ((this.gR ? this.vT : this.wheelSpin(dt, false)) + this.spinUp * 7) * dt / R_R;

    const floor = T.height(this.x, this.z) + 0.26;
    if (this.y < floor) {
      this.y = floor;
      if (this.vy < 0) this.vy *= -0.05;
    }
    if (ground && Math.abs(wrapPi(this.pitch - this.slopePitch)) > 1.75) this.crash('Upside down');
    this.collide();
    this.safeT += dt;
    if (this.safeT > 0.3 && this.gF && this.gR && Math.abs(this.proj.d) < this.course.hw && this.vT > 4 && this.wobble <= 0) {
      this.safeT = 0;
      this.safeS = this.proj.s;
    }
  }

  private spinF = 0;
  private wheelSpin(dt: number, front: boolean) {
    if (!front) return this.throttle * 24 + this.vT * 0.5;
    this.spinF = damp(this.spinF || this.vT, this.brake > 0.2 ? 0 : this.vT, 1.5, dt);
    return this.spinF;
  }

  // ---------------------------------------------------------------- airborne
  private leanT = 0;
  private flipping = 0;
  private onTakeoff() {
    this.air = 0.0001;
    this.leanT = this.flipping = 0;
    this.airPitch = this.airYaw = this.whipMax = 0;
    this.bestTrick = null;
    this.bestTrickT = 0;
    this.scrub = false;
    this.offX = this.x;
    this.offZ = this.z;
    this.spinF = this.vT;
    // rebound pitch from the lip is halved so a neutral jump flies level-ish
    this.wPitch *= 0.35 + 0.25 * (1 - this.spec.assist);
    if (this.vy > 2.5) this.events.push({ type: 'takeoff', vy: this.vy });
  }

  private fly(dt: number, c: Controls) {
    const sp = this.spec, assist = clamp(sp.assist + (this.compose > 0 ? 0.6 : 0), 0, 1.2);
    this.air += dt;
    this.slide = damp(this.slide, 0, 4, dt);
    if (this.tick % 4 === 0) this.predict();
    if (this.air < 0.05) return;
    // pitch
    const L = this.lean, cap = (c.trick === 'SPIN' ? 2 : 7.4) * (0.9 + 0.1 * sp.air), raw = sp.assist < 0.2 && this.compose <= 0;
    // a tap trims the attitude; holding on with enough air underneath commits to a flip
    this.leanT = Math.abs(L) > 0.6 && Math.sign(L) === Math.sign(this.leanT || L) ? this.leanT + Math.sign(L) * dt : 0;
    if (!this.flipping && Math.abs(this.leanT) > (L > 0 ? 0.42 : 0.3) && this.toLand > (raw ? 0.3 : 0.9) && this.compose <= 0) this.flipping = Math.sign(L);
    if (Math.abs(L) < 0.3 || this.compose > 0) this.flipping = 0;
    if (this.flipping || (raw && Math.abs(L) > 0.15)) {
      this.wPitch = clamp(this.wPitch - L * (this.flipping ? 16 : 9) * sp.air * dt, -cap, cap);
    } else {
      const vh = Math.hypot(this.vx, this.vz);
      const path = Math.atan2(this.vy, Math.max(3, vh)) * 0.55;
      const want = lerp(path, this.landPitch, sat(1.25 - this.toLand)) - L * 0.34 * (1 - sat(assist * 1.4) * 0.7 * sat(1.3 - this.toLand * 2.6));
      let diff = wrapPi(want - this.pitch);
      // finish a flip that is already most of the way round
      if (Math.abs(this.airPitch) > 2.2 && Math.sign(diff) !== Math.sign(this.airPitch) && Math.abs(diff) > 1.2) diff += Math.sign(this.airPitch) * Math.PI * 2;
      const k = 7 + 30 * assist;
      this.wPitch += (diff * k - this.wPitch * 2 * Math.sqrt(k) * 0.9) * dt;
      this.wPitch = clamp(this.wPitch, -cap * 1.15, cap * 1.15);
    }
    this.wPitch += (c.throttle * 0.5 - c.brake * 2.6) * dt;
    // yaw and roll: whips swing out and come home on release
    const head = Math.atan2(-this.vx, -this.vz);
    if (c.trick === 'SPIN' && Math.abs(c.steer) > 0.2) {
      this.wYaw = approach(this.wYaw, -Math.sign(c.steer) * 6.3 * sp.air, 22 * dt);
      this.roll = damp(this.roll, Math.sign(c.steer) * 0.35, 5, dt);
    } else {
      const S = this.compose > 0 ? 0 : this.steer;
      const rel = wrapPi(this.yaw - head);
      const k = S !== 0 ? 16 : 14 + 16 * assist;
      this.wYaw += ((-S * 0.72 - rel) * k - this.wYaw * 2 * Math.sqrt(k)) * dt;
      this.roll = damp(this.roll, S * 0.95 * sat(this.air * 3), S !== 0 ? 4.5 : 5 + 3 * assist, dt);
      if (Math.abs(rel) > 0.32) this.whipMax = Math.max(this.whipMax, Math.abs(rel));
    }
    this.airPitch += this.wPitch * dt;
    this.airYaw += this.wYaw * dt;
    // scrub: stay low by laying it over off the lip
    if (this.vy > 0 && this.air < 0.5 && this.lean > 0.3 && Math.abs(this.steer) > 0.35) {
      this.vy -= 7.5 * dt;
      this.scrub = true;
    }
    if (c.trick && c.trick !== 'SPIN' && this.air > 0.12) {
      this.trick = c.trick;
      this.trickHold += dt;
      if (this.trickHold > this.bestTrickT) {
        this.bestTrickT = this.trickHold;
        this.bestTrick = c.trick;
      }
    } else {
      this.trick = null;
      this.trickHold = Math.max(0, this.trickHold - dt * 4);
    }
  }

  /** Ballistic look-ahead: when and at what slope will we touch down? */
  private predict() {
    let { x, y, z, vy } = this;
    const dt = 0.05;
    let t = 0;
    for (; t < 3; t += dt) {
      vy -= G * dt;
      x += this.vx * dt;
      z += this.vz * dt;
      y += vy * dt;
      if (y - COM_H < this.terrain.height(x, z)) break;
    }
    this.toLand = t;
    const hx = -Math.sin(this.yaw), hz = -Math.cos(this.yaw);
    this.landPitch = Math.atan2(this.terrain.height(x + hx * 0.8, z + hz * 0.8) - this.terrain.height(x - hx * 0.8, z - hz * 0.8), 1.6);
  }

  private onLand(nx: number, ny: number, nz: number) {
    const air = this.air, sp = this.spec;
    const impact = Math.max(0, -(this.vx * nx + this.vy * ny + this.vz * nz));
    const head = Math.atan2(-this.vx, -this.vz);
    const dp = wrapPi(this.pitch - this.slopePitch);
    const dy = this.speed > 4 ? wrapPi(this.yaw - head) : 0;
    const turns = Math.round(this.airPitch / (Math.PI * 2)), spins = Math.round(this.airYaw / (Math.PI * 2));
    this.pitch = this.slopePitch + dp; // drop whole turns
    const tol = 1 + 0.25 * sp.assist + (this.compose > 0 ? 0.35 : 0) + 0.12 * (sp.susp - 1);
    const holding = this.trick !== null && this.trickHold > 0.1 && sp.assist < 0.8; // strong help lets go for you
    const bad = Math.max(Math.abs(dp) / 0.98, Math.abs(dy) / 1.1, Math.abs(this.roll) / 1.1, impact / 17.5) / tol;
    this.air = 0;
    if ((bad > 1 || holding) && !this.noCrash) {
      this.crash(holding ? 'Still hanging off the bike' : Math.abs(dp) / 0.98 >= impact / 17.5 ? (dp > 0 ? 'Landed on the back wheel' : 'Nosed in') : 'Cased it');
      return;
    }
    const q = sat(1 - (Math.abs(dp) * 0.95 + Math.abs(dy) * 0.55 + Math.max(0, impact - 3.5) / 13) / tol);
    const grade = q > 0.73 ? 'perfect' : q > 0.47 ? 'clean' : 'rough';
    if (grade === 'rough') {
      const keep = 1 - 0.3 * (0.5 - q) * 2;
      this.vx *= keep;
      this.vz *= keep;
      this.wobble = (0.5 - q) * 1.4 * (1.3 - 0.4 * sp.stability);
    }
    this.wPitch *= 0.4;
    this.events.push({
      type: 'land', quality: q, grade, air, impact, dist: Math.hypot(this.x - this.offX, this.z - this.offZ), flips: turns, spins,
      trick: this.bestTrickT > 0.18 ? this.bestTrick : null, whip: this.whipMax, scrub: this.scrub,
    });
  }

  // ---------------------------------------------------------------- systems
  private useFlow(c: Controls) {
    const mode = this.flowMode(c.steer);
    if (this.flow < FLOW_COST[mode] || this.boost > 0.2) {
      this.events.push({ type: 'denied' });
      return;
    }
    this.flow -= FLOW_COST[mode];
    if (mode === 'SURGE') {
      this.boost = 1.35;
      this.vx += -Math.sin(this.yaw) * 2.2;
      this.vz += -Math.cos(this.yaw) * 2.2;
    } else if (mode === 'RAIL') this.rail = 1.7;
    else this.compose = 1.6;
    this.events.push({ type: 'boost', mode });
  }

  private technique(nx: number, ny: number, nz: number, tx: number, ty: number, tz: number) {
    if (this.techCd > 0 || !this.grounded) return;
    this.techCd = 0.7;
    const push = (a: number) => {
      this.vx += tx * a;
      this.vy += ty * a;
      this.vz += tz * a;
    };
    if (this.speed < 5) {
      this.wobble = 0;
      push(1.4);
      this.events.push({ type: 'tech', kind: 'dab' });
    } else if (this.cF + this.cR > SAG * 2.7) {
      push(0.9 + 1.5 * sat((this.cF + this.cR - SAG * 2.7) / 0.25));
      this.addFlow(5);
      this.events.push({ type: 'tech', kind: 'pump' });
    } else {
      push(0.55);
      this.wPitch += 1.5;
      this.vx += nx * 0.4;
      this.vy += ny * 0.4;
      this.vz += nz * 0.4;
      this.events.push({ type: 'tech', kind: 'clutch' });
    }
  }

  private engine(dt: number, c: Controls) {
    this.shiftCut = Math.max(0, this.shiftCut - dt);
    const v = Math.abs(this.vT) / this.spec.vmax;
    const change = (g: number, clean: boolean) => {
      if (g < 1 || g > 5 || g === this.gear) return;
      this.shiftCut = g > this.gear ? 0.07 : 0.03;
      this.gear = g;
      this.events.push({ type: 'shift', gear: g, clean });
    };
    if (this.spec.manual) {
      if (c.shift) change(this.gear + c.shift, c.shift > 0 ? this.rpm > 0.7 && this.rpm < 1 : this.rpm < 0.6);
    } else {
      if (v > GEAR_TOP[this.gear - 1] * 0.95 && this.gear < 5) change(this.gear + 1, true);
      else if (this.gear > 1 && v < GEAR_TOP[this.gear - 2] * 0.72) change(this.gear - 1, true);
    }
    const slip = this.grounded ? this.spinUp * 0.16 : c.throttle * 0.35;
    const target = clamp(0.13 + (v / GEAR_TOP[this.gear - 1]) * 0.82 + slip + (v < 0.12 ? c.throttle * 0.3 : 0), 0.11, 1.08);
    this.rpm = damp(this.rpm, target, this.shiftCut > 0 ? 22 : 13, dt);
  }

  private powerband() {
    if (!this.spec.manual) return 1;
    const r = this.rpm;
    return r > 1.0 ? 0.35 : 0.62 + 0.46 * smooth(0.25, 0.8, r) * (1 - 0.35 * smooth(0.93, 1.02, r));
  }

  private collide() {
    if (!this.colliders) return;
    for (const o of this.colliders.near(this.x, this.z)) {
      if (o.way === -this.colliders.way) continue;
      const dx = this.x - o.x, dz = this.z - o.z, R = o.r + 0.42;
      const d2 = dx * dx + dz * dz;
      if (d2 > R * R || this.y - COM_H - this.terrain.height(o.x, o.z) > o.h) continue;
      const d = Math.sqrt(d2) || 0.01, ux = dx / d, uz = dz / d;
      const vn = this.vx * ux + this.vz * uz;
      this.x = o.x + ux * R;
      this.z = o.z + uz * R;
      if (vn >= 0) continue;
      const hit = -vn;
      this.vx -= ux * vn * 1.25;
      this.vz -= uz * vn * 1.25;
      if (o.soft) {
        this.vx *= 0.9;
        this.vz *= 0.9;
      }
      if (hit > 1.5) this.events.push({ type: 'bump', speed: hit, soft: o.soft, id: o.id });
      if (hit > (o.soft ? 16 : 10.5) && !this.noCrash) this.crash('Hit the scenery');
      else if (hit > 4) this.wobble = Math.max(this.wobble, 0.35);
    }
  }

  /** Riderless bike rolls to a stop; the race code decides when to respawn. */
  private tumble(dt: number) {
    this.crashed += dt;
    this.crashTime += dt;
    const T = this.terrain, g = T.height(this.x, this.z) + 0.34;
    this.vy -= G * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.z += this.vz * dt;
    if (this.y < g) {
      this.y = g;
      this.vy = Math.abs(this.vy) * 0.28;
      const f = Math.exp(-2.6 * dt - (this.vy > 1 ? 0.12 : 0));
      this.vx *= f;
      this.vz *= f;
      this.wPitch = damp(this.wPitch, 0, 5, dt);
      this.pitch = damp(this.pitch, this.slopePitch + Math.round((this.pitch - this.slopePitch) / (Math.PI * 2)) * Math.PI * 2, 5, dt);
      this.roll = damp(this.roll, this.roll >= 0 ? 1.42 : -1.42, 7, dt);
      this.wYaw = damp(this.wYaw, 0, 2.5, dt);
    }
    this.pitch += this.wPitch * dt;
    this.yaw += this.wYaw * dt;
    this.speed = Math.hypot(this.vx, this.vz);
    this.vT = this.speed;
    this.rpm = damp(this.rpm, 0.1, 3, dt);
    this.wheelR += 6 * dt;
    this.collide();
  }
}
