/** The picture has colour on its left half and height on its right: pack them as rgb and alpha of one texture layer each. */
async function unpack(url: string, depth: number) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  const pic = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none' });
  const n = pic.width / 2, data = new Uint8Array(n * n * depth * 4);
  const c = new OffscreenCanvas(n * 2, n).getContext('2d', { willReadFrequently: true })!;
  for (let l = 0; l < depth; l++) {
    c.drawImage(pic, 0, -l * n);
    const px = new Uint32Array(c.getImageData(0, 0, n * 2, n).data.buffer), to = new Uint32Array(data.buffer, l * n * n * 4, n * n);
    for (let y = 0; y < n; y++)
      for (let x = 0, a = y * n * 2, o = y * n; x < n; x++) to[o + x] = (px[a + x] & 0xffffff) | ((px[a + n + x] & 0xff) << 24);
  }
  pic.close();
  return { data, n };
}

self.onmessage = (e: MessageEvent<{ url: string; depth: number }>) =>
  unpack(e.data.url, e.data.depth).then(
    (m) => self.postMessage(m, { transfer: [m.data.buffer] }),
    (x) => self.postMessage({ error: String(x?.message ?? x) }),
  );
