// Exact counts for every kind of scene: draws, triangles, shadows, shaders, materials, matrices, textures. The same race moment
// every time, so two versions can be compared number by number. Needs `npm run dev`, or PLAY_URL for a page that has window.app.
//   profile [--json file] [scene ...]      scenes: menu garage quarry pine rhythm-night heat-low storm-medium film
import { writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const args = process.argv.slice(2), at = args.indexOf('--json'), file = at < 0 ? null : args.splice(at, 2)[1];
const SCENES = {
  menu: { q: 'HIGH' }, garage: { q: 'HIGH' }, film: { q: 'HIGH' },
  quarry: { q: 'HIGH', ev: 'QUARRY_TRAIL' }, pine: { q: 'HIGH', ev: 'PINE_RIDGE' }, 'rhythm-night': { q: 'HIGH', ev: 'MESA_RHYTHM', weather: 'NIGHT' },
  'heat-low': { q: 'LOW', ev: 'MESA_HEAT' }, 'storm-medium': { q: 'MEDIUM', ev: 'QUARRY_TRAIL', weather: 'STORM' },
};
const want = args.length ? args : Object.keys(SCENES);

/** Runs in the page before the game: counts what reaches the graphics card, under the name of whichever pass is drawing. */
const probe = () => {
  const N = (window.gpu = { pass: 'other', by: {}, compiled: 0, linked: 0, mips: 0, upload: 0, canvases: [], tasks: [] });
  const G = WebGL2RenderingContext.prototype, wrap = (o, k, f) => { const was = o[k]; o[k] = function (...a) { f(this, ...a); return was.apply(this, a); }; };
  const draw = (mode, n, times = 1) => { const b = (N.by[N.pass] ??= { calls: 0, tris: 0 }); b.calls++; b.tris += mode === 4 ? (n / 3) * times : 0; };
  wrap(G, 'drawElements', (_, m, n) => draw(m, n)); wrap(G, 'drawArrays', (_, m, _f, n) => draw(m, n));
  wrap(G, 'drawElementsInstanced', (_, m, n, _t, _o, i) => draw(m, n, i)); wrap(G, 'drawArraysInstanced', (_, m, _f, n, i) => draw(m, n, i));
  wrap(G, 'compileShader', () => N.compiled++); wrap(G, 'linkProgram', () => N.linked++); wrap(G, 'generateMipmap', () => N.mips++);
  wrap(G, 'bufferData', (_, _t, d) => (N.upload += d?.byteLength ?? 0)); wrap(G, 'bufferSubData', (_, _t, _o, d, _s, n) => (N.upload += n ? n * (d.BYTES_PER_ELEMENT ?? 1) : (d?.byteLength ?? 0)));
  const get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (k, ...a) { if (k === '2d' && !N.canvases.includes(this)) N.canvases.push(this); return get.call(this, k, ...a); };
  new PerformanceObserver((l) => l.getEntries().forEach((e) => N.tasks.push(Math.round(e.duration)))).observe({ entryTypes: ['longtask'] });
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (f) => raf((t) => (window.hold ? (window.held = f) : f(t)));
};

/** Runs in the page: sets a scene up, steps it to the same moment, and counts one frame of it (the mean of two: far shadows take turns). */
const measure = async ([name, { q, ev, weather }]) => {
  const rand = (seed) => { let s = seed; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const st = app.stage, wait = (ms) => new Promise((r) => setTimeout(r, ms)), until = async (f) => { while (!f()) await wait(50); };
  app.profile.settings.quality = q; app.setQuality(); st.pace.frame = () => {};
  await until(() => app.state === 'MENU'); app.seed = 4242; rand(1);
  let frame, film;
  if (ev) {
    const find = window.ev ?? (await import('/src/data/events.ts')).findEvent, e = find(ev);
    await app.start(weather ? { ...e, weather } : e);
    window.hold = true; app.state = 'FROZEN'; app.session.race.opt.autopilot = true; rand(1);
    frame = () => app.session.frame(1 / 60);
  } else if (name === 'film') {
    film = app.watch('opening'); await until(() => app.state === 'FILM' && app.film?.act);
    window.hold = true; app.state = 'FROZEN'; rand(1); frame = () => app.film.frame(1 / 60);
  } else {
    window.hold = true; app.paddock.garage = name === 'garage'; frame = () => app.paddock.frame(1 / 60, true);
  }
  const R = st.renderer, sm = R.shadowMap, inPass = (o, k, label) => { if (o.probed) return; o.probed = true; const was = o[k].bind(o); o[k] = (...a) => { const p = gpu.pass; gpu.pass = label; const r = was(...a); gpu.pass = p; return r; }; };
  inPass(sm, 'render', 'shadow'); for (const p of st.post.composer.passes) inPass(p, 'render', p.name === 'RenderPass' ? 'scene' : p.name);
  let moves = 0; const move = Object.getPrototypeOf(Object.getPrototypeOf(st.scene)).updateMatrix, proto = Object.getPrototypeOf(Object.getPrototypeOf(st.scene));
  const stops = name === 'film' ? [60, 200, 300, 400] : [60, 180, 180, 180], rows = [], cpu = [];
  for (const n of stops) {
    for (let i = 0; i < n; i++) { const t = performance.now(); frame(); cpu.push(performance.now() - t); }
    gpu.by = {}; gpu.upload = 0; moves = 0; proto.updateMatrix = function () { moves++; return move.call(this); };
    frame(); frame(); proto.updateMatrix = move;
    rows.push({ by: structuredClone(gpu.by), upload: gpu.upload / 2, moves: moves / 2 });
  }
  const mean = (f) => rows.reduce((a, r) => a + f(r), 0) / rows.length, total = (k) => mean((r) => Object.values(r.by).reduce((a, b) => a + b[k], 0) / 2), pass = (p, k) => mean((r) => (r.by[p]?.[k] ?? 0) / 2);
  const out = { calls: total('calls'), tris: total('tris'), passes: {}, uploadKB: mean((r) => r.upload) / 1024, matrices: mean((r) => r.moves) };
  for (const p of new Set(rows.flatMap((r) => Object.keys(r.by)))) out.passes[p] = [pass(p, 'calls'), pass(p, 'tris')].map((x) => Math.round(x));
  // what the scene is made of
  const mats = new Map(), geos = new Map(), S = (out.scene = { objects: 0, meshes: 0, instanced: 0, skinned: 0, casters: 0, auto: 0, lights: {}, dark: 0 }), top = new Map();
  st.scene.traverse((o) => {
    S.objects++; if (o.matrixAutoUpdate) S.auto++;
    if (o.isLight) { S.lights[o.type] = (S.lights[o.type] ?? 0) + 1; if (!o.intensity) S.dark++; }
    if (!o.isMesh) return;
    S.meshes++; if (o.isInstancedMesh) S.instanced++; if (o.isSkinnedMesh) S.skinned++; if (o.castShadow) S.casters++;
    for (const m of [o.material].flat()) mats.set(m.uuid, m); geos.set(o.geometry.uuid, o.geometry);
    const g = o.geometry, lod = g.userData.lod, tris = (lod ? lod[0] : (g.index?.count ?? g.attributes.position.count)) / 3;
    const key = o.name || (o.isSkinnedMesh ? 'rider/bike' : o.material.type), was = top.get(key) ?? { meshes: 0, tris: 0 }; was.meshes++; was.tris += tris * (o.isInstancedMesh ? o.count : 1); top.set(key, was);
  });
  out.materials = {}; for (const m of mats.values()) out.materials[m.type] = (out.materials[m.type] ?? 0) + 1;
  let v = 0, idx = 0, loose = 0, bytes = 0; const flat = [];
  for (const g of geos.values()) {
    const n = g.attributes.position.count, i = g.index?.count ?? 0; v += n; idx += i;
    for (const a of [...Object.values(g.attributes), ...(g.index ? [g.index] : [])]) bytes += a.array?.byteLength ?? 0;
    if (!i) { loose++; flat.push(n); }
  }
  out.geometry = { count: geos.size, vertices: v, triangles: Math.round(idx / 3), notIndexed: loose, notIndexedVertices: flat.reduce((a, b) => a + b, 0), MB: +(bytes / 1048576).toFixed(1) };
  out.programs = R.info.programs.length; out.kinds = new Set(R.info.programs.map((p) => p.cacheKey)).size; out.textures = R.info.memory.textures;
  out.top = [...top].sort((a, b) => b[1].tris - a[1].tris).slice(0, 8).map(([k, t]) => `${k} ×${t.meshes} ${Math.round(t.tris / 1000)}k`);
  cpu.sort((a, b) => a - b); out.js = [cpu[cpu.length >> 1], cpu[Math.floor(cpu.length * 0.95)]].map((x) => +x.toFixed(1));
  out.glError = R.getContext().getError();
  return out;
};

const browser = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
const url = new URL(process.env.PLAY_URL ?? 'http://localhost:5178/');
url.searchParams.set('menu', '');
const all = {};
for (const name of want) {
  const p = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
  p.on('pageerror', (e) => console.log(name, 'PAGEERROR', e.message));
  await p.addInitScript(probe);
  await p.goto(url.href);
  await p.waitForFunction(() => window.app?.state === 'MENU', null, { timeout: 90000 });
  const boot = await p.evaluate(() => ({ compiled: gpu.compiled, linked: gpu.linked, mips: gpu.mips, canvases: gpu.canvases.length, megapixels: +(gpu.canvases.reduce((a, c) => a + c.width * c.height, 0) / 1e6).toFixed(1), longTasks: [gpu.tasks.length, gpu.tasks.reduce((a, b) => a + b, 0), Math.max(0, ...gpu.tasks)] }));
  const r = (all[name] = { boot, ...(await p.evaluate(measure, [name, SCENES[name]])) });
  const n = (x) => Math.round(x).toLocaleString('en');
  console.log(`${name} (${SCENES[name].q}): ${n(r.calls)} draws, ${n(r.tris)} triangles, shadow ${r.passes.shadow?.map(n).join(' / ') ?? '-'}; ${r.programs} programs; ${n(r.matrices)} matrices and ${n(r.uploadKB)} KB a frame; js ${r.js.join(' / ')} ms`);
  await p.context().close();
}
if (file) writeFileSync(file, JSON.stringify(all, null, 1));
await browser.close();
process.exit(0);
