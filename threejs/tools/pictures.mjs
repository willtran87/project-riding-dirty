// Takes the pictures used in the README: node tools/pictures.mjs [name ...]. Needs `npm run dev`. They go to ../docs/images/, or to PICTURES if that is set.
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
const out = process.env.PICTURES ?? '../docs/images';
/** Where the camera stands: turn 0 is behind the rider, 3.14 in front. No camera means the game's own view with its display. */
const RIDES = {
  pack: { event: 'MESA_MAIN', ride: 'race', until: 'r.time > 6.4 && !P.bike.grounded && P.bike.air > 0.2', cam: { turn: 2.72, pitch: 0.1, dist: 5.4, fov: 46, y: 0.35 } },
  gate: { event: 'MESA_HEAT', ride: 'race', until: 'r.time > 0.3', cam: { turn: 2.5, pitch: 0.1, dist: 4.2, fov: 44, y: 0.3 } },
  kick: { event: 'MESA_GRUDGE', weather: 'SUNSET', ride: 'fight', until: 'r.kicks > 3 && P.bike.kickT > 0.18 && P.bike.kickT < 0.3', cam: { turn: 3.49, pitch: 0.1, dist: 4, fov: 42, y: 0.25 } },
  pine: { event: 'PINE_RIDGE', ride: 'race', until: 'P.bike.proj.s > 738' },
  storm: { event: 'PINE_STORM', ride: 'race', until: 'P.bike.proj.s > 1290 && P.bike.air > 0.25' },
  freestyle: { event: 'FREESTYLE', ride: 'tricks', until: 'r.time > 4 && P.bike.air > 0.62', cam: { turn: 2.0, pitch: -0.12, dist: 5, fov: 46, y: 0.2 } },
  grudge: { event: 'MESA_GRUDGE', ride: 'fight', until: 'r.knockoffs > 0' },
  night: { event: 'PINE_RIDGE', weather: 'NIGHT', ride: 'race', until: 'r.time > 5.4' },
};
const MENUS = {
  menu: 'app.ui.home()',
  garage: "app.ui.garage('parts')",
  custom: 'app.ui.custom()',
};
const names = process.argv.slice(2).length ? process.argv.slice(2) : [...Object.keys(RIDES), ...Object.keys(MENUS)];
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
const p = await b.newPage({ viewport: { width: 1440, height: 810 } });
p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await p.goto(process.env.PLAY_URL ?? 'http://localhost:5178/?menu');
const menu = () => p.waitForFunction(() => window.app?.state === 'MENU', null, { timeout: 60000 });
await menu();
// a rider part way through a career
await p.evaluate(() => {
  const s = window.app.profile, medal = (medal, place) => ({ best: 180, medal, place, runs: 2 });
  Object.assign(s, { name: 'Casey', number: 21, cash: 8450, rep: 212, sponsor: 'IRONHIDE', bikes: ['TYKE'], hintsSeen: ['gate', 'steer', 'kick', 'preload', 'air', 'flow', 'trick'], feuds: { TANK: 2, BRICK: 1 } });
  Object.assign(s.records, { QUARRY_TRAIL: medal(3, 1), MESA_HEAT: medal(2, 3), MESA_MAIN: medal(1, 5), MESA_PRACTICE: medal(3, 1), FREESTYLE: medal(2, null), LESSON_KICKING: medal(3, null) });
  s.settings.quality = 'HIGH';
  window.app.setQuality();
});
await p.waitForTimeout(1500);
await menu();
const shoot = (name) => p.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 86 });
for (const name of names.filter((n) => MENUS[n])) {
  await p.evaluate(MENUS[name]);
  await p.waitForTimeout(900);
  await shoot(name);
  console.log(name);
}
for (const name of names.filter((n) => RIDES[n])) {
  const got = await p.evaluate(async (w) => {
    const app = window.app, E = await import('/src/data/events.ts'), D = await import('/src/sim/driver.ts'), H = await import('/tests/helpers.ts');
    // the same race every time
    app.seed = 5;
    await app.start({ ...E.findEvent(w.event), ...(w.weather && { weather: w.weather }) });
    app.state = 'FROZEN';
    const S = app.session, r = S.race, P = r.player, step = r.step.bind(r), fight = H.brawler(), prof = P.bike.course.speedProfile(0.9);
    const d = new D.Driver(P.bike, { pace: 0.9, corner: 0.95, jump: 0.9, consistency: 1, aggression: 0, start: 1 }, 3);
    r.step = () => {
      const c = { ...d.update(1 / 120, prof) };
      if (r.state === 'GATE') Object.assign(c, { throttle: r.revs > 0.73 ? 0 : 1, steer: 0 });
      if (w.ride === 'fight') fight(r, c, 0);
      if (w.ride === 'tricks' && P.bike.air > 0.12 && P.bike.toLand > 0.35) c.trick = 'SUPERMAN';
      step(c);
    };
    const draw = app.stage.render, done = new Function('r', 'P', `return ${w.until}`);
    app.stage.render = () => {};
    let n = 0;
    while (!done(r, P) && r.state !== 'OVER' && n++ < 60 * 150) S.frame(1 / 60);
    app.stage.render = draw;
    if (w.cam) {
      S.startPhoto();
      S.photo = { yaw: P.bike.yaw + w.cam.turn, pitch: w.cam.pitch, dist: w.cam.dist, fov: w.cam.fov, x: 0, y: w.cam.y, z: 0 };
      app.hud.hide(true);
    }
    // a few frames so shadows and the picture settle
    for (let i = 0; i < 4; i++) S.frame(w.cam ? 1 / 60 : 1 / 240);
    return `${w.event} at ${r.time.toFixed(1)} s`;
  }, RIDES[name]);
  await p.waitForTimeout(500);
  await shoot(name);
  console.log(name, got);
}
await b.close();
