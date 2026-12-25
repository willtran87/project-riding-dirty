import { GameAudio } from '../audio/audio';
import { buildSpec } from '../data/career';
import { findEvent, type EventDef } from '../data/events';
import { TRACKS, type TrackId } from '../data/tracks';
import type { FilmPlayer } from '../film/player';
import type { BikeView } from '../render/bikeview';
import type { QualityId } from '../render/post';
import { lookFor, sunOf, type Look, type WeatherId } from '../render/sky';
import { Stage } from '../render/stage';
import { Hud } from '../ui/hud';
import { FilmUi } from '../ui/film';
import { Screens } from '../ui/screens';
import { WorldLoader, type World } from '../world/loader';
import { nextEvent, scoreTour, settle, type Outcome } from './career';
import { Input } from './input';
import { Paddock } from './paddock';
import { ASSIST, defaultProfile, packSave, playerLivery, restoreSave, saveGhost, saveProfile, wipe, type Backup, type Profile } from './save';
import { Session } from './session';

export type State = 'BOOT' | 'FILM' | 'MENU' | 'LOADING' | 'RACE' | 'RESULT' | 'REPLAY' | 'PHOTO';
export type FilmId = 'opening' | 'ending';
const FILM = { opening: () => import('../film/script').then((m) => m.OPENING), ending: () => import('../film/ending').then((m) => m.ENDING) };
const tick = () => new Promise<void>((r) => setTimeout(r, 0));
/** Evening light without floodlights, so the first daytime race reuses every shader. */
const menuLook = (t: TrackId): Look => ({ ...lookFor(t, 'DUSK'), lamps: 0, envI: 0.95, exposure: 1.18 });

export class App {
  readonly input = new Input();
  readonly audio = new GameAudio();
  readonly stage: Stage;
  readonly hud: Hud;
  readonly ui: Screens;
  state: State = 'BOOT';
  session: Session | null = null;
  paddock: Paddock | null = null;
  film: FilmPlayer | null = null;
  outcome: Outcome | null = null;
  tourResult: ReturnType<typeof scoreTour> | null = null;
  inTour = false;
  private world: World | null = null;
  private ground: Promise<void> = Promise.resolve();
  private weather: string = '';
  private last = 0;
  private readonly riders = new Map<string, BikeView>();
  private seed = (Math.random() * 1e9) | 0;
  private stamp = 0;
  private gpu = '';

  constructor(canvas: HTMLCanvasElement, private readonly root: HTMLElement, public profile: Profile, private readonly loader: WorldLoader) {
    const first = nextEvent(this.profile).track, film = this.owed;
    if (film) void FILM[film]().then(({ acts: [a] }) => this.loader.ground(a.track, sunOf(a.look)));
    else void this.loader.ground(first, sunOf(menuLook(first)));
    this.stage = new Stage(canvas, (gpu) => {
      this.gpu = gpu;
      return this.quality();
    });
    this.hud = new Hud(root, this.input);
    this.ui = new Screens(root, this);
    this.input.onAction = (a) => {
      if (this.state === 'FILM' && (a === 'pause' || a === 'preload')) this.film?.skip();
      if (this.state !== 'RACE' || !this.session) return;
      if (a === 'pause') this.pause();
      if (this.session.paused) return;
      if (a === 'reset') this.session.race.reset();
      if (a === 'camera') this.session.nextCamera();
    };
    this.input.onNav = (n) => {
      if (this.state !== 'FILM') return this.ui.nav(n);
      if (n === 'ok' || n === 'back') this.film?.skip();
      return true;
    };
    this.input.onDevice = () => {
      this.hud.device();
      this.ui.device();
    };
    for (const e of ['pointerdown', 'keydown'] as const) addEventListener(e, () => this.audio.unlock(), { capture: true });
    addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'RACE' && !this.session?.paused) this.pause();
      if (this.film) this.audio.hold(document.hidden);
    });
    addEventListener('beforeunload', () => this.save());
    this.apply();
  }

  /** Pick a preset from the graphics hardware unless the rider chose one. */
  private quality(): QualityId {
    const q = this.profile.settings.quality, name = this.gpu;
    if (q !== 'AUTO') return q;
    if (/SwiftShader|llvmpipe|Basic Render/i.test(name)) return 'LOW';
    if (/Mali|Adreno|PowerVR|Apple GPU/i.test(name) && matchMedia('(pointer: coarse)').matches) return 'LOW';
    if (/RTX|Radeon RX|Apple M\d|GTX 1[06]/i.test(name)) return 'HIGH';
    return 'MEDIUM';
  }

  apply() {
    const s = this.profile.settings;
    this.input.binds = s.binds;
    this.input.autoGas = s.autoGas;
    this.input.rumbleOn = s.rumble;
    this.audio.volumes(s.master, s.music, s.sfx);
    document.documentElement.style.setProperty('--text', String(s.textScale));
    document.documentElement.classList.toggle('calm', !s.motion);
    this.session?.applySettings();
    this.hud.units = s.units;
  }
  setQuality() {
    this.stage.pace.reset();
    this.stage.setQuality(this.quality());
    // ground, plants and crowd density are fixed when a scene is built
    if (this.state === 'MENU') void this.toMenu(true);
  }
  save() {
    this.saved = saveProfile(this.profile);
  }
  saved = true;

  // ------------------------------------------------------------------ boot
  async boot() {
    this.ui.loading('Riding Dirty', 'Fuelling up');
    this.frameLoop();
    await this.stage.init((f) => this.ui.progress(f * 0.4));
    const film = this.owed;
    if (film) await this.watch(film, true);
    else await this.toMenu(true, 0.4);
  }

  // ------------------------------------------------------------------ films
  /** Once for every rider, unless they asked for less movement. Films already seen are remembered with the riding tips. */
  private due(id: FilmId) {
    const p = this.profile;
    return !p.hintsSeen.includes(id) && p.settings.motion;
  }
  /** The film to start with: the opening, or the ending when the page was closed before it could play. `?menu` goes straight to the menu, for the tools. */
  private get owed(): FilmId | null {
    if (new URLSearchParams(location.search).has('menu')) return null;
    return this.due('opening') ? 'opening' : this.profile.toursWon > 0 && this.due('ending') ? 'ending' : null;
  }
  /** A film, then the menu. `boot` waits for a key first: browsers keep the sound off until there is one. */
  async watch(id: FilmId, boot = false) {
    const n = ++this.stamp, p = this.profile;
    this.endSession();
    this.paddock?.dispose();
    this.paddock = null;
    this.state = 'LOADING';
    if (!boot) this.ui.loading(id === 'opening' ? 'Opening' : 'Riding home', 'Best with the sound on');
    let screen: FilmUi | null = null, shown = false;
    try {
      const [{ FilmPlayer: Player }, script] = await Promise.all([import('../film/player'), FILM[id]()]);
      const film = (this.film = new Player(script, {
        stage: this.stage, audio: this.audio, profile: p, riders: this.riders,
        scene: async (track, look) => {
          await this.enter(track, look, 'FILM', boot && !screen ? 0.4 : 0, false, true);
          await this.warm();
          return this.world!;
        },
        ahead: (track, look) => void this.loader.ground(track, sunOf(look)),
      }, (screen = new FilmUi(this.root, () => film.skip()))));
      await film.load();
      this.audio.prepare();
      if (boot) await this.ui.pressStart();
      if (n !== this.stamp) return;
      if (!p.hintsSeen.includes(id)) p.hintsSeen.push(id);
      this.save();
      this.stage.pace.settle();
      this.state = 'FILM';
      const played = film.play();
      this.ui.close();
      await played;
      shown = true;
    } catch (e) {
      // the game matters more than its films
      console.warn(`The ${id} stopped:`, e);
    }
    this.film = null;
    await this.toMenu(!shown);
    this.audio.reprise();
    await screen?.handOver(document.querySelector('.home .wordmark'));
  }

  /** The first look an event is ridden in, and whether its floodlights are needed. */
  private setting(ev: EventDef) {
    const w = Array.isArray(ev.weather) ? ev.weather : [ev.weather];
    return { first: w[0], many: w.length > 1, lamps: w.some((x) => lookFor(ev.track, x).lamps > 0.3) };
  }

  /** Swap the scene. The ground arrives from the helpers while shaders compile; `warm` waits for both. */
  private async enter(track: TrackId, look: Look, name: WeatherId | 'MENU' | 'FILM', from: number, lamps = false, force = false) {
    const key = `${track}/${name}/${lamps}/${this.stage.qualityId}`;
    if (key === this.weather && !force) return;
    const sun = sunOf(look);
    const at = (f: number) => this.ui.progress(from + (1 - from) * f), id = WorldLoader.groundKey(track, sun);
    this.loader.onProgress = (k, f) => (k === track ? at(f * 0.35) : k === id ? at(0.4 + f * 0.45) : undefined);
    const land = this.loader.world(track), ground = this.loader.ground(track, sun), n = this.stamp, world = await land;
    await this.stage.prepare(world);
    // something else was opened in the meantime
    if (n !== this.stamp) return;
    this.world = world;
    const view = this.stage.enter(this.world, look, lamps || look.lamps > 0.3);
    this.weather = key;
    this.ground = ground.then((g) => view.ground.fill(g));
  }

  private async warm() {
    await Promise.all([this.stage.warm(), this.ground]);
    this.ui.progress(1);
    await tick();
  }

  /** While the rider is in the menu, get the next event's ground and signs ready, then the other tracks. */
  private async lookAhead(n: number) {
    const idle = () => new Promise<void>((r) => setTimeout(r, 400));
    const ev = nextEvent(this.profile), stale = () => n !== this.stamp;
    await idle();
    if (!stale()) await this.loader.ground(ev.track, sunOf(lookFor(ev.track, this.setting(ev).first)));
    await idle();
    if (stale()) return;
    await this.stage.prepare(await this.loader.world(ev.track));
    if (stale()) return;
    await this.stage.warmStandIns(true);
    for (const id of Object.keys(TRACKS) as TrackId[]) {
      await idle();
      if (stale()) return;
      await this.loader.world(id);
    }
  }

  /** Back to the start line with the menus up, on the front page unless told otherwise. */
  async toMenu(first = false, from = 0, open = () => this.ui.home()) {
    const n = ++this.stamp;
    this.endSession();
    this.paddock?.dispose();
    this.paddock = null;
    const ev = nextEvent(this.profile), track = this.world && !first ? this.world.id : ev.track;
    if (first || !this.world) {
      this.state = 'LOADING';
      this.ui.loading(from ? 'Riding Dirty' : TRACKS[track].name, from ? 'Fuelling up' : 'Setting up the paddock');
      await tick();
      await this.enter(track, menuLook(track), 'MENU', from, false, true);
    }
    if (n !== this.stamp) return;
    this.paddock = new Paddock(this.stage, this.world!, this.profile, this.riders);
    if (first) await Promise.all([this.warm(), this.stage.send(this.paddock.pictures)]);
    // a race was started while the menu was being set up
    if (n !== this.stamp || !this.paddock) return;
    this.paddock.frame(0, false);
    this.state = 'MENU';
    this.audio.intensity(1);
    this.stage.fx.marks.clear();
    open();
    this.audio.prepare();
    void this.lookAhead(n);
  }

  // ------------------------------------------------------------------ racing
  async start(ev: EventDef, tour = false) {
    const n = ++this.stamp, p = this.profile;
    this.inTour = tour;
    this.outcome = null;
    this.tourResult = null;
    if (!ev.custom) p.lastEvent = ev.id;
    this.save();
    this.endSession();
    this.paddock?.dispose();
    this.paddock = null;
    const { first, many, lamps } = this.setting(ev), quick = this.weather === `${ev.track}/${first}/${lamps}/${this.stage.qualityId}`;
    this.state = 'LOADING';
    if (!quick) {
      this.ui.loading(ev.name, ev.tip);
      await tick();
      await this.enter(ev.track, lookFor(ev.track, first), first, 0, lamps);
      if (n !== this.stamp) return;
    } else if (many) this.stage.setLook(lookFor(ev.track, first));
    this.begin(ev);
    await Promise.all([quick || this.warm(), this.stage.send(this.session!.pictures)]);
    if (n !== this.stamp) return;
    // the first frame uploads everything, so draw it before the loading screen goes
    this.session!.frame(0);
    this.ui.close();
    this.last = performance.now();
    this.state = 'RACE';
  }

  private begin(ev: EventDef) {
    const p = this.profile, s = p.settings, L = ev.lesson, mesa = ['HEAT', 'LCQ', 'MAIN'].includes(ev.format);
    this.stage.pace.settle();
    this.session = new Session(this.stage, this.world!, p, this.input, this.audio, this.hud, {
      event: ev, spec: buildSpec(p.bike, p.fitted[p.bike] ?? [], p.setup, ASSIST[s.assist], L?.manual ?? s.manual), level: s.level, name: p.name, number: p.number,
      gatePick: mesa && p.weekend.gate !== null ? p.weekend.gate : 6, seed: this.seed++, wetTires: (p.fitted[p.bike] ?? []).includes('MUD_TIRES'), feuds: p.feuds,
    }, this.riders);
    this.session.onOver = () => this.finish();
    this.input.settle();
  }

  restart() {
    const ev = this.session?.race.opt.event;
    if (ev) void this.start(ev, this.inTour);
  }

  pause() {
    const s = this.session;
    if (!s || this.state !== 'RACE' || s.race.state === 'OVER') return;
    s.paused = true;
    this.audio.riding(false);
    this.audio.intensity(1);
    this.hud.hide(true);
    this.ui.pause();
  }
  resume() {
    const s = this.session;
    if (!s) return;
    this.ui.close();
    this.input.settle();
    s.mode = 'LIVE';
    s.paused = false;
    this.state = 'RACE';
    this.hud.hide(false);
    this.audio.riding(true);
    this.last = performance.now();
  }

  private finish() {
    const s = this.session!, p = this.profile, ev = s.race.opt.event;
    const o = (this.outcome = settle(p, s.race));
    if (o.newBest) {
      const g = s.ghostData();
      if (g) saveGhost(ev.id, JSON.stringify(g));
    }
    if (this.inTour && p.tour) this.tourResult = scoreTour(p, o.rows);
    // the first title comes with a new number plate
    if (this.tourResult?.won && p.toursWon === 1) this.riders.get('PLAYER')?.setLivery(playerLivery(p));
    this.save();
    this.state = 'RESULT';
    this.hud.hide(true);
    this.audio.intensity(1);
    this.ui.results();
  }
  /** Next tour round. After the last one the paddock, by way of the ending the first time it brought the title. */
  nextRound() {
    const t = this.profile.tour, ev = t && t.at < t.rounds.length ? findEvent(t.rounds[t.at]) : undefined;
    if (ev) void this.start(ev, true);
    else {
      this.profile.tour = null;
      this.save();
      if (this.tourResult?.won && this.due('ending')) void this.watch('ending');
      else void this.toMenu();
    }
  }

  replay() {
    if (!this.session) return;
    this.session.startReplay();
    this.state = 'REPLAY';
    this.ui.replay();
  }
  endReplay() {
    const s = this.session;
    if (!s) return;
    s.mode = 'LIVE';
    s.rig.mode = this.profile.settings.camera;
    this.state = 'RESULT';
    this.audio.riding(true);
    this.ui.results();
  }
  private photoFrom: State = 'RACE';
  photo() {
    const s = this.session;
    if (!s) return;
    this.photoFrom = this.state === 'REPLAY' ? 'REPLAY' : 'RACE';
    s.startPhoto();
    this.state = 'PHOTO';
    this.hud.hide(true);
    this.ui.photo();
  }
  endPhoto() {
    const s = this.session;
    if (!s) return;
    if (this.photoFrom === 'REPLAY') {
      s.mode = 'REPLAY';
      this.state = 'REPLAY';
      this.ui.replay();
    } else {
      s.mode = 'LIVE';
      s.paused = true;
      this.state = 'RACE';
      this.ui.pause();
    }
  }
  /** Render once more and hand the pixels to a download. */
  snapshot(name = 'riding-dirty') {
    this.session?.frame(0);
    this.stage.canvas.toBlob((b) => b && this.download(b, `${name}.png`), 'image/png');
  }
  private download(b: Blob, name: string) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  /** Hands the rider a copy of everything this browser has stored. */
  exportSave() {
    const d = new Date(), two = (n: number) => String(n).padStart(2, '0');
    this.download(new Blob([packSave(this.profile, d)], { type: 'application/json' }), `riding-dirty-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.json`);
  }
  /** Replaces this rider with the one in a save file. False if the browser would not store it. */
  importSave(b: Backup): boolean {
    if (!restoreSave(b)) return false;
    this.adopt(b.profile);
    return true;
  }

  private endSession() {
    this.session?.dispose();
    this.session = null;
  }
  eraseAll() {
    wipe();
    this.adopt(defaultProfile());
  }
  private adopt(p: Profile) {
    const was = this.stage.qualityId;
    this.endSession();
    this.profile = p;
    this.inTour = false;
    this.apply();
    this.save();
    this.riders.get('PLAYER')?.dispose();
    this.riders.delete('PLAYER');
    if (this.quality() !== was) this.stage.setQuality(this.quality());
    // a different level of detail needs the scene built again
    void this.toMenu(this.stage.qualityId !== was);
  }

  // ------------------------------------------------------------------ loop
  private frameLoop() {
    const step = (now: number) => {
      requestAnimationFrame(step);
      const dt = Math.min(0.25, (now - this.last) / 1000);
      this.last = now;
      this.input.poll(dt);
      if (this.session && (this.state === 'RACE' || this.state === 'RESULT' || this.state === 'REPLAY' || this.state === 'PHOTO')) {
        this.session.frame(dt);
        if (this.state === 'RACE' && !this.session.paused) this.stage.pace.frame(dt);
        if (this.state === 'REPLAY') this.ui.replayTick();
      } else if (this.state === 'FILM') {
        this.film?.frame(dt);
        this.stage.pace.frame(dt);
      } else if (this.state === 'MENU' && this.paddock) this.paddock.frame(dt, this.profile.settings.motion);
      else if (this.state === 'LOADING') this.stage.pace.rest(dt);
    };
    requestAnimationFrame(step);
  }
}
