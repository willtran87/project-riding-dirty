/** Static obstacles as upright cylinders in a hash grid. */
export interface Collider {
  x: number;
  z: number;
  r: number;
  /** Top height above ground: higher bikes fly over. */
  h: number;
  /** Soft things (bales, tyres, bushes) slow you; hard things stop you. */
  soft: boolean;
  id: number;
  /** Only there when the course is ridden this way: 1 forwards, -1 backwards. */
  way: 0 | 1 | -1;
}
const CELL = 8;
export class Colliders {
  private readonly grid = new Map<number, Collider[]>();
  readonly all: Collider[] = [];
  /** The way the course is being ridden. */
  way: 1 | -1 = 1;
  private key(x: number, z: number) {
    return (Math.floor(x / CELL) + 4096) * 8192 + Math.floor(z / CELL) + 4096;
  }
  add(x: number, z: number, r: number, h: number, soft: boolean, way: Collider['way'] = 0) {
    const c: Collider = { x, z, r, h, soft, id: this.all.length, way };
    this.all.push(c);
    for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++)
      for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++) {
        const k = (i + 4096) * 8192 + j + 4096;
        const l = this.grid.get(k);
        if (l) l.push(c);
        else this.grid.set(k, [c]);
      }
    return c;
  }
  near(x: number, z: number): readonly Collider[] {
    return this.grid.get(this.key(x, z)) ?? EMPTY;
  }
}
const EMPTY: readonly Collider[] = [];
