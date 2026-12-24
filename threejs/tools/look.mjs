// Photograph models where they stand in the game: node tools/look.mjs EVENT NAME out-prefix kind[:dist[:height[:turn]]] ...
//   kinds are prop or plant names (van, rock_a, fan_b ...); "track@S" looks down the course from chainage S.
//   Needs `npm run dev`. Pictures go to .shots/.
import { chromium } from 'playwright';
const [event, prefix, ...want] = process.argv.slice(2);
const b = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
const url = new URL(process.env.LOOK_QUERY ?? '', process.env.PLAY_URL ?? 'http://localhost:5178/');
url.searchParams.set('menu', '');
await p.goto(url.href);
await p.waitForFunction(() => window.app?.state === 'MENU', null, { timeout: 60000 });
await p.evaluate(async (id) => {
  const m = await import('/src/data/events.ts'), app = window.app;
  await app.start(m.findEvent(id));
  app.session.race.opt.autopilot = true;
  document.getElementById('ui').style.display = 'none';
  const st = app.stage, draw = st.render.bind(st);
  st.render = (dt, f) => {
    if (window.look) {
      const l = window.look, c = st.camera;
      c.position.set(...l.from); c.fov = l.fov; c.up.set(0, 1, 0); c.lookAt(...l.at); c.updateProjectionMatrix(); c.updateMatrixWorld();
      f = c.position.clone().set(...l.at);
    }
    draw(dt, f);
  };
}, event);
for (const w of want) {
  const [kind, dist = 0, height = 0, turn = 0.5] = w.split(':').map((x, i) => (i ? Number(x) : x));
  const found = await p.evaluate(([kind, dist, height, turn]) => {
    const s = window.app.session.world, sc = s.scenery, T = s.terrain, C = s.course;
    if (kind.startsWith('track@')) {
      const at = Number(kind.slice(6)), a = C.pointAt(at, 0, { x: 0, z: 0 }), q = C.pointAt(at + 22, 0, { x: 0, z: 0 });
      window.look = { from: [a.x, T.height(a.x, a.z) + (height || 2.2), a.z], at: [q.x, T.height(q.x, q.z) + 1.4, q.z], fov: 62 };
      return 'track';
    }
    const all = [...sc.props, ...sc.fans, ...[...sc.plants.values()].flat()].filter((i) => i.k === kind);
    if (!all.length) return null;
    // the one with the clearest view from the track side
    const i = all.sort((a, b) => sc.dist(a.x, a.z) - sc.dist(b.x, b.z))[Math.floor(all.length * 0.1)];
    const g = window.app.stage.assets, a = g.props[kind]?.size, n = g.nature[kind], h = (a ? a.y : ((n.leaf ?? n.solid).computeBoundingBox(), (n.leaf ?? n.solid).boundingBox.max.y)) * i.s;
    const wide = a ? Math.max(a.x, a.y, a.z) : h * 1.1, d = dist || Math.max(2.2, wide * 1.35), yaw = i.yaw + turn;
    const x = i.x + Math.sin(yaw) * d, z = i.z + Math.cos(yaw) * d, y = Math.max(T.height(x, z) + 0.5, i.y + (height || h * 0.62 + 0.4));
    window.look = { from: [x, y, z], at: [i.x, i.y + h * 0.45, i.z], fov: 45 };
    return `${all.length} of them, ${h.toFixed(1)} m tall`;
  }, [kind, dist, height, turn]);
  if (!found) { console.log(kind, 'is not on this track'); continue; }
  await p.waitForTimeout(700);
  await p.screenshot({ path: `.shots/${prefix}_${kind.replace('@', '')}.jpg`, type: 'jpeg', quality: 90 });
  console.log(kind, found);
}
await b.close();
