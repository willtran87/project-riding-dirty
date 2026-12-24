import { approach, clamp, hashString, lerp, ordinal, rng, sat, smooth, type Rng } from '../core/math';
import { RIDERS, type Rider } from '../data/career';
import { POINTS, type EventDef } from '../data/events';
import type { WeatherId } from '../render/sky';
import type { Colliders } from '../world/colliders';
import type { Course } from '../world/course';
import type { Terrain } from '../world/terrain';
import { Bike, FLOW_COST, idle, STOCK, type BikeEvent, type BikeSpec, type Controls } from './bike';
import { Driver } from './driver';
import { capture, POSE_N, type Pose } from './pose';
import { Style, type Scored } from './style';

export const STEP = 1 / 120;

export interface Entrant {
  id: string;
  name: string;
  number: number;
  rider: Rider | null;
  bike: Bike;
  driver: Driver;
  profile: Float32Array;
  /** Metres covered since the start line. */
  prog: number;
  lastS: number;
  lap: number;
  lapStart: number;
  laps: number[];
  best: number | null;
  place: number;
  finish: number | null;
  /** Knocked out in elimination; holds the final place. */
  out: number;
  drive: number;
  driveT: number;
  draft: number;
  think: number;
  spec: BikeSpec;
}

export type Tone = 'info' | 'good' | 'bad' | 'flag';
export type RaceEvent =
  | { type: 'msg'; text: string; sub?: string; tone: Tone; hold: number; prio: number }
  | { type: 'style'; scored: Scored; grade: string }
  | { type: 'gate' }
  | { type: 'launch'; quality: number }
  | { type: 'lap'; lap: number; time: number; best: boolean }
  | { type: 'pass'; up: boolean; place: number; who: string }
  | { type: 'finish'; place: number }
  | { type: 'pickup'; n: number; of: number }
  | { type: 'contact'; speed: number }
  | { type: 'over' };

export interface RaceOptions {
  event: EventDef;
  spec: BikeSpec;
  /** 0 relaxed, 1 standard, 2 pro */
  level: 0 | 1 | 2;
  name: string;
  number: number;
  gatePick: number;
  seed: number;
  /** Tyre choice softens the wet penalty. */
  wetTires?: boolean;
  autopilot?: boolean;
}

export interface Classified {
  id: string;
  name: string;
  number: number;
  place: number;
  time: number | null;
  best: number | null;
  points: number;
  player: boolean;
  out: boolean;
}

const WET: Partial<Record<WeatherId, number>> = { RAIN: 0.75, STORM: 1, MIST: 0.15 };
const PACE = [0.755, 0.84, 0.925];

/** One running event. No rendering, no DOM: the page and the tests drive it the same way. */
export class Race {
  readonly entrants: Entrant[] = [];
  readonly player: Entrant;
  state: 'GATE' | 'RUN' | 'OVER' = 'GATE';
  /** Race clock. Negative while on the gate. */
  time = 0;
  clock = 0;
  dropAt = 0;
  /** Launch revs, 0..1.15; the green band is 0.62..0.84. */
  revs = 0;
  gate = 0;
  readonly events: RaceEvent[] = [];
  readonly bikeEvents: { e: BikeEvent; who: Entrant }[] = [];
  readonly style = new Style();
  readonly poses: Pose[] = [];
  readonly prev: Pose[] = [];
  readonly totalLaps: number;
  readonly lapLength: number;
  readonly startS: number;
  readonly weathers: WeatherId[];
  weatherIx = 0;
  weatherT = 1;
  grip = 1;
  crashes = 0;
  perfects = 0;
  topSpeed = 0;
  bestAir = 0;
  passes = 0;
  private bestPlace = 1;
  private waited = 0;
  contacts = 0;
  counter = 0;
  goalDone = false;
  overAt = Infinity;
  aborted = false;
  readonly crates: { x: number; y: number; z: number; got: boolean }[] = [];
  readonly solo: boolean;
  private readonly r: Rng;
  private lastPlace = 0;
  private placeHold = 0;
  private wrongT = 0;
  private offT = 0;
  private readonly dir: 1 | -1;
  private warned = false;
  private elimLap = 1;

  constructor(readonly opt: RaceOptions, readonly course: Course, readonly terrain: Terrain, readonly colliders: Colliders | null) {
    const ev = opt.event, c = course;
    this.r = rng(opt.seed);
    this.dir = ev.reverse ? -1 : 1;
    this.totalLaps = c.closed ? ev.laps : 1;
    const L = ev.lesson;
    this.lapLength = L ? L.s1 - L.s0 : c.closed ? c.length : c.finishS - c.startS;
    this.startS = ev.startAt ?? (ev.reverse ? c.finishS : c.startS);
    this.weathers = Array.isArray(ev.weather) ? ev.weather : [ev.weather];
    this.solo = ev.rivals === 0;
    const field = this.pickField();
    const n = field.length + 1, slots = 12, w = (c.hw * 2 - 0.4) / slots;
    // spread everyone over the twelve gates, the player taking their pick
    const order = [5, 6, 4, 7, 3, 8, 2, 9, 1, 10, 0, 11].slice(0, Math.max(n, 1));
    const mine = clamp(opt.gatePick, 0, order.length - 1);
    const pGate = order.splice(mine, 1)[0];
    const mk = (id: string, name: string, number: number, rider: Rider | null, spec: BikeSpec, slot: number, row: number): Entrant => {
      const bike = new Bike(spec, c, terrain, colliders);
      bike.dir = this.dir;
      const d = this.rolling ? 0 : -c.hw + 0.2 + w * (slot + 0.5);
      // the passing lesson strings its riders out up the road
      const ahead = L?.goal === 'pass' && row ? 10 + row * 15 : 0;
      const s0 = this.startS - this.dir * (ahead ? -ahead : this.rolling ? 1 + row * 5 : 1.35);
      bike.place(s0, d, this.rolling && L && !L.manual ? 11 : 0);
      if (ev.format === 'SALVAGE') bike.place(s0, 0, 0);
      const pace = rider ? this.paceOf(rider) : 0.95;
      const driver = new Driver(bike, { ...(rider?.skill ?? { corner: 0.95, jump: 0.9, aggression: 0.5, consistency: 1, start: 0.9 }), pace }, hashString(id) ^ opt.seed, this.dir < 0);
      driver.lane = d - c.sample(c.line, s0);
      driver.laneTarget = driver.lane;
      const e: Entrant = {
        id, name, number, rider, bike, driver, profile: c.speedProfile(pace), prog: -1.35, lastS: bike.proj.s, lap: 1, lapStart: 0, laps: [], best: null, place: 1, finish: null, out: 0, drive: 1, driveT: 0, draft: 0, think: this.r.next(), spec,
      };
      this.entrants.push(e);
      const a = capture(bike, new Float32Array(POSE_N));
      this.poses.push(a);
      this.prev.push(a.slice());
      return e;
    };
    this.player = mk('PLAYER', opt.name, opt.number, null, opt.spec, pGate, 0);
    field.forEach((r, i) => {
      const cls: BikeSpec = { ...STOCK, accel: lerp(8.3 + ev.difficulty * 0.3, opt.spec.accel, 0.5), vmax: lerp(26.8 + ev.difficulty * 0.5, opt.spec.vmax, 0.5) + (r.skill.pace - 0.86) * 5, assist: 0.7, grip: 1.0, susp: 1.15, stability: 1.1 };
      mk(r.id, r.name, r.number, r, cls, order[i] ?? 0, i + 1);
    });
    if (ev.format === 'SALVAGE') this.placeCrates();
    if (this.rolling) {
      this.state = 'RUN';
      this.gate = 1;
      for (const e of this.entrants) e.prog = L?.goal === 'pass' ? c.wrap(e.bike.proj.s - this.startS + 5) - 5 : 0;
    } else {
      this.dropAt = 3.1 + this.r.next() * 1.3;
      this.time = -this.dropAt;
      for (const e of this.entrants) e.bike.frozen = true;
    }
    this.setGrip();
    this.rank();
    this.lastPlace = this.bestPlace = this.player.place;
  }

  /** Lessons, freestyle and the salvage hunt start without the gate. */
  get rolling() {
    const e = this.opt.event;
    return (e.format === 'LESSON' && !e.lesson?.gate) || e.format === 'FREESTYLE' || e.format === 'SALVAGE';
  }

  private pickField(): Rider[] {
    const ev = this.opt.event, all = [...RIDERS];
    if (!ev.rivals) return [];
    const first = (ev.featured ?? []).map((id) => all.find((r) => r.id === id)!).filter(Boolean);
    const rest = all.filter((r) => !first.includes(r));
    // rotate the rest so smaller fields are not always the same faces
    const k = this.r.int(0, rest.length - 1);
    return [...first, ...rest.slice(k), ...rest.slice(0, k)].slice(0, ev.rivals);
  }

  private paceOf(r: Rider) {
    const ev = this.opt.event;
    return Math.min(1.02, PACE[this.opt.level] + (ev.difficulty - 1.2) * 0.03 + (r.skill.pace - 0.86) * 1.15 + (this.r.next() - 0.5) * 0.014 - (ev.format === 'LESSON' ? 0.09 : 0));
  }

  private placeCrates() {
    const c = this.course, T = this.terrain;
    const n = { x: 0, y: 1, z: 0 };
    for (let i = 0; i < 6; i++) {
      let best = { x: 0, z: 0 }, bs = -1e9;
      for (let k = 0; k < 40; k++) {
        const s = lerp(c.startS + 90, c.finishS - 160, (i + this.r.range(0.2, 0.8)) / 6), d = this.r.sign() * (c.hw + this.r.range(9, 30));
        const p = c.pointAt(s, d, { x: 0, z: 0 });
        T.normal(p.x, p.z, n, 1.5);
        const blocked = this.colliders?.near(p.x, p.z).some((o) => Math.hypot(o.x - p.x, o.z - p.z) < o.r + 1.6);
        const score = n.y * 10 + Math.abs(d) * 0.05 - (blocked ? 9 : 0);
        if (score > bs) {
          bs = score;
          best = p;
        }
      }
      this.crates.push({ x: best.x, z: best.z, y: T.height(best.x, best.z), got: false });
    }
  }

  private say(text: string, tone: Tone = 'info', sub?: string, hold = 1.8, prio = 1) {
    this.events.push({ type: 'msg', text, sub, tone, hold, prio });
  }

  weather(): { from: WeatherId; to: WeatherId; t: number } {
    return { from: this.weathers[Math.max(0, this.weatherIx - 1)], to: this.weathers[this.weatherIx], t: this.weatherT };
  }
  private setGrip() {
    const w = this.weather(), wet = lerp(WET[w.from] ?? 0, WET[w.to] ?? 0, w.t);
    this.grip = 1 - wet * (this.opt.wetTires ? 0.1 : 0.17);
    for (const e of this.entrants) e.bike.gripMod = e.rider ? 1 - wet * 0.14 : this.grip;
  }

  // ------------------------------------------------------------------ step
  step(input: Controls) {
    const dt = STEP;
    this.clock += dt;
    for (let i = 0; i < this.poses.length; i++) this.prev[i].set(this.poses[i]);
    if (this.state === 'GATE') this.stepGate(input);
    else this.time += dt;
    if (this.weatherT < 1) {
      this.weatherT = Math.min(1, this.weatherT + dt / 14);
      this.setGrip();
    }

    const P = this.player, done = P.finish !== null || P.out > 0 || this.state === 'OVER';
    for (const e of this.entrants) {
      if (e.driveT > 0) {
        e.driveT -= dt;
        if (e.driveT <= 0) e.drive = 1;
      }
      e.bike.drive = e.drive * (1 + 0.09 * e.draft);
      let c: Controls;
      if (e === P && !done && !this.opt.autopilot) c = input;
      else {
        if (e.finish !== null || e.out || (e === P && done)) e.driver.push = approach(e.driver.push, -11, 4 * dt);
        c = e.driver.update(dt, e.profile);
        if (e === P) {
          c.flow = c.tech = false;
          if (this.opt.autopilot && e.bike.flow > 60 && e.bike.grounded && Math.abs(e.bike.steer) < 0.2) c.flow = true;
        } else if (e.finish === null) this.think(e, dt);
      }
      e.bike.step(dt, c);
      this.collect(e, dt);
    }
    this.contacts_();
    if (this.state !== 'GATE') {
      this.progress(dt);
      this.rank();
      this.rules(dt);
    }
    for (let i = 0; i < this.entrants.length; i++) capture(this.entrants[i].bike, this.poses[i]);
  }

  private stepGate(c: Controls) {
    this.time += STEP;
    const up = c.throttle > 0.1;
    this.revs = up ? Math.min(1.12, this.revs + STEP * 0.74 * c.throttle) : Math.max(0, this.revs - STEP * 1.25);
    if (this.revs >= 1.12) this.revs = 1.02;
    if (this.time < 0) return;
    this.state = 'RUN';
    this.time = 0;
    this.events.push({ type: 'gate' });
    const q = Launch(this.revs);
    this.launchQ = q;
    this.events.push({ type: 'launch', quality: q });
    this.say(q > 0.92 ? 'Perfect launch' : q > 0.6 ? 'Good launch' : this.revs > 0.84 ? 'Too many revs' : 'Bogged down', q > 0.6 ? 'good' : 'bad', undefined, 1.3, 2);
    for (const e of this.entrants) {
      e.bike.frozen = false;
      const k = e.rider ? sat(e.rider.skill.start - 0.1 + (this.r.next() - 0.5) * 0.3) * 0.85 : q;
      e.drive = 0.72 + 0.72 * k;
      e.driveT = 2.1;
      if (e === this.player && q > 0.92) e.bike.addFlow(20);
    }
  }
  launchQ = 0;

  /** Lane choice, drafting and gentle pack compression. */
  private think(e: Entrant, dt: number) {
    e.think -= dt;
    const d = e.driver, P = this.player;
    if (e.think > 0) return;
    e.think = 0.2;
    const lvl = this.opt.level, gap = (e.prog - P.prog);
    const str = [1.9, 1.25, 0.55][lvl];
    let push = 0;
    if (P.finish === null && !P.out && this.time > 8) push = gap > 18 ? -Math.min(1.9, (gap - 18) / 45) * str : gap < -30 ? Math.min(1.1, (-gap - 30) / 70) : 0;
    const final = this.time > 0 && e.prog > this.lapLength * this.totalLaps * 0.75;
    if (final && (e.id === 'JETT' || e.id === 'MICA')) push += 0.5;
    d.push = push;
    let target = (e.rider?.lane ?? 0) * 0.55;
    if (e.prog < 40) target = lerp(d.lane, target, sat((e.prog - 12) / 40));
    let block: Entrant | null = null, bd = 10;
    for (const o of this.entrants) {
      if (o === e || o.out) continue;
      const ds = this.ahead(e, o);
      if (ds > 0.5 && ds < bd && Math.abs(o.bike.proj.d - e.bike.proj.d) < 1.5) {
        block = o;
        bd = ds;
      }
    }
    if (block && (block.bike.vT < e.bike.vT + 1.2 || block.bike.crashed)) {
      const side = block.bike.proj.d > 0 ? -1 : 1;
      target = block.bike.proj.d - this.course.sample(this.course.line, block.bike.proj.s) + side * (2.1 + (e.rider?.skill.aggression ?? 0.5) * 0.3);
    }
    d.laneTarget = clamp(target, -this.course.hw * 0.85, this.course.hw * 0.85);
  }
  private ahead(a: Entrant, b: Entrant) {
    let d = (b.bike.proj.s - a.bike.proj.s) * this.dir;
    if (this.course.closed) {
      const L = this.course.length;
      if (d < -L / 2) d += L;
      if (d > L / 2) d -= L;
    }
    return d;
  }

  private collect(e: Entrant, dt: number) {
    const b = e.bike, me = e === this.player;
    // drafting
    let draft = 0;
    if (b.vT > 13 && b.grounded) for (const o of this.entrants) if (o !== e && !o.out) {
      const ds = this.ahead(e, o);
      if (ds > 2 && ds < 15 && Math.abs(o.bike.proj.d - b.proj.d) < 1.3) draft = Math.max(draft, 1 - ds / 22);
    }
    e.draft += (draft - e.draft) * Math.min(1, dt * 3);
    if (me) {
      if (e.draft > 0.4) b.addFlow(3.5 * dt);
      if (b.grounded && b.slide > 0.5) b.addFlow(5 * dt);
      const berm = this.course.sample(this.course.berm, b.proj.s);
      if (b.grounded && Math.abs(berm) > 0.7 && b.proj.d * Math.sign(berm) > this.course.hw * 0.35 && b.vT > 9) b.addFlow(9 * dt);
      this.topSpeed = Math.max(this.topSpeed, b.speed);
      this.bestAir = Math.max(this.bestAir, b.air);
    }
    for (const ev of b.events) {
      this.bikeEvents.push({ e: ev, who: e });
      if (me) this.playerEvent(ev);
    }
    b.events.length = 0;
    if (b.crashed > (me ? 1.7 : 2.3)) b.respawn(me ? 8 : 9);
    if (!me && e.driver.isStuck && this.state === 'RUN') {
      b.respawn(8);
      e.driver.clearStuck();
    }
  }

  private playerEvent(e: BikeEvent) {
    const b = this.player.bike, L = this.opt.event.lesson;
    switch (e.type) {
      case 'land': {
        if (e.grade === 'perfect' && e.air > 0.45) this.perfects++;
        if (e.air > 0.4) b.addFlow(e.grade === 'perfect' ? 11 + e.air * 4 : e.grade === 'clean' ? 6 : 0);
        const s = this.style.land(e);
        if (s) {
          b.addFlow(Math.min(14, s.points / 120));
          this.events.push({ type: 'style', scored: s, grade: e.grade });
        } else if (e.air > 0.5) this.events.push({ type: 'style', scored: { name: e.grade === 'perfect' ? 'Perfect landing' : e.grade === 'clean' ? 'Clean landing' : 'Heavy landing', points: 0, chain: this.style.chain, fresh: false }, grade: e.grade });
        if (L?.goal === 'perfect' && e.grade === 'perfect' && e.air > 0.45) this.tick();
        break;
      }
      case 'crash':
        this.crashes++;
        this.style.crash();
        this.say(e.reason, 'bad', undefined, 1.6, 3);
        break;
      case 'wheelie': this.events.push({ type: 'style', scored: this.style.bonus('Wheelie', 60 + e.time * 110), grade: 'clean' }); b.addFlow(e.time * 4); break;
      case 'slide': this.events.push({ type: 'style', scored: this.style.bonus('Brake slide', 50 + e.time * 90), grade: 'clean' }); break;
      case 'shift': if (L?.goal === 'shift' && e.clean && e.gear > 1) this.tick(); break;
      case 'boost':
        if (L?.goal === 'compose' && e.mode === 'COMPOSE') this.tick();
        if (L?.goal === 'rail' && e.mode === 'RAIL') this.tick();
        break;
      case 'tech': if (L?.goal === 'dab' && e.kind === 'dab') this.tick(); break;
    }
    if (L && (L.goal === 'compose' || L.goal === 'rail')) b.flow = Math.max(b.flow, FLOW_COST.RAIL + 4);
  }
  private tick() {
    const L = this.opt.event.lesson!;
    if (this.goalDone) return;
    this.counter++;
    if (this.counter >= L.count) this.finishPlayer();
    else this.say(`${this.counter} of ${L.count}`, 'good', undefined, 1.2, 2);
  }

  private contacts_() {
    const E = this.entrants;
    for (let i = 0; i < E.length; i++)
      for (let j = i + 1; j < E.length; j++) {
        const a = E[i].bike, b = E[j].bike;
        if (a.crashed || b.crashed || a.frozen || E[i].out || E[j].out) continue;
        const dx = b.x - a.x, dz = b.z - a.z;
        if (Math.abs(dx) > 2.2 || Math.abs(dz) > 2.2 || Math.abs(a.y - b.y) > 1.1) continue;
        // capsule against capsule, reduced to closest points along each bike
        const ax = -Math.sin(a.yaw), az = -Math.cos(a.yaw), bx = -Math.sin(b.yaw), bz = -Math.cos(b.yaw);
        const t = clamp(dx * ax + dz * az, -0.7, 0.7), u = clamp(-(dx * bx + dz * bz) + t * (ax * bx + az * bz), -0.7, 0.7);
        const px = dx + bx * u - ax * t, pz = dz + bz * u - az * t, d = Math.hypot(px, pz) || 0.01, R = 0.72;
        if (d >= R) continue;
        const nx = px / d, nz = pz / d, push = (R - d) * 0.5;
        a.x -= nx * push; a.z -= nz * push;
        b.x += nx * push; b.z += nz * push;
        const rv = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz;
        if (rv >= 0) continue;
        const imp = -rv * 0.6;
        a.vx -= nx * imp; a.vz -= nz * imp;
        b.vx += nx * imp; b.vz += nz * imp;
        if (-rv > 2) {
          for (const [e, o] of [[E[i], E[j]], [E[j], E[i]]] as const) {
            const tough = 0.8 + (e.rider?.skill.aggression ?? 0.6) * 0.4;
            e.bike.wobble = Math.max(e.bike.wobble, Math.min(0.7, (-rv / 14) / tough));
            if (-rv > (e === this.player ? 10.5 : 9) * tough && e.bike.grounded) e.bike.crash('Taken out');
            if (e === this.player) {
              this.contacts++;
              this.events.push({ type: 'contact', speed: -rv });
              void o;
            }
          }
        }
      }
  }

  private progress(dt: number) {
    const c = this.course, L = c.length, free = this.opt.event.format === 'SALVAGE' || this.opt.event.format === 'FREESTYLE';
    for (const e of this.entrants) {
      const s = e.bike.proj.s;
      let ds = (s - e.lastS) * this.dir;
      if (c.closed) ds = ds < -L / 2 ? ds + L : ds > L / 2 ? ds - L : ds;
      if (Math.abs(ds) > 32 && !free) {
        // skipped across the infield: put the rider back where they left
        if (!e.bike.crashed) {
          e.bike.respawn(8);
          if (e === this.player) this.say('Back on course', 'info', 'Cutting the track does not count', 1.8, 2);
          ds = 0;
        }
      }
      e.lastS = e.bike.proj.s;
      if (Math.abs(ds) < 32) e.prog += ds;
      if (e.finish !== null || e.out) continue;
      const lap = Math.floor(e.prog / this.lapLength) + 1;
      if (lap > e.lap && e.prog > 0 && this.opt.event.format !== 'SALVAGE' && this.opt.event.format !== 'FREESTYLE') this.lapDone(e);
    }
    const P = this.player, b = P.bike;
    if (P.finish !== null || free) return;
    // wrong way and long excursions
    const v = (b.vx * c.tx[b.proj.i] + b.vz * c.tz[b.proj.i]) * this.dir;
    this.wrongT = v < -3 && !b.crashed ? this.wrongT + dt : 0;
    if (this.wrongT > 1.1) {
      this.say('Wrong way', 'bad', undefined, 1, 3);
      this.wrongT = 0;
    }
    const off = Math.abs(b.proj.d) > c.hw + 7;
    this.offT = off ? this.offT + dt : 0;
    if (this.offT > 1.4 && !this.warned) {
      this.warned = true;
      this.say('Off course', 'bad', 'Press R to reset', 1.6, 2);
    }
    if (!off) this.warned = false;
  }

  private lapDone(e: Entrant) {
    const t = this.time - e.lapStart, me = e === this.player;
    e.lapStart = this.time;
    e.laps.push(t);
    const best = e.best === null || t < e.best;
    if (best) e.best = t;
    e.lap++;
    const L = this.opt.event.lesson;
    if (e.lap > this.totalLaps) {
      e.lap = this.totalLaps;
      if (L && L.goal !== 'finish' && L.goal !== 'launch') {
        if (me && !this.goalDone) this.fail('Out of road');
        return;
      }
      if (me) this.finishPlayer();
      else e.finish = this.time;
      return;
    }
    if (!me) return;
    this.events.push({ type: 'lap', lap: e.lap, time: t, best });
    const left = this.totalLaps - e.lap;
    this.say(left === 0 ? 'Final lap' : `Lap ${e.lap} of ${this.totalLaps}`, 'flag', undefined, 1.8, 2);
    if (this.weathers.length > 1) {
      const n = Math.min(this.weathers.length - 1, e.lap - 1);
      if (n !== this.weatherIx) {
        this.weatherIx = n;
        this.weatherT = 0;
      }
    }
  }

  private finishPlayer() {
    const P = this.player;
    if (P.finish !== null) return;
    this.goalDone = true;
    P.finish = this.time;
    this.rank();
    this.events.push({ type: 'finish', place: P.place });
    this.overAt = this.clock + 3.2;
  }
  private fail(why: string) {
    if (this.goalDone) return;
    this.goalDone = true;
    this.aborted = true;
    this.say(why, 'bad', undefined, 2, 3);
    this.overAt = this.clock + 1.8;
  }

  private rank() {
    const key = (e: Entrant) => (e.out ? -1e6 - e.out : e.finish !== null ? 1e6 - this.adjusted(e) : e.prog);
    const list = [...this.entrants].sort((a, b) => key(b) - key(a));
    list.forEach((e, i) => (e.place = i + 1));
  }
  /** Finish time after bonuses. */
  adjusted(e: Entrant) {
    return (e.finish ?? 0) - (e === this.player && this.opt.event.airBonus ? this.perfects * 0.5 : 0);
  }

  private rules(dt: number) {
    const P = this.player, ev = this.opt.event;
    // announce place changes once they settle
    if (P.finish === null && !P.out && this.entrants.length > 1 && this.time > 4) {
      if (P.place !== this.lastPlace) {
        this.placeHold += dt;
        if (this.placeHold > 0.55) {
          const up = P.place < this.lastPlace, other = this.entrants.find((e) => e.place === P.place + (up ? 1 : -1));
          if (up) {
            this.passes += this.lastPlace - P.place;
            P.bike.addFlow(6);
            if (ev.lesson?.goal === 'pass') for (; this.bestPlace > P.place; this.bestPlace--) this.tick();
          }
          this.events.push({ type: 'pass', up, place: P.place, who: other?.name ?? '' });
          this.lastPlace = P.place;
          this.placeHold = 0;
        }
      } else this.placeHold = 0;
    } else if (this.time <= 4) this.lastPlace = P.place;

    if (ev.format === 'ELIMINATION') {
      const active = this.entrants.filter((e) => !e.out);
      const over = active.filter((e) => e.prog >= this.elimLap * this.lapLength).length;
      if (active.length > 1 && over >= active.length - 1) {
        const last = active.reduce((a, b) => (a.prog < b.prog ? a : b));
        last.out = active.length;
        this.elimLap++;
        if (last === P) {
          this.say('Eliminated', 'bad', undefined, 2.4, 4);
          this.overAt = Math.min(this.overAt, this.clock + 2.4);
        } else this.say(`${last.name} is out`, 'flag', `${active.length - 1} riders left`, 2, 3);
        if (active.length === 2 && last !== P) this.finishPlayer();
      }
    }
    if (ev.format === 'FREESTYLE' && this.time >= (ev.duration ?? 60) && !this.goalDone && P.bike.grounded) this.finishPlayer();
    if (ev.format === 'FREESTYLE' && P.prog > this.course.finishS - this.startS + 20 && !P.bike.crashed) {
      // loop back to the rim so the run never stalls at the bottom
      P.bike.safeS = this.startS;
      P.bike.respawn(14);
      P.lastS = P.bike.proj.s;
      P.prog = 0;
    }
    if (ev.format === 'SALVAGE' && !this.goalDone) {
      for (const k of this.crates) {
        if (k.got || Math.hypot(k.x - P.bike.x, k.z - P.bike.z) > 2.7 || Math.abs(P.bike.y - k.y) > 3) continue;
        k.got = true;
        const n = this.crates.filter((q) => q.got).length;
        P.bike.addFlow(20);
        this.events.push({ type: 'pickup', n, of: this.crates.length });
        if (n === this.crates.length) this.finishPlayer();
        else this.say(`Crate ${n} of ${this.crates.length}`, 'good', undefined, 1.6, 2);
      }
    }
    // nobody waits for ever: half a minute after the last rival is home, the flag comes in
    if (!this.solo && ev.format !== 'LESSON' && ev.format !== 'ELIMINATION' && P.finish === null && !this.goalDone) {
      const home = this.entrants.every((e) => e === P || e.finish !== null || e.out);
      this.waited = home ? this.waited + dt : 0;
      if (this.waited > 30) {
        this.goalDone = true;
        this.say('Out of time', 'bad', undefined, 2, 4);
        this.overAt = this.clock + 2;
      }
    }
    const L = ev.lesson;
    if (L && !this.goalDone && this.time > L.times[2] * 1.6) this.fail('Time is up');
    if (this.clock > this.overAt && this.state !== 'OVER') {
      this.state = 'OVER';
      this.events.push({ type: 'over' });
    }
  }

  /** Player asked for a reset to the course. */
  reset() {
    const b = this.player.bike;
    if (this.state !== 'RUN' || this.player.finish !== null) return;
    if (this.opt.event.format === 'SALVAGE') b.safeS = b.proj.s;
    b.respawn(8);
    this.style.crash();
  }

  /** Gap in seconds to the rider ahead (-) or behind (+). */
  gaps() {
    const P = this.player, v = Math.max(8, P.bike.vT);
    const near = (n: number) => this.entrants.find((e) => e.place === P.place + n && !e.out) ?? null;
    const a = near(-1), b = near(1);
    return { ahead: a && a.finish === null ? { name: a.name, number: a.number, gap: (a.prog - P.prog) / v, color: a.rider?.livery.paint ?? '' } : null, behind: b ? { name: b.name, number: b.number, gap: (P.prog - b.prog) / v, color: b.rider?.livery.paint ?? '' } : null };
  }

  nearestCrate() {
    const b = this.player.bike;
    let best: { x: number; z: number; d: number } | null = null;
    for (const k of this.crates) {
      if (k.got) continue;
      const d = Math.hypot(k.x - b.x, k.z - b.z);
      if (!best || d < best.d) best = { x: k.x, z: k.z, d };
    }
    return best;
  }

  /** Everyone's result; riders still out on track get a projected time. */
  classify(): Classified[] {
    const total = this.lapLength * this.totalLaps;
    const est = (e: Entrant) => (e.finish !== null ? this.adjusted(e) : e.out ? null : this.time + Math.max(0, total - e.prog) / Math.max(12, (e.prog / Math.max(this.time, 1)) || 12) + 0.4);
    const rows = this.entrants.map((e) => ({ e, t: est(e) }));
    rows.sort((a, b) => (a.e.out && b.e.out ? a.e.out - b.e.out : a.e.out ? 1 : b.e.out ? -1 : (a.t ?? 1e9) - (b.t ?? 1e9)));
    return rows.map(({ e, t }, i) => ({ id: e.id, name: e.name, number: e.number, place: i + 1, time: t, best: e.best, points: POINTS[i] ?? 0, player: e === this.player, out: e.out > 0 }));
  }

  /** 3 gold, 2 silver, 1 bronze, 0 nothing. */
  medal(): number {
    const ev = this.opt.event, P = this.player;
    if (this.aborted) return 0;
    if (P.finish === null && !P.out) return 0;
    const v = ev.medalBy === 'place' ? this.classify().find((r) => r.player)!.place : ev.medalBy === 'lap' ? (P.best ?? 1e9) : ev.medalBy === 'score' ? this.style.score : (P.finish ?? 1e9);
    const ok = (m: number) => (ev.medalBy === 'score' ? v >= m : v <= m);
    return ok(ev.medals[0]) ? 3 : ok(ev.medals[1]) ? 2 : ok(ev.medals[2]) ? 1 : 0;
  }
  /** The number that goes on the record sheet. */
  result(): number | null {
    const ev = this.opt.event, P = this.player;
    if (this.aborted || (P.finish === null && ev.medalBy !== 'place')) return null;
    return ev.medalBy === 'score' ? this.style.score : ev.medalBy === 'lap' ? P.best : P.finish;
  }
  describe() {
    const n = this.player.place;
    return `${ordinal(n)} of ${this.entrants.length}`;
  }
}

export const LAUNCH_BAND: [number, number] = [0.62, 0.84];
export const Launch = (revs: number) => (revs < LAUNCH_BAND[0] ? 0.25 + 0.7 * smooth(0.1, LAUNCH_BAND[0], revs) : revs <= LAUNCH_BAND[1] ? 1 : 0.35 + 0.4 * (1 - sat((revs - LAUNCH_BAND[1]) / 0.2)));
export const still = idle;
