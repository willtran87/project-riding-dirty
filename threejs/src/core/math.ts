export const TAU = Math.PI * 2;
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const sat = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, v: number) => {
  const t = sat((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** Frame-rate independent exponential approach. */
export const damp = (a: number, b: number, rate: number, dt: number) => b + (a - b) * Math.exp(-rate * dt);
export const approach = (a: number, b: number, step: number) => (a < b ? Math.min(b, a + step) : Math.max(b, a - step));
export const wrapPi = (a: number) => {
  a = (a + Math.PI) % TAU;
  return a < 0 ? a + Math.PI : a - Math.PI;
};
export const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Small deterministic PRNG (mulberry32). */
export function rng(seed: number) {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    range: (a: number, b: number) => a + (b - a) * next(),
    int: (a: number, b: number) => Math.floor(a + (b - a + 1) * next()),
    pick: <T>(arr: readonly T[]) => arr[Math.floor(next() * arr.length)],
    sign: () => (next() < 0.5 ? -1 : 1),
  };
}
export type Rng = ReturnType<typeof rng>;

export function hashString(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Seeded 2D gradient noise, range about -1..1. */
export class Noise2 {
  private p = new Uint8Array(512);
  constructor(seed: number) {
    const r = rng(seed);
    const a = Array.from({ length: 256 }, (_, i) => i);
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(r.next() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    for (let i = 0; i < 512; i++) this.p[i] = a[i & 255];
  }
  private g(h: number, x: number, y: number) {
    switch (h & 7) {
      case 0: return x + y;
      case 1: return x - y;
      case 2: return -x + y;
      case 3: return -x - y;
      case 4: return 1.41 * x;
      case 5: return -1.41 * x;
      case 6: return 1.41 * y;
      default: return -1.41 * y;
    }
  }
  at(x: number, y: number) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const X = xi & 255, Y = yi & 255, p = this.p;
    const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
    const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
    const a = p[X] + Y, b = p[X + 1] + Y;
    return lerp(
      lerp(this.g(p[a], xf, yf), this.g(p[b], xf - 1, yf), u),
      lerp(this.g(p[a + 1], xf, yf - 1), this.g(p[b + 1], xf - 1, yf - 1), u),
      v,
    );
  }
  fbm(x: number, y: number, oct = 4, gain = 0.5, lac = 2.03) {
    let s = 0, a = 1, n = 0;
    for (let i = 0; i < oct; i++) {
      s += this.at(x, y) * a;
      n += a;
      a *= gain;
      x = x * lac + 17.1;
      y = y * lac - 9.7;
    }
    return s / n;
  }
  ridge(x: number, y: number, oct = 4) {
    let s = 0, a = 1, n = 0;
    for (let i = 0; i < oct; i++) {
      const v = 1 - Math.abs(this.at(x, y));
      s += v * v * a;
      n += a;
      a *= 0.5;
      x = x * 2.1 + 5.3;
      y = y * 2.1 + 8.9;
    }
    return s / n;
  }
}

export function formatTime(sec: number | null | undefined, digits = 2) {
  if (sec == null || !isFinite(sec)) return '--:--.--';
  const neg = sec < 0, k = 10 ** digits;
  // round first, so 59.97 reads 1:00.0 and not 0:60.0
  sec = Math.round(Math.abs(sec) * k) / k;
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${neg ? '-' : ''}${m}:${s.toFixed(digits).padStart(digits + 3, '0')}`;
}
export const ordinal = (n: number) => {
  const t = n % 100;
  return n + (t > 10 && t < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th');
};
