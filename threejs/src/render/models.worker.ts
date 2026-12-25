import { buffersOf, unpackModels, type Made, type Make } from './models';

/** A helper that unpacks models, so that the page does not stand still for it. */
export interface Ask {
  id: number;
  make: Make;
  files: ArrayBuffer[];
}
export type Reply = { id: number; made: Made } | { id: number; error: string };

self.onmessage = ({ data: { id, make, files } }: MessageEvent<Ask>) =>
  unpackModels(make, files).then(
    (made) => self.postMessage({ id, made } satisfies Reply, { transfer: buffersOf(made) }),
    (e) => self.postMessage({ id, error: String(e?.message ?? e) } satisfies Reply),
  );
