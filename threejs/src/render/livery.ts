import * as THREE from 'three';
import { canvasTex, checker, text } from './signs';
import { SLOTS, type Slot } from './assets';

export type DecalId = 'CLEAN' | 'STRIPES' | 'CHECKERS' | 'TOPO' | 'LIGHTNING';
export type SponsorId = 'NONE' | 'DUSTLINE' | 'WILDBRUSH' | 'SUNDOWN';

export interface Livery {
  number: number;
  name: string;
  paint: string;
  second: string;
  accent: string;
  plate: string;
  ink: string;
  jersey: string;
  jersey2: string;
  pants: string;
  helmet: string;
  decal: DecalId;
  sponsor: SponsorId;
}

export const SPONSOR_MARK: Record<SponsorId, { text: string; color: string }> = {
  NONE: { text: '', color: '#ffffff' },
  DUSTLINE: { text: 'Dustline', color: '#ffb52d' },
  WILDBRUSH: { text: 'Wildbrush', color: '#7dd28f' },
  SUNDOWN: { text: 'Sundown', color: '#f3708e' },
};

export const luminance = (hex: string) => {
  const c = new THREE.Color(hex);
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
};
export const inkOn = (hex: string) => (luminance(hex) > 0.28 ? '#15191f' : '#f6f4ec');

function decal(c: CanvasRenderingContext2D, d: DecalId, w: number, h: number, a: string, b: string) {
  c.save();
  switch (d) {
    case 'CLEAN':
      c.fillStyle = a;
      c.beginPath();
      c.moveTo(0, h);
      c.lineTo(0, h * 0.7);
      c.lineTo(w, h * 0.42);
      c.lineTo(w, h);
      c.fill();
      break;
    case 'STRIPES':
      for (let i = 0; i < 3; i++) {
        c.fillStyle = i % 2 ? b : a;
        c.beginPath();
        const y = h * (0.52 + i * 0.17);
        c.moveTo(0, y + h * 0.2);
        c.lineTo(w, y - h * 0.12);
        c.lineTo(w, y - h * 0.01);
        c.lineTo(0, y + h * 0.31);
        c.fill();
      }
      break;
    case 'CHECKERS': {
      const s = h / 9;
      for (let i = 0; i < w / s; i++)
        for (let j = 0; j < 9; j++) {
          if ((i + j) % 2 || i * s < w * (0.3 + 0.05 * ((i * 7 + j * 3) % 5))) continue;
          c.fillStyle = a;
          c.fillRect(i * s, j * s, s, s);
        }
      break;
    }
    case 'TOPO':
      c.strokeStyle = a;
      c.lineWidth = h * 0.022;
      for (let k = 1; k < 9; k++) {
        c.beginPath();
        for (let t = 0; t <= 64; t++) {
          const q = (t / 64) * Math.PI * 2, r = k * h * 0.085 * (1 + 0.18 * Math.sin(q * 3 + 1) + 0.1 * Math.sin(q * 5 + k * 0.4));
          const x = w * 0.66 + Math.cos(q) * r * 1.5, y = h * 0.6 + Math.sin(q) * r;
          if (t) c.lineTo(x, y);
          else c.moveTo(x, y);
        }
        c.stroke();
      }
      break;
    case 'LIGHTNING':
      c.fillStyle = a;
      c.beginPath();
      for (const [x, y] of [[0, 0.95], [0.42, 0.42], [0.36, 0.62], [0.74, 0.28], [0.66, 0.52], [1, 0.12], [1, 0.34], [0.6, 0.78], [0.68, 0.56], [0.3, 0.96], [0.38, 0.72], [0.12, 1]]) c.lineTo(x * w, y * h);
      c.fill();
      break;
  }
  c.restore();
}

/** 2x2 atlas: front plate, side panel, shroud, jersey back. */
export function liveryTexture(l: Livery, size = 1024) {
  return canvasTex(size, size, (c) => {
    const k = size / 1024, H = 512;
    c.scale(k, k);
    const cell = (x: number, y: number, bg: string, f: () => void) => {
      c.save();
      c.beginPath();
      c.rect(x * H, y * H, H, H);
      c.clip();
      c.translate(x * H, y * H);
      c.fillStyle = bg;
      c.fillRect(0, 0, H, H);
      f();
      c.restore();
    };
    const num = String(l.number), spons = SPONSOR_MARK[l.sponsor];
    cell(0, 0, l.plate, () => {
      c.fillStyle = l.paint;
      c.fillRect(0, 0, H, 66);
      text(c, num, 256, 300, num.length > 2 ? 260 : 340, { align: 'center', stretch: 0.92, max: 400, fill: l.ink });
      if (spons.text) text(c, spons.text, 256, 38, 50, { align: 'center', max: 320, fill: inkOn(l.paint) });
    });
    cell(1, 0, l.plate, () => {
      c.fillStyle = l.paint;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(120, 0);
      c.lineTo(40, H);
      c.lineTo(0, H);
      c.fill();
      c.fillStyle = l.accent;
      c.beginPath();
      c.moveTo(120, 0);
      c.lineTo(146, 0);
      c.lineTo(66, H);
      c.lineTo(40, H);
      c.fill();
      text(c, num, 290, 250, num.length > 2 ? 250 : 330, { align: 'center', stretch: 0.9, skew: -0.1, max: 330, fill: l.ink });
    });
    cell(0, 1, l.paint, () => {
      decal(c, l.decal, H, H, l.second, l.accent);
      const label = spons.text || 'Mesa';
      text(c, label, 256, 190, 130, { align: 'center', stretch: 1.05, skew: -0.16, max: 400, fill: spons.text ? spons.color : inkOn(l.paint), stroke: spons.text ? '#15191f' : undefined, sw: 16 });
    });
    cell(1, 1, l.jersey, () => {
      c.fillStyle = l.jersey2;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(H, 0);
      c.lineTo(H, 60);
      c.lineTo(256, 130);
      c.lineTo(0, 60);
      c.fill();
      if (l.decal === 'CHECKERS') checker(c, 0, 470, 13, 1, 40, l.jersey2, l.accent);
      text(c, l.name, 256, 172, 74, { align: 'center', max: 400, fill: inkOn(l.jersey) });
      text(c, num, 256, 330, 270, { align: 'center', stretch: 0.92, max: 380, fill: inkOn(l.jersey) });
    });
  });
}

const MAT: Record<Slot, [number | null, number, number]> = {
  paint1: [null, 0.3, 0], paint2: [null, 0.3, 0], paint3: [null, 0.34, 0], plastic: [0x17191c, 0.46, 0], rubber: [0x17171a, 0.93, 0], engine: [0x35383d, 0.5, 0.65], alloy: [0xb3b7bc, 0.34, 0.95],
  frame: [0xbfc3c8, 0.38, 0.9], anodized: [null, 0.28, 0.9], steel: [0x9b9fa5, 0.27, 1], titanium: [0xa39486, 0.26, 1], seat: [0x1c1e21, 0.86, 0], plate: [0xffffff, 0.38, 0],
  jersey: [null, 0.88, 0], jersey2: [null, 0.88, 0], pants: [null, 0.85, 0], pants2: [null, 0.85, 0], boot: [null, 0.5, 0], boot2: [0x1b1d20, 0.7, 0], glove: [null, 0.8, 0], helmet: [null, 0.18, 0], helmet2: [null, 0.2, 0], goggle: [0x18191c, 0.6, 0], lens: [0xd98a3a, 0.07, 1],
};

/** rgb + roughness, and metalness per palette slot. */
export function paletteFor(l: Livery) {
  const tint: Partial<Record<Slot, string>> = {
    paint1: l.paint, paint2: l.second, paint3: l.accent, anodized: l.accent, jersey: l.jersey, jersey2: l.jersey2, pants: l.pants, pants2: l.jersey, boot: luminance(l.jersey) > 0.25 ? '#ece9e0' : l.jersey2 === '#111111' ? '#e8e4da' : l.accent, glove: l.jersey2, helmet: l.helmet, helmet2: l.accent,
  };
  const A: THREE.Vector4[] = [], B: number[] = [];
  for (const s of SLOTS) {
    const [hex, r, m] = MAT[s], c = new THREE.Color(tint[s] ?? hex ?? 0xffffff);
    A.push(new THREE.Vector4(c.r, c.g, c.b, r));
    B.push(m);
  }
  return { A, B };
}
export const PLATE_SLOT = SLOTS.indexOf('plate');
