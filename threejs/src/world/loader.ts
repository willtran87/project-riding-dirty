import { TRACKS, type TrackId } from '../data/tracks';
import { Course } from './course';
import { buildGround, type GroundMesh, type Sun } from './groundmesh';
import { Scenery } from './scenery';
import { Terrain, type Tile } from './terrain';

export interface World {
  id: TrackId;
  course: Course;
  terrain: Terrain;
  scenery: Scenery;
}

/** A job for the helpers: a world's land, or its ground mesh when `sun` is given. */
export interface Ask {
  key: string;
  me: number;
  of: number;
  track: TrackId;
  sun?: Sun;
  /** Land for helpers that have moved on to another track. */
  land?: Tile[];
  /** Lines to the other helpers, sent once. Messages wait in them until the other end is running. */
  peers?: MessagePort[];
}
export interface Reply {
  key: string;
  me: number;
  done?: number;
  land?: Tile[];
  ground?: GroundMesh;
  error?: string;
}
interface Job {
  parts: Reply[];
  done: number[];
  ok: (r: Reply[]) => void;
  fail: (e: Error) => void;
}

const breathe = () => new Promise<void>((r) => {
  const c = new MessageChannel();
  c.port1.onmessage = () => (c.port1.close(), r());
  c.port2.postMessage(0);
});

/** Builds worlds on spare processor cores, so the page can load models and shaders in the meantime. */
export class WorldLoader {
  /** Called with 0..1 as a job moves along. */
  onProgress: (key: string, f: number) => void = () => undefined;
  private crew: Worker[] = [];
  private lines: MessagePort[][] = [];
  private readonly jobs = new Map<string, Job>();
  private readonly worlds = new Map<TrackId, Promise<World>>();
  private readonly grounds = new Map<string, Promise<GroundMesh>>();
  /** The track the helpers have in memory. */
  private at: TrackId | null = null;

  constructor(size = Math.max(1, Math.min(4, Math.floor((globalThis.navigator?.hardwareConcurrency ?? 4) / 2)))) {
    if (typeof Worker === 'undefined') return;
    try {
      for (let i = 0; i < size; i++) {
        const w = new Worker(new URL('./world.worker.ts', import.meta.url), { type: 'module' });
        w.onmessage = (e: MessageEvent<Reply>) => this.reply(e.data);
        w.onerror = (e) => this.quit(e.message);
        this.crew.push(w);
        this.lines.push([]);
        for (let j = 0; j < i; j++) {
          const c = new MessageChannel();
          this.lines[i].push(c.port1);
          this.lines[j].push(c.port2);
        }
      }
    } catch {
      this.crew = [];
    }
  }

  static groundKey = (track: TrackId, sun: Sun) => `${track}/${sun.x.toFixed(3)}/${sun.y.toFixed(3)}/${sun.z.toFixed(3)}`;

  world(id: TrackId): Promise<World> {
    let w = this.worlds.get(id);
    if (!w) this.worlds.set(id, (w = this.makeWorld(id)));
    return w;
  }

  /** Ground for a track under one sun. The last two are kept, so a restart or the next event is instant. */
  ground(id: TrackId, sun: Sun): Promise<GroundMesh> {
    const key = WorldLoader.groundKey(id, sun);
    let g = this.grounds.get(key);
    if (!g) g = this.makeGround(id, { x: sun.x, y: sun.y, z: sun.z }, key);
    this.grounds.delete(key);
    this.grounds.set(key, g);
    for (const k of this.grounds.keys()) if (this.grounds.size > 2) this.grounds.delete(k);
    return g;
  }

  private async makeWorld(id: TrackId): Promise<World> {
    const asked = this.ask({ key: id, track: id }), course = new Course(TRACKS[id]);
    let built: Tile[] | undefined;
    try {
      built = (await asked).flatMap((p) => p.land!);
    } catch {
      // no helpers: build it here, a slice at a time
    }
    const terrain = new Terrain(course, built);
    if (!built) await this.slowly(id, terrain.build());
    return { id, course, terrain, scenery: new Scenery(course, terrain) };
  }

  private async makeGround(id: TrackId, sun: Sun, key: string): Promise<GroundMesh> {
    const w = this.world(id);
    // the helpers share the land already when it was their last job, so there is no need to wait for our copy
    if (this.at !== id) await w;
    try {
      const r = (await this.ask({ key, track: id, sun, land: this.at === id ? undefined : [...(await w).terrain.tiles.values()] })).map((p) => p.ground!);
      return { tiles: r.flatMap((p) => p.tiles), far: r[0].far };
    } catch {
      const { terrain, scenery } = await w;
      return this.slowly(key, buildGround(terrain, scenery, sun));
    }
  }

  private async slowly<T>(key: string, g: Generator<number, T>): Promise<T> {
    for (let t = performance.now(); ; ) {
      const r = g.next();
      if (r.done) return r.value;
      this.onProgress(key, r.value);
      if (performance.now() - t > 14) {
        await breathe();
        t = performance.now();
      }
    }
  }

  private ask(a: Pick<Ask, 'key' | 'track' | 'sun' | 'land'>): Promise<Reply[]> {
    const of = this.crew.length;
    if (!of) return Promise.reject(new Error('no helpers'));
    this.at = a.track;
    return new Promise((ok, fail) => {
      this.jobs.set(a.key, { parts: [], done: Array(of).fill(0), ok, fail });
      this.crew.forEach((w, me) => {
        const peers = this.lines[me];
        w.postMessage({ ...a, me, of, peers } satisfies Ask, peers ?? []);
      });
      this.lines = [];
    });
  }

  private reply(r: Reply) {
    const j = this.jobs.get(r.key);
    if (r.error) return this.quit(r.error);
    if (!j) return;
    j.done[r.me] = r.done ?? 1;
    this.onProgress(r.key, j.done.reduce((a, b) => a + Math.min(1, b), 0) / j.done.length);
    if (r.done !== undefined) return;
    j.parts[r.me] = r;
    if (j.parts.filter(Boolean).length < j.done.length) return;
    this.jobs.delete(r.key);
    j.ok(j.parts);
  }

  /** A helper broke. Everything still waiting is built in the page instead. */
  private quit(why: string) {
    console.warn('World helpers stopped, building in the page:', why);
    for (const w of this.crew) w.terminate();
    this.crew = [];
    this.at = null;
    const waiting = [...this.jobs.values()];
    this.jobs.clear();
    for (const j of waiting) j.fail(new Error(why));
  }
}
