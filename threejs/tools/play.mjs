// Drive the real game in a headless browser. Steps run in order:
//   wait:SEC  shot:NAME  eval:JS  key:CODE  down:CODE  up:CODE  click:TEXT  size:WxH  ride:EVENT  fps:SEC  state:STATE
// Start with url:PATH to open something other than the dev server root. Needs `npm run dev` (or PLAY_URL).
import { chromium } from 'playwright';
const steps = process.argv.slice(2).map((a) => [a.slice(0, a.indexOf(':')), a.slice(a.indexOf(':') + 1)]);
const base = process.env.PLAY_URL ?? 'http://localhost:5178/', touch = !!process.env.TOUCH;
const b = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
const size = steps[0]?.[0] === 'size' ? steps.shift()[1].split('x').map(Number) : [1280, 720];
const ctx = await b.newContext({ viewport: { width: size[0], height: size[1] }, hasTouch: touch, isMobile: touch });
const p = await ctx.newPage();
const seen = new Set();
p.on('console', (m) => { const t = m.text().slice(0, 700); if ((m.type() === 'error' || m.type() === 'warning') && !/X3595|X4000|GPU stall|AudioContext/.test(t) && !seen.has(t)) { seen.add(t); console.log(m.type(), t); } });
p.on('pageerror', (e) => console.log('PAGEERROR', e.stack?.slice(0, 900)));
const url = new URL(steps[0]?.[0] === 'url' ? steps.shift()[1] : '', base);
url.searchParams.set('menu', '');
await p.goto(url.href);
const until = (s, t = 60000) => p.waitForFunction((x) => window.app?.state === x, s, { timeout: t, polling: 100 }).catch(() => console.log('timeout waiting for', s));
const t0 = Date.now();
await until('MENU');
console.log('menu after', Date.now() - t0, 'ms');
for (const [k, v] of steps) {
  try {
    if (k === 'wait') await p.waitForTimeout(Number(v) * 1000);
    else if (k === 'shot') await p.screenshot({ path: `.shots/${v}.jpg`, quality: 88, type: 'jpeg' });
    else if (k === 'eval') { const r = await p.evaluate(v); if (r !== undefined) console.log(typeof r === 'string' ? r : JSON.stringify(r)); }
    else if (k === 'key') await p.keyboard.press(v);
    else if (k === 'down') await p.keyboard.down(v);
    else if (k === 'up') await p.keyboard.up(v);
    else if (k === 'click') await p.getByRole('button', { name: v }).first().click({ timeout: 4000 });
    else if (k === 'state') await until(v);
    else if (k === 'size') await p.setViewportSize({ width: Number(v.split('x')[0]), height: Number(v.split('x')[1]) });
    else if (k === 'ride') {
      const t = Date.now();
      await p.evaluate(async (id) => { const m = await import('/src/data/events.ts'); await window.app.start(m.findEvent(id)); window.app.session.race.opt.autopilot = true; }, v);
      console.log('ride', v, Date.now() - t, 'ms');
    } else if (k === 'fps') console.log('fps', await p.evaluate((sec) => new Promise((res) => { const d = []; let l = performance.now(); const e = l + sec * 1000; const f = (n) => { d.push(n - l); l = n; if (n < e) requestAnimationFrame(f); else { d.sort((a, b) => a - b); const i = window.app.stage.renderer.info; res(`${(1000 / (d.reduce((a, b) => a + b, 0) / d.length)).toFixed(0)} avg, p95 ${d[Math.floor(d.length * 0.95)].toFixed(1)}ms, max ${d[d.length - 1].toFixed(0)}ms, calls ${i.render.calls}, tris ${(i.render.triangles / 1e6).toFixed(2)}M, res ${window.app.stage.pace.scale.toFixed(2)}`); } }; requestAnimationFrame(f); }), Number(v)));
  } catch (e) { console.log('STEP', k, v, String(e.message).slice(0, 300)); }
}
await b.close();
