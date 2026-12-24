import { Vector3 } from 'three';
import { TRACKS } from '../data/tracks';
import { clamp, formatTime, ordinal, sat } from '../core/math';
import type { Input } from '../game/input';
import type { Session } from '../game/session';
import type { Settings } from '../game/save';
import { FLOW_COST } from '../sim/bike';
import { POSE as P, type Pose } from '../sim/pose';
import { LAUNCH_BAND, type Entrant, type RaceEvent, type Tone } from '../sim/race';
import { fitMap, h, mapPath, ridersOff, weatherName, type MapFit } from './dom';
import { TouchPad } from './touch';

const FLOW_NAME = { SURGE: 'Surge', RAIL: 'Rail', COMPOSE: 'Compose' };
const last = (name: string) => name.split(' ')[1] ?? name;
interface Msg {
  text: string;
  sub?: string;
  tone: Tone;
  hold: number;
  prio: number;
}

const V = new Vector3();
/** A place on the screen, how far off its rider is, and how much its label is lifted to clear others. */
type Spot = { x: number; y: number; far: number; up: number };

/** In-race display. Text nodes are only touched when their value changes. */
export class Hud {
  readonly root = h('div.hud', { 'aria-hidden': 'true' });
  private readonly live = h('div.sr', { 'aria-live': 'polite' });
  private readonly place = h('b');
  private readonly of = h('span');
  private readonly plate = h('div.h-place', this.place, this.of);
  private readonly ahead = h('div.h-gap');
  private readonly behind = h('div.h-gap');
  private readonly time = h('div.h-clock');
  private readonly lap = h('div.h-lap');
  private readonly delta = h('div.h-delta');
  private readonly goalIcon = h('i.medal');
  private readonly goalText = h('span');
  /** The medal to go for, or a warning that you are about to be knocked out. */
  private readonly goal = h('div.h-goal', this.goalIcon, this.goalText);
  private won = 0;
  private readonly speed = h('b');
  private readonly unit = h('span');
  private readonly gear = h('i');
  private readonly rpm = h('div.h-rpm', h('div'));
  private readonly flowBar = h('div.h-flowbar', h('div'), h('u'));
  private readonly flowName = h('span');
  private readonly flowKey = h('kbd');
  private readonly flowBox = h('div.h-flow', h('div.h-flowhead', this.flowName, this.flowKey), this.flowBar);
  private readonly boardMain = h('b');
  private readonly boardSub = h('span');
  private readonly board = h('div.board', this.boardMain, this.boardSub);
  private readonly trickName = h('span');
  private readonly trickPts = h('b');
  private readonly trickChain = h('i');
  private readonly trick = h('div.h-trick', this.trickPts, this.trickName, this.trickChain);
  private readonly launchFill = h('div.lf');
  private readonly launchText = h('span');
  private readonly launch = h('div.h-launch', h('div.lb', this.launchFill, h('div.lz', { style: `left:${(LAUNCH_BAND[0] / 1.12) * 100}%;width:${((LAUNCH_BAND[1] - LAUNCH_BAND[0]) / 1.12) * 100}%` })), this.launchText);
  private readonly balance = h('div.h-balance', h('span', 'Balance'), h('div', h('i')));
  private readonly task = h('div.h-task');
  private readonly arrow = h('div.h-arrow', h('div'), h('span'));
  private readonly hint = h('div.h-hint');
  private readonly title = h('div.h-title', h('b'), h('span'));
  /** Key to press, over the rider you can reach. */
  private readonly kickTag = h('kbd.h-tag');
  /** Names over riders who are after you. */
  private readonly madTags = [0, 1, 2].map(() => h('div.h-tag.mad'));
  private readonly lifts = new Map<HTMLElement, number>();
  private em = 16;
  private readonly map = document.createElement('canvas');
  private readonly touch: TouchPad;
  private readonly cache = new Map<Element, string>();
  private msg: (Msg & { t: number }) | null = null;
  private queue: Msg[] = [];
  private trickT = 0;
  private gapT = 0;
  private fit: MapFit | null = null;
  private path: Path2D | null = null;
  private hintT = 0;
  private hints: { id: string; when: (s: Session) => boolean; text: () => (string | Node)[] }[] = [];
  private curHint = '';
  private taskKey = '';
  units: Settings['units'] = 'KMH';

  constructor(parent: HTMLElement, private readonly input: Input) {
    this.touch = new TouchPad(input);
    this.map.className = 'h-map';
    this.map.width = this.map.height = 320;
    this.root.append(...this.madTags, this.kickTag, this.title,
      h('div.h-tl', this.plate, h('div.h-gaps', this.ahead, this.behind)), h('div.h-tr', this.time, this.lap, this.goal, this.delta), this.map,
      h('div.h-br', h('div.h-speed', this.gear, this.speed, this.unit), this.rpm, this.flowBox), this.board, this.trick, this.launch, this.balance, this.task, this.arrow, this.hint, this.touch.root,
    );
    parent.append(this.root, this.live);
    this.root.hidden = true;
  }

  private set(el: Element, v: string) {
    if (this.cache.get(el) === v) return;
    this.cache.set(el, v);
    el.textContent = v;
  }
  private on(el: HTMLElement, c: string, v: boolean) {
    if (el.classList.contains(c) !== v) el.classList.toggle(c, v);
  }

  start(s: Session) {
    this.root.hidden = false;
    this.root.classList.remove('off');
    this.cache.clear();
    this.msg = null;
    this.queue = [];
    this.trickT = 0;
    this.board.className = 'board';
    this.on(this.trick, 'in', false);
    this.on(this.balance, 'in', false);
    const st = s.profile.settings, ev = s.race.opt.event;
    this.units = st.units;
    this.root.classList.toggle('calm', !st.motion);
    this.plate.hidden = s.race.solo;
    this.ahead.parentElement!.hidden = s.race.solo;
    this.lap.hidden = s.race.totalLaps < 2 && ev.medalBy !== 'score' && ev.format !== 'SALVAGE' && ev.format !== 'TAKEDOWN';
    this.gear.hidden = !s.race.opt.spec.manual;
    this.set(this.unit, st.units === 'KMH' ? 'km/h' : 'mph');
    this.arrow.hidden = ev.format !== 'SALVAGE';
    this.launch.hidden = s.race.state !== 'GATE';
    this.set(this.title.firstChild as Element, ev.name);
    const wx = s.race.weathers, where = TRACKS[ev.track].name + (ev.reverse ? ' backwards' : '');
    const about = [where === ev.name ? '' : where, s.race.totalLaps > 1 ? `${s.race.totalLaps} laps` : ev.duration ? `${ev.duration} seconds` : '', s.race.solo ? '' : `${s.race.entrants.length} riders`, wx.length > 1 ? 'changing weather' : weatherName(wx[0], ev.track).toLowerCase()].filter(Boolean).join(', ');
    this.won = 0;
    this.set(this.title.lastChild as Element, about[0].toUpperCase() + about.slice(1));
    this.on(this.root, 'pre', s.race.state === 'GATE');
    this.taskKey = '';
    this.buildTask(s);
    this.setupMap(s);
    this.device();
    this.setupHints(s);
  }
  stop() {
    this.root.hidden = true;
  }
  hide(v: boolean) {
    this.root.classList.toggle('off', v);
  }
  device() {
    this.touch.show(this.input.device === 'touch');
    this.set(this.flowKey, this.input.label('flow'));
    this.flowKey.hidden = !this.input.label('flow');
    this.curHint = '';
  }

  private setupMap(s: Session) {
    const c = s.world.course, L = s.race.opt.event.lesson;
    this.fit = fitMap(c, 320, 320, 26);
    this.path = new Path2D(mapPath(c, this.fit));
    void L;
  }

  private setupHints(s: Session) {
    const k = (a: Parameters<Input['label']>[0]) => h('kbd', this.input.label(a) || a), p = s.profile, touch = () => this.input.device === 'touch', b = () => s.race.player.bike, ev = s.race.opt.event;
    const two = (a: Parameters<Input['label']>[0], c: Parameters<Input['label']>[0]) => (this.input.label(a) === this.input.label(c) ? [k(a)] : [k(a), ' ', k(c)]);
    const all: typeof this.hints = [
      { id: 'gate', when: () => s.race.state === 'GATE', text: () => (touch() ? ['Hold the throttle. Keep the bar in the green when the gate drops.'] : ['Hold ', k('gas'), ' and keep the bar in the green when the gate drops']) },
      { id: 'steer', when: () => s.race.time > 1.5 && s.race.time < 9, text: () => (touch() ? ['Steer with your left thumb. Ease off before a corner.'] : ['Steer with ', ...two('left', 'right'), '. Brake with ', k('brake'), ' before the corner']) },
      { id: 'kick', when: () => s.race.time > 5 && !!s.race.target, text: () => (touch() ? ['Tap Kick to boot the rider beside you. Catch them off balance and they go down.'] : ['Press ', k('kick'), ' to kick the rider beside you. Catch them off balance and they go down']) },
      { id: 'preload', when: () => s.race.time > 9 && b().grounded && b().speed > 9, text: () => (touch() ? ['Hold Jump up a face and let go at the lip'] : ['Hold ', k('preload'), ' up the face of a jump and let go at the lip']) },
      { id: 'air', when: () => !b().grounded && b().air > 0.3, text: () => (touch() ? ['Pull back or push forward to match the landing slope'] : ['Lean with ', ...two('forward', 'back'), ' so the wheels match the landing']) },
      { id: 'flow', when: () => b().flow > 45 && b().grounded, text: () => (touch() ? ['Flow is ready. Tap Flow to surge.'] : ['Flow is ready. Press ', k('flow'), ' to surge, rail a corner or settle a jump']) },
      { id: 'trick', when: () => ev.format === 'FREESTYLE' && s.race.time > 2, text: () => (touch() ? ['Tap Trick in the air. Pull back for a backflip.'] : ['In the air hold ', k('nohander'), ' ', k('cancan'), ' ', k('seatgrab'), ' ', k('superman'), ' for tricks, or lean back for a flip']) },
    ];
    this.hints = p.settings.hints ? all.filter((x) => !p.hintsSeen.includes(x.id)) : [];
    this.hintT = 0;
    this.curHint = '';
    this.on(this.hint, 'in', false);
  }

  private buildTask(s: Session) {
    const L = s.race.opt.event.lesson;
    this.task.hidden = !L;
    if (!L) return;
    this.task.replaceChildren(h('b', L.brief), h('ul', ...L.steps.map((x) => h('li', this.keyed(x)))));
  }
  /** Lesson text names default keys; show the rider's own bindings. */
  private keyed(t: string) {
    const dev = this.input.device;
    t = t.replace('{kick}', dev === 'touch' ? 'Tap Kick' : `Press ${this.input.label('kick') || 'your kick key'}`);
    return dev === 'keys' ? t.replace('E shifts up, Q shifts down', `${this.input.label('up')} shifts up, ${this.input.label('down')} shifts down`) : t.replace('E shifts up, Q shifts down', dev === 'pad' ? 'RB shifts up, LB shifts down' : 'Use the + and − buttons to shift');
  }

  // ---------------------------------------------------------------- messages
  say(m: Msg) {
    if (this.msg && this.msg.prio > m.prio && this.msg.t < this.msg.hold) {
      if (this.queue.length < 2) this.queue.push(m);
      return;
    }
    this.msg = { ...m, t: 0 };
    this.set(this.boardMain, m.text);
    this.set(this.boardSub, m.sub ?? '');
    this.board.className = `board ${m.tone}`;
    void this.board.offsetWidth;
    this.board.classList.add('in');
    this.live.textContent = m.text + (m.sub ? `. ${m.sub}` : '');
  }

  event(e: RaceEvent, s: Session) {
    switch (e.type) {
      case 'msg': this.say(e); break;
      case 'style': {
        this.trickT = 1.7;
        this.set(this.trickName, e.scored.name);
        this.set(this.trickPts, e.scored.points ? `+${e.scored.points.toLocaleString('en')}` : '');
        this.set(this.trickChain, e.scored.chain > 1 ? `×${(1 + (e.scored.chain - 1) * 0.2).toFixed(1)}` : '');
        this.trick.className = `h-trick ${e.grade}`;
        void this.trick.offsetWidth;
        this.trick.classList.add('in');
        break;
      }
      case 'lap': {
        const t = formatTime(e.time);
        if (s.race.opt.event.medalBy === 'lap' || e.best) this.say({ text: t, sub: e.best && e.lap > 2 ? 'Best lap' : `Lap ${e.lap - 1}`, tone: 'good', hold: 1.7, prio: 2 });
        break;
      }
      case 'kick': {
        const me = s.race.player;
        if (e.by !== me && e.to !== me) break;
        if (e.down) {
          // the big banner says it: drop any note about the kick before
          this.trickT = 0;
          this.trick.classList.remove('in');
          break;
        }
        this.note(e.by === me ? `${last(e.to.name)} is ${e.to.bike.shaken > 0.66 ? 'barely hanging on' : e.to.bike.shaken > 0.33 ? 'shaken' : 'rocked'}` : `${last(e.by.name)} kicked you`, e.by === me ? 'clean' : 'rough');
        break;
      }
      case 'pass': this.on(this.plate, 'up', false); this.on(this.plate, 'down', false); void this.plate.offsetWidth; this.plate.classList.add(e.up ? 'up' : 'down'); break;
      case 'finish': {
        const ev = s.race.opt.event;
        const t = ev.medalBy === 'place' ? (e.place === 1 ? 'You won' : ordinal(e.place)) : ev.medalBy === 'score' ? s.race.style.score.toLocaleString('en') : ev.format === 'LESSON' ? 'Lesson done' : formatTime(s.race.result());
        this.say({ text: t, sub: ev.format === 'TAKEDOWN' ? ridersOff(s.race.player.downs) : ev.medalBy === 'place' ? formatTime(s.race.player.finish) : undefined, tone: 'flag', hold: 4, prio: 9 });
        break;
      }
    }
  }
  flow(mode: keyof typeof FLOW_NAME) {
    void mode;
    this.on(this.flowBox, 'fire', false);
    void this.flowBox.offsetWidth;
    this.flowBox.classList.add('fire');
  }
  flowDenied() {
    this.on(this.flowBox, 'no', false);
    void this.flowBox.offsetWidth;
    this.flowBox.classList.add('no');
  }
  tech(kind: string) {
    this.note({ pump: 'Pump', clutch: 'Clutch pop', dab: 'Foot dab' }[kind] ?? kind, 'clean');
  }
  private note(text: string, tone: 'clean' | 'rough') {
    this.trickT = 1;
    this.set(this.trickName, text);
    this.set(this.trickPts, '');
    this.set(this.trickChain, '');
    this.trick.className = `h-trick ${tone}`;
    void this.trick.offsetWidth;
    this.trick.classList.add('in');
  }

  // ---------------------------------------------------------------- per frame
  update(s: Session, dt: number) {
    const r = s.race, me = r.player, b = me.bike, ev = r.opt.event;
    this.on(this.root, 'pre', r.state === 'GATE');
    this.tags(s);
    if (!r.solo) {
      this.set(this.place, String(me.place));
      this.set(this.of, `of ${ev.format === 'ELIMINATION' && !me.out ? r.left : r.entrants.length}`);
      this.on(this.plate, 'doomed', r.doomed);
      this.on(this.plate, 'lead', me.place === 1);
      this.gapT -= dt;
      if (this.gapT <= 0) {
        this.gapT = 0.25;
        const g = r.gaps();
        for (const [el, x, sign] of [[this.ahead, g.ahead, '−'], [this.behind, g.behind, '+']] as const) {
          const val = !x ? '' : ev.format === 'TAKEDOWN' ? String(x.downs) : `${sign}${x.gap.toFixed(1)}`, key = x ? `${x.number}|${x.name}|${val}|${x.mad}` : '';
          if (this.cache.get(el) === key) continue;
          this.cache.set(el, key);
          this.on(el, 'mad', !!x?.mad);
          el.replaceChildren(...(x ? [h('i', { style: `--c:${x.color}` }, x.number), h('span', x.name.split(' ')[1]), h('b', val)] : []));
        }
      }
    }
    const timed = ev.duration !== undefined && r.state !== 'GATE', down = timed ? Math.max(0, ev.duration! - r.time) : r.state === 'GATE' ? 0 : me.finish ?? r.time;
    this.set(this.time, formatTime(down, 1));
    this.on(this.time, 'hot', timed && down < 10);
    if (ev.format === 'FREESTYLE') this.set(this.lap, `${r.style.score.toLocaleString('en')} points`);
    else if (ev.format === 'TAKEDOWN') this.set(this.lap, ridersOff(me.downs));
    else if (ev.format === 'SALVAGE') this.set(this.lap, `${r.crates.filter((c) => c.got).length} of ${r.crates.length} crates`);
    else if (r.totalLaps > 1) this.set(this.lap, `Lap ${me.lap} of ${r.totalLaps}`);
    const goal = r.goal();
    this.on(this.root, 'aim', !!goal || r.doomed);
    this.on(this.goal, 'bad', r.doomed);
    if (goal) {
      this.set(this.goalText, `${['Bronze', 'Silver', 'Gold'][goal.medal - 1]} ${ev.medalBy === 'score' ? `at ${goal.at.toLocaleString('en')}` : `under ${formatTime(goal.at, 1)}`}`);
      for (const m of [1, 2, 3]) this.on(this.goalIcon, `m${m}`, m === goal.medal);
    } else if (r.doomed) this.set(this.goalText, 'Last at the line is out');
    if (ev.medalBy === 'score') {
      // points only go up, so a medal passed is a medal won
      const won = ev.medals.filter((m) => r.style.score >= m).length;
      if (won > this.won) this.say({ text: ['Bronze', 'Silver', 'Gold'][won - 1], sub: goal ? `Next: ${goal.at.toLocaleString('en')}` : 'Top medal won', tone: 'good', hold: 1.8, prio: 3 });
      this.won = won;
    }
    const d = s.ghostDelta;
    this.set(this.delta, d === null || me.finish !== null ? (me.best && ev.medalBy === 'lap' ? `Best ${formatTime(me.best)}` : '') : `${d < 0 ? '−' : '+'}${Math.abs(d).toFixed(2)}`);
    this.on(this.delta, 'fast', d !== null && d < 0);
    this.on(this.delta, 'slow', d !== null && d >= 0);

    const v = Math.abs(b.speed) * (this.units === 'KMH' ? 3.6 : 2.237);
    this.set(this.speed, String(Math.round(v)));
    this.set(this.gear, String(b.gear));
    const rpm = r.state === 'GATE' ? 0.1 + r.revs * 0.8 : b.rpm;
    (this.rpm.firstChild as HTMLElement).style.transform = `scaleX(${sat(rpm).toFixed(3)})`;
    this.on(this.rpm, 'red', rpm > 0.94);
    this.on(this.rpm, 'amber', rpm > 0.72 && rpm <= 0.94);
    const mode = b.flowMode(), cost = FLOW_COST[mode], bar = this.flowBar;
    (bar.firstChild as HTMLElement).style.transform = `scaleX(${(b.flow / 100).toFixed(3)})`;
    (bar.lastChild as HTMLElement).style.left = `${cost}%`;
    this.set(this.flowName, b.flow >= cost ? FLOW_NAME[mode] : 'Flow');
    this.on(this.flowBox, 'ready', b.flow >= cost);

    // only there while someone is trying to put you on the floor
    const steady = 1 - b.shaken;
    this.on(this.balance, 'in', b.shaken > 0.01 && me.finish === null);
    if (b.shaken > 0.01) (this.balance.lastChild!.firstChild as HTMLElement).style.transform = `scaleX(${steady.toFixed(3)})`;
    this.on(this.balance, 'low', steady < 0.4);

    // gate
    if (r.state === 'GATE') {
      this.launch.hidden = false;
      this.launchFill.style.transform = `scaleX(${(r.revs / 1.12).toFixed(3)})`;
      const ok = r.revs >= LAUNCH_BAND[0] && r.revs <= LAUNCH_BAND[1];
      this.on(this.launch, 'ok', ok);
      this.set(this.launchText, r.revs < 0.05 ? 'Hold throttle' : r.revs > LAUNCH_BAND[1] ? 'Ease off' : ok ? 'Hold it there' : 'More revs');
    } else if (!this.launch.hidden && r.time > 0.35) this.launch.hidden = true;

    // pit board
    if (this.msg) {
      this.msg.t += dt;
      if (this.msg.t > this.msg.hold) {
        this.msg = null;
        this.board.classList.remove('in');
        const n = this.queue.shift();
        if (n) this.say(n);
      }
    }
    if (this.trickT > 0 && (this.trickT -= dt) <= 0) this.trick.classList.remove('in');

    // objective counter
    const L = ev.lesson;
    if (L && L.count > 1) {
      const key = `${r.counter}`;
      if (key !== this.taskKey) {
        this.taskKey = key;
        let c = this.task.querySelector('.count');
        if (!c) this.task.append((c = h('div.count')));
        c.replaceChildren(...Array.from({ length: L.count }, (_, i) => h(i < r.counter ? 'i.on' : 'i')));
      }
    }
    if (!this.arrow.hidden) {
      const k = r.nearestCrate();
      this.on(this.arrow, 'in', !!k);
      if (k) {
        const a = Math.atan2(-(k.to.x - b.x), -(k.to.z - b.z)), cam = s.stage.camera.matrixWorld.elements, yaw = Math.atan2(cam[8], cam[10]);
        (this.arrow.firstChild as HTMLElement).style.transform = `rotate(${(((yaw - a) * 180) / Math.PI).toFixed(1)}deg)`;
        this.set(this.arrow.lastChild as Element, `${Math.round(k.d)} m`);
      }
    }
    this.tickHints(s, dt);
    this.drawMap(s);
    this.touch.update(b.grounded, r.state === 'GATE', r.opt.spec.manual, r.solo, !!r.target);
  }

  /** Labels that ride along with other riders. */
  private tags(s: Session) {
    const r = s.race, on = r.state === 'RUN' && r.player.finish === null && !r.solo, mad: Entrant[] = [];
    if (on) for (const e of r.entrants) if (e !== r.player && !e.out && !e.bike.crashed && r.angry(e)) mad.push(e);
    const near = mad.flatMap((e) => { const at = this.spot(s, s.shown[r.entrants.indexOf(e)], 1.5); return at && at.far < 55 ? [{ e, at }] : []; }).sort((a, b) => a.at.far - b.at.far).slice(0, 3);
    const to = on && this.input.device !== 'touch' && r.player.bike.canKick ? r.target : null, kick = to && (near.find((x) => x.e === to)?.at ?? this.spot(s, s.shown[r.entrants.indexOf(to)], 1.5));
    if (near.length || kick) this.em = parseFloat(getComputedStyle(this.root).fontSize);
    this.madTags.forEach((el, i) => {
      if (near[i]) this.set(el, last(near[i].e.name));
      this.pin(el, near[i]?.at ?? null, near.slice(0, i).map((x) => x.at), 6);
    });
    if (kick) this.set(this.kickTag, this.input.label('kick'));
    this.pin(this.kickTag, kick, near.map((x) => x.at), 4);
  }
  /** Where a point above a rider falls on the screen, or null if it is out of view. */
  private spot(s: Session, p: Pose, up: number): Spot | null {
    const cam = s.stage.camera, far = V.set(p[P.X], p[P.Y] + up, p[P.Z]).distanceTo(cam.position);
    V.project(cam);
    return far < 2.2 || V.z > 1 || Math.abs(V.x) > 0.96 || Math.abs(V.y) > 0.9 ? null : { x: (V.x * 0.5 + 0.5) * innerWidth, y: (0.5 - V.y * 0.5) * innerHeight, far, up: 0 };
  }
  /** Puts a label at a point, lifted clear of the labels already placed. `wide` is how many ems apart two can sit side by side. */
  private pin(el: HTMLElement, at: Spot | null, placed: Spot[], wide: number) {
    this.on(el, 'in', !!at);
    if (!at) return void this.lifts.delete(el);
    let up = 0;
    for (let i = 0; i < placed.length; i++)
      for (const q of placed) if (Math.abs(q.x - at.x) < wide * this.em && Math.abs(q.y - q.up - at.y + up) < 1.9 * this.em) up = at.y - q.y + q.up + 1.9 * this.em;
    // the key goes over its rider's own name, whose place must stay as it is
    if (el !== this.kickTag) at.up = up;
    const was = this.lifts.get(el) ?? up, now = was + (up - was) * 0.25;
    this.lifts.set(el, now);
    el.style.transform = `translate(${at.x.toFixed(1)}px, ${(at.y - now).toFixed(1)}px) translate(-50%, -100%)`;
  }

  private tickHints(s: Session, dt: number) {
    if (!this.hints.length || s.race.player.finish !== null) {
      if (this.curHint) {
        this.curHint = '';
        this.on(this.hint, 'in', false);
      }
      return;
    }
    const cur = this.hints.find((x) => x.id === this.curHint);
    if (cur) {
      this.hintT += dt;
      if (this.hintT > 5.5 || (this.hintT > 2.6 && !cur.when(s))) {
        s.profile.hintsSeen.push(cur.id);
        this.hints = this.hints.filter((x) => x !== cur);
        this.curHint = '';
        this.on(this.hint, 'in', false);
        this.hintT = -1.2;
      }
      return;
    }
    if ((this.hintT = Math.min(0, this.hintT + dt)) < 0) return;
    const n = this.hints.find((x) => x.when(s));
    if (!n) return;
    this.curHint = n.id;
    this.hintT = 0;
    this.hint.replaceChildren(...n.text());
    this.on(this.hint, 'in', true);
  }

  private mapT = 0;
  private drawMap(s: Session) {
    if (++this.mapT % 3 || !this.fit || !this.path) return;
    const g = this.map.getContext('2d')!, f = this.fit;
    g.clearRect(0, 0, 320, 320);
    g.lineJoin = g.lineCap = 'round';
    g.strokeStyle = 'rgba(16,22,30,.72)';
    g.lineWidth = 15;
    g.stroke(this.path);
    g.strokeStyle = '#f6f4ec';
    g.lineWidth = 6;
    g.stroke(this.path);
    const c = s.world.course, st = c.pointAt(s.race.opt.event.reverse ? c.startS : c.finishS, 0, { x: 0, z: 0 });
    g.fillStyle = '#e4322b';
    g.fillRect(st.x * f.k + f.x - 7, st.z * f.k + f.y - 7, 14, 14);
    const dot = (x: number, z: number, col: string, r: number, mad = false) => {
      g.beginPath();
      g.arc(clamp(x * f.k + f.x, 10, 310), clamp(z * f.k + f.y, 10, 310), r, 0, 6.3);
      g.fillStyle = col;
      g.fill();
      g.lineWidth = mad ? 6 : 3;
      g.strokeStyle = mad ? '#ff3b30' : '#10161e';
      g.stroke();
    };
    for (const k of s.race.crates) if (!k.got) dot(k.x, k.z, '#ffc61a', 9);
    for (let i = s.race.entrants.length - 1; i >= 0; i--) {
      const e = s.race.entrants[i];
      if (!e.out) dot(e.bike.x, e.bike.z, i ? (e.rider?.livery.paint ?? '#fff') : '#ffffff', i ? 8 : 13, i > 0 && s.race.angry(e));
    }
    const me = s.race.player.bike;
    g.save();
    g.translate(clamp(me.x * f.k + f.x, 10, 310), clamp(me.z * f.k + f.y, 10, 310));
    g.rotate(-me.yaw);
    g.fillStyle = '#e4322b';
    g.beginPath();
    g.moveTo(0, -8);
    g.lineTo(6, 6);
    g.lineTo(-6, 6);
    g.fill();
    g.restore();
  }
}
