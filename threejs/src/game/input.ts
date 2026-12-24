import { approach, clamp, sat } from '../core/math';
import { idle, type Controls, type TrickId } from '../sim/bike';

export type Action = 'gas' | 'brake' | 'left' | 'right' | 'forward' | 'back' | 'preload' | 'flow' | 'tech' | 'kick' | 'up' | 'down' | 'nohander' | 'cancan' | 'seatgrab' | 'superman' | 'spin' | 'reset' | 'camera' | 'lookback' | 'pause';
export const ACTIONS: [Action, string][] = [
  ['gas', 'Throttle'], ['brake', 'Brake'], ['left', 'Steer left'], ['right', 'Steer right'], ['forward', 'Lean forward'], ['back', 'Lean back'], ['preload', 'Preload jump'], ['flow', 'Use Flow'], ['tech', 'Technique'], ['kick', 'Kick'],
  ['nohander', 'No-hander'], ['cancan', 'Can-can'], ['seatgrab', 'Seat grab'], ['superman', 'Superman'], ['spin', '360 (with steer)'], ['up', 'Shift up'], ['down', 'Shift down'], ['reset', 'Reset to track'], ['camera', 'Change camera'], ['lookback', 'Look back'], ['pause', 'Pause'],
];
export const DEFAULT_BINDS: Record<Action, string[]> = {
  gas: ['KeyW'], brake: ['KeyS'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'], forward: ['ArrowUp'], back: ['ArrowDown'], preload: ['Space'], flow: ['ShiftLeft', 'ShiftRight'], tech: ['KeyC'], kick: ['KeyF'],
  nohander: ['Digit1', 'KeyJ'], cancan: ['Digit2', 'KeyK'], seatgrab: ['Digit3', 'KeyL'], superman: ['Digit4', 'KeyI'], spin: ['Digit5', 'KeyU'], up: ['KeyE'], down: ['KeyQ'], reset: ['KeyR'], camera: ['KeyV'], lookback: ['KeyB'], pause: ['Escape', 'KeyP'],
};
const NAMES: Record<string, string> = { ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Space: 'Space', ShiftLeft: 'Shift', ShiftRight: 'Right Shift', Escape: 'Esc', ControlLeft: 'Ctrl', ControlRight: 'Right Ctrl', Enter: 'Enter', AltLeft: 'Alt', AltRight: 'Right Alt', Semicolon: ';', Comma: ',', Period: '.', Slash: '/', Backquote: '`' };
export const keyName = (c: string) => NAMES[c] ?? c.replace(/^(Key|Digit)/, '').replace(/^Numpad/, 'Num ');

export type Device = 'keys' | 'pad' | 'touch';
export type Nav = 'up' | 'down' | 'left' | 'right' | 'ok' | 'back' | 'tabL' | 'tabR';
const PAD_NAMES: Partial<Record<Action, string>> = { gas: 'RT', brake: 'LT', left: 'Left stick', right: 'Left stick', forward: 'Left stick up', back: 'Left stick down', preload: 'A', flow: 'X', tech: 'B', kick: 'Y', nohander: 'Right stick →', cancan: 'Right stick ←', seatgrab: 'Right stick ↓', superman: 'Right stick ↑', spin: 'Y in the air', up: 'RB', down: 'LB', reset: 'View', camera: 'D-pad ↑', lookback: 'D-pad ↓', pause: 'Menu' };

/** Keyboard, gamepad and touch merged into one set of controls. */
export class Input {
  device: Device = matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches ? 'touch' : 'keys';
  binds = DEFAULT_BINDS;
  autoGas = false;
  rumbleOn = true;
  /** Written by the on-screen controls. */
  readonly touch = { x: 0, y: 0, gas: 0, brake: 0, preload: false, flow: false, tech: false, kick: false, trick: null as TrickId | null };
  onAction: (a: Action) => void = () => undefined;
  onNav: (n: Nav) => boolean = () => false;
  onDevice: () => void = () => undefined;
  /** When set, the next key goes here instead (rebinding). */
  capture: ((code: string) => void) | null = null;
  private readonly held = new Set<string>();
  private readonly edge = new Set<Action>();
  private prevPad: boolean[] = [];
  private gas = 0;
  private stickNav = 0;
  private readonly out: Controls = idle();

  constructor() {
    addEventListener('keydown', (e) => {
      if (this.capture) {
        e.preventDefault();
        const c = this.capture;
        this.capture = null;
        c(e.code);
        return;
      }
      const typing = e.target instanceof HTMLInputElement && e.target.type === 'text';
      if (typing && e.code !== 'Escape' && e.code !== 'Enter') return;
      if (e.ctrlKey && e.code !== 'ControlLeft' && e.code !== 'ControlRight') return;
      this.setDevice('keys');
      const nav: Record<string, Nav> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'ok', Escape: 'back' };
      if (nav[e.code] && this.onNav(nav[e.code])) {
        e.preventDefault();
        return;
      }
      this.held.add(e.code);
      if (e.repeat) return;
      for (const [a, codes] of Object.entries(this.binds) as [Action, string[]][])
        if (codes.includes(e.code)) {
          if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
          this.fire(a);
        }
    });
    addEventListener('keyup', (e) => this.held.delete(e.code));
    addEventListener('blur', () => this.clear());
    addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') this.setDevice('touch');
      else if (this.device === 'touch') this.setDevice('keys');
    });
  }
  private setDevice(d: Device) {
    if (d === this.device) return;
    this.device = d;
    this.onDevice();
  }
  /** Forget taps. Keys that are still down keep counting, so a throttle held through loading works at the gate. */
  settle() {
    this.edge.clear();
    this.letGo();
  }
  private letGo() {
    Object.assign(this.touch, { x: 0, y: 0, gas: 0, brake: 0, preload: false, flow: false, tech: false, kick: false, trick: null });
  }
  clear() {
    this.held.clear();
    this.edge.clear();
    this.gas = 0;
    this.letGo();
  }
  fire(a: Action) {
    this.edge.add(a);
    this.onAction(a);
  }
  down(a: Action) {
    return this.binds[a].some((c) => this.held.has(c));
  }
  label(a: Action) {
    return this.device === 'pad' ? (PAD_NAMES[a] ?? '') : this.device === 'touch' ? '' : this.binds[a].map(keyName)[0] ?? '';
  }
  private pad(): Gamepad | null {
    for (const p of navigator.getGamepads?.() ?? []) if (p && p.connected && p.buttons.length >= 12) return p;
    return null;
  }

  /** Call once per rendered frame, before reading controls. */
  poll(dt: number) {
    const p = this.pad();
    if (!p) return;
    const b = p.buttons.map((x) => x.pressed || x.value > 0.5), hit = (i: number) => b[i] && !this.prevPad[i];
    if (b.some((v, i) => v && !this.prevPad[i]) || p.axes.some((v) => Math.abs(v) > 0.6)) this.setDevice('pad');
    const navs: [number, Nav][] = [[12, 'up'], [13, 'down'], [14, 'left'], [15, 'right'], [0, 'ok'], [1, 'back'], [4, 'tabL'], [5, 'tabR']];
    let used = false;
    for (const [i, n] of navs) if (hit(i)) used = this.onNav(n) || used;
    this.stickNav = Math.max(0, this.stickNav - dt);
    const ax = p.axes[0] ?? 0, ay = p.axes[1] ?? 0;
    if (Math.max(Math.abs(ax), Math.abs(ay)) < 0.4) this.stickNav = 0;
    else if (this.stickNav <= 0 && Math.max(Math.abs(ax), Math.abs(ay)) > 0.6) {
      this.stickNav = 0.24;
      this.onNav(Math.abs(ax) > Math.abs(ay) ? (ax > 0 ? 'right' : 'left') : ay > 0 ? 'down' : 'up');
    }
    if (!used) for (const [i, a] of [[2, 'flow'], [1, 'tech'], [3, 'kick'], [5, 'up'], [4, 'down'], [8, 'reset'], [9, 'pause'], [12, 'camera']] as [number, Action][]) if (hit(i)) this.fire(a);
    this.prevPad = b;
  }

  controls(dt: number, grounded: boolean): Controls {
    const o = this.out, t = this.touch, k = (a: Action) => (this.down(a) ? 1 : 0);
    let steer = k('right') - k('left'), lean = k('forward') - k('back'), gas = k('gas'), brake = k('brake');
    let trick: TrickId | null = this.down('nohander') ? 'NO_HANDER' : this.down('cancan') ? 'CAN_CAN' : this.down('seatgrab') ? 'SEAT_GRAB' : this.down('superman') ? 'SUPERMAN' : this.down('spin') ? 'SPIN' : null;
    let preload = this.down('preload');
    const p = this.pad();
    if (p) {
      const dz = (v: number) => (Math.abs(v) < 0.14 ? 0 : (v - Math.sign(v) * 0.14) / 0.86);
      const sx = dz(p.axes[0] ?? 0), sy = dz(p.axes[1] ?? 0), rx = p.axes[2] ?? 0, ry = p.axes[3] ?? 0;
      if (sx) steer = Math.sign(sx) * Math.pow(Math.abs(sx), 1.35);
      if (sy) lean = -sy;
      gas = Math.max(gas, p.buttons[7]?.value ?? 0);
      brake = Math.max(brake, p.buttons[6]?.value ?? 0);
      preload ||= !!p.buttons[0]?.pressed;
      if (Math.hypot(rx, ry) > 0.55) trick = Math.abs(rx) > Math.abs(ry) ? (rx > 0 ? 'NO_HANDER' : 'CAN_CAN') : ry > 0 ? 'SEAT_GRAB' : 'SUPERMAN';
      if (p.buttons[3]?.pressed) trick = 'SPIN';
    }
    if (t.x || t.y) {
      steer = t.x;
      lean = -t.y;
    }
    gas = Math.max(gas, t.gas);
    brake = Math.max(brake, t.brake);
    preload ||= t.preload;
    trick = t.trick ?? trick;
    if (this.autoGas && !brake) gas = Math.max(gas, 1);
    this.gas = gas > this.gas ? approach(this.gas, gas, 7 * dt) : gas;
    o.throttle = sat(this.gas);
    o.brake = sat(brake);
    o.steer = clamp(steer, -1, 1);
    o.lean = clamp(lean, -1, 1);
    o.preload = preload;
    o.trick = grounded ? null : trick;
    o.flow = this.edge.has('flow') || t.flow;
    o.tech = this.edge.has('tech') || t.tech;
    // Y spins the bike in the air and kicks on the ground
    o.kick = (this.edge.has('kick') || t.kick) && !o.trick;
    o.shift = this.edge.has('up') ? 1 : this.edge.has('down') ? -1 : 0;
    t.flow = t.tech = t.kick = false;
    this.edge.clear();
    return o;
  }
  get looking() {
    return this.down('lookback') || !!this.pad()?.buttons[13]?.pressed;
  }

  rumble(strong: number, weak: number, ms: number) {
    if (!this.rumbleOn) return;
    if (this.device === 'pad') {
      const a = (this.pad() as unknown as { vibrationActuator?: { playEffect(t: string, o: object): Promise<unknown> } } | null)?.vibrationActuator;
      void a?.playEffect('dual-rumble', { duration: ms, strongMagnitude: sat(strong), weakMagnitude: sat(weak) }).catch(() => undefined);
    } else if (this.device === 'touch' && strong > 0.5) navigator.vibrate?.(Math.min(40, ms));
  }
}
