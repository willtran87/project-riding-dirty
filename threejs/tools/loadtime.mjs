// Where loading time goes: first visit, second visit, then a race on each track. Needs `npm run dev`. loadtime [--profile]
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
const prof = process.argv.includes('--profile'), dir = mkdtempSync(join(tmpdir(), 'rd-load-'));
const wrap = () => {
  const T = (window.__t = []), log = (n, a) => T.push([n, Math.round(performance.now() - a)]);
  const time = (o, k, n = k) => { const f = o[k].bind(o); o[k] = (...a) => { const s = performance.now(), r = f(...a); if (r?.next) return (function* () { let own = 0, res; for (;;) { const b = performance.now(); res = r.next(); own += performance.now() - b; if (res.done) break; yield res.value; } T.push([n + ' (work)', Math.round(own)]); log(n + ' (wall)', s); return res.value; })(); if (r?.then) return r.then((v) => (log(n, s), v)); log(n, s); return r; }; };
  let v; Object.defineProperty(window, 'app', { get: () => v, set(a) { v = a; log('page to app', 0); time(a.stage.assets, 'load', 'models'); time(a.stage, 'init', 'models + ground bake'); time(a.stage, 'enter', 'scene build'); time(a.stage, 'warm', 'shader compile'); time(a, 'enter', 'world + scene'); time(a, 'begin', 'session'); } });
};
async function visit(name, races) {
  const c = await chromium.launchPersistentContext(dir, { headless: true, channel: 'chromium', viewport: { width: 1280, height: 720 }, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const p = c.pages()[0] ?? (await c.newPage()), s = await c.newCDPSession(p);
  await p.addInitScript(wrap);
  const top = async (label) => { const { profile } = await s.send('Profiler.stop'), self = new Map(), dt = profile.timeDeltas, by = new Map(profile.nodes.map((n) => [n.id, n])); profile.samples.forEach((id, i) => { const f = by.get(id).callFrame, k = `${f.functionName || '(anon)'} ${f.url.split('/').pop().split('?')[0]}:${f.lineNumber + 1}`; self.set(k, (self.get(k) ?? 0) + dt[i] / 1000); }); console.log(`  -- busiest during ${label}`); [...self].sort((a, b) => b[1] - a[1]).slice(0, 16).forEach(([k, ms]) => console.log(`  ${ms.toFixed(0).padStart(6)} ms  ${k}`)); };
  const start = async () => prof && (await s.send('Profiler.enable'), await s.send('Profiler.setSamplingInterval', { interval: 500 }), await s.send('Profiler.start'));
  const show = async (n, ms) => console.log(`${n}: ${ms} ms | ` + (await p.evaluate(() => window.__t.splice(0))).map(([k, v]) => `${k} ${v}`).join(', '));
  await start();
  let t = Date.now();
  await p.goto(process.env.PLAY_URL ?? 'http://localhost:5178/?menu', { waitUntil: 'commit' });
  await p.waitForFunction(() => window.app?.state === 'MENU', null, { timeout: 90000, polling: 50 });
  await show(name, Date.now() - t);
  if (prof) await top(name);
  for (const id of races) {
    await p.waitForTimeout(800); await start(); t = Date.now();
    await p.evaluate(async (id) => { const m = await import('/src/data/events.ts'); await app.start(m.findEvent(id)); }, id);
    await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    await show(id, Date.now() - t);
    if (prof) await top(id);
  }
  await c.close();
}
await visit('first visit', prof ? ['PINE_RIDGE'] : []);
await visit('second visit', prof ? [] : ['QUARRY_TRAIL', 'PINE_RIDGE', 'MESA_HEAT', 'MESA_RHYTHM', 'QUARRY_TRAIL']);
rmSync(dir, { recursive: true, force: true });
