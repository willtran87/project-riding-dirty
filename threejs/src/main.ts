import '@fontsource-variable/archivo/wdth-italic.css';
import '@fontsource-variable/archivo/wdth.css';
import './ui/style.css';

const canvas = document.getElementById('view') as HTMLCanvasElement, ui = document.getElementById('ui') as HTMLElement;

function fail(title: string, text: string) {
  ui.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'fatal';
  box.innerHTML = '<h1></h1><p></p>';
  box.querySelector('h1')!.textContent = title;
  box.querySelector('p')!.textContent = text;
  ui.append(box);
}

async function main() {
  // the land takes longest, so its helpers start without waiting for the rest of the game
  const game = import('./game/app');
  const [{ loadProfile }, { nextEvent }, { WorldLoader }] = await Promise.all([import('./game/save'), import('./game/career'), import('./world/loader')]);
  const profile = loadProfile(), loader = new WorldLoader();
  void loader.world(nextEvent(profile).track);
  const { App } = await game;
  const app = new App(canvas, ui, profile, loader);
  if (import.meta.env.DEV) (window as unknown as Record<string, unknown>).app = app;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    app.save();
    fail('The graphics driver stopped', 'Your progress is saved. Reload the page to carry on.');
  });
  await app.boot();
}
main().catch((e) => {
  console.error(e);
  // only look for the cause now: a second graphics context costs a third of a second
  if (!document.createElement('canvas').getContext('webgl2')) return fail('This browser cannot draw the game', 'Riding Dirty needs WebGL 2. Turn on hardware acceleration, or try a current version of Chrome, Edge, Firefox or Safari.');
  fail('The game could not start', 'Reload the page to try again. If it keeps happening, pick a lower graphics setting.');
});
