import { inSlices } from '../core/slices';
import { loopJobs, type Loops } from './synth';

/** Has a helper make one of the long sounds, or makes it here, a slice at a time, when there is none. */
export async function makeLoops<K extends keyof Loops>(kind: K, rate: number): Promise<Loops[K]> {
  let helper: Worker | undefined;
  try {
    return await new Promise<Loops[K]>((ok, fail) => {
      helper = new Worker(new URL('./loops.worker.ts', import.meta.url), { type: 'module' });
      helper.onmessage = ({ data }: MessageEvent<Loops[K]>) => ok(data);
      helper.onerror = (e) => fail(new Error(e.message || 'the helper stopped'));
      helper.postMessage({ kind, rate });
    });
  } catch (e) {
    console.warn(`Making the ${kind} sounds in the page:`, e);
  } finally {
    helper?.terminate();
  }
  const made: Loops = { engine: [], crowd: [] };
  await inSlices(loopJobs(kind, rate, made[kind]));
  return made[kind];
}
