// Opens the built game from dist/ the way a player would: starts the opening, skips it, tries two graphics settings, starts a race, pauses, quits. Run `npm run build` first.
import { chromium } from 'playwright';
import { preview } from 'vite';
const server = await preview({ preview: { port: 0, open: false }, logLevel: 'error' });
const url = `http://localhost:${server.httpServer.address().port}/`;
const browser = await chromium.launch({ headless: true, channel: 'chromium', args: ['--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }), bad = [];
page.on('pageerror', (e) => bad.push(e.message));
page.on('console', (m) => m.type() === 'error' && bad.push(m.text().slice(0, 200)));
page.on('response', (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()}`));
page.on('request', (r) => !/^(http:\/\/localhost|data:|blob:)/.test(r.url()) && bad.push(`outside request ${r.url()}`));
const had = [], fetched = (name) => had.some((u) => u.includes(`/assets/${name}-`));
page.on('requestfinished', (r) => had.push(r.url()));
const button = (name) => page.getByRole('button', { name }).first();
const step = async (what, f) => { const t = Date.now(); await f(); console.log(`${what} (${((Date.now() - t) / 1000).toFixed(1)} s)`); };
try {
  await step('opening plays', async () => {
    await page.goto(url);
    await button('Press any key').waitFor({ timeout: 60000 });
    await page.keyboard.press('Enter');
    // the black has lifted
    await page.waitForFunction(() => document.querySelector('.film.on .f-black:not(.in)'), null, { timeout: 20000 });
  });
  await step('menu is up', async () => { await button('Skip').click({ timeout: 20000 }); await button(/^Ride/).waitFor({ timeout: 60000 }); });
  await step('effects are only fetched for settings that use them', async () => {
    if (fetched('N8AO') === fetched('smaa')) throw new Error(`the first picture should need either corner shading or smoothed edges: ${had.filter((u) => u.endsWith('.js')).join(' ')}`);
    for (const [detail, file] of [['Low', 'smaa'], ['High', 'N8AO']]) {
      await button('Settings').click({ timeout: 20000 });
      await button('Picture').click({ timeout: 20000 });
      await page.getByRole('group', { name: 'Detail' }).getByRole('button', { name: detail, exact: true }).click({ timeout: 20000 });
      // the paddock is set up again, then the menu comes back
      await button(/^Ride/).waitFor({ timeout: 60000 });
      if (!fetched(file)) throw new Error(`${detail} did not fetch ${file}`);
    }
  });
  await step('race runs', async () => {
    await button(/^Ride/).click({ timeout: 20000 });
    await page.keyboard.down('KeyW');
    // moving means the simulation, input and HUD are all alive
    await page.waitForFunction(() => Number(document.querySelector('.h-speed b')?.textContent) > 30, null, { timeout: 40000 });
    await page.keyboard.up('KeyW');
    await page.waitForFunction(() => Number(document.querySelector('.h-speed b')?.textContent) < 25, null, { timeout: 20000 });
  });
  await page.screenshot({ path: process.argv[2] ?? '.shots/smoke.jpg', type: 'jpeg', quality: 88 });
  await step('pause and quit', async () => { await page.keyboard.press('Escape'); await button(/^Quit/).click({ timeout: 20000 }); await button(/^Ride/).waitFor({ timeout: 40000 }); });
} catch (e) {
  bad.push(e.message.split('\n')[0], await page.evaluate(() => `on screen: ${document.body.innerText.replace(/\s+/g, ' ').slice(0, 300)}`));
  await page.screenshot({ path: '.shots/smoke-failed.jpg', type: 'jpeg', quality: 88 });
}
await browser.close();
await server.close();
console.log(bad.length ? 'FAILED\n' + [...new Set(bad)].join('\n') : 'ok');
process.exit(bad.length ? 1 : 0);
