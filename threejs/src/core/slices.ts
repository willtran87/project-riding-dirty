/** Lets the browser draw and answer the player. Unlike an animation frame it also comes round in a tab that is hidden. */
export const breathe = () => new Promise<void>((r) => {
  const c = new MessageChannel();
  c.port1.onmessage = () => (c.port1.close(), r());
  c.port2.postMessage(0);
});

/** Do a list of jobs, with a breath whenever they have held up the page for `budget` milliseconds. */
export async function inSlices(jobs: Iterable<() => unknown>, budget = 8) {
  let t = performance.now();
  for (const job of jobs) {
    job();
    if (performance.now() - t < budget) continue;
    await breathe();
    t = performance.now();
  }
}
