import { clamp, hashString, Noise2, rng, sat, smooth, type Rng } from '../core/math';
import { featureLength, type Course } from './course';
import { Colliders } from './colliders';
import { FINE, FN, TILE, type Terrain } from './terrain';

/** A placed object. Data only, so the simulation can use the same layout as the renderer. */
export interface Inst {
  k: string;
  /** Texture/colour variant. */
  v: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  s: number;
  /** Small tilt for natural things. */
  tilt: number;
}

const CELL = 32;
const FANS = ['fan_a', 'fan_b', 'fan_c', 'fan_d', 'fan_e', 'fan_f'];

export class Scenery {
  readonly plants = new Map<number, Inst[]>();
  readonly props: Inst[] = [];
  readonly fans: Inst[] = [];
  readonly colliders = new Colliders();
  readonly water: { s0: number; s1: number }[] = [];
  /** Lamp heads that throw light at night. */
  readonly lamps: { x: number; y: number; z: number; tx: number; tz: number }[] = [];
  plantCount = 0;
  private readonly r: Rng;
  private readonly nz: Noise2;
  private readonly bulky: Inst[] = [];

  constructor(readonly course: Course, readonly terrain: Terrain) {
    this.r = rng(hashString(course.def.id + 'scenery'));
    this.nz = new Noise2(course.def.seed + 5);
    this.trackside();
    this.setPieces();
    this.vegetation();
    this.waterSpans();
  }

  static cellKey(x: number, z: number) {
    return (Math.floor(x / CELL) + 2048) * 4096 + Math.floor(z / CELL) + 2048;
  }
  static readonly CELL = CELL;

  /** Distance to the closest leg of the course, 99 when far away. */
  dist(x: number, z: number) {
    const t = this.terrain.tileAt(x, z);
    if (!t) return 999;
    if (!t.lat) return 99;
    const a = clamp(Math.round((x - t.x) / FINE), 0, FN - 1), b = clamp(Math.round((z - t.z) / FINE), 0, FN - 1);
    return Math.abs(t.lat[b * FN + a]);
  }

  private prop(k: string, x: number, z: number, yaw: number, o: Partial<Inst> = {}) {
    const inst: Inst = { k, v: 0, x, y: this.terrain.height(x, z), z, yaw, s: 1, tilt: 0, ...o };
    (k.startsWith('fan_') ? this.fans : this.props).push(inst);
    if (BIG.has(k)) this.bulky.push(inst);
    return inst;
  }

  /** Point beside the track. face: 'in' turns the +Z front toward the track, 'back' toward approaching riders. */
  private beside(s: number, d: number, face: 'in' | 'back' | 'along') {
    const c = this.course, p = c.pointAt(s, d, { x: 0, z: 0 });
    const tx = c.sample(c.tx, s), tz = c.sample(c.tz, s), g = Math.sign(d) || 1;
    const yaw = face === 'in' ? Math.atan2(g * tz, -g * tx) : face === 'back' ? Math.atan2(-tx, -tz) : Math.atan2(-tx, -tz);
    return { ...p, yaw };
  }

  /** Clear of every other leg of the course as well as this one. */
  private clear(x: number, z: number, d: number) {
    return this.dist(x, z) > d;
  }

  private trackside() {
    const c = this.course, hw = c.hw, r = this.r, P = this.colliders, id = c.def.id;
    // barrier material by district
    const wall = id === 'PINE' ? 'haybale' : id === 'MESA' ? 'tuffblock' : 'tires';
    const s0 = c.closed ? 0 : 8, s1 = c.closed ? c.length : c.length - 8;
    // course stakes on both edges
    for (let s = s0; s < s1; s += id === 'PINE' ? 11 : 8.5)
      for (const g of [-1, 1]) {
        const a = this.beside(s, g * (hw + 1.75), 'along');
        if (this.clear(a.x, a.z, hw + 1.2)) this.prop('stake', a.x, a.z, a.yaw + r.range(-0.3, 0.3), { tilt: r.range(-0.12, 0.12), v: g > 0 ? 1 : 0 });
      }
    // soft barriers where a rider would run wide
    let nextWall = 0;
    for (let s = s0; s < s1; s += 1) {
      const k = c.sample(c.k, s);
      if (Math.abs(k) < 0.021 || s < nextWall) continue;
      const g = -Math.sign(k);
      const spacing = wall === 'tires' ? 0.78 : 1.36;
      nextWall = s + spacing * 0.92;
      if (Math.floor(s / 17) % 5 === 3) continue; // gaps keep the lines open
      const d = g * (hw + 5.1), a = this.beside(s, d, 'in');
      if (!this.clear(a.x, a.z, hw + 3.6)) continue;
      this.prop(wall, a.x, a.z, a.yaw + r.range(-0.08, 0.08), { v: Math.floor(s / 6) % 2 });
      P.add(a.x, a.z, wall === 'tires' ? 0.36 : 0.62, 0.62, true);
    }
    // arrow boards round the outside of every sharp corner, turned to whoever is arriving: one set for each way round
    for (let s = s0, from = -1, turn = 0, peak = 0; s <= s1; s++) {
      const k = s < s1 ? c.sample(c.k, s) : 0, on = Math.abs(k) > 0.014 && (from < 0 || Math.sign(k) === Math.sign(turn));
      if (on) {
        if (from < 0) from = s;
        turn += k;
        peak = Math.max(peak, Math.abs(k));
        continue;
      }
      if (from >= 0 && Math.abs(turn) > (id === 'PINE' ? 1.2 : 0.7) && peak > 0.022) {
        const g = -Math.sign(turn), n = Math.abs(turn) > 1.3 && id !== 'PINE' ? 3 : 2;
        for (let i = 0; i < n * 2; i++) {
          const way = i < n ? 1 : -1, first = way > 0 ? from : s, eye = c.pointAt(first - 14 * way, 0, { x: 0, z: 0 });
          const at = first + way * ((s - from) * 0.3 + (i % n) * 5.2), a = this.beside(at, g * (hw + 6.4), 'in');
          if (!this.clear(a.x, a.z, hw + 5.4)) continue;
          // clear of the bank it stands behind
          let y = this.terrain.height(a.x, a.z);
          for (let o = 0; o < 5; o++) {
            const b = this.beside(at, g * (hw + o), 'in');
            y = Math.max(y, Math.min(y + 1.6, this.terrain.height(b.x, b.z) - 0.3));
          }
          this.prop('arrow', a.x, a.z, Math.atan2(eye.x - a.x, eye.z - a.z), { v: (turn * way > 0 ? 1 : 0) + (way > 0 ? 0 : 2), y, s: 1.3 });
          P.add(a.x, a.z, 0.8, 1.3, true, way);
        }
      }
      from = -1;
      turn = peak = 0;
    }
    // jump markers
    for (const f of c.def.features) {
      if (f.type === 'whoops' || f.type === 'dip') continue;
      const lip = f.s + ('up' in f && f.up ? f.up : 'h' in f ? (f.h ?? 1) * 4.3 : 0);
      if (f.type === 'rollers' || f.type === 'drop') continue;
      for (const g of [-1, 1]) {
        const a = this.beside(lip, g * (hw + 2.5), 'back');
        if (this.clear(a.x, a.z, hw + 1.8)) this.prop('flag', a.x, a.z, a.yaw, { v: g > 0 ? 1 : 0 });
        const e = this.beside(f.s + featureLength(f), g * (hw + 2.2), 'back');
        if (id !== 'PINE' && this.clear(e.x, e.z, hw + 1.6)) this.prop('cone', e.x, e.z, 0);
      }
    }
    // printed banners along the straights
    const gap = id === 'MESA' ? 13 : id === 'QUARRY' ? 24 : 60;
    for (let s = s0 + 20; s < s1 - 10; s += gap) {
      if (Math.abs(c.sample(c.k, s)) > 0.016) continue;
      const g = Math.floor(s / gap) % 2 ? 1 : -1;
      const near = Math.min(Math.abs(s - c.startS), Math.abs(s - c.finishS));
      if (near < 14) continue;
      const n = id === 'MESA' ? 3 : 2, v = r.int(0, 5);
      for (let q = 0; q < n; q++) {
        const a = this.beside(s + q * 3.12, g * (hw + 4.4), 'in');
        if (!this.clear(a.x, a.z, hw + 3.4)) continue;
        this.prop('banner', a.x, a.z, a.yaw, { v });
        P.add(a.x, a.z, 0.5, 1.1, true);
      }
    }
    this.startArea();
    this.crowds();
  }

  private startArea() {
    const c = this.course, hw = c.hw, P = this.colliders;
    const S = c.startS;
    // start gate straw backing + gantry
    const g = this.beside(S + 11, 0.001, 'back');
    const gy = Math.max(...[-9, 9].map((d) => { const q = this.beside(S + 11, d, 'back'); return this.terrain.height(q.x, q.z); })) - 0.05;
    this.prop('gantry', g.x, g.z, g.yaw, { v: 0, y: gy });
    for (const d of [-9.2, 9.2]) {
      const a = this.beside(S + 11, d, 'back');
      P.add(a.x, a.z, 0.8, 7, false);
    }
    const base = this.beside(S, 0.001, 'along');
    const bs = (hw * 2) / 14.6;
    this.prop('gate_base', base.x, base.z, base.yaw, { s: bs, y: this.terrain.height(base.x, base.z) + 0.01 });
    const F = c.closed ? null : c.finishS;
    if (F !== null) {
      const f = this.beside(F, 0.001, 'back');
      const fy = Math.min(...[-8.2, 8.2].map((d) => { const q = this.beside(F, d, 'back'); return this.terrain.height(q.x, q.z); }));
      this.prop('arch', f.x, f.z, f.yaw, { v: 1, y: fy - 0.05 });
      for (const d of [-8.3, 8.3]) {
        const a = this.beside(F, d, 'back');
        P.add(a.x, a.z, 0.75, 6, true);
      }
    }
  }

  /** Find the flattest clear spot beside the course within a chainage window. */
  private spot(s0: number, s1: number, side: number, dMin: number, dMax: number, radius: number) {
    let best: { x: number; z: number; yaw: number } | null = null, bs = 1e9;
    for (let i = 0; i < 46; i++) {
      const s = this.r.range(s0, s1), d = side * this.r.range(dMin, dMax);
      const a = this.beside(s, d, 'in');
      if (!this.clear(a.x, a.z, this.course.hw + radius + 1.5)) continue;
      let lo = 1e9, hi = -1e9;
      for (let q = 0; q < 8; q++) {
        const h = this.terrain.height(a.x + Math.cos(q * 0.785) * radius, a.z + Math.sin(q * 0.785) * radius);
        lo = Math.min(lo, h);
        hi = Math.max(hi, h);
      }
      if (this.bulky.some((p) => p.s >= 1 && Math.hypot(p.x - a.x, p.z - a.z) < radius + 9)) continue;
      const score = hi - lo + Math.abs(d) * 0.02;
      if (score < bs) {
        bs = score;
        best = a;
      }
    }
    return bs < radius * 0.75 + 1 ? best : null;
  }

  private big(k: string, s0: number, s1: number, side: number, dMin: number, dMax: number, radius: number, col: [number, number, number][] = [], turn = 0, o: Partial<Inst> = {}) {
    const a = this.spot(s0, s1, side, dMin, dMax, radius);
    if (!a) return null;
    let lo = 1e9;
    for (let q = 0; q < 8; q++) lo = Math.min(lo, this.terrain.height(a.x + Math.cos(q * 0.785) * radius * 0.7, a.z + Math.sin(q * 0.785) * radius * 0.7));
    const yaw = a.yaw + turn, i = this.prop(k, a.x, a.z, yaw, { y: (lo + this.terrain.height(a.x, a.z)) / 2 - 0.05, ...o });
    const cs = Math.cos(yaw), sn = Math.sin(yaw);
    for (const [lx, lz, r] of col) this.colliders.add(a.x + lx * cs + lz * sn, a.z - lx * sn + lz * cs, r, 12, false);
    return i;
  }

  private lightTower(s: number, d: number) {
    const a = this.beside(s, d, 'in');
    if (!this.clear(a.x, a.z, this.course.hw + 3)) return;
    this.prop('light_tower', a.x, a.z, a.yaw);
    this.colliders.add(a.x, a.z, 0.9, 13, false);
    const t = this.course.pointAt(s, 0, { x: 0, z: 0 });
    this.lamps.push({ x: a.x, y: this.terrain.height(a.x, a.z) + 13, z: a.z, tx: t.x, tz: t.z });
  }

  private setPieces() {
    const c = this.course, hw = c.hw, S = c.startS, L = c.length, F = c.finishS;
    const van: [number, number, number][] = [[0, -2, 1.3], [0, 0.4, 1.3], [0, 2, 1.3]];
    const paddock = (s0: number, s1: number, side: number) => {
      for (let i = 0; i < 4; i++) {
        this.big('van', s0, s1, side, hw + 12, hw + 26, 3.6, van, this.r.range(-0.5, 0.5) + Math.PI / 2, { v: i });
        const t = this.big('canopy', s0, s1, side, hw + 9, hw + 20, 2, [], 0, { v: i });
        if (t) {
          this.prop('bike_stand', t.x + 0.4, t.z, t.yaw);
          this.prop('toolchest', t.x - 1, t.z - 0.6, t.yaw + 0.4);
          this.prop('jerrycan', t.x + 1.1, t.z + 0.7, t.yaw);
        }
      }
    };
    if (c.def.id === 'QUARRY') {
      paddock(4, 70, 1);
      this.big('tower', S - 4, S + 26, -1, hw + 5, hw + 9, 2.4, [[0, 0, 2.2]], 0, { v: 2 });
      this.big('office', S, S + 60, -1, hw + 12, hw + 24, 4, [[-2, 0, 1.6], [0, 0, 1.6], [2, 0, 1.6]]);
      const truck: [number, number, number][] = [[0, -2.8, 2.7], [0, 0, 2.7], [0, 2.8, 2.7]];
      for (const [s, g] of [[250, 1], [560, -1], [905, 1], [1290, -1], [1660, 1], [2070, -1], [2300, 1]]) this.big('haul_truck', s - 40, s + 60, g, hw + 9, hw + 26, 5.5, truck, this.r.range(-1.2, 1.2) + 1.57);
      const exc: [number, number, number][] = [[0, 0.2, 2.2]];
      for (const [s, g] of [[400, 1], [1060, 1], [1480, 1], [1900, -1], [2440, 1]]) this.big('excavator', s - 50, s + 50, g, hw + 10, hw + 26, 5, exc, this.r.range(-1, 1));
      this.big('crusher', 720, 900, -1, hw + 13, hw + 34, 6, [[-1, 0, 4.2]]);
      this.big('conveyor', 700, 960, -1, hw + 20, hw + 46, 9, []);
      this.big('crusher', 1960, 2200, 1, hw + 13, hw + 34, 6, [[-1, 0, 4.2]]);
      this.big('silos', 1960, 2260, 1, hw + 12, hw + 36, 6, [[0, 0, 2.6], [5.2, 0, 2.6]]);
      this.big('silos', 180, 330, 1, hw + 14, hw + 36, 6, [[0, 0, 2.6], [5.2, 0, 2.6]]);
      this.big('watertower', 1200, 1400, -1, hw + 10, hw + 30, 3.4, [[0, 0, 2.4]]);
      this.big('grandstand', F - 45, F + 20, -1, hw + 9, hw + 16, 9, [[-6, -3, 3], [0, -3, 3.4], [6, -3, 3]], 0, { v: 1 });
      for (const s of [S + 30, 760, 960, 1700, 2200, 2370, F - 8]) this.lightTower(s, (Math.floor(s) % 2 ? 1 : -1) * (hw + 6));
      this.big('board', 300, 430, -1, hw + 6, hw + 14, 2.6, [[-1.5, 0, 0.4], [1.5, 0, 0.4]], 0.4, { v: 0 });
      this.big('board', 1300, 1420, 1, hw + 6, hw + 14, 2.6, [[-1.5, 0, 0.4], [1.5, 0, 0.4]], -0.4, { v: 1 });
      for (let i = 0; i < 26; i++) {
        const a = this.spot(this.r.range(40, L - 160), this.r.range(120, L - 40), this.r.sign(), hw + 5, hw + 13, 0.7);
        if (a) for (let q = 0, n = this.r.int(1, 4); q < n; q++) {
          const x = a.x + this.r.range(-0.9, 0.9), z = a.z + this.r.range(-0.9, 0.9);
          this.prop('barrel', x, z, this.r.range(0, 6));
          this.colliders.add(x, z, 0.32, 0.9, true);
        }
      }
    } else if (c.def.id === 'PINE') {
      paddock(4, 60, 1);
      this.big('tower', S - 4, S + 26, -1, hw + 5, hw + 10, 2.4, [[0, 0, 2.2]], 0, { v: 2 });
      const cab: [number, number, number][] = [[-2.4, 0, 3.4], [2.4, 0, 3.4]];
      for (const [s, g] of [[330, 1], [1120, -1], [1720, 1], [2600, -1]]) this.big('cabin', s - 80, s + 80, g, hw + 10, hw + 28, 5, cab);
      for (const [s, g] of [[700, 1], [1840, -1], [2760, 1]]) this.big('lookout', s - 60, s + 60, g, hw + 9, hw + 26, 3.8, [[0, 0, 3]]);
      const log: [number, number, number][] = [[-1.7, 0, 1.5], [0, 0, 1.6], [1.7, 0, 1.5]];
      for (let i = 0; i < 12; i++) this.big('logpile', 120 + i * 255, 220 + i * 255, i % 2 ? 1 : -1, hw + 5, hw + 14, 2.6, log, this.r.range(-0.3, 0.3));
      const fall: [number, number, number][] = [[-3, 0, 0.6], [-1, 0, 0.6], [1, 0, 0.6], [3, 0, 0.6]];
      for (let i = 0; i < 34; i++) this.big('deadfall', 60 + i * 92, 140 + i * 92, this.r.sign(), hw + 5, hw + 18, 2.8, fall, this.r.range(0, 6.2));
      this.big('watertower', 420, 560, -1, hw + 10, hw + 26, 3.4, [[0, 0, 2.4]]);
      for (const s of [S + 24, 760, 1570, 2410, F - 6]) this.lightTower(s, (Math.floor(s) % 2 ? 1 : -1) * (hw + 6));
      this.big('board', 60, 200, 1, hw + 5, hw + 11, 2.6, [[-1.5, 0, 0.4], [1.5, 0, 0.4]], -0.3, { v: 2 });
    } else {
      paddock(S - 40, S + 60, -1);
      const st: [number, number, number][] = [[-6, -3, 3], [0, -3, 3.4], [6, -3, 3]];
      for (const [a, b, g, v] of [[S - 26, S - 4, -1, 0], [S + 16, S + 44, -1, 1], [320, 390, 1, 2], [560, 640, -1, 3], [1080, 1150, -1, 1]]) this.big('grandstand', a, b, g, hw + 9, hw + 20, 9, st, 0, { v });
      this.big('tower', S - 6, S + 24, 1, hw + 5, hw + 9, 2.4, [[0, 0, 2.2]], 0, { v: 2 });
      for (let s = 20; s < L; s += 74) this.lightTower(s, (Math.floor(s / 74) % 2 ? 1 : -1) * (hw + 7));
      for (const [s, g, v] of [[150, 1, 0], [470, -1, 1], [760, 1, 2], [960, -1, 0]]) this.big('board', s - 40, s + 40, g, hw + 6, hw + 14, 2.6, [[-1.5, 0, 0.4], [1.5, 0, 0.4]], g * 0.3, { v });
      this.big('watertower', 700, 900, 1, hw + 14, hw + 40, 3.4, [[0, 0, 2.4]]);
      this.big('office', S - 40, S + 60, -1, hw + 22, hw + 40, 4, [[-2, 0, 1.6], [2, 0, 1.6]]);
    }
  }

  private crowds() {
    const c = this.course, hw = c.hw, r = this.r;
    const group = (s: number, g: number, n: number, spread: number) => {
      for (let i = 0; i < n; i++) {
        const a = this.beside(s + r.range(-spread, spread), g * (hw + r.range(6.2, 9.6)), 'in');
        if (!this.clear(a.x, a.z, hw + 5.6)) continue;
        this.prop(r.pick(FANS), a.x, a.z, a.yaw + r.range(-0.35, 0.35), { s: r.range(0.92, 1.06), v: r.int(0, 11) });
      }
    };
    const thick = c.def.id === 'MESA' ? 1.6 : c.def.id === 'QUARRY' ? 1 : 0.45;
    for (const g of [-1, 1]) {
      group(c.startS + 8, g, 26 * thick, 24);
      group(c.finishS - 6, g, 30 * thick, 26);
    }
    for (const f of c.def.features) if (f.type === 'table' || f.type === 'double') group(f.s + featureLength(f) * 0.6, r.sign(), r.int(5, 12) * thick, 12);
  }

  /** Seat fans in the grandstands. */
  private seatFans() {
    const r = this.r;
    for (const p of this.props) {
      if (p.k !== 'grandstand') continue;
      const cs = Math.cos(p.yaw), sn = Math.sin(p.yaw);
      for (let row = 0; row < 7; row++)
        for (let i = 0; i < 15; i++) {
          if (r.next() < 0.3) continue;
          // on the footboard in front of the next bench
          const lx = -7.4 + i * 1.04 + r.range(-0.15, 0.15), lz = -0.4 - row * 0.85, ly = 0.3 + row * 0.48;
          this.fans.push({ k: r.pick(FANS), v: r.int(0, 11), x: p.x + lx * cs + lz * sn, y: p.y + ly, z: p.z - lx * sn + lz * cs, yaw: p.yaw + r.range(-0.2, 0.2), s: r.range(0.92, 1.04), tilt: 0 });
        }
    }
  }

  private plant(k: string, x: number, z: number, s: number, tilt = 0) {
    const i: Inst = { k, v: 0, x, y: this.terrain.height(x, z), z, yaw: this.r.range(0, 6.283), s, tilt };
    const key = Scenery.cellKey(x, z);
    const l = this.plants.get(key);
    if (l) l.push(i);
    else this.plants.set(key, [i]);
    this.plantCount++;
    return i;
  }

  private vegetation() {
    this.seatFans();
    const T = this.terrain, r = this.r, id = this.course.def.id, hw = this.course.hw, nz = this.nz, P = this.colliders;
    const occupied = new Map<number, Inst[]>();
    const ok = (k: number) => k;
    for (const p of this.bulky) {
      const key = ok(Scenery.cellKey(p.x, p.z));
      (occupied.get(key) ?? occupied.set(key, []).get(key)!).push(p);
    }
    const blocked = (x: number, z: number) => {
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const p of occupied.get(Scenery.cellKey(x + i * CELL, z + j * CELL)) ?? []) if (Math.hypot(p.x - x, p.z - z) < (p.k === 'grandstand' || p.k === 'conveyor' ? 13 : 7.5)) return true;
      return false;
    };
    const n = { x: 0, y: 1, z: 0 };
    const step = id === 'PINE' ? 5.6 : 6.6;
    const x0 = T.x0 * TILE, z0 = T.z0 * TILE, x1 = x0 + T.nx * TILE, z1 = z0 + T.nz * TILE;
    for (let gz = z0; gz < z1; gz += step)
      for (let gx = x0; gx < x1; gx += step) {
        const x = gx + r.next() * step, z = gz + r.next() * step;
        const d = this.dist(x, z);
        if (d < hw + 3.7) continue;
        T.normal(x, z, n, 1.2);
        const steep = 1 - n.y, u = r.next(), far = d > 60;
        const patch = nz.fbm(x / 60, z / 60, 3);
        if (blocked(x, z)) continue;
        if (id !== 'PINE' && d > hw + 8 && steep < 0.35 && u < 0.75) {
          // rubble lies where it fell, under the faces
          const y = T.height(x, z);
          if (Math.max(T.height(x + 3.6, z), T.height(x - 3.6, z), T.height(x, z + 3.6), T.height(x, z - 3.6)) - y > 2.4) {
            for (let q = r.int(1, 4); q > 0; q--) {
              const a = x + r.range(-2.4, 2.4), b = z + r.range(-2.4, 2.4);
              if (T.height(a, b) < y + 1) this.rock(a, b, r.range(0.25, 0.7) * (q === 1 ? 2 : 1), d);
            }
            continue;
          }
        }
        if (id === 'PINE') {
          const want = (far ? 0.3 : 0.62) * smooth(-0.55, 0.15, patch) * (1 - smooth(0.25, 0.45, steep)) * (d < hw + 6 ? 0.55 : 1);
          if (u < want) {
            const asp = nz.at(x / 90 + 40, z / 90) > 0.42;
            const k = asp ? 'aspen' : r.pick(['pine_a', 'pine_a', 'pine_b', 'pine_c', 'pine_c']);
            const s = r.range(0.72, 1.28) * (d < hw + 8 ? 0.86 : 1);
            this.plant(k, x, z, s, r.range(-0.035, 0.035));
            if (d < 30) P.add(x, z, 0.3 * s, 9, false);
          } else if (u > 0.955 && d < 60) this.rock(x, z, r.range(0.4, 1.3), d);
          else if (u > 0.78 && d < 44) this.plant('fern', x, z, r.range(0.7, 1.4));
        } else if (id === 'QUARRY') {
          const high = smooth(70, 99, d);
          if (u < 0.05 + 0.11 * sat(patch + 0.2) * (0.35 + high) && steep < 0.25) {
            const s = r.range(0.55, 1.05);
            this.plant(r.pick(['pine_a', 'pine_b', 'aspen', 'aspen']), x, z, s, r.range(-0.04, 0.04));
            if (d < 30) P.add(x, z, 0.28 * s, 9, false);
          } else if (steep > 0.35) continue;
          else if (u > 0.9 && !far) this.rock(x, z, r.range(0.35, 1.7) * (d < hw + 7 ? 0.5 : 1), d);
          else if (u > 0.965) this.rock(x, z, r.range(0.9, 3.2), d);
          else if (u > 0.76 && steep < 0.3 && d < 70) this.plant('sage', x, z, r.range(0.6, 1.25));
        } else {
          if (u < 0.028 && steep < 0.25) {
            const k = r.pick(['joshua', 'joshua', 'cactus_a', 'cactus_b']);
            const s = r.range(0.7, 1.35);
            this.plant(k, x, z, s);
            if (d < 30) P.add(x, z, 0.3 * s, 4, false);
          } else if (steep > 0.35) continue;
          else if (u > 0.93 && !far) this.rock(x, z, r.range(0.3, 1.5) * (d < hw + 7 ? 0.5 : 1), d);
          else if (u > 0.975) this.rock(x, z, r.range(0.9, 3), d);
          else if (u > 0.55 && steep < 0.3 && patch > -0.3) this.plant('sage', x, z, r.range(0.5, 1.2));
        }
      }
  }

  private rock(x: number, z: number, s: number, d: number) {
    const i = this.plant(this.r.pick(['rock_a', 'rock_b', 'rock_c', 'rock_d']), x, z, s, this.r.range(-0.25, 0.25));
    i.y -= 0.12 * s;
    if (d < 30 && s > 0.45) this.colliders.add(x, z, 0.85 * s, 1.1 * s, false);
  }

  private waterSpans() {
    for (const z of this.course.def.zones) if (z.kind === 'WATER') this.water.push({ s0: z.s, s1: z.s + z.len });
  }
}

const BIG = new Set(['van', 'canopy', 'tower', 'office', 'haul_truck', 'excavator', 'crusher', 'conveyor', 'silos', 'watertower', 'grandstand', 'cabin', 'lookout', 'logpile', 'deadfall', 'board', 'light_tower', 'gantry', 'arch']);
