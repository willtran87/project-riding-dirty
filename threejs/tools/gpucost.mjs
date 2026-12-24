// What a frame costs, piece by piece: hides one thing at a time and times synced frames. gpucost EVENT QUALITY [WxH]
import { chromium } from 'playwright';
const [ev = 'PINE_RIDGE', q = 'HIGH', size = '1920x1080'] = process.argv.slice(2), [w, h] = size.split('x').map(Number);
const b = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: w, height: h } });
await p.goto('http://localhost:5178/?menu'); await p.waitForFunction(() => window.app?.state === 'MENU', null, { timeout: 60000 });
await p.evaluate(async ([ev, q]) => { app.profile.settings.quality = q; app.setQuality(); const m = await import('/src/data/events.ts'); await app.start(m.findEvent(ev)); app.session.race.opt.autopilot = true; }, [ev, q]);
await p.waitForTimeout(8000);
console.log(ev, q, size, await p.evaluate(async () => {
  const st = app.stage, S = app.session, gl = st.renderer.getContext(), px = new Uint8Array(4), out = [];
  app.state = 'FROZEN'; await new Promise((r) => setTimeout(r, 100)); st.pace.reset(); st.pace.frame = () => {}; st.resize();
  const sync = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const time = (n = 24) => { const t = []; let calls = 0; for (let i = 0; i < n; i++) { sync(); const a = performance.now(); st.render(1 / 60, st.camera.position); const c = performance.now(); calls += st.renderer.info.render.calls; sync(); t.push([c - a, performance.now() - a]); } t.sort((x, y) => x[1] - y[1]); const m = t[n >> 1]; return `${m[1].toFixed(1)}ms (js ${m[0].toFixed(1)}) ${(st.renderer.info.render.triangles / 1e6).toFixed(1)}M ${(calls / n).toFixed(0)}`; };
  time(12); out.push('all ' + time());
  const V = st.view, hide = (n, o) => { if (!o) return out.push(n + ' ?'); const v = o.visible; o.visible = false; time(4); out.push('no ' + n + ' ' + time()); o.visible = v; };
  hide('flora', V.flora.group); for (const k of ['near', 'far', 'grass']) { const L = [...V.flora[k].values()].flatMap((x) => x.meshes); L.forEach((m) => (m.layers.mask = 0)); time(4); out.push(`no ${k} ` + time()); L.forEach((m) => (m.layers.mask = 1)); }
  hide('props', V.props.group); hide('ground', V.ground.group ?? V.ground.mesh);
  S.views.forEach((v) => (v.root ?? v.group).visible = false); time(4); out.push('no bikes ' + time()); S.views.forEach((v) => (v.root ?? v.group).visible = true);
  const sun = st.sky.sun ?? st.sky.light; sun.shadow.request = () => {}; time(4); out.push('no shadow redraw ' + time()); delete sun.shadow.request;
  for (const pass of st.post.composer.passes) { const e = pass.enabled; if (!/Render/.test(pass.name)) { pass.enabled = false; time(4); out.push(`no ${pass.name} ` + time()); pass.enabled = e; } }
  return '\n' + out.join('\n');
}));
await b.close();
