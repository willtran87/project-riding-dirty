import * as THREE from 'three';

export const FACE = '"Archivo Variable", Archivo, "Arial Narrow", sans-serif';
export const font = (px: number, weight = 800, width = 100, italic = false) => ({ px, weight, width, italic });

/** Canvas has no font-stretch shorthand for variable axes everywhere, so squeeze or stretch by transform. */
export function text(c: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, o: { weight?: number; stretch?: number; align?: CanvasTextAlign; skew?: number; max?: number; fill?: string; stroke?: string; sw?: number } = {}) {
  c.save();
  c.translate(x, y);
  c.font = `${o.weight ?? 900} ${px}px ${FACE}`;
  c.textBaseline = 'middle';
  c.textAlign = 'left';
  let k = o.stretch ?? 1;
  const w0 = c.measureText(s).width;
  let f = 1;
  if (o.max && w0 * k > o.max) f = o.max / (w0 * k);
  k *= f;
  const w = w0 * k, off = o.align === 'center' ? -w / 2 : o.align === 'right' ? -w : 0;
  c.transform(1, 0, o.skew ?? 0, 1, 0, 0);
  c.translate(off, 0);
  c.scale(k, 1);
  if (o.stroke) {
    c.lineJoin = 'round';
    c.strokeStyle = o.stroke;
    c.lineWidth = o.sw ?? px * 0.12;
    c.strokeText(s, 0, 0);
  }
  c.fillStyle = o.fill ?? '#000';
  c.fillText(s, 0, 0);
  c.restore();
}

/** The pixels of a painting, read the first time someone asks for them. The canvas is let go after that. */
export function pixelsOf(c: CanvasRenderingContext2D, width: number, height: number) {
  let from: CanvasRenderingContext2D | null = c, data: Uint8Array | null = null;
  return {
    width,
    height,
    get data() {
      if (from) data = new Uint8Array(from.getImageData(0, 0, width, height).data.buffer);
      from = null;
      return data!;
    },
  };
}

/** A painted picture. It goes to the graphics card as plain pixels: handing over the canvas itself holds up a frame several times as long. */
export function canvasTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, mips = true): THREE.Texture {
  const el = document.createElement('canvas');
  el.width = w;
  el.height = h;
  const c = el.getContext('2d')!;
  draw(c);
  const t = new THREE.DataTexture();
  t.image = pixelsOf(c, w, h);
  t.needsUpdate = true;
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.anisotropy = 8;
  t.generateMipmaps = mips;
  if (!mips) t.minFilter = THREE.LinearFilter;
  return t;
}

export const checker = (c: CanvasRenderingContext2D, x: number, y: number, n: number, m: number, s: number, a = '#111417', b = '#f6f4ec') => {
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      c.fillStyle = (i + j) % 2 ? a : b;
      c.fillRect(x + i * s, y + j * s, s + 0.5, s + 0.5);
    }
};

interface Brand {
  name: string;
  tag: string;
  bg: string;
  ink: string;
  alt: string;
}
/** All fictional. Dustline, Wildbrush and Sundown are the game's career sponsors. */
export const BRANDS: Brand[] = [
  { name: 'Dustline', tag: 'Moto parts', bg: '#e39a32', ink: '#1b2430', alt: '#f6f4ec' },
  { name: 'Wildbrush', tag: 'Trail supply', bg: '#2f6b48', ink: '#f1e6c0', alt: '#e8d8a8' },
  { name: 'Sundown', tag: 'Racing fuel', bg: '#1d1a24', ink: '#f3507a', alt: '#ffb45a' },
  { name: 'Riding Dirty', tag: 'Red Mesa district series', bg: '#e4322b', ink: '#f6f4ec', alt: '#ffc61a' },
  { name: 'Holeshot', tag: 'Tire works', bg: '#f6f4ec', ink: '#1b2430', alt: '#e4322b' },
  { name: 'Ironhide', tag: 'Boots and gloves', bg: '#1f5fd6', ink: '#f6f4ec', alt: '#ffc61a' },
];

function brandPanel(c: CanvasRenderingContext2D, b: Brand, w: number, h: number, style = 0) {
  c.fillStyle = b.bg;
  c.fillRect(0, 0, w, h);
  c.save();
  c.fillStyle = b.alt;
  c.globalAlpha = 0.95;
  if (style === 0) {
    c.beginPath();
    c.moveTo(w * 0.86, 0);
    c.lineTo(w * 0.93, 0);
    c.lineTo(w * 0.85, h);
    c.lineTo(w * 0.78, h);
    c.fill();
    c.beginPath();
    c.moveTo(w * 0.96, 0);
    c.lineTo(w, 0);
    c.lineTo(w * 0.92, h);
    c.lineTo(w * 0.88, h);
    c.fill();
  } else c.fillRect(0, h * 0.84, w, h * 0.16);
  c.restore();
  text(c, b.name, w * 0.05, h * (style ? 0.42 : 0.45), h * 0.5, { stretch: 1.12, skew: -0.14, max: w * 0.7, fill: b.ink });
  text(c, b.tag, w * 0.06, h * (style ? 0.72 : 0.8), h * 0.15, { weight: 600, max: w * 0.6, fill: b.ink });
}

export type SignKind = 'banner' | 'tuffblock' | 'flag' | 'gate_bar' | 'gantry' | 'arch' | 'grandstand' | 'canopy' | 'van' | 'tower' | 'board';

const cache = new Map<string, THREE.Texture>();
export function signTexture(kind: string, v: number, course: { name: string; id: string }): THREE.Texture {
  const key = `${kind}|${v}|${course.id}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const b = BRANDS[v % BRANDS.length];
  let t: THREE.Texture;
  switch (kind) {
    case 'banner': t = canvasTex(1024, 256, (c) => brandPanel(c, b, 1024, 256)); break;
    case 'arrow':
      t = canvasTex(512, 192, (c) => {
        c.fillStyle = '#ffc61a';
        c.fillRect(0, 0, 512, 192);
        c.fillStyle = '#16191d';
        // 1 points right, 0 left; 2 and 3 are the same for riders coming the other way
        if (v % 2 === 0) c.setTransform(-1, 0, 0, 1, 512, 0);
        for (let i = 0; i < 3; i++) {
          const x = 52 + i * 148;
          c.beginPath();
          for (const [a, b] of [[0, 22], [58, 22], [122, 96], [58, 170], [0, 170], [64, 96]]) c.lineTo(x + a, b);
          c.fill();
        }
      });
      break;
    case 'tuffblock':
      t = canvasTex(512, 256, (c) => {
        c.fillStyle = v % 2 ? '#e4322b' : '#f6f4ec';
        c.fillRect(0, 0, 512, 256);
        text(c, v % 2 ? 'Sundown' : 'Riding Dirty', 256, 150, 88, { align: 'center', stretch: 1.05, skew: -0.14, max: 430, fill: v % 2 ? '#f6f4ec' : '#e4322b' });
      });
      break;
    case 'flag':
      t = canvasTex(256, 1024, (c) => {
        c.fillStyle = v % 2 ? '#1f5fd6' : '#e4322b';
        c.fillRect(0, 0, 256, 1024);
        c.fillStyle = '#ffc61a';
        c.fillRect(0, 780, 256, 60);
        c.save();
        c.translate(128, 400);
        c.rotate(Math.PI / 2);
        text(c, 'Riding Dirty', 0, 0, 150, { align: 'center', skew: -0.14, max: 640, fill: '#f6f4ec' });
        c.restore();
      });
      break;
    case 'gantry':
      t = canvasTex(2048, 320, (c) => {
        c.fillStyle = '#1b2430';
        c.fillRect(0, 0, 2048, 320);
        checker(c, 0, 0, 5, 5, 64);
        checker(c, 1728, 0, 5, 5, 64);
        text(c, course.name, 1024, 140, 200, { align: 'center', stretch: 1.12, skew: -0.14, max: 1240, fill: '#f6f4ec' });
        text(c, 'Red Mesa district series', 1024, 268, 58, { align: 'center', weight: 600, fill: '#ffc61a' });
      });
      break;
    case 'arch':
      t = canvasTex(2048, 256, (c) => {
        c.fillStyle = '#ffc61a';
        c.fillRect(0, 0, 2048, 256);
        for (const x of [120, 1770]) checker(c, x, 0, 4, 8, 32);
        text(c, 'Finish', 1024, 128, 190, { align: 'center', stretch: 1.3, skew: -0.14, fill: '#1b2430' });
      });
      break;
    case 'grandstand': t = canvasTex(2048, 128, (c) => {
      for (let i = 0; i < 4; i++) {
        c.save();
        c.beginPath();
        c.rect(i * 512, 0, 512, 128);
        c.clip();
        c.translate(i * 512, 0);
        brandPanel(c, BRANDS[(v + i) % BRANDS.length], 512, 128, 0);
        c.restore();
      }
    }); break;
    case 'canopy': t = canvasTex(256, 256, (c) => {
      c.fillStyle = b.bg;
      c.fillRect(0, 0, 256, 256);
      c.fillStyle = b.alt;
      c.fillRect(0, 170, 256, 30);
      text(c, b.name, 128, 226, 50, { align: 'center', max: 220, skew: -0.14, fill: b.ink });
    }); break;
    case 'van': t = canvasTex(1024, 512, (c) => {
      c.fillStyle = '#f3f1ea';
      c.fillRect(0, 0, 1024, 512);
      c.fillStyle = b.bg;
      c.beginPath();
      c.moveTo(0, 512);
      c.lineTo(0, 220);
      c.lineTo(1024, 360);
      c.lineTo(1024, 512);
      c.fill();
      c.fillStyle = b.alt;
      c.beginPath();
      c.moveTo(0, 220);
      c.lineTo(0, 180);
      c.lineTo(1024, 330);
      c.lineTo(1024, 360);
      c.fill();
      text(c, b.name, 512, 170, 170, { align: 'center', skew: -0.14, max: 860, fill: '#1b2430' });
    }); break;
    case 'tower': t = canvasTex(512, 128, (c) => {
      c.fillStyle = '#f6f4ec';
      c.fillRect(0, 0, 512, 128);
      text(c, 'Race control', 256, 66, 80, { align: 'center', max: 460, fill: '#1b2430' });
    }); break;
    case 'board': t = canvasTex(1024, 512, (c) => (v % 3 === 2 ? welcome(c, course.name) : brandPanel(c, BRANDS[v % 3 === 0 ? 4 : 0], 1024, 512, 1))); break;
    default: t = canvasTex(64, 64, (c) => { c.fillStyle = '#f6f4ec'; c.fillRect(0, 0, 64, 64); });
  }
  cache.set(key, t);
  return t;
}

function welcome(c: CanvasRenderingContext2D, name: string) {
  c.fillStyle = '#29402e';
  c.fillRect(0, 0, 1024, 512);
  c.strokeStyle = '#efe6cc';
  c.lineWidth = 14;
  c.strokeRect(26, 26, 972, 460);
  text(c, name, 512, 210, 170, { align: 'center', weight: 800, max: 860, fill: '#efe6cc' });
  text(c, 'Riders ahead. Keep off the course.', 512, 370, 54, { align: 'center', weight: 500, max: 860, fill: '#efe6cc' });
}

/** The number plates of the start gate, 1 to 12, on one picture. */
export const GATES = { across: 4, down: 3, w: 128, h: 48 };
let gates: THREE.Texture | null = null;
/** The same twelve plates serve every track. */
export function gateTexture() {
  const { across, down, w, h } = GATES;
  return (gates ??= canvasTex(w * across, h * down, (c) => {
    c.fillStyle = '#ffc61a';
    c.fillRect(0, 0, w * across, h * down);
    for (let i = 0; i < across * down; i++) text(c, String(i + 1), (i % across) * w + 64, Math.floor(i / across) * h + 26, 42, { align: 'center', fill: '#1b2430' });
  }));
}
