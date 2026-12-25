import { formatTime, ordinal } from '../core/math';
import { BIKES, buildSpec, DECALS, PALETTES, PARTS, SETUPS, SPONSORS, SPONSOR_RANKS, sponsorRank, type BikeModel } from '../data/career';
import { CUSTOM_WEATHER, customChoices, customEvent, EVENTS, findEvent, fixCustom, LESSON_EVENTS, rotating, type CustomKind, type CustomRace, type EventDef } from '../data/events';
import { TRACKS, type TrackId } from '../data/tracks';
import type { App } from '../game/app';
import { buy, lockReason, medalCount, nextEvent, recordFor, startTour, TOUR_REP, TOUR_ROUNDS } from '../game/career';
import { ACTIONS, DEFAULT_BINDS, keyName, type Nav } from '../game/input';
import { readSave, type Backup, type Settings } from '../game/save';
import { angryIn } from '../sim/race';
import { clear, courseOf, h, money, profileStrip, ridersOff, trackMap, weatherName } from './dom';

const MEDAL = ['No medal', 'Bronze', 'Silver', 'Gold'];
const titles = (n: number) => `${n} title${n === 1 ? '' : 's'}`;
const FORMAT: Record<EventDef['format'], string> = { RACE: 'Race', PRACTICE: 'Practice', QUALIFY: 'Qualifying', HEAT: 'Heat race', LCQ: 'Qualifier', MAIN: 'Main event', ELIMINATION: 'Elimination', RIVAL: 'Head to head', ENDURANCE: 'Endurance', CLIMB: 'Time trial', LESSON: 'Lesson', TAKEDOWN: 'Grudge match', FREESTYLE: 'Freestyle', SALVAGE: 'Search' };

type Tab = 'bikes' | 'parts' | 'setup' | 'look' | 'sponsors';

/** Every menu. One panel at a time, with keyboard and gamepad focus handled in one place. */
export class Screens {
  private readonly root = h('div.ui');
  private readonly load = h('div.loading', { hidden: true });
  private loadBar: HTMLElement | null = null;
  private onBack: (() => void) | null = null;
  private tabs: { el: HTMLElement; go: () => void }[] = [];
  private tabAt = 0;
  private open = false;
  private toastT = 0;
  /** Set while a key press is all we are waiting for. */
  private begin: (() => void) | null = null;
  private readonly toastEl = h('div.toast', { role: 'status' });
  private replayUi: { bar: HTMLInputElement; time: HTMLElement; who: HTMLElement; play: HTMLElement } | null = null;

  constructor(parent: HTMLElement, private readonly app: App) {
    parent.append(this.root, this.load, this.toastEl);
    this.root.addEventListener('click', (e) => {
      const b = (e.target as Element).closest('button');
      if (b && !b.hasAttribute('data-quiet')) app.audio.ui(b.hasAttribute('data-back') ? 'back' : 'ok');
    });
  }

  // ------------------------------------------------------------ plumbing
  private show(cls: string, back: (() => void) | null, ...kids: (Node | null | false)[]) {
    clear(this.root);
    this.load.hidden = true;
    this.open = true;
    this.root.className = `ui open ${cls}`;
    this.root.append(...(kids.filter(Boolean) as Node[]));
    this.onBack = back;
    this.tabs = [];
    this.replayUi = null;
    const f = this.root.querySelector<HTMLElement>('[data-first]') ?? this.focusables()[0];
    f?.focus({ preventScroll: true });
  }
  close() {
    clear(this.root);
    this.root.className = 'ui';
    this.open = false;
    this.load.hidden = true;
    this.onBack = null;
    this.replayUi = null;
  }
  private toast(t: string) {
    this.toastEl.textContent = t;
    this.toastEl.classList.add('in');
    clearTimeout(this.toastT);
    this.toastT = window.setTimeout(() => this.toastEl.classList.remove('in'), 2600);
  }
  device() {
    this.root.dataset.device = this.app.input.device;
  }
  private focusables() {
    return [...this.root.querySelectorAll<HTMLElement>('button:not(:disabled), input, select, [tabindex="0"]')].filter((e) => e.offsetParent !== null);
  }

  /** Move focus towards the nearest control in a direction. True when a menu used the input. */
  nav(n: Nav): boolean {
    if (this.begin) {
      this.begin();
      return true;
    }
    if (!this.open) return false;
    const cur = document.activeElement as HTMLElement | null, range = cur instanceof HTMLInputElement && cur.type === 'range';
    if (n === 'back') {
      this.app.audio.ui('back');
      this.onBack?.();
      return true;
    }
    if (n === 'tabL' || n === 'tabR') {
      if (this.tabs.length) this.tabs[(this.tabAt + (n === 'tabR' ? 1 : this.tabs.length - 1)) % this.tabs.length].go();
      return true;
    }
    if (n === 'ok') {
      if (cur && this.root.contains(cur) && cur instanceof HTMLButtonElement) cur.click();
      return true;
    }
    if (range && (n === 'left' || n === 'right')) {
      const r = cur as HTMLInputElement;
      r.value = String(Number(r.value) + (n === 'right' ? 1 : -1) * Number(r.step || 1) * (r.classList.contains('scrub') ? 10 : 1));
      r.dispatchEvent(new Event('input'));
      return true;
    }
    const all = this.focusables();
    if (!cur || !this.root.contains(cur)) {
      all[0]?.focus();
      return true;
    }
    const a = cur.getBoundingClientRect(), ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let best: HTMLElement | null = null, bs = 1e9;
    for (const e of all) {
      if (e === cur) continue;
      const b = e.getBoundingClientRect(), dx = b.left + b.width / 2 - ax, dy = b.top + b.height / 2 - ay;
      const vert = n === 'up' || n === 'down', sign = n === 'down' || n === 'right' ? 1 : -1;
      const along = (vert ? (sign > 0 ? b.top - a.bottom : a.top - b.bottom) : sign > 0 ? b.left - a.right : a.left - b.right) + 4;
      if (along < 0 || (vert ? dy : dx) * sign <= 0) continue;
      const off = vert ? Math.max(0, Math.max(b.left - a.right, a.left - b.right)) : Math.max(0, Math.max(b.top - a.bottom, a.top - b.bottom));
      const s = along + off * 3 + Math.abs(vert ? dx : dy) * 0.12;
      if (s < bs) {
        bs = s;
        best = e;
      }
    }
    if (best) {
      best.focus();
      best.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      this.app.audio.ui('move');
    }
    return true;
  }

  private btn(label: string | Node | (string | Node)[], go: () => void, o: { cls?: string; first?: boolean; off?: boolean; back?: boolean; label?: string } = {}) {
    return h(`button${o.cls ? `.${o.cls}` : ''}`, { type: 'button', onclick: go, disabled: o.off, 'data-first': o.first, 'data-back': o.back, 'aria-label': o.label }, ...(Array.isArray(label) ? label : [label]));
  }
  private head(title: string, back: () => void) {
    return h('header.bar', this.btn('Back', back, { cls: 'back', back: true }), h('h1', title), h('div.purse', h('b', money(this.app.profile.cash)), h('span', `${this.app.profile.rep} rep`)));
  }
  private medal(m: number, big = false) {
    return h(`span.medal.m${m}${big ? '.big' : ''}`, { role: 'img', 'aria-label': MEDAL[m], title: MEDAL[m] });
  }

  // ------------------------------------------------------------ loading
  loading(title: string, tip: string) {
    this.close();
    this.loadBar = h('div');
    this.load.replaceChildren(h('div.ld', h('h1', title), h('p', tip), h('div.ldbar', this.loadBar)));
    this.load.hidden = false;
  }
  /** Everything is ready: turns the loading bar into a way in. */
  pressStart() {
    return new Promise<void>((go) => {
      const b = this.btn(this.app.input.device === 'touch' ? 'Tap to start' : 'Press any key', () => undefined, { cls: 'primary' }), on = ['keydown', 'pointerdown'] as const;
      const start = (e?: Event) => {
        e?.preventDefault();
        e?.stopPropagation();
        on.forEach((k) => removeEventListener(k, start, true));
        this.begin = null;
        go();
      };
      this.begin = start;
      this.load.querySelector('p')?.replaceChildren('Best with the sound on');
      this.load.querySelector('.ldbar')?.replaceWith(b);
      on.forEach((k) => addEventListener(k, start, true));
      b.focus({ preventScroll: true });
    });
  }
  progress(f: number) {
    if (this.loadBar) this.loadBar.style.transform = `scaleX(${Math.max(0.02, Math.min(1, f))})`;
  }

  // ------------------------------------------------------------ paddock
  home() {
    const { app } = this, p = app.profile, ev = nextEvent(p), t = p.tour, n = medalCount(p);
    if (app.paddock) {
      app.paddock.garage = false;
      app.paddock.panel = 0.36;
    }
    const tourEv = t && t.at < t.rounds.length ? findEvent(t.rounds[t.at]) : undefined;
    this.show(
      'home', null,
      h('div.shade'),
      h('div.homecol',
        h('h1.wordmark', { 'aria-label': 'Riding Dirty' }, h('span', 'Riding'), h('span', 'Dirty')),
        this.btn([h('b', 'Ride'), h('span', ev.name)], () => void app.start(ev), { cls: 'go', first: true }),
        h('nav.menu',
          this.btn('Events', () => this.events()), this.btn('Custom race', () => this.custom()), this.btn('Lessons', () => this.lessons()),
          this.btn(tourEv ? `Tour, round ${t!.at + 1} of ${t!.rounds.length}` : 'Tour', () => this.tour()),
          this.btn('Garage', () => this.garage('bikes')), this.btn('Settings', () => this.settings(() => this.home())),
        ),
      ),
      h('footer.tag', h(`i.no${p.toursWon ? '.champ' : ''}`, p.number), h('div', h('b', p.name), h('span', `${money(p.cash)}, ${p.rep} rep, ${n.gold + n.silver + n.bronze} of ${n.total} medals${p.toursWon ? `, ${titles(p.toursWon)}` : ''}`)), app.saved ? null : h('em', 'This browser is not storing your progress')),
    );
  }

  // ------------------------------------------------------------ events
  private groups(): [string, EventDef[]][] {
    const by = (t: string) => EVENTS.filter((e) => e.track === t);
    return [['Open to everyone', [rotating('DAILY'), rotating('WEEKLY')]], ['Quarry', by('QUARRY')], ['Mesa raceway', by('MESA')], ['Pine Ridge', by('PINE')]];
  }
  events(sel?: string) {
    const { app } = this, p = app.profile, detail = h('section.detail');
    const rows: HTMLElement[] = [];
    const pick = (e: EventDef, row: HTMLElement) => {
      rows.forEach((r) => r.classList.toggle('sel', r === row));
      this.detail(detail, e, () => void app.start(e));
    };
    const all = this.groups(), chosen = sel ?? (all.some(([, l]) => l.some((e) => e.id === p.lastEvent)) ? p.lastEvent : 'QUARRY_TRAIL');
    let initial: [EventDef, HTMLElement] | null = null;
    const list = h('div.list', ...all.map(([name, evs]) => h('div.group', h('h2', name), ...evs.map((e) => {
      const lock = lockReason(p, e), rec = recordFor(p, e);
      const row = this.btn([h('b', e.name), h('span', lock ? `${e.rep} rep` : FORMAT[e.format]), this.medal(rec?.medal ?? 0)], () => {
        if (row.classList.contains('sel') && !lock && matchMedia('(min-width: 901px)').matches) void app.start(e);
        else {
          pick(e, row);
          detail.scrollIntoView({ block: 'nearest' });
        }
      }, { cls: `row${lock ? '.locked' : ''}`, first: e.id === chosen });
      row.addEventListener('focus', () => pick(e, row));
      rows.push(row);
      if (e.id === chosen) initial = [e, row];
      return row;
    }))));
    if (app.paddock) app.paddock.panel = 0;
    this.show('split', () => this.home(), h('div.veil'), this.head('Events', () => this.home()), list, detail);
    if (initial) {
      pick(initial[0], initial[1]);
      (initial[1] as HTMLElement).scrollIntoView({ block: 'nearest' });
    }
  }
  /** The player's own race: choices on the left, what it comes to on the right. */
  custom() {
    const { app } = this, p = app.profile, back = () => this.home(), detail = h('section.detail'), body = h('div.list.build');
    const KIND: Record<CustomKind, [string, string]> = { RACE: ['Race', 'First to the flag. With no rivals it is a time trial.'], ELIMINATION: ['Elimination', 'Whoever is last across the line each lap goes home. One lap for every rival.'], TAKEDOWN: ['Grudge match', 'Ninety seconds. Whoever kicks the most riders off wins.'] };
    const draw = (focus?: string) => {
      const c = p.custom, can = customChoices(c), y = body.scrollTop;
      const row = <K extends keyof CustomRace>(label: string, k: K, opts: [CustomRace[K], string][], note?: string) => {
        if (opts.length) body.append(h('div.opt', { role: 'group', 'aria-label': label }, h('div', h('b', label), note ? h('span', note) : null), h('div.chips', ...opts.map(([v, t]) => {
          const b = this.btn(t, () => {
            p.custom = fixCustom({ ...c, [k]: v });
            app.save();
            draw(`${k}/${v}`);
          }, { cls: c[k] === v ? 'chip.sel' : 'chip' });
          b.setAttribute('aria-pressed', String(c[k] === v));
          b.dataset.at = `${k}/${v}`;
          return b;
        }))));
      };
      clear(body);
      row('Track', 'track', (Object.keys(TRACKS) as TrackId[]).map((t) => [t, TRACKS[t].name]));
      row('Kind', 'kind', can.kinds.map((k) => [k, KIND[k][0]]), KIND[c.kind][1]);
      row('Direction', 'reverse', [[false, 'Normal'], [true, 'Backwards']]);
      row('Laps', 'laps', can.laps.map((n) => [n, String(n)]));
      row('Rivals', 'rivals', can.rivals.map((n) => [n, n ? String(n) : 'None']));
      row('Weather', 'weather', [...CUSTOM_WEATHER, ...(can.changing ? (['CHANGING'] as const) : [])].map((w) => [w, w === 'CHANGING' ? 'Changes every lap' : weatherName(w, c.track)]));
      const e = customEvent(p.custom);
      this.detail(detail, e, () => void app.start(e));
      body.scrollTop = y;
      if (focus) body.querySelector<HTMLElement>(`[data-at="${focus}"]`)?.focus({ preventScroll: true });
    };
    draw();
    if (app.paddock) app.paddock.panel = 0;
    this.show('split', back, h('div.veil'), this.head('Custom race', back), body, detail);
    detail.querySelector<HTMLElement>('.primary')?.focus({ preventScroll: true });
  }
  lessons() {
    const { app } = this, p = app.profile, detail = h('section.detail'), rows: HTMLElement[] = [];
    const next = LESSON_EVENTS.find((e) => !(p.records[e.id]?.medal ?? 0)) ?? LESSON_EVENTS[0];
    const pick = (e: EventDef, row: HTMLElement) => {
      rows.forEach((r) => r.classList.toggle('sel', r === row));
      this.detail(detail, e, () => void app.start(e));
    };
    const list = h('div.list', h('div.group', h('h2', 'Riding school'), ...LESSON_EVENTS.map((e) => {
      const row = this.btn([h('b', e.name), h('span', TRACKS[e.track].name), this.medal(p.records[e.id]?.medal ?? 0)], () => (row.classList.contains('sel') && matchMedia('(min-width: 901px)').matches ? void app.start(e) : pick(e, row)), { cls: 'row', first: e === next });
      row.addEventListener('focus', () => pick(e, row));
      rows.push(row);
      return row;
    })));
    if (app.paddock) app.paddock.panel = 0;
    this.show('split', () => this.home(), h('div.veil'), this.head('Lessons', () => this.home()), list, detail);
    pick(next, rows[LESSON_EVENTS.indexOf(next)]);
  }

  private goalText(e: EventDef): [string, string][] {
    const [g, s, b] = e.medals, f = (v: number) => (e.medalBy === 'place' ? ordinal(v) : e.medalBy === 'score' ? v.toLocaleString('en') : formatTime(v, 1));
    const word = (v: number) => (e.medalBy === 'place' && v > 1 ? `Top ${v}` : f(v));
    const all: [string, string][] = [['Gold', word(g)], ['Silver', word(s)], ['Bronze', word(b)]];
    // small fields have fewer places to give medals for
    return all.filter((_, i) => !i || e.medals[i] !== e.medals[i - 1]);
  }
  private detail(box: HTMLElement, e: EventDef, go: () => void) {
    const p = this.app.profile, lock = lockReason(p, e), rec = recordFor(p, e), c = courseOf(e.track), L = e.lesson;
    const wx = Array.isArray(e.weather) ? e.weather : [e.weather];
    const km = L ? L.s1 - L.s0 : c.closed ? c.length * e.laps : c.finishS - c.startS;
    const facts: [string, string][] = [
      ['Where', TRACKS[e.track].name], e.duration ? ['Time', `${e.duration} seconds`] : ['Distance', `${(km / 1000).toFixed(1)} km${c.closed && !L ? `, ${e.laps} lap${e.laps > 1 ? 's' : ''}` : ''}`], ['Field', e.rivals ? `${e.rivals + 1} riders` : 'Alone'],
      ['Weather', wx.length > 1 ? 'Changes every lap' : weatherName(wx[0], e.track)], ['Prize', e.custom ? money(e.cash) : `${money(e.cash)}, ${e.repGain} rep`],
    ];
    const angry = angryIn(e, p.feuds);
    if (angry.length) facts.push(['After you', angry.length > 3 ? `${angry.length} riders you kicked off` : angry.map((r) => r.name.split(' ')[1]).join(', ')]);
    if (rec?.best != null) facts.push(['Your best', e.format === 'TAKEDOWN' ? ridersOff(rec.best) : e.medalBy === 'score' ? rec.best.toLocaleString('en') : `${formatTime(rec.best)}${e.medalBy === 'place' && rec.place ? `, ${ordinal(rec.place)}` : ''}`]);
    box.replaceChildren(
      h('div.dhead', h('h2', e.name), e.custom ? null : this.medal(rec?.medal ?? 0, true)), ...(e.blurb ? [h('p.blurb', e.blurb)] : []),
      h('div.dmap', trackMap(e.track, 340, 200, L ? [L.s0, L.s1] : e.startAt ? [e.startAt, c.finishS] : undefined, e.reverse), L ? null : profileStrip(e.track, 340, 40, e.reverse)),
      h('dl.facts', ...facts.flatMap(([a, b]) => [h('dt', a), h('dd', b)])),
      h('div.goals', ...this.goalText(e).map(([a, b], i) => h('div', this.medal(3 - i), h('span', a), h('b', b)))),
      h('p.tip', e.tip), e.custom ? h('p', 'Custom races pay a little cash. Rep and medals come from the events.') : '',
      lock ? h('p.lock', lock) : this.btn(L ? 'Start lesson' : 'Ride', go, { cls: 'primary' }),
    );
  }

  // ------------------------------------------------------------ tour
  tour() {
    const { app } = this, p = app.profile, t = p.tour;
    if (app.paddock) app.paddock.panel = 0;
    const back = () => this.home();
    if (t && t.at < t.rounds.length) {
      const ev = findEvent(t.rounds[t.at])!;
      this.show('solo', back, h('div.veil'), this.head('Tour', back), h('section.sheet', h('h2', `Round ${t.at + 1} of ${t.rounds.length}: ${ev.name}`), h('p', ev.blurb), this.standings(), h('div.acts', this.btn('Ride round', () => app.nextRound(), { cls: 'primary', first: true }), this.btn('Abandon tour', () => {
        p.tour = null;
        app.save();
        this.tour();
      }, { cls: 'quiet' }))));
      return;
    }
    let n = 3;
    const body = h('div.rounds'), locked = p.rep < TOUR_REP;
    const draw = () => body.replaceChildren(...TOUR_ROUNDS.map((id, i) => {
      const e = findEvent(id)!;
      return h(`div${i < n ? '' : '.off'}`, trackMap(e.track, 200, 120), h('b', e.name), h('span', Array.isArray(e.weather) ? 'Changing weather' : weatherName(e.weather, e.track)));
    }));
    draw();
    const opts = [2, 3, 4, 5].map((k) => this.btn(`${k} rounds`, () => {
      n = k;
      opts.forEach((o, i) => o.classList.toggle('sel', i + 2 === n));
      draw();
    }, { cls: k === 3 ? 'chip.sel' : 'chip' }));
    this.show('solo', back, h('div.veil'), this.head('Tour', back), h('section.sheet',
      h('h2', 'Race for the district title'), h('p', 'The same twelve riders at every round. Points go down to last place, and the most points at the end takes the title and a bonus.'),
      p.toursWon ? h('p.held', h('i.no.champ', p.number), h('b', p.toursWon === 1 ? 'District champion' : `District champion, ${titles(p.toursWon)}`)) : null,
      h('div.chips', ...opts), body,
      locked ? h('p.lock', `Reach ${TOUR_REP} rep to enter (you have ${p.rep})`) : this.btn('Start tour', () => {
        startTour(p, n);
        app.save();
        app.nextRound();
      }, { cls: 'primary', first: true })));
  }
  private standings() {
    const p = this.app.profile, t = p.tour!, rows = Object.entries(t.points).sort((a, b) => b[1] - a[1]);
    const names = new Map(this.app.outcome?.rows.map((r) => [r.id, r.name]) ?? []);
    if (!rows.length) return h('p', 'No points on the board yet.');
    return h('ol.standings', ...rows.map(([id, pts]) => h(`li${id === 'PLAYER' ? '.me' : ''}`, h('span', id === 'PLAYER' ? p.name : names.get(id) ?? id.charAt(0) + id.slice(1).toLowerCase()), h('b', pts))));
  }

  // ------------------------------------------------------------ garage
  garage(tab: Tab) {
    const { app } = this, p = app.profile, back = () => this.home();
    if (app.paddock) {
      app.paddock.garage = true;
      app.paddock.panel = 0.44;
    }
    const body = h('div.gbody'), names: [Tab, string][] = [['bikes', 'Bikes'], ['parts', 'Parts'], ['setup', 'Setup'], ['look', 'Look'], ['sponsors', 'Sponsors']];
    const drag = h('div.drag', { 'aria-hidden': 'true' });
    drag.addEventListener('pointerdown', (e) => drag.setPointerCapture(e.pointerId));
    drag.addEventListener('pointermove', (e) => e.buttons && app.paddock?.spin(-e.movementX));
    const tabs = names.map(([id, label]) => ({ el: this.btn(label, () => this.garage(id), { cls: id === tab ? 'tab.sel' : 'tab', first: id === tab }), go: () => this.garage(id) }));
    const paid = (err: string | null) => {
      if (err) this.toast(err);
      else {
        app.audio.ui('buy');
        app.save();
        this.garage(tab);
      }
    };
    const price = (cost: number, rep: number) => (p.rep < rep ? `${rep} rep` : money(cost));
    if (tab === 'bikes') for (const b of BIKES) {
      const own = p.bikes.includes(b.id), on = p.bike === b.id;
      body.append(h(`article.item${on ? '.on' : ''}`, h('div', h('h3', b.name), h('p', b.blurb)), this.stats(b), on ? h('span.state', 'Riding this') : own ? this.btn('Ride this', () => {
        p.bike = b.id;
        app.save();
        this.garage(tab);
      }, { cls: 'act' }) : this.btn(price(b.price, b.rep), () => paid(buy(p, 'bikes', b.id, b.price, b.rep)), { cls: 'act.buy', label: `Buy ${b.name} for ${money(b.price)}, needs ${b.rep} rep` })));
    }
    if (tab === 'parts') {
      const fit = (p.fitted[p.bike] ??= []);
      body.append(h('p.note', `One part per slot, fitted to the ${BIKES.find((b) => b.id === p.bike)!.name}.`));
      for (const q of PARTS) {
        const own = p.parts.includes(q.id), on = fit.includes(q.id);
        body.append(h(`article.item.slim${on ? '.on' : ''}`, h('div', h('h3', q.name), h('p', q.effect)), h('span.slot', q.slot), own ? this.btn(on ? 'Remove' : 'Fit', () => {
          p.fitted[p.bike] = on ? fit.filter((x) => x !== q.id) : [...fit.filter((x) => PARTS.find((y) => y.id === x)!.slot !== q.slot), q.id];
          app.save();
          this.garage(tab);
        }, { cls: 'act' }) : this.btn(price(q.price, q.rep), () => paid(buy(p, 'parts', q.id, q.price, q.rep)), { cls: 'act.buy', label: `Buy ${q.name} for ${money(q.price)}, needs ${q.rep} rep` })));
      }
    }
    if (tab === 'setup') for (const s of SETUPS) {
      const own = p.setups.includes(s.id), on = p.setup === s.id;
      body.append(h(`article.item.slim${on ? '.on' : ''}`, h('div', h('h3', s.name), h('p', s.blurb)), on ? h('span.state', 'In use') : own ? this.btn('Use', () => {
        p.setup = s.id;
        app.save();
        this.garage(tab);
      }, { cls: 'act' }) : this.btn(money(s.price), () => paid(buy(p, 'setups', s.id, s.price, 0)), { cls: 'act.buy' })));
    }
    if (tab === 'look') {
      const paint = () => {
        app.paddock?.repaint(p);
        app.save();
      };
      const name = h('input', { type: 'text', maxLength: 14, value: p.name, 'aria-label': 'Rider name' }) as HTMLInputElement, num = h('input', { type: 'text', inputMode: 'numeric', maxLength: 3, value: String(p.number), 'aria-label': 'Race number' }) as HTMLInputElement;
      name.onchange = () => {
        p.name = name.value.replace(/[^\p{L}\p{N} .'-]/gu, '').trim() || 'Rider';
        name.value = p.name;
        paint();
      };
      num.onchange = () => {
        p.number = Math.max(1, Math.min(999, parseInt(num.value, 10) || p.number));
        num.value = String(p.number);
        paint();
      };
      body.append(h('div.fields', h('label', 'Name', name), h('label', 'Number', num)), h('h3', 'Colours'), h('div.swatches', ...PALETTES.map((c) => this.btn([h('i', { style: `background:linear-gradient(115deg,${c.paint} 0 52%,${c.second} 52% 78%,${c.accent} 78%)` }), h('span', c.name)], () => {
        p.palette = c.id;
        paint();
        this.garage(tab);
      }, { cls: p.palette === c.id ? 'sw.sel' : 'sw' }))), h('h3', 'Graphics'), h('div.chips', ...DECALS.map((d) => this.btn(d.name, () => {
        p.decal = d.id;
        paint();
        this.garage(tab);
      }, { cls: p.decal === d.id ? 'chip.sel' : 'chip' }))));
    }
    if (tab === 'sponsors') {
      body.append(h('p.note', 'Ride for one sponsor at a time. Meeting their goal pays a bonus and moves you up.'));
      for (const s of SPONSORS) {
        const n = p.sponsors[s.id] ?? 0, r = sponsorRank(n), on = p.sponsor === s.id, nx = SPONSOR_RANKS[r + 1];
        body.append(h(`article.item.slim${on ? '.on' : ''}`, h('div', h('h3', s.name), h('p', s.blurb), h('p.goal', `${s.goalText} for ${money(s.payout * (1 + r * 0.35))}. ${SPONSOR_RANKS[r].name}${nx ? `, ${nx.at - n} more to ${nx.name}` : ''}.`)), this.btn(on ? 'Leave' : 'Sign', () => {
          p.sponsor = on ? 'NONE' : s.id;
          app.paddock?.repaint(p);
          app.save();
          this.garage(tab);
        }, { cls: 'act' })));
      }
    }
    this.show('garage', back, h('div.shade'), drag, this.head('Garage', back), h('div.tabs', { role: 'tablist' }, ...tabs.map((t) => t.el)), body);
    this.tabs = tabs;
    this.tabAt = names.findIndex(([id]) => id === tab);
  }
  private stats(b: BikeModel) {
    const p = this.app.profile, s = buildSpec(b.id, p.fitted[b.id] ?? [], p.setup, 0.5, false);
    const rows: [string, number][] = [['Drive', (s.accel - 6) / 6], ['Top speed', (s.vmax - 22) / 11], ['Grip', (s.grip - 0.85) / 0.3], ['Suspension', (s.susp - 0.7) / 0.8], ['Air', (s.air - 0.75) / 0.5]];
    return h('dl.stats', ...rows.flatMap(([n, v]) => [h('dt', n), h('dd', h('i', { style: `width:${Math.round(Math.max(0.06, Math.min(1, v)) * 100)}%` }))]));
  }

  // ------------------------------------------------------------ settings
  settings(back: () => void, tab: 'game' | 'video' | 'sound' | 'keys' = 'game') {
    const { app } = this, s = app.profile.settings, body = h('div.gbody.set');
    const save = () => {
      app.apply();
      app.save();
    };
    const pick = <K extends keyof Settings>(label: string, k: K, opts: [Settings[K], string][], note?: string, after?: () => void) => {
      const bs = opts.map(([v, t]) => this.btn(t, () => {
        s[k] = v;
        bs.forEach((b, i) => {
          b.classList.toggle('sel', opts[i][0] === v);
          b.setAttribute('aria-pressed', String(opts[i][0] === v));
        });
        save();
        after?.();
      }, { cls: s[k] === v ? 'chip.sel' : 'chip' }));
      bs.forEach((b, i) => b.setAttribute('aria-pressed', String(s[k] === opts[i][0])));
      body.append(h('div.opt', { role: 'group', 'aria-label': label }, h('div', h('b', label), note ? h('span', note) : null), h('div.chips', ...bs)));
    };
    const slide = (label: string, k: 'master' | 'music' | 'sfx' | 'fov' | 'shake' | 'textScale', a: number, b: number, step: number, fmt: (v: number) => string) => {
      const out = h('output', fmt(s[k])), r = h('input', { type: 'range', min: a, max: b, step, 'aria-label': label }) as HTMLInputElement;
      r.value = String(s[k]);
      r.oninput = () => {
        s[k] = Number(r.value);
        out.textContent = fmt(s[k]);
        save();
      };
      body.append(h('div.opt', h('div', h('b', label)), h('div.slide', r, out)));
    };
    const yes: [boolean, string][] = [[true, 'On'], [false, 'Off']], pct = (v: number) => `${Math.round(v * 100)}%`;
    if (tab === 'game') {
      pick('Rivals', 'level', [[0, 'Relaxed'], [1, 'Standard'], [2, 'Pro']], 'Prize money changes with it');
      pick('Riding help', 'assist', [[2, 'Strong'], [1, 'Standard'], [0, 'Off']], 'Steers toward the line and levels the bike in the air');
      pick('Throttle', 'autoGas', [[false, 'Manual'], [true, 'Automatic']], 'Automatic holds the gas until you brake');
      pick('Gearbox', 'manual', [[false, 'Automatic'], [true, 'Manual']]);
      pick('Race your best run', 'ghost', yes, 'Shows a ghost and a live gap');
      pick('Speed in', 'units', [['KMH', 'km/h'], ['MPH', 'mph']]);
      pick('Riding tips', 'hints', yes);
      if (!app.session) body.append(h('div.opt', h('div', h('b', app.profile.toursWon ? 'Films' : 'Opening film')), h('div.chips', ...(app.profile.toursWon ? [['opening', 'Opening'], ['ending', 'Ending']] as const : [['opening', 'Watch it again']] as const).map(([id, label]) => this.btn(label, () => void app.watch(id), { cls: 'chip' })))));
      const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, 'aria-label': 'Save file' }) as HTMLInputElement, here = () => this.settings(back, tab);
      file.onchange = () => {
        const f = file.files?.[0];
        file.value = '';
        if (f) void this.loadSave(f, here);
      };
      body.append(h('div.opt', h('div', h('b', 'Save file'), h('span', 'Progress is kept in this browser only. Keep a copy, or move it to another one')), h('div.chips', this.btn('Download save', () => {
        app.exportSave();
        this.toast('Save downloaded');
      }, { cls: 'chip' }), this.btn('Load save', () => file.click(), { cls: 'chip' }), file)));
      body.append(h('div.opt', h('div', h('b', 'Erase progress'), h('span', 'Bikes, cash, medals and ghosts')), h('div.chips', this.btn('Erase everything', () => this.confirm('Erase all progress?', 'This deletes your bikes, cash, medals, records and settings from this browser. It cannot be undone.', 'Erase everything', () => app.eraseAll(), () => this.settings(back, tab)), { cls: 'chip.danger' }))));
    }
    if (tab === 'video') {
      pick('Detail', 'quality', [['AUTO', 'Auto'], ['LOW', 'Low'], ['MEDIUM', 'Medium'], ['HIGH', 'High'], ['ULTRA', 'Ultra']], app.session ? 'Takes full effect at the next event' : undefined, () => app.setQuality());
      pick('Camera', 'camera', [['CHASE', 'Chase'], ['CLOSE', 'Close'], ['HELMET', 'Helmet']]);
      slide('Field of view', 'fov', 50, 85, 1, (v) => `${v}°`);
      slide('Camera shake', 'shake', 0, 1, 0.05, pct);
      pick('Motion effects', 'motion', yes, 'Speed blur, slow motion and camera moves');
      pick('Lightning flashes', 'flashes', yes);
      slide('Text size', 'textScale', 0.85, 1.4, 0.05, pct);
    }
    if (tab === 'sound') {
      slide('Everything', 'master', 0, 1, 0.05, pct);
      slide('Music', 'music', 0, 1, 0.05, pct);
      slide('Bikes and effects', 'sfx', 0, 1, 0.05, pct);
      pick('Vibration', 'rumble', yes);
    }
    if (tab === 'keys') {
      for (const [a, label] of ACTIONS) {
        const b = this.btn(s.binds[a].map(keyName).join(' or '), () => {
          b.textContent = 'Press a key';
          b.classList.add('wait');
          app.input.capture = (code) => {
            if (code !== 'Escape' || a === 'pause') {
              for (const [o] of ACTIONS) if (o !== a) s.binds[o] = s.binds[o].filter((x) => x !== code);
              s.binds[a] = [code];
              const empty = ACTIONS.find(([o]) => !s.binds[o].length);
              if (empty) {
                s.binds[empty[0]] = DEFAULT_BINDS[empty[0]].filter((x) => !ACTIONS.some(([o]) => o !== empty[0] && s.binds[o].includes(x)));
                if (!s.binds[empty[0]].length) this.toast(`${empty[1]} has no key now`);
              }
              save();
            }
            const y = this.root.querySelector('.set')?.scrollTop ?? 0;
            this.settings(back, 'keys');
            const el = this.root.querySelector('.set');
            if (el) el.scrollTop = y;
          };
        }, { cls: 'key' });
        body.append(h('div.opt.k', h('div', h('b', label)), b));
      }
      body.append(this.btn('Restore default keys', () => {
        s.binds = structuredClone(DEFAULT_BINDS);
        save();
        this.settings(back, 'keys');
      }, { cls: 'chip' }), h('p.note', 'Gamepad: right trigger throttle, left trigger brake, left stick steers and leans, A preloads, X uses Flow, B technique, Y kicks, and in the air the right stick does tricks and Y spins.'));
    }
    const names = [['game', 'Riding'], ['video', 'Picture'], ['sound', 'Sound'], ['keys', 'Controls']] as const;
    const tabs = names.map(([id, l]) => ({ el: this.btn(l, () => this.settings(back, id), { cls: id === tab ? 'tab.sel' : 'tab', first: id === tab }), go: () => this.settings(back, id) }));
    if (app.paddock) {
      app.paddock.garage = false;
      app.paddock.panel = 0.44;
    }
    this.show('garage settings', back, h('div.shade'), this.head('Settings', back), h('div.tabs', { role: 'tablist' }, ...tabs.map((t) => t.el)), body);
    this.tabs = tabs;
    this.tabAt = names.findIndex(([id]) => id === tab);
  }
  /** Checks a save file, shows whose it is, and only then replaces anything. */
  private async loadSave(f: File, no: () => void) {
    const { app } = this, b: Backup | string = f.size > 3e7 ? 'That is not a Riding Dirty save file' : await f.text().then(readSave, () => 'That file could not be read');
    if (typeof b === 'string') return this.toast(b);
    this.toastEl.classList.remove('in');
    const say = (p: Backup['profile']) => {
      const n = medalCount(p), won = n.gold + n.silver + n.bronze;
      return `${p.name}, number ${p.number}: ${money(p.cash)}, ${p.rep} rep, ${won} medal${won === 1 ? '' : 's'}`;
    };
    const when = b.saved ? ` from ${b.saved.toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' })}` : '';
    this.confirm('Load this save?', '', 'Replace my progress', () => this.toast(app.importSave(b) ? 'Save loaded' : 'This browser would not store that save. Nothing has changed'), no, 'Keep what I have');
    this.root.querySelector('.ask p')?.replaceChildren(h('span.who', h('b', `In the file${when}`), say(b.profile)), h('span.who', h('b', 'Here now'), say(app.profile)), 'Loading replaces everything here, including settings. Download your own save first if you want to keep it.');
  }
  private confirm(title: string, text: string, yes: string, go: () => void, no: () => void, keep = 'Keep it') {
    this.show('solo', no, h('div.veil'), h('section.sheet.ask', { role: 'alertdialog', 'aria-label': title }, h('h2', title), h('p', text), h('div.acts', this.btn(keep, no, { cls: 'primary', first: true, back: true }), this.btn(yes, go, { cls: 'quiet.danger' }))));
  }

  // ------------------------------------------------------------ pause
  pause() {
    const { app } = this, ev = app.session!.race.opt.event, k = (a: Parameters<typeof app.input.label>[0]) => app.input.label(a);
    this.show('paused', () => app.resume(), h('div.shade'), h('div.homecol',
      h('h1', 'Paused'), h('p', ev.name),
      h('nav.menu',
        this.btn('Resume', () => app.resume(), { first: true }), this.btn('Start over', () => app.restart()), this.btn('Photo mode', () => app.photo()),
        this.btn('Settings', () => this.settings(() => this.pause())),
        this.btn(app.inTour ? 'Leave round' : 'Quit to paddock', () => void app.toMenu(), { back: true }),
      ),
      app.input.device === 'touch' ? null : h('dl.keys', ...([['gas', 'Throttle'], ['brake', 'Brake'], ['preload', 'Preload'], ['flow', 'Flow'], ['tech', 'Technique'], ['kick', 'Kick'], ['reset', 'Reset to track'], ['camera', 'Camera']] as const).flatMap(([a, l]) => [h('dt', h('kbd', k(a))), h('dd', l)])),
    ));
  }

  // ------------------------------------------------------------ results
  results() {
    const { app } = this, o = app.outcome!, ev = app.session!.race.opt.event, tour = app.inTour, tr = app.tourResult, L = ev.lesson;
    const main = ev.medalBy === 'place' ? ordinal(o.place) : ev.medalBy === 'score' ? (o.result ?? 0).toLocaleString('en') : o.result === null ? 'No time' : formatTime(o.result);
    const sub = o.failed ? (L ? 'Not this time. Have another go.' : 'Did not finish') : ev.format === 'TAKEDOWN' ? `of ${o.of}, ${ridersOff(o.result ?? 0)}` : ev.medalBy === 'place' ? `of ${o.of}${o.result !== null ? ` in ${formatTime(o.result)}` : ''}` : ev.medalBy === 'lap' ? 'Best lap' : ev.medalBy === 'score' ? 'Points' : 'Time';
    const [g, s, b] = ev.medals, up = [b, s, g], target = up[o.medal], fmt = (v: number) => (ev.medalBy === 'place' ? (v === 1 ? 'a win' : `top ${v}`) : ev.medalBy === 'score' ? v.toLocaleString('en') : formatTime(v, 1));
    const stats: [string, string][] = [['Top speed', app.profile.settings.units === 'KMH' ? `${Math.round(o.topSpeed * 3.6)} km/h` : `${Math.round(o.topSpeed * 2.237)} mph`], ['Perfect landings', String(o.perfects)], ['Crashes', String(o.crashes)]];
    if (o.floored) stats.push(['Kicked off by others', o.floored === 1 ? 'Once' : `${o.floored} times`]);
    if (o.bestLap && ev.laps > 1) stats.unshift(['Best lap', formatTime(o.bestLap)]);
    const nextLesson = L ? LESSON_EVENTS[LESSON_EVENTS.findIndex((e) => e.id === ev.id) + 1] : undefined;
    const acts: HTMLElement[] = [];
    if (tour) acts.push(this.btn(tr?.done ? 'Finish tour' : 'Next round', () => app.nextRound(), { cls: 'primary', first: true }));
    else {
      const n = nextEvent(app.profile);
      if (L && nextLesson && !o.failed) acts.push(this.btn('Next lesson', () => void app.start(nextLesson), { cls: 'primary', first: true }), this.btn('Ride again', () => app.restart(), { cls: 'second' }));
      else if (ev.custom) acts.push(this.btn('Ride again', () => app.restart(), { cls: 'primary', first: true }), this.btn('Change race', () => void app.toMenu(false, 0, () => this.custom()), { cls: 'second' }));
      else if (o.medal === 3 && !L && n.id !== ev.id) acts.push(this.btn(['Next: ', n.name], () => void app.start(n), { cls: 'primary', first: true }), this.btn('Ride again', () => app.restart(), { cls: 'second' }));
      else acts.push(this.btn('Ride again', () => app.restart(), { cls: 'primary', first: true }));
    }
    acts.push(this.btn('Watch replay', () => app.replay(), { cls: 'second' }));
    if (!tr?.done) acts.push(this.btn('Paddock', () => {
      app.save();
      void app.toMenu();
    }, { cls: 'second', back: true }));
    const lead = o.rows[0]?.time ?? null;
    const table = tour ? h('div.board2', h('h2', tr?.done ? (tr.won ? (app.profile.toursWon > 1 ? `District champion, ${titles(app.profile.toursWon)}` : 'You are the district champion') : 'Final standings') : 'Tour standings'), this.standings()) : o.of > 1 && !L ? h('div.board2', h('h2', ev.format === 'TAKEDOWN' ? 'Riders kicked off' : 'Finishing order'), h('ol.standings', ...o.rows.map((r) => h(`li${r.player ? '.me' : ''}${r.out ? '.dim' : ''}`, h('span', r.name), h('b', ev.format === 'TAKEDOWN' ? r.downs : r.out ? 'Out' : r.time === null ? '' : r.place === 1 || lead === null ? formatTime(r.time, 1) : `+${(r.time - lead).toFixed(1)}`))))) : null;
    this.show('results', null, h('div.veil'),
      h('section.score',
        h('div.big', h('div.bigno', h('b', main), h('span', sub)), this.medal(o.medal, true)),
        h('p.evname', ev.name, o.newBest && o.prevBest !== null ? h('em', 'New best') : null),
        !o.failed && o.medal < 3 ? h('p.next', `${MEDAL[up.lastIndexOf(target) + 1]} needs ${fmt(target)}`) : null,
        ...o.notes.map((n) => h('p.newnote', n)), tr?.won ? h('p.newnote', `Title bonus ${money(tr.prize)}`) : null, tr?.won && app.profile.toursWon === 1 ? h('p.newnote', 'The champion\'s black and gold plate is yours') : null,
        o.lines.length ? h('table.pay', h('tbody', ...o.lines.map((l) => h('tr', h('td', l.label), h('td', l.cash ? money(l.cash) : ''), h('td', l.rep ? `${l.rep} rep` : ''))), h('tr.sum', h('td', 'Total'), h('td', money(o.cash)), h('td', o.rep ? `${o.rep} rep` : '')))) : null,
        h('dl.facts', ...stats.flatMap(([a, c]) => [h('dt', a), h('dd', c)])),
        h('div.acts', ...acts)),
      table);
    this.onBack = () => (tr?.done ? app.nextRound() : void app.toMenu(false, 0, ev.custom && !tour ? () => this.custom() : undefined));
  }

  // ------------------------------------------------------------ replay and photo
  replay() {
    const { app } = this, s = app.session!;
    const bar = h('input.scrub', { type: 'range', min: 0, max: Math.round(s.rec.duration * 10), step: 1, 'aria-label': 'Replay position' }) as HTMLInputElement, time = h('output'), who = h('b');
    bar.oninput = () => s.seek(Number(bar.value) / 10);
    const play = this.btn('Pause', () => {
      s.playing = !s.playing;
      play.textContent = s.playing ? 'Pause' : 'Play';
    }, { cls: 'chip', first: true });
    const speeds = [0.25, 0.5, 1, 2], sp = this.btn('1×', () => {
      s.rate = speeds[(speeds.indexOf(s.rate) + 1) % speeds.length];
      sp.textContent = `${s.rate}×`;
    }, { cls: 'chip' });
    sp.textContent = `${s.rate}×`;
    const names = { TV: 'Trackside', CHASE: 'Chase', CLOSE: 'Close', HELMET: 'Helmet' }, cam = this.btn(names[s.rig.mode], () => (cam.textContent = names[s.nextCamera()]), { cls: 'chip' });
    this.show('replaybar', () => app.endReplay(), h('div.dock', h('div.dockrow', play, sp, cam, s.race.entrants.length > 1 ? h('span.riders', this.btn('‹', () => s.setFocus(-1), { cls: 'chip', label: 'Previous rider' }), who, this.btn('›', () => s.setFocus(1), { cls: 'chip', label: 'Next rider' })) : null, this.btn('Photo', () => app.photo(), { cls: 'chip' }), this.btn('Done', () => app.endReplay(), { cls: 'chip', back: true })), h('div.dockrow', bar, time)));
    this.replayUi = { bar, time, who, play };
  }
  replayTick() {
    const r = this.replayUi, s = this.app.session;
    if (!r || !s) return;
    if (document.activeElement !== r.bar || s.playing) r.bar.value = String(Math.round(s.t * 10));
    const t = formatTime(Math.max(0, s.t - s.race.dropAt), 1);
    if (r.time.textContent !== t) r.time.textContent = t;
    const n = s.race.entrants[s.focus].name;
    if (r.who.textContent !== n) r.who.textContent = n;
  }
  photo() {
    const { app } = this, s = app.session!, q = s.photo;
    const pad = h('div.drag.full', { 'aria-hidden': 'true' }), pts = new Map<number, [number, number]>();
    let pinch = 0;
    pad.addEventListener('pointerdown', (e) => {
      pad.setPointerCapture(e.pointerId);
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      pinch = 0;
    });
    pad.addEventListener('pointermove', (e) => {
      const o = pts.get(e.pointerId);
      if (!o) return;
      const dx = e.clientX - o[0], dy = e.clientY - o[1];
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2) {
        const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (pinch) q.dist = Math.max(1.4, Math.min(16, (q.dist * pinch) / d));
        pinch = d;
        return;
      }
      if (e.shiftKey || e.buttons === 2) {
        q.x = Math.max(-4, Math.min(4, q.x - Math.cos(q.yaw) * dx * 0.004 * q.dist * 0.4));
        q.z = Math.max(-4, Math.min(4, q.z + Math.sin(q.yaw) * dx * 0.004 * q.dist * 0.4));
        q.y = Math.max(-1, Math.min(3, q.y + dy * 0.002 * q.dist));
      } else {
        q.yaw -= dx * 0.006;
        q.pitch = Math.max(-0.45, Math.min(1.35, q.pitch + dy * 0.005));
      }
    });
    const up = (e: PointerEvent) => void pts.delete(e.pointerId);
    pad.addEventListener('pointerup', up);
    pad.addEventListener('pointercancel', up);
    pad.addEventListener('contextmenu', (e) => e.preventDefault());
    pad.addEventListener('wheel', (e) => (q.dist = Math.max(1.4, Math.min(16, q.dist * Math.exp(e.deltaY * 0.001)))), { passive: true });
    const sl = (label: string, a: number, b: number, st: number, v: number, set: (v: number) => void) => {
      const r = h('input', { type: 'range', min: a, max: b, step: st, 'aria-label': label }) as HTMLInputElement;
      r.value = String(v);
      r.oninput = () => set(Number(r.value));
      return h('label', label, r);
    };
    this.show('replaybar', () => app.endPhoto(), pad, h('div.dock', h('div.dockrow', sl('Turn', -3.2, 3.2, 0.05, Math.atan2(Math.sin(q.yaw), Math.cos(q.yaw)), (v) => (q.yaw = v)), sl('Height', -0.4, 1.3, 0.02, q.pitch, (v) => (q.pitch = v)), sl('Distance', 1.4, 16, 0.1, q.dist, (v) => (q.dist = v)), sl('Zoom', 15, 75, 1, 90 - q.fov, (v) => (q.fov = 90 - v)), this.btn('Save picture', () => {
      app.snapshot();
      this.toast('Picture saved to your downloads');
    }, { cls: 'chip.sel', first: true }), this.btn('Done', () => app.endPhoto(), { cls: 'chip', back: true }))));
  }
}
