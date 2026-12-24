import { TRACKS, type TrackId } from '../data/tracks';
import type { WeatherId } from '../render/sky';
import { Course } from '../world/course';

type Kid = Node | string | number | null | undefined | false;
type Props = Record<string, unknown> & { class?: string };
/** Tiny element builder: h('button.big', {onclick}, 'Ride'). */
export function h(tag: string, props?: Props | Kid | Kid[], ...kids: (Kid | Kid[])[]): HTMLElement {
  const [t, ...cls] = tag.split('.'), el = document.createElement(t || 'div');
  if (cls.length) el.className = cls.join(' ');
  if (props && typeof props === 'object' && !(props instanceof Node) && !Array.isArray(props)) {
    for (const [k, v] of Object.entries(props)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className += ` ${v}`;
      else if (k === 'style') el.setAttribute('style', String(v));
      else if (k.startsWith('on')) (el as unknown as Record<string, unknown>)[k] = v;
      else if (k in el && k !== 'list' && !k.startsWith('aria')) (el as unknown as Record<string, unknown>)[k] = v;
      else el.setAttribute(k, v === true ? '' : String(v));
    }
  } else kids.unshift(props as Kid | Kid[]);
  for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) el.append(k instanceof Node ? k : String(k));
  return el;
}
export const clear = (e: Element) => e.replaceChildren();

const courses = new Map<TrackId, Course>();
export const courseOf = (id: TrackId) => {
  let c = courses.get(id);
  if (!c) courses.set(id, (c = new Course(TRACKS[id])));
  return c;
};

export interface MapFit {
  k: number;
  x: number;
  y: number;
}
export function fitMap(c: Course, w: number, hgt: number, pad: number): MapFit {
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  const a = Math.floor(c.startS), b = Math.ceil(c.finishS);
  for (let i = c.closed ? 0 : a; i < (c.closed ? c.n : Math.min(c.n, b)); i++) {
    x0 = Math.min(x0, c.x[i]);
    x1 = Math.max(x1, c.x[i]);
    z0 = Math.min(z0, c.z[i]);
    z1 = Math.max(z1, c.z[i]);
  }
  const k = Math.min((w - pad * 2) / (x1 - x0), (hgt - pad * 2) / (z1 - z0));
  return { k, x: (w - (x0 + x1) * k) / 2, y: (hgt - (z0 + z1) * k) / 2 };
}
/** Track outline as an SVG path. */
export function mapPath(c: Course, f: MapFit, from = c.closed ? 0 : c.startS, to = c.closed ? c.length : c.finishS) {
  let d = '';
  for (let s = from; s <= to; s += 6) {
    const p = c.pointAt(s, 0, { x: 0, z: 0 });
    d += `${d ? 'L' : 'M'}${(p.x * f.k + f.x).toFixed(1)} ${(p.z * f.k + f.y).toFixed(1)}`;
  }
  return c.closed && from === 0 ? `${d}Z` : d;
}
export function trackMap(id: TrackId, w = 320, hgt = 220, span?: [number, number], reverse = false) {
  const c = courseOf(id), f = fitMap(c, w, hgt, 18), path = mapPath(c, f);
  const dot = (s: number) => {
    const p = c.pointAt(s, 0, { x: 0, z: 0 });
    return [p.x * f.k + f.x, p.z * f.k + f.y] as const;
  };
  const st = dot(span ? span[0] : reverse ? c.finishS : c.startS), en = dot(span ? span[1] : reverse ? c.startS : c.finishS);
  const wrap = h('div.trackmap');
  wrap.innerHTML = `<svg viewBox="0 0 ${w} ${hgt}" role="img" aria-label="Track map"><path class="tm-base" d="${path}"/><path class="tm-line" d="${span ? mapPath(c, f, span[0], span[1]) : path}"/>
  <circle class="tm-start" cx="${st[0]}" cy="${st[1]}" r="6"/>${c.closed && !span ? '' : `<rect class="tm-end" x="${en[0] - 5}" y="${en[1] - 5}" width="10" height="10"/>`}</svg>`;
  return wrap;
}
/** Height along the course, drawn as a filled strip. */
export function profileStrip(id: TrackId, w = 320, hgt = 46, reverse = false) {
  const c = courseOf(id), a = c.closed ? 0 : c.startS, b = c.closed ? c.length : c.finishS, n = 120, ys: number[] = [];
  for (let i = 0; i <= n; i++) ys.push(c.sample(c.y, a + ((b - a) * i) / n) + c.sample(c.relief, a + ((b - a) * i) / n) * 1.4);
  if (reverse) ys.reverse();
  const lo = Math.min(...ys), hi = Math.max(...ys, lo + 12);
  const d = ys.map((y, i) => `${i ? 'L' : 'M'}${((i / n) * w).toFixed(1)} ${(hgt - 3 - ((y - lo) / (hi - lo)) * (hgt - 8)).toFixed(1)}`).join('');
  const wrap = h('div.profile');
  wrap.innerHTML = `<svg viewBox="0 0 ${w} ${hgt}" preserveAspectRatio="none" aria-hidden="true"><path class="pf-fill" d="${d}L${w} ${hgt}L0 ${hgt}Z"/><path class="pf-line" d="${d}"/></svg>`;
  return wrap;
}
export const money = (n: number) => `$${Math.round(n).toLocaleString('en')}`;
const WEATHER: Record<WeatherId, string> = { CLEAR: 'Clear', MIST: 'Morning mist', WIND: 'Windy', CLOUD: 'Overcast', DUSK: 'Dusk', SUNSET: 'Sunset', NIGHT: 'Under lights', RAIN: 'Rain', STORM: 'Storm' };
/** Only Red Mesa has floodlights: a night on the trails is ridden by headlight. */
export const weatherName = (w: WeatherId, track: TrackId) => (w === 'NIGHT' && track !== 'MESA' ? 'Night' : WEATHER[w]);
/** Score in a grudge match. */
export const ridersOff = (n: number) => `${n} rider${n === 1 ? '' : 's'} off`;
