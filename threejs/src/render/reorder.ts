/**
 * The same triangles in an order that lets the graphics card reuse the corners it has just worked out ("Tipsify", Sander,
 * Nehab and Barczak 2007). Nothing about the shape changes. `n` is the number of vertices, `k` how many the card remembers.
 */
export function reorder(ix: ArrayLike<number>, n: number, k = 24): number[] {
  const tris = ix.length / 3, live = new Int32Array(n), from = new Int32Array(n + 1);
  for (let i = 0; i < ix.length; i++) live[ix[i]]++;
  for (let v = 0; v < n; v++) from[v + 1] = from[v] + live[v];
  // which triangles each vertex belongs to
  const uses = new Int32Array(ix.length), at = from.slice();
  for (let i = 0; i < ix.length; i++) uses[at[ix[i]]++] = Math.floor(i / 3);
  const stamp = new Int32Array(n), done = new Uint8Array(tris), out: number[] = [], recent: number[] = [];
  let time = k + 1, scan = 0;
  for (let hub = tris ? ix[0] : -1; hub >= 0; ) {
    const near: number[] = [];
    for (let a = from[hub]; a < from[hub + 1]; a++) {
      const t = uses[a];
      if (done[t]) continue;
      done[t] = 1;
      for (let c = 0; c < 3; c++) {
        const v = ix[t * 3 + c];
        out.push(v);
        recent.push(v);
        near.push(v);
        live[v]--;
        if (time - stamp[v] > k) stamp[v] = time++;
      }
    }
    // go on from a corner that will still be remembered once its own triangles are drawn, the oldest first
    let best = -1, score = -1;
    for (const v of near) {
      if (!live[v]) continue;
      const age = time - stamp[v], s = age + 2 * live[v] <= k ? age : 0;
      if (s > score) [score, best] = [s, v];
    }
    while (best < 0 && recent.length) {
      const v = recent.pop()!;
      if (live[v]) best = v;
    }
    while (best < 0 && scan < n) if (live[scan++]) best = scan - 1;
    hub = best;
  }
  return out;
}

/** Vertices worked out for each triangle by a card that remembers the last `k`. Half a vertex is ideal, three is the worst. */
export function vertexCost(ix: ArrayLike<number>, n: number, k = 24): number {
  const stamp = new Int32Array(n).fill(-k - 1);
  let time = 0;
  for (let i = 0; i < ix.length; i++) if (time - stamp[ix[i]] > k) stamp[ix[i]] = time++;
  return ix.length ? time / (ix.length / 3) : 0;
}
