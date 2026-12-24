import { clamp } from '../core/math';
import type { Input } from '../game/input';
import type { TrickId } from '../sim/bike';
import { h } from './dom';

const TRICKS: TrickId[] = ['SUPERMAN', 'NO_HANDER', 'CAN_CAN', 'SEAT_GRAB'];

/** Thumb stick on the left, pedals on the right. Tricks replace the technique button in the air. */
export class TouchPad {
  readonly root = h('div.touch');
  private readonly knob = h('i');
  private readonly stick = h('div.t-stick', this.knob);
  private readonly tech = h('button.t-btn.t-tech', 'Tech');
  private readonly kick = h('button.t-btn.t-kick', 'Kick');
  private readonly shift = h('div.t-shift');
  private stickId = -1;
  private ox = 0;
  private oy = 0;
  private n = 0;
  private air = false;

  constructor(input: Input) {
    const t = input.touch;
    const hold = (el: HTMLElement, set: (v: boolean) => void) => {
      const up = (e: PointerEvent) => {
        e.preventDefault();
        el.classList.remove('on');
        set(false);
      };
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        el.classList.add('on');
        set(true);
      });
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      return el;
    };
    const zone = h('div.t-zone', this.stick);
    zone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.stickId >= 0) return;
      zone.setPointerCapture(e.pointerId);
      this.stickId = e.pointerId;
      const r = zone.getBoundingClientRect();
      this.ox = e.clientX;
      this.oy = e.clientY;
      this.stick.style.left = `${e.clientX - r.left}px`;
      this.stick.style.top = `${e.clientY - r.top}px`;
      this.stick.classList.add('on');
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.stickId) return;
      const R = 52, dx = clamp((e.clientX - this.ox) / R, -1, 1), dy = clamp((e.clientY - this.oy) / R, -1, 1);
      t.x = Math.abs(dx) < 0.1 ? 0 : Math.sign(dx) * Math.pow(Math.abs(dx), 1.25);
      t.y = Math.abs(dy) < 0.32 ? 0 : dy;
      this.knob.style.transform = `translate(${dx * 40}px,${dy * 40}px)`;
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.stickId) return;
      this.stickId = -1;
      t.x = t.y = 0;
      this.knob.style.transform = '';
      this.stick.classList.remove('on');
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    this.shift.append(hold(h('button.t-btn.t-sm', { 'aria-label': 'Shift up' }, '+'), (v) => v && input.fire('up')), hold(h('button.t-btn.t-sm', { 'aria-label': 'Shift down' }, '−'), (v) => v && input.fire('down')));
    hold(this.tech, (v) => {
      if (this.air) t.trick = v ? TRICKS[this.n++ % TRICKS.length] : null;
      else if (v) t.tech = true;
      if (!v) t.trick = null;
    });
    this.root.append(
      zone,
      hold(h('button.t-btn.t-gas', 'Gas'), (v) => (t.gas = v ? 1 : 0)), hold(h('button.t-btn.t-brake', 'Brake'), (v) => (t.brake = v ? 1 : 0)), hold(h('button.t-btn.t-jump', 'Jump'), (v) => (t.preload = v)),
      hold(h('button.t-btn.t-flow', 'Flow'), (v) => v && (t.flow = true)), this.tech, hold(this.kick, (v) => v && (t.kick = true)), this.shift,
      hold(h('button.t-btn.t-sm.t-pause', { 'aria-label': 'Pause' }, 'II'), (v) => v && input.fire('pause')), hold(h('button.t-btn.t-sm.t-reset', { 'aria-label': 'Reset to track' }, '↺'), (v) => v && input.fire('reset')),
    );
  }
  show(v: boolean) {
    this.root.hidden = !v;
  }
  update(grounded: boolean, gate: boolean, manual: boolean, solo: boolean, target: boolean) {
    if (this.root.hidden) return;
    this.kick.hidden = solo || gate;
    this.kick.classList.toggle('reach', target);
    if (this.air === grounded) {
      this.air = !grounded;
      this.tech.textContent = this.air ? 'Trick' : 'Tech';
      this.tech.classList.toggle('air', this.air);
    }
    this.shift.hidden = !manual || gate;
  }
}
