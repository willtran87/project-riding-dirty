import { GameAudio } from '../audio/audio';
import { buildSpec } from '../data/career';
import { findEvent, type EventDef } from '../data/events';
import { TRACKS, type TrackId } from '../data/tracks';
import type { BikeView } from '../render/bikeview';
import type { QualityId } from '../render/post';
import { lookFor, type WeatherId } from '../render/sky';
import { loadWorld, Stage, type World } from '../render/stage';
import { Hud } from '../ui/hud';
import { Screens } from '../ui/screens';
import { nextEvent, scoreTour, settle, type Outcome } from './career';
import { Input } from './input';
import { Paddock } from './paddock';
import { ASSIST, defaultProfile, loadProfile, saveGhost, saveProfile, wipe, type Profile } from './save';
import { Session } from './session';

export type State = 'BOOT' | 'MENU' | 'LOADING' | 'RACE' | 'RESULT' | 'REPLAY' | 'PHOTO';
const tick = () => new Promise<void>((r) => setTimeout(r, 0));

export class App {
  profile: Profile = loadProfile();
  readonly input = new Input();
  readonly audio = new GameAudio();
  readonly stage: Stage;
  readonly hud: Hud;
  readonly ui: Screens;
  state: State = 'BOOT';
  session: Session | null = null;
  paddock: Paddock | null = null;
  outcome: Outcome | null = null;
  tourResult: ReturnType<typeof scoreTour> | null = null;
  inTour = false;
  private world: World | null = null;
  private weather: string = '';
  private last = 0;
  private readonly riders = new Map<string, BikeView>();
  private seed = (Math.random() * 1e9) | 0;
  private stamp = 0;

  constructor(canvas: HTMLCanvasElement, root: HTMLElement) {
    this.stage = new Stage(canvas, this.quality());
    this.hud = new Hud(root, this.input);
    this.ui = new Screens(root, this);
    this.input.onAction = (a) => {
      if (this.state !== 'RACE' || !this.session) return;
      if (a === 'pause') this.pause();
      if (this.session.paused) return;
      if (a === 'reset') this.session.race.reset();
      if (a === 'camera') this.session.nextCamera();
    };
    this.input.onNav = (n) => this.ui.nav(n);
    this.input.onDevice = () => {
      this.hud.device();
      this.ui.device();
    };
    for (const e of ['pointerdown', 'keydown'] as const) addEventListener(e, () => this.audio.unlock(), { capture: true });
    addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'RACE' && !this.session?.paused) this.pause();
    });
    addEventListener('beforeunload', () => this.save());
    this.apply();
  }

  /** Pick a preset from the graphics hardware unless the rider chose one. */
  private quality(): QualityId {
    const q = this.profile.settings.quality;
    if (q !== 'AUTO') return q;
    const g = document.createElement('canvas').getContext('webgl2'), ext = g?.getExtension('WEBGL_debug_renderer_info');
    const name = String((ext && g?.getParameter(ext.UNMASKED_RENDERER_WEBGL)) || g?.getParameter(g.RENDERER) || '');
    g?.getExtension('WEBGL_lose_context')?.loseContext();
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
    this.stage.res = 1;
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
    await this.toMenu(true, 0.4);
  }

  private async enter(track: TrackId, weather: WeatherId | 'MENU', from: number, lamps = false, force = false) {
    const key = `${track}/${weather}/${lamps}/${this.stage.qualityId}`;
    if (key === this.weather && !force) return;
    let t = performance.now();
    const run = async <T,>(g: Generator<number, T>, a: number, b: number): Promise<T> => {
      for (;;) {
        const r = g.next();
        if (r.done) return r.value;
        this.ui.progress(a + (b - a) * r.value);
        if (performance.now() - t > 14) {
          await tick();
          t = performance.now();
        }
      }
    };
    this.world = await run(loadWorld(track), from, from + (1 - from) * 0.45);
    // evening light without floodlights, so the first daytime race reuses every shader
    const look = weather === 'MENU' ? { ...lookFor(track, 'DUSK'), lamps: 0, envI: 0.95, exposure: 1.18 } : lookFor(track, weather);
    await run(this.stage.enter(this.world, look, lamps || look.lamps > 0.3), from + (1 - from) * 0.45, from + (1 - from) * 0.8);
    this.weather = key;
  }

  private async warm() {
    await this.stage.warm();
    this.ui.progress(1);
    await tick();
  }

  /** Back to the start line with the menus up. */
  async toMenu(first = false, from = 0) {
    const n = ++this.stamp;
    this.endSession();
    this.paddock?.dispose();
    this.paddock = null;
    const ev = nextEvent(this.profile), track = this.world && !first ? this.world.id : ev.track;
    if (first || !this.world) {
      this.state = 'LOADING';
      this.ui.loading(from ? 'Riding Dirty' : TRACKS[track].name, from ? 'Fuelling up' : 'Setting up the paddock');
      await tick();
      await this.enter(track, 'MENU', from, false, true);
    }
    if (n !== this.stamp) return;
    this.paddock = new Paddock(this.stage, this.world!, this.profile, this.riders);
    if (first) await this.warm();
    this.paddock.frame(0, false);
    this.state = 'MENU';
    this.audio.intensity(1);
    this.stage.fx.marks.clear();
    this.ui.home();
  }

  // ------------------------------------------------------------------ racing
  async start(ev: EventDef, tour = false) {
    const n = ++this.stamp, p = this.profile;
    this.inTour = tour;
    this.outcome = null;
    this.tourResult = null;
    p.lastEvent = ev.id;
    this.save();
    this.endSession();
    this.paddock?.dispose();
    this.paddock = null;
    const w = Array.isArray(ev.weather) ? ev.weather : [ev.weather], lamps = w.some((x) => lookFor(ev.track, x).lamps > 0.3);
    const quick = this.weather === `${ev.track}/${w[0]}/${lamps}/${this.stage.qualityId}`;
    this.state = 'LOADING';
    if (!quick) {
      this.ui.loading(ev.name, ev.tip);
      await tick();
      await this.enter(ev.track, w[0], 0, lamps);
      if (n !== this.stamp) return;
    } else if (w.length > 1) this.stage.setLook(lookFor(ev.track, w[0]));
    this.begin(ev);
    if (!quick) await this.warm();
    if (n !== this.stamp) return;
    this.ui.close();
    this.last = performance.now();
    this.state = 'RACE';
  }

  private begin(ev: EventDef) {
    const p = this.profile, s = p.settings, L = ev.lesson, mesa = ['HEAT', 'LCQ', 'MAIN'].includes(ev.format);
    this.stage.res = Math.min(1, this.stage.res + 0.12);
    this.session = new Session(this.stage, this.world!, p, this.input, this.audio, this.hud, {
      event: ev, spec: buildSpec(p.bike, p.fitted[p.bike] ?? [], p.setup, ASSIST[s.assist], L?.manual ?? s.manual), level: s.level, name: p.name, number: p.number,
      gatePick: mesa && p.weekend.gate !== null ? p.weekend.gate : 6, seed: this.seed++, wetTires: (p.fitted[p.bike] ?? []).includes('MUD_TIRES'),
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
    this.save();
    this.state = 'RESULT';
    this.hud.hide(true);
    this.audio.intensity(1);
    this.ui.results();
  }
  /** Next tour round, or the paddock when there is none. */
  nextRound() {
    const t = this.profile.tour, ev = t && t.at < t.rounds.length ? findEvent(t.rounds[t.at]) : undefined;
    if (ev) void this.start(ev, true);
    else {
      this.profile.tour = null;
      this.save();
      void this.toMenu();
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
    this.stage.canvas.toBlob((b) => {
      if (!b) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = `${name}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, 'image/png');
  }

  private endSession() {
    this.session?.dispose();
    this.session = null;
  }
  eraseAll() {
    wipe();
    this.profile = defaultProfile();
    this.apply();
    this.save();
    this.riders.get('PLAYER')?.dispose();
    this.riders.delete('PLAYER');
    void this.toMenu();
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
        if (this.state === 'RACE' && !this.session.paused) this.stage.adapt(dt);
        if (this.state === 'REPLAY') this.ui.replayTick();
      } else if (this.state === 'MENU' && this.paddock) this.paddock.frame(dt, this.profile.settings.motion);
    };
    requestAnimationFrame(step);
  }
}
