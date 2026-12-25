// Takes the pictures used in the README: node tools/pictures.mjs [name ...]. Needs `npm run dev`. They go to ../docs/images/, or to PICTURES if that is set.
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
const out = process.env.PICTURES ?? '../docs/images';
const by = 'Math.hypot(e.bike.x - o.bike.x, e.bike.z - o.bike.z)';
/** Where the camera stands: turn 0 is behind the rider, 3.14 in front. No camera means the game's own view with its display. `until` may name the rider to look at. */
const RIDES = {
  pack: { event: 'MESA_MAIN', ride: 'race', until: 'r.time > 6.4 && !P.bike.grounded && P.bike.air > 0.2', cam: { turn: 2.72, pitch: 0.1, dist: 5.4, fov: 46, y: 0.35 } },
  gate: { event: 'MESA_HEAT', ride: 'race', until: 'r.time > 0.3', cam: { turn: 2.5, pitch: 0.1, dist: 4.2, fov: 44, y: 0.3 } },
  // boot out, with somebody level and close enough to get it, and nobody in the way
  kick: { event: 'MESA_GRUDGE', weather: 'SUNSET', seed: 12, ride: 'fight', until: `r.time > 4 && P.bike.grounded && P.bike.kickT > 0.18 && P.bike.kickT < 0.28 && r.entrants.filter((e, i, l, o = P) => e !== o && ${by} < 4).length < 3 && r.entrants.some((e, i, l, o = P) => e !== o && !e.bike.crashed && e.bike.grounded && ${by} < 1.9 && Math.abs(e.bike.y - o.bike.y) < 0.35)`, cam: { turn: 3.5, pitch: 0.1, dist: 3.7, fov: 42, y: 0.25 } },
  // half a second after somebody was knocked off, away from the rest
  fall: { event: 'MESA_GRUDGE', weather: 'CLEAR', seed: 12, ride: 'fight', until: `r.time > 5 && r.entrants.find((e) => e.bike.crashed > 0.45 && e.bike.crashed < 0.55 && r.entrants.filter((o) => o !== e && ${by} < 5).length < 3)`, cam: { turn: 1.5, pitch: 0.1, dist: 5.2, fov: 46, y: 0.2 } },
  dirty: { event: 'PINE_STORM', ride: 'race', until: 'P.bike.proj.s > 3050 && P.bike.grounded', cam: { turn: 2.6, pitch: 0.1, dist: 3, fov: 44, y: 0.2 } },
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
  tour: 'app.ui.tour()',
};
/** One moment of a film: which act, and how many beats into it. */
const FILMS = { opening: [1, 9], ending: [0, 28] };
const names = process.argv.slice(2).length ? process.argv.slice(2) : [RIDES, MENUS, FILMS].flatMap(Object.keys);
mkdirSync(out, { recursive: true });
// without the system's own graphics the browser draws in software, which is slow and looks different
const angle = { win32: 'd3d11', darwin: 'metal' }[process.platform];
const b = await chromium.launch({ headless: true, channel: 'chromium', args: [...(angle ? [`--use-angle=${angle}`] : []), '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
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
  window.app.paddock.repaint(s);
  window.app.setQuality();
});
await p.waitForTimeout(1500);
await menu();
const shoot = (name) => p.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 86 });
/** The district title, for the pictures that are about it. */
const champion = (on) => p.evaluate((n) => { const { app } = window; app.profile.toursWon = n; app.paddock.repaint(app.profile); }, Number(on));
for (const name of names.filter((n) => MENUS[n])) {
  await champion(name === 'tour');
  await p.evaluate(MENUS[name]);
  await p.waitForTimeout(900);
  await shoot(name);
  console.log(name);
}
for (const name of names.filter((n) => FILMS[n])) {
  await champion(name === 'ending');
  await p.evaluate((id) => void window.app.watch(id), name);
  await p.waitForFunction(() => window.app.state === 'FILM' && window.app.film?.act, null, { timeout: 60000 });
  const got = await p.evaluate(async ([act, beat]) => {
    const { app } = window, f = app.film, a = f.script.acts[act];
    app.state = 'FROZEN';
    document.querySelector('.f-skip').style.display = 'none';
    // the first act is on already, any other has to be built
    if (act) await f.place(a);
    await f.dress(a);
    f.shot = -1;
    f.still(act, beat);
    f.ui.dark(false);
    return `${a.id}, beat ${beat}`;
  }, FILMS[name]);
  await p.waitForTimeout(500);
  await shoot(name);
  console.log(name, got);
  await p.evaluate(() => { window.app.state = 'FILM'; window.app.film.skip(); });
  await menu();
}
await champion(false);
for (const name of names.filter((n) => RIDES[n])) {
  const got = await p.evaluate(async (w) => {
    const app = window.app, E = await import('/src/data/events.ts'), D = await import('/src/sim/driver.ts'), H = await import('/tests/helpers.ts');
    // the same race every time
    app.seed = w.seed ?? 5;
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
    let n = 0, hit;
    while (!(hit = done(r, P)) && r.state !== 'OVER' && n++ < 60 * 200) S.frame(1 / 60);
    app.stage.render = draw;
    const who = hit?.bike ? hit : P;
    S.focus = r.entrants.indexOf(who);
    if (w.cam) {
      S.startPhoto();
      S.photo = { yaw: who.bike.yaw + w.cam.turn, pitch: w.cam.pitch, dist: w.cam.dist, fov: w.cam.fov, x: 0, y: w.cam.y, z: 0 };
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
