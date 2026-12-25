import { afterEach, describe, expect, it, vi } from 'vitest';
import { GameAudio, type Listen } from '../src/audio/audio';
import { makeLoops } from '../src/audio/loops';
import { loopJobs, type Loops } from '../src/audio/synth';
import { clamp, rng } from '../src/core/math';
import { App } from '../src/game/app';
import { defaultProfile } from '../src/game/save';

/** What happens while the game loads. The menu and the film themselves are left out. */
const log = vi.hoisted(() => [] as string[]);
vi.mock('../src/game/paddock', () => ({ Paddock: class {
  frame = () => log.push('first picture');
  dispose = () => undefined;
} }));
vi.mock('../src/film/player', () => ({ FilmPlayer: class {
  load = async () => void log.push('film ready');
  play = async () => void log.push('film');
} }));
vi.mock('../src/ui/film', () => ({ FilmUi: class {
  handOver = () => undefined;
} }));

const RATE = 8000;
const KINDS = ['engine', 'crowd'] as const;
const loopsAt = (rate: number) => {
  const loops: Loops = { engine: [], crowd: [] };
  for (const kind of KINDS) for (const job of loopJobs(kind, rate, loops[kind])) job();
  return loops;
};
const settle = async () => {
  for (let i = 0; i < 20; i++) await new Promise((r) => setTimeout(r, 0));
};

/** The sounds as they were first written down, one sum after the other. The game's own version keeps what repeats, and must not sound any different. */
function plainEngine(sr: number, rpm: number, load: number, r: ReturnType<typeof rng>) {
  const cyc = Math.round((sr * 120) / rpm), count = Math.max(8, Math.round((sr * 1.1) / cyc)), n = cyc * count, out = new Float32Array(n), high = clamp(rpm / 11000, 0, 1);
  const modes = [
    [92, 34, 1.0], [168, 46, 0.82], [287, 62, 0.62 + load * 0.2], [455, 90, 0.4 + load * 0.3], [790, 150, 0.16 + load * 0.3 + high * 0.12], [1340, 260, 0.05 + load * 0.2 + high * 0.14], [2350, 520, 0.02 + load * 0.12 + high * 0.1],
  ];
  for (let c = 0; c < count; c++) {
    const at = c * cyc + Math.round((r.next() - 0.5) * cyc * 0.018), amp = (1 - 0.22 * r.next()) * (load ? 1 : 0.62), pop = !load && r.next() < 0.13 ? 1.7 : 1;
    const ph = modes.map(() => r.next() * 0.5);
    for (let i = 0; i < Math.floor(sr * 0.09); i++) {
      const t = i / sr, u = i - Math.floor(cyc * 0.5);
      let v = 0;
      modes.forEach(([f, k, a], m) => (v += a * Math.exp(-t * k) * Math.sin(6.2832 * f * (1 + 0.16 * Math.exp(-t * 60)) * t + ph[m])));
      v += (r.next() * 2 - 1) * Math.exp(-t * 210) * (0.5 + load * 0.55) * pop;
      if (u > 0 && u < 260) v += (r.next() * 2 - 1) * Math.exp(-u / 46) * 0.13;
      out[(((at + i) % n) + n) % n] += v * amp * pop;
    }
  }
  const pk = out.reduce((a, v) => Math.max(a, Math.abs(v)), 0);
  let dc = 0;
  return out.map((v) => {
    const s = Math.tanh((v / pk) * (1.5 + load * 1.5));
    dc += (s - dc) * 0.002;
    return (s - dc) * 0.8;
  });
}
function plainCrowd(sr: number, sec: number, r: ReturnType<typeof rng>) {
  const n = Math.floor(sec * sr), d = new Float32Array(n);
  for (let v = 0; v < 38; v++) {
    const f0 = r.range(130, 420), f1 = r.range(500, 1100), at = r.range(0, sec), len = r.range(0.4, 1.6), vib = r.range(3, 7), a = r.range(0.3, 1), N = Math.floor(len * sr), o = Math.floor(at * sr);
    for (let i = 0, ph = 0; i < N; i++) {
      const e = Math.sin((Math.PI * i) / N), f = f0 * (1 + 0.05 * Math.sin((i / sr) * vib * 6.28) + 0.1 * e);
      ph += (6.2832 * f) / sr;
      d[(o + i) % n] += a * e * e * (Math.sin(ph) * 0.4 + Math.sin(ph * 2) * 0.28 + Math.sin(ph * Math.max(1, Math.round(f1 / f0))) * 0.4) * 0.05;
    }
  }
  for (let i = 0, l = 0, h = 0; i < n; i++) {
    l += (r.next() * 2 - 1 - l) * 0.12;
    h += (l - h) * 0.02;
    d[i] += (l - h) * 0.3 * (0.8 + 0.2 * Math.sin((i / n) * 6.2832 * 3));
  }
  return d;
}

/** Just enough of a browser's sound for the game to switch on. It notes the length of every loop that is played. */
function browser(sampleRate: number) {
  const played: { length: number; channels: number }[] = [], param = () => ({ value: 0, setTargetAtTime: vi.fn(), setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() });
  const node = () => ({
    gain: param(), frequency: param(), detune: param(), Q: param(), pan: param(), threshold: param(), ratio: param(), attack: param(), release: param(), playbackRate: param(), delayTime: param(), buffer: null as never as { length: number; channels: number }, loop: false,
    connect: <T>(to: T) => to, stop: vi.fn(), start() {
      if (this.loop) played.push(this.buffer);
    },
  });
  vi.stubGlobal('window', {
    setInterval: () => 1, AudioContext: class {
      state = 'running';
      currentTime = 0;
      sampleRate = sampleRate;
      destination = node();
      constructor() {
        for (const k of ['Gain', 'BiquadFilter', 'StereoPanner', 'BufferSource', 'DynamicsCompressor', 'WaveShaper', 'Delay', 'Oscillator', 'Convolver']) Object.assign(this, { [`create${k}`]: node });
      }
      createBuffer(channels: number, length: number) {
        const data = Array.from({ length: channels }, () => new Float32Array(length));
        return { channels, length, duration: length / sampleRate, getChannelData: (i: number) => data[i], copyToChannel: (d: Float32Array, i: number) => data[i].set(d) };
      }
    },
  });
  vi.stubGlobal('document', { hidden: false, addEventListener: vi.fn() });
  return played;
}
/** Stands in for the helpers. `answer` has the ones in a list, or all of them, send what they were asked for. */
function helper() {
  const made = loopsAt(RATE), each: Record<'answer' | 'fail', () => void>[] = [];
  const log = { asked: [] as string[], stopped: 0, answer: (...which: number[]) => (which.length ? which.map((i) => each[i]) : each).forEach((w) => w.answer()), fail: () => each.forEach((w) => w.fail()) };
  vi.stubGlobal('Worker', class {
    onmessage?: (e: unknown) => void;
    onerror?: (e: unknown) => void;
    postMessage({ kind, rate }: { kind: keyof Loops; rate: number }) {
      log.asked.push(`${kind} ${rate}`);
      each.push({ answer: () => this.onmessage!({ data: made[kind] }), fail: () => this.onerror!({ message: 'no such file' }) });
    }
    terminate() {
      log.stopped++;
    }
  });
  return log;
}
const riding: Listen = { rpm: 0.5, throttle: 1, speed: 20, grounded: true, surface: 'LOAM', spin: 0, slide: 0, boost: false, crashed: false, helmet: false, crowd: 1, rain: 0, wind: 0, others: [{ rpm: 0.5, throttle: 1, dist: 5, pan: 0, closing: 0 }] };

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('the long sounds', () => {
  it('are the same to the last bit as working out every sum afresh', () => {
    for (const sr of [RATE, 11025]) {
      const got = loopsAt(sr), r = rng(3), r2 = rng(77);
      expect(got.engine.map((b) => b.rpm)).toEqual([1900, 3600, 5800, 8200, 10600]);
      for (const b of got.engine) for (const [d, load] of [[b.on, 1], [b.off, 0]] as const) expect(Buffer.from(d.buffer).equals(Buffer.from(plainEngine(sr, b.rpm, load, r).buffer))).toBe(true);
      expect(got.crowd.length).toBe(2);
      for (const d of got.crowd) expect(Buffer.from(d.buffer).equals(Buffer.from(plainCrowd(sr, 6, r2).buffer))).toBe(true);
    }
  });

  it('come from the helper, or from the page when it cannot start or breaks', async () => {
    const want = loopsAt(RATE), quiet = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const both = () => Promise.all(KINDS.map((k) => makeLoops(k, RATE))), all = KINDS.map((k) => want[k]);
    let h = helper(), got = both();
    h.answer();
    expect(await got).toEqual(all);
    expect([h.asked, h.stopped, quiet.mock.calls.length]).toEqual([['engine 8000', 'crowd 8000'], 2, 0]);
    h = helper();
    got = both();
    h.fail();
    expect(await got).toEqual(all);
    expect(h.stopped).toBe(2);
    vi.stubGlobal('Worker', undefined);
    expect(await both()).toEqual(all);
    expect(quiet).toHaveBeenCalledTimes(4);
  });

  it('are made ahead of the first press, which does not wait for them', async () => {
    const played = browser(48000), h = helper(), a = new GameAudio();
    a.prepare();
    a.prepare();
    expect(h.asked).toEqual(['engine 48000', 'crowd 48000']);
    a.riding(true);
    a.unlock();
    // wind, tyres, grit and rain play at once, and the game carries on without the rest
    expect(played.length).toBe(4);
    a.update(riding, 0.016);
    a.ui();
    // five engine sounds on and off the throttle, and three of them for each of three rivals
    h.answer(0);
    await settle();
    expect(played.length).toBe(4 + 10 + 18);
    a.update(riding, 0.016);
    h.answer(1);
    await settle();
    expect(played.length).toBe(4 + 10 + 18 + 1);
    expect(played.at(-1)!.channels).toBe(2);
    a.update(riding, 0.016);
    a.unlock();
    a.prepare();
    await settle();
    expect([h.asked.length, played.length]).toEqual([2, 33]);
  });

  it('are asked for once the player can press something, so that they do not hold up the first picture', async () => {
    vi.stubGlobal('requestAnimationFrame', (f: () => void) => setTimeout(f, 0));
    vi.stubGlobal('document', { querySelector: () => null });
    const app: App = Object.assign(Object.create(App.prototype), {
      stamp: 0, world: { id: 'QUARRY' }, profile: defaultProfile(), enter: async () => undefined, warm: async () => void log.push('shaders ready'),
      endSession: () => undefined, lookAhead: async () => undefined, save: () => undefined,
      audio: { intensity: () => undefined, reprise: () => undefined, prepare: () => log.push('sounds') },
      stage: { fx: { marks: { clear: () => undefined } }, pace: { settle: () => undefined }, send: async () => undefined },
      ui: { loading: () => undefined, close: () => undefined, home: () => log.push('menu'), pressStart: async () => void log.push('press any key') },
    });
    log.length = 0;
    await app.toMenu(true);
    expect(log).toEqual(['shaders ready', 'first picture', 'menu', 'sounds']);
    log.length = 0;
    await app.watch('opening', true);
    expect(log.slice(0, 4)).toEqual(['film ready', 'sounds', 'press any key', 'film']);
  });

  it('are made again for a sound card that takes a different number of samples', async () => {
    const played = browser(44100), h = helper(), a = new GameAudio();
    a.prepare();
    a.unlock();
    a.prepare();
    expect(h.asked).toEqual(['engine 48000', 'crowd 48000', 'engine 44100', 'crowd 44100']);
    h.answer(0, 1);
    await settle();
    expect(played.length).toBe(4);
    h.answer(2, 3);
    await settle();
    expect(played.length).toBe(33);
  });

  it('are still made when nothing asked for them ahead of time, and never without sound', async () => {
    const played = browser(48000), h = helper(), a = new GameAudio();
    a.unlock();
    h.answer();
    await settle();
    expect([h.asked.length, played.length]).toEqual([2, 33]);
    vi.stubGlobal('window', {});
    const silent = new GameAudio();
    silent.prepare();
    silent.unlock();
    expect(h.asked.length).toBe(2);
  });
});
