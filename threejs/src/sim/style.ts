import type { BikeEvent, TrickId } from './bike';

type Land = Extract<BikeEvent, { type: 'land' }>;
export interface Scored {
  name: string;
  points: number;
  chain: number;
  fresh: boolean;
}
const BASE: Record<TrickId, [string, number]> = {
  NO_HANDER: ['No-hander', 420], CAN_CAN: ['Can-can', 480], SEAT_GRAB: ['Seat grab', 520], SUPERMAN: ['Superman', 620], SPIN: ['360', 900],
};
const REPEAT = [1, 0.72, 0.5, 0.35];
const GRADE = { perfect: 1.3, clean: 1, rough: 0.55 };

/** Trick scoring: base + air + rotation, scaled by landing, variety and an unbroken chain. */
export class Style {
  score = 0;
  chain = 1;
  bestChain = 1;
  best: Scored | null = null;
  readonly log: Scored[] = [];
  private readonly counts = new Map<string, number>();
  private readonly recent: string[] = [];

  land(e: Land): Scored | null {
    const parts: string[] = [];
    let base = 0;
    const flips = Math.abs(e.flips), spins = Math.abs(e.spins);
    if (flips) {
      parts.push((flips > 1 ? ['', '', 'Double ', 'Triple '][Math.min(3, flips)] : '') + (e.flips > 0 ? 'backflip' : 'frontflip'));
      base += (e.flips > 0 ? 760 : 860) * (flips * 1.25 - 0.25);
    }
    if (spins) {
      parts.push(String(spins * 360));
      base += 900 * spins;
    }
    if (e.trick && e.trick !== 'SPIN') {
      parts.push(BASE[e.trick][0].toLowerCase());
      base += BASE[e.trick][1];
    }
    if (e.whip > 0.42 && !spins) {
      parts.push(e.whip > 0.62 ? 'big whip' : 'whip');
      base += 300 * (0.6 + e.whip);
    }
    if (e.scrub && !parts.length) {
      parts.push('scrub');
      base += 260;
    }
    if (!parts.length) {
      if (e.air < 0.75) return null;
      parts.push(e.air > 1.5 ? 'big air' : 'air');
      base += 120;
    }
    const name = parts.join(' + ').replace(/^./, (c) => c.toUpperCase());
    const n = this.counts.get(name) ?? 0, fresh = !this.recent.includes(name) && base > 200;
    if (e.grade === 'rough') this.chain = 1;
    const raw = (base + e.air * 420 + (flips + spins) * 260) * REPEAT[Math.min(3, n)] * (fresh ? 1.15 : 1) * GRADE[e.grade] * (1 + (this.chain - 1) * 0.2);
    const s: Scored = { name, points: Math.max(40, Math.round(raw / 10) * 10), chain: this.chain, fresh };
    if (e.grade !== 'rough') this.chain = Math.min(6, this.chain + 1);
    this.bestChain = Math.max(this.bestChain, this.chain);
    this.counts.set(name, n + 1);
    this.recent.push(name);
    if (this.recent.length > 4) this.recent.shift();
    this.score += s.points;
    if (!this.best || s.points > this.best.points) this.best = s;
    this.log.push(s);
    return s;
  }
  bonus(name: string, points: number): Scored {
    const s = { name, points: Math.round((points * (1 + (this.chain - 1) * 0.1)) / 10) * 10, chain: this.chain, fresh: false };
    this.score += s.points;
    return s;
  }
  crash() {
    this.chain = 1;
  }
}
