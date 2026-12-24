import { TRACKS } from '../data/tracks';
import { Course } from './course';
import { buildGround } from './groundmesh';
import type { Ask, Reply } from './loader';
import { Scenery } from './scenery';
import { Terrain, type Tile } from './terrain';

// One of a few helpers that build a world together. Each takes a share of the tiles and passes them to the others.
const scope = self as unknown as { postMessage(m: unknown, t?: Transferable[]): void; onmessage: ((e: MessageEvent<Ask>) => void) | null };
const send = (r: Reply, t: Transferable[] = []) => scope.postMessage(r, t);

interface Site {
  track: string;
  terrain: Terrain;
  /** Tiles still to come from the other helpers. */
  missing: number;
  ready: () => void;
  whole: Promise<void>;
  scenery: Scenery | null;
}
interface Share {
  track: string;
  tiles: Tile[];
}
let site: Site | null = null, peers: MessagePort[] = [];
/** Tiles from helpers that got to the next job first. */
const early: Share[] = [];

function open(track: Ask['track'], built?: Tile[]) {
  const terrain = new Terrain(new Course(TRACKS[track]), built);
  let ready = () => {};
  const whole = new Promise<void>((r) => (ready = r)), s: Site = { track, terrain, missing: terrain.nx * terrain.nz - terrain.tiles.size, ready, whole, scenery: null };
  if (!s.missing) ready();
  return (site = s);
}
function take({ track, tiles }: Share) {
  if (site?.track !== track) return void early.push({ track, tiles });
  for (const t of tiles) site.terrain.addTile(t);
  site.missing -= tiles.length;
  if (site.missing <= 0) site.ready();
}

async function world(a: Ask) {
  const s = open(a.track);
  for (const f of s.terrain.build(a.me, a.of)) send({ key: a.key, me: a.me, done: f });
  const tiles = [...s.terrain.tiles.values()];
  s.missing -= tiles.length;
  for (const p of peers) p.postMessage({ track: a.track, tiles } satisfies Share);
  send({ key: a.key, me: a.me, land: tiles });
  if (s.missing <= 0) s.ready();
  early.splice(0).forEach(take);
  await s.whole;
}

async function ground(a: Ask) {
  const s = site?.track === a.track ? site : open(a.track, a.land);
  await s.whole;
  s.scenery ??= new Scenery(s.terrain.course, s.terrain);
  const g = buildGround(s.terrain, s.scenery, a.sun!, a.me, a.of);
  let r = g.next();
  for (; !r.done; r = g.next()) send({ key: a.key, me: a.me, done: r.value });
  const v = r.value, parts = v.far ? [...v.tiles, v.far] : v.tiles;
  send({ key: a.key, me: a.me, ground: v }, parts.flatMap((p) => [p.pos.buffer, p.nor.buffer, p.aT.buffer, p.aK.buffer]));
}

// one job at a time and in order; tiles from the others may arrive while a job waits
let queue = Promise.resolve();
scope.onmessage = ({ data: a }) => {
  if (a.peers) {
    peers = a.peers;
    for (const p of peers) p.onmessage = (e: MessageEvent<Share>) => take(e.data);
  }
  queue = queue.then(() => (a.sun ? ground(a) : world(a))).catch((e) => send({ key: a.key, me: a.me, error: String(e) }));
};
