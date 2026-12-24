/** Frame time worth aiming for, the one that counts as falling behind, and how small the picture may get. */
const TARGET = 1 / 60, SLOW = 1 / 47, SMALLEST = 0.55;
/** Seconds averaged before deciding anything, and seconds ignored after a change while its buffers are made and older frames drain. */
const WINDOW = 0.8, SETTLE = 0.35;
/** Seconds before a step that did not work out is tried again. Doubles with every failure. */
const DOWN = 20, UP = 6, LONGEST = 160;

/**
 * Chooses how much of the full resolution to draw at. Every step is a trial: a smaller picture stays only if frames got quicker,
 * so a busy processor or a screen capped at 30 never costs sharpness, and a larger one stays only if frames did not slow down.
 */
export class Pace {
  scale = 1;
  private time = 0;
  private frames = 0;
  private skip = 0;
  private late = 0;
  /** Quickest pace seen, never counted as quicker than the target. */
  private best = Infinity;
  private trial: { from: number; mean: number } | null = null;
  private downIn = 0;
  private upIn = UP;
  private downWait = DOWN;
  private upWait = UP;

  /** Full resolution again, as for a new graphics setting. */
  reset() {
    this.scale = 1;
    this.settle();
  }
  /** Conditions changed, as for a new race: keep the resolution but forget what did not work before. */
  settle() {
    this.clear();
    this.trial = null;
    this.late = this.downIn = 0;
    this.upIn = this.upWait = UP;
    this.downWait = DOWN;
  }
  private clear() {
    this.time = this.frames = 0;
  }
  private to(scale: number) {
    this.scale = scale;
    this.skip = SETTLE;
    this.clear();
  }

  /** Call once a frame with the seconds since the last one. */
  frame(dt: number) {
    // a hitch, or a tab that was hidden, says nothing about resolution
    if (dt > 0.2) return;
    this.downIn -= dt;
    this.upIn -= dt;
    if (this.skip > 0) {
      this.skip -= dt;
      return;
    }
    this.time += dt;
    this.frames++;
    if (this.time < WINDOW) return;
    const mean = this.time / this.frames, t = this.trial;
    this.clear();
    this.trial = null;
    this.best = Math.min(this.best, Math.max(mean, TARGET));
    if (t && this.scale < t.from && mean > t.mean * 0.94) {
      this.downIn = this.downWait;
      this.downWait = Math.min(LONGEST, this.downWait * 2);
      return this.to(t.from);
    }
    if (t && this.scale > t.from && (mean > SLOW || mean > t.mean * 1.06)) {
      this.upIn = this.upWait = Math.min(LONGEST, this.upWait * 2);
      return this.to(t.from);
    }
    if (t) this.downWait = DOWN;
    if (mean > SLOW) {
      if (++this.late < 2 || this.downIn > 0 || this.scale <= SMALLEST) return;
      this.trial = { from: this.scale, mean };
      this.upIn = this.upWait;
      // cost follows the number of pixels, so the square root is about how far to go
      return this.to(Math.max(SMALLEST, this.scale * Math.min(0.9, Math.max(0.72, Math.sqrt(TARGET / mean)))));
    }
    this.late = 0;
    if (this.scale < 1 && this.upIn <= 0 && mean < this.best * 1.04) {
      this.trial = { from: this.scale, mean };
      this.to(Math.min(1, this.scale + 0.1));
    }
  }
}
