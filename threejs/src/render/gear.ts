import type * as THREE from 'three';
import { inkOn, luminance } from '../core/colour';
import { SPONSOR_MARK, type Livery } from './livery';
import { canvasTex, checker, text } from './signs';

type C = CanvasRenderingContext2D;
type Pts = [number, number][];

/** Where each piece of clothing lies on the picture, in eighths of its side. blender/rider.py lays the model out the same way. */
const CELLS = {
  front: [0, 0, 2.9, 3], back: [2.9, 0, 2.9, 3], sleeveR: [5.8, 0, 2.2, 2.85], sleeveL: [5.8, 2.85, 2.2, 2.85], legR: [0, 3, 2.9, 2.7], legL: [2.9, 3, 2.9, 2.7],
  helmetR: [0, 5.7, 2.3, 2.3], helmetL: [2.3, 5.7, 2.3, 2.3], strap: [4.6, 5.7, 3.4, 0.5], peak: [4.6, 6.2, 1.8, 1.8],
} as const;
type Cell = keyof typeof CELLS;
const EDGE = 0.04;

/** Draw one cell. Its width and height are 100 units wide by whatever keeps the shape; the background runs under the edge. */
function cell(c: C, name: Cell, bg: string, draw: (h: number) => void) {
  const [x, y, w, h] = CELLS[name], k = (w - 2 * EDGE) / 100;
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  c.translate(x + EDGE, y + EDGE);
  c.scale(k, k);
  c.fillStyle = bg;
  c.fillRect(-9, -9, 400, 400);
  draw((h - 2 * EDGE) / k);
  c.restore();
}
/** The left piece is the right one seen in a mirror, except for its lettering. */
function pair(c: C, name: 'sleeve' | 'leg' | 'helmet', bg: string, draw: (h: number) => void, letters: (h: number, side: 1 | -1) => void) {
  for (const s of [1, -1] as const)
    cell(c, `${name}${s > 0 ? 'R' : 'L'}`, bg, (h) => {
      c.save();
      if (s < 0) c.transform(-1, 0, 0, 1, 100, 0);
      draw(h);
      c.restore();
      letters(h, s);
    });
}
const fill = (c: C, color: string, ...shapes: Pts[]) => {
  c.fillStyle = color;
  for (const p of shapes) {
    c.beginPath();
    for (const [x, y] of p) c.lineTo(x, y);
    c.fill();
  }
};
const stroke = (c: C, color: string, w: number, p: Pts) => {
  c.strokeStyle = color;
  c.lineWidth = w;
  c.lineJoin = 'round';
  c.beginPath();
  for (const [x, y] of p) c.lineTo(x, y);
  c.stroke();
};
/** Same shape on both sides of the middle. */
const both = (p: Pts): [Pts, Pts] => [p, p.map(([x, y]) => [100 - x, y])];

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16), f = (v: number) => Math.round(Math.min(255, k > 1 ? v + (255 - v) * (k - 1) : v * k));
  return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`;
}
/** The first of several colours that shows up against a background. */
function against(bg: string, ...list: string[]) {
  const b = luminance(bg);
  return list.find((c) => (Math.max(b, luminance(c)) + 0.05) / (Math.min(b, luminance(c)) + 0.05) > 1.7) ?? inkOn(bg);
}

/** Jersey, trousers, helmet, strap and peak for one rider. */
export function gearTexture(l: Livery, size: number) {
  const J = l.jersey, K = against(J, l.jersey2, l.accent, l.second), A = against(J, l.accent, l.second, l.paint), P = l.pants, H = l.helmet;
  const Q = against(P, l.jersey, l.accent, l.second), A2 = against(P, l.accent, l.second, l.jersey2), H1 = against(H, l.accent, l.paint, l.second), H2 = against(H, l.jersey, l.jersey2, l.paint);
  const mark = SPONSOR_MARK[l.sponsor], brand = mark.text || 'Mesa', num = String(l.number);
  return canvasTex(size, size, (c) => {
    c.scale(size / 8, size / 8);
    // ---- jersey body: 100 wide is half way round the chest, side seam to side seam
    const body = (h: number, back: boolean) => {
      const y0 = back ? 30 : 34;
      switch (l.decal) {
        case 'STRIPES':
          for (let i = 0; i < 3; i++) fill(c, i % 2 ? A : K, ...both([[-2, 58 + i * 11], [50, 74 + i * 11], [50, 81 + i * 11], [-2, 65 + i * 11]]));
          break;
        case 'CHECKERS':
          c.save();
          c.globalAlpha = 0.9;
          for (let j = 0; j < 7; j++) for (let i = 0; i < 20; i++) if ((i + j) % 2 && j > 6 - Math.abs(i - 9.5) * 0.75) fill(c, K, [[i * 5, 70 + j * 5], [i * 5 + 5, 70 + j * 5], [i * 5 + 5, 75 + j * 5], [i * 5, 75 + j * 5]]);
          c.restore();
          break;
        case 'TOPO':
          for (let k = 1; k < 10; k++) {
            const p: Pts = [];
            for (let t = 0; t <= 60; t++) {
              const q = (t / 60) * Math.PI * 2, r = k * 7.5 * (1 + 0.17 * Math.sin(q * 3 + 1) + 0.09 * Math.sin(q * 5 + k * 0.4));
              p.push([(back ? 22 : 80) + Math.cos(q) * r * 1.2, 78 + Math.sin(q) * r]);
            }
            stroke(c, k % 3 ? shade(J, luminance(J) > 0.2 ? 0.72 : 1.22) : K, 1.1, p);
          }
          break;
        case 'LIGHTNING':
          fill(c, K, ...both([[-2, 44], [17, 58], [11, 62], [27, 80], [20, 82], [38, h + 2], [-2, h + 2]]));
          fill(c, A, ...both([[-2, 60], [10, 70], [5, 73], [17, 88], [12, 90], [21, h + 2], [-2, h + 2]]));
          break;
        default:
          fill(c, K, ...both([[-2, 40], [12, 56], [20, h + 2], [-2, h + 2]]));
          fill(c, A, ...both([[12, 56], [16, 61], [24, h + 2], [20, h + 2]]));
      }
      // yoke over the shoulders
      fill(c, K, [[-2, -2], [102, -2], [102, y0 - 6], [74, y0 - 14], [50, y0 - (back ? 17 : 8)], [26, y0 - 14], [-2, y0 - 6]]);
      stroke(c, A, 1.8, [[-2, y0 - 3], [26, y0 - 11], [50, y0 - (back ? 14 : 5)], [74, y0 - 11], [102, y0 - 3]]);
    };
    cell(c, 'front', J, (h) => {
      body(h, false);
      const ink = against(J, inkOn(J));
      text(c, brand, 50, 46, 19, { align: 'center', stretch: 1.02, skew: -0.16, max: 50, fill: mark.text ? against(J, mark.color, inkOn(J)) : ink });
      text(c, 'Ironhide', 31, 60, 5.4, { align: 'center', weight: 800, fill: ink });
      text(c, num, 69, 60.5, 9, { align: 'center', stretch: 0.95, fill: ink });
    });
    cell(c, 'back', J, (h) => {
      body(h, true);
      const ink = inkOn(J);
      text(c, l.name, 50, 26, 11, { align: 'center', max: 46, fill: ink, stroke: J, sw: 3 });
      text(c, num, 50, 50, num.length > 2 ? 36 : 41, { align: 'center', stretch: 0.95, max: 62, fill: ink, stroke: J, sw: 7 });
      text(c, brand, 50, 74.5, 7.5, { align: 'center', stretch: 1.05, skew: -0.16, max: 40, fill: mark.text ? against(J, mark.color, ink) : ink, stroke: J, sw: 3 });
    });
    // ---- sleeves: shoulder at the top, wrist at the bottom, the middle runs along the outside of the arm
    pair(c, 'sleeve', J, (h) => {
      fill(c, K, [[-9, -9], [110, -9], [110, 14], [66, 24], [50, 31], [34, 24], [-9, 14]]);
      stroke(c, A, 3, [[-9, 18], [34, 28], [50, 35], [66, 28], [110, 18]]);
      if (l.decal === 'CHECKERS') checker(c, 20, 104, 12, 2, 5, K, J);
      else fill(c, K, [[-9, h - 22], [50, h - 34], [110, h - 22], [110, h + 9], [-9, h + 9]]);
      stroke(c, A, 2, [[-9, h - 25], [50, h - 37], [110, h - 25]]);
    }, (_h, s) => {
      c.translate(50, 56); // above the elbow, where it is not creased
      c.rotate((s * Math.PI) / 2);
      text(c, brand, 0, 0, 13, { align: 'center', stretch: 1.05, skew: -0.16, max: 32, fill: inkOn(J) });
    });
    // ---- legs: belt at the top, boot at the bottom, the middle runs down the outside, front of the leg to the right
    pair(c, 'leg', P, (h) => {
      fill(c, Q, [[44, -9], [58, -9], [66, 20], [70, 44], [60, 58], [44, 62], [34, 50], [36, 24]]);
      fill(c, A2, [[58, -9], [62, -9], [71, 20], [75, 45], [70, 44], [66, 20]]);
      if (l.decal === 'STRIPES') for (let i = 0; i < 3; i++) fill(c, i % 2 ? Q : A2, [[20, 14 + i * 9], [34, 22 + i * 9], [33, 26 + i * 9], [20, 18 + i * 9]]);
      // stretch panels: above the knee, behind it and at the seat
      const S = shade(P, luminance(P) > 0.12 ? 0.55 : 1.16);
      fill(c, S, [[58, 60], [92, 58], [92, 66], [57, 68]], [[-9, 52], [14, 56], [14, 74], [-9, 78]], [[-9, -9], [18, -9], [16, 8], [-9, 14]]);
      // knee cup and the leather that grips the bike
      fill(c, Q, [[56, 70], [92, 68], [94, 86], [57, 88]]);
      fill(c, S, [[94, 56], [110, 56], [110, h + 9], [94, h + 9]], [[-9, 76], [10, 76], [10, h + 9], [-9, h + 9]]);
      stroke(c, A2, 1.6, [[57, 90], [94, 88]]);
    }, (_h, s) => {
      c.translate(s > 0 ? 54 : 46, 37);
      c.rotate((s * (Math.PI / 2 - 0.1)));
      text(c, brand, 0, 0, 17, { align: 'center', stretch: 1.05, skew: -0.14, max: 38, fill: inkOn(Q) });
    });
    // ---- helmet: the ear is in the middle, the crown at the top, the front to the right
    pair(c, 'helmet', H, () => {
      // crown stripe, sweeping bands back from the temple, and the chin
      fill(c, H1, [[78, 2], [90, 14], [60, 22], [30, 30], [8, 46], [-9, 44], [-9, 30], [20, 14], [50, 3]]);
      fill(c, H2, [[72, 8], [82, 15], [56, 20], [28, 27], [6, 42], [-9, 40], [-9, 36], [22, 20], [50, 9]]);
      fill(c, H2, [[108, 66], [84, 66], [58, 62], [34, 66], [6, 60], [12, 72], [40, 78], [70, 82], [108, 84]]);
      fill(c, H1, [[108, 72], [84, 71], [60, 68], [42, 70], [22, 68], [30, 73], [62, 76], [108, 79]]);
      if (l.decal === 'CHECKERS') {
        c.save();
        c.beginPath();
        for (const [x, y] of [[-9, 44], [8, 46], [30, 32], [36, 38], [14, 54], [-9, 56]] as Pts) c.lineTo(x, y);
        c.clip();
        checker(c, -8, 30, 12, 8, 4, H2, H);
        c.restore();
      }
      if (l.decal === 'LIGHTNING') fill(c, H1, [[60, 24], [42, 38], [50, 39], [30, 54], [38, 41], [30, 41], [44, 28]]);
    }, (_h, s) => {
      const x = (u: number) => (s > 0 ? u : 100 - u);
      text(c, brand, x(43), 72.5, 7.6, { align: 'center', stretch: 1.08, skew: -0.16, max: 30, fill: inkOn(H1), stroke: H1, sw: 2 });
      text(c, num, x(21), 53, 11, { align: 'center', fill: inkOn(H) });
    });
    const B = '#1b1e23', T = against(B, l.accent, l.second, l.paint);
    cell(c, 'strap', B, (h) => {
      fill(c, T, [[-9, 1.3], [110, 1.3], [110, 2.3], [-9, 2.3]], [[-9, h - 2.3], [110, h - 2.3], [110, h - 1.3], [-9, h - 1.3]]);
      for (const x of [22, 62]) text(c, brand, x, h / 2, 8.4, { align: 'center', stretch: 1.1, max: 30, fill: '#f3f1ea' });
    });
    const V = against(H, l.accent, l.paint, l.second), W = against(V, l.jersey2, l.jersey, l.second);
    cell(c, 'peak', V, () => {
      fill(c, W, [[38, 110], [46, 8], [54, 8], [62, 110]], ...both([[-9, 60], [20, 26], [24, 30], [4, 110], [-9, 110]]));
    });
  });
}

let detail: THREE.CanvasTexture | null = null;
/** How far the cloth stands proud: seams and stitches, ribbed stretch panels, puffed knee cups. The same for everyone. */
export function gearDetail() {
  if (detail) return detail;
  const mid = '#808080';
  const seam = (c: C, p: Pts) => {
    stroke(c, '#a8a8a8', 2.6, p);
    stroke(c, '#303030', 0.8, p);
    c.setLineDash([1.1, 0.9]);
    for (const d of [-1.7, 1.7]) stroke(c, '#d8d8d8', 0.55, p.map(([x, y]) => [x + d * 0.7, y + d * 0.7]));
    c.setLineDash([]);
  };
  const ribs = (c: C, p: Pts, step: number, across = false) => {
    c.save();
    c.beginPath();
    for (const [x, y] of p) c.lineTo(x, y);
    c.closePath();
    c.clip();
    for (let k = -10; k < 130; k += step) stroke(c, '#c4c4c4', step * 0.42, across ? [[k, -10], [k, 130]] : [[-10, k], [110, k + 1]]);
    c.restore();
    stroke(c, '#303030', 0.8, [...p, p[0]]);
  };
  detail = canvasTex(1024, 1024, (c) => {
    c.fillStyle = mid;
    c.fillRect(0, 0, 1024, 1024);
    c.scale(128, 128);
    for (const n of ['front', 'back'] as const)
      cell(c, n, mid, (h) => {
        for (const p of both([[36, 2], [20, 24], [0, 36]])) seam(c, p);
        for (const p of both([[1.5, 36], [1.5, h]])) seam(c, p);
        seam(c, [[0, h - 6], [100, h - 6]]);
      });
    pair(c, 'sleeve', mid, (h) => {
      seam(c, [[0, h - 9], [100, h - 9]]);
      ribs(c, [[-2, 62], [15, 62], [15, 88], [-2, 88]], 2.4);
    }, () => {});
    pair(c, 'leg', mid, (h) => {
      ribs(c, [[58, 60], [92, 58], [92, 66], [57, 68]], 2);
      ribs(c, [[-2, 52], [14, 56], [14, 74], [-2, 78]], 2.6);
      ribs(c, [[-2, -2], [18, -2], [16, 8], [-2, 14]], 2.4);
      // knee cup: raised pads
      c.fillStyle = '#c8c8c8';
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) c.fillRect(59 + i * 17, 72 + j * 7.6, 15, 5.8);
      seam(c, [[92, 57], [94, h]]);
      seam(c, [[10, 78], [10, h]]);
      seam(c, [[37, 0], [34, 50], [44, 62], [57, 60]]);
      seam(c, [[57, 60], [56, 88], [94, 86]]);
      seam(c, [[62, 7], [80, 10]]);
      seam(c, [[62, 9.5], [80, 12.5]]);
    }, () => {});
  });
  detail.colorSpace = '';
  return detail;
}
