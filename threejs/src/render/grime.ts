import { sat } from '../core/math';
import { POSE as P, SURFACES, type Pose } from '../sim/pose';
import { SURFACE } from '../world/course';

/** What a bike and its rider are wearing. `dirt` is dry and the colour of the track, `mud` is dark, wet and goes on top. */
export interface Grime {
  dirt: number;
  mud: number;
}
export const CLEAN = 0.06;
/** As bad as it gets. Colours and numbers still have to show, or nobody can tell who is who. */
export const FILTHY = 0.75;
export const MUD = 0x3d2b1c;

/** How hard the back wheel is digging. */
export const roostOf = (p: Pose) => sat(p[P.SPIN] * 0.85 + p[P.THR] * 0.2 * sat(p[P.VT] / 7) + p[P.SLIDE] * 0.55) * SURFACE[SURFACES[p[P.SURF]]].roost;

/** How much of someone else's roost rider `i` is taking in the face, from whoever is worst. */
export function sprayOn(poses: Pose[], i: number) {
  const me = poses[i];
  let worst = 0;
  for (const p of poses) {
    if (p === me || !p[P.GR] || p[P.VT] < 1.5 || p[P.CRASH] > 0 || SURFACES[p[P.SURF]] === 'WATER') continue;
    const dx = me[P.X] - p[P.X], dz = me[P.Z] - p[P.Z], s = Math.sin(p[P.YAW]), c = Math.cos(p[P.YAW]), back = dx * s + dz * c;
    if (back < 1 || back > 10 || Math.abs(dx * c - dz * s) > 0.6 + back * 0.12 || Math.abs(me[P.Y] - p[P.Y]) > 2) continue;
    worst = Math.max(worst, roostOf(p) * (1 - back / 10));
  }
  return worst;
}

/** Gets a rider dirtier, or a little cleaner in a creek. Works from the pose alone, so it is the same however far off they are. */
export function soil(g: Grime, p: Pose, dt: number, wet: number, spray = 0) {
  const surf = SURFACES[p[P.SURF]], v = p[P.VT], fell = p[P.CRASH], creek = surf === 'WATER';
  let add = spray * 0.03;
  if (fell > 0) add += (fell < 0.5 ? 0.5 : 0) + (fell < 2 ? 0.25 * sat(v / 8) : 0); // the thump, then the slide
  else if (p[P.GR] && v > 1.5) {
    if (creek) {
      const k = Math.exp(-0.25 * dt);
      g.dirt *= k;
      g.mud *= k;
    } else add += SURFACE[surf].roost * (surf === 'MUD' ? 0.12 : 0.011);
  }
  // rain turns the whole track to mud, and so does a creek bed
  const m = surf === 'MUD' || creek ? 1 : wet * 0.85;
  g.mud += Math.max(0, FILTHY - g.mud) * (1 - Math.exp((-add * m * dt) / FILTHY));
  g.dirt += Math.max(0, FILTHY - g.dirt) * (1 - Math.exp((-add * (1 - m) * dt) / FILTHY));
}
