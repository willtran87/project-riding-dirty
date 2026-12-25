import { loopJobs, type Loops } from './synth';

/** A helper that makes one of the long sounds, so that the page does not stand still for it. */
self.onmessage = ({ data: { kind, rate } }: MessageEvent<{ kind: keyof Loops; rate: number }>) => {
  const made: Loops = { engine: [], crowd: [] };
  for (const job of loopJobs(kind, rate, made[kind])) job();
  self.postMessage(made[kind], { transfer: [...made.engine.flatMap((b) => [b.on.buffer, b.off.buffer]), ...made.crowd.map((c) => c.buffer)] });
};
