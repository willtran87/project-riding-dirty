/** The best rate worth aiming for, in seconds a frame. */
const AIM = 1 / 60;
const LOW = 0.55, CUT = 0.12, PATIENCE = 1.6;

/**
 * Decides how sharp to draw. A machine that cannot keep up gets fewer pixels, but a screen that only shows
 * 30 frames a second is not a slow machine, and drawing less would not help it.
 */
export class Pace {
  /** How long the screen takes over a frame when there is nothing to draw. */
  private screen = AIM;
  /** What to expect of a frame: longer than that when something out of reach is holding them up. */
  private beat = AIM;
  /** Seconds of late frames to put up with before cutting. */
  private patience = PATIENCE;
  private readonly idle: number[] = [];
  private slow = 0;
  private quick = 0;
  private sum = 0;
  private n = 0;
  /** What a frame took before anything was cut. */
  private first = 0;

  /** A frame with nothing to draw, such as on a loading screen: that is the screen's own pace. */
  rest(dt: number) {
    if (dt <= 0 || dt > 0.06) return;
    this.idle.push(dt);
    if (this.idle.length < 24) return;
    // loading makes some of them late, never early
    this.idle.sort((a, b) => a - b);
    this.screen = this.beat = Math.max(AIM, this.idle[2]);
    this.idle.length = 0;
    this.patience = PATIENCE;
  }
  /** A drawn frame. Takes the sharpness it was drawn at and gives the one to use next. */
  frame(dt: number, res: number) {
    if (dt > 0.2) return res;
    this.quick = dt < this.beat * 0.8 ? this.quick + 1 : 0;
    if (this.quick > 8) {
      // whatever held them up is gone, or this is now a faster screen
      if (dt < this.screen * 0.8) this.screen = AIM;
      this.beat = this.screen;
      this.quick = 0;
    }
    this.slow = Math.max(0, this.slow + (dt > this.beat * 1.28 ? dt : -dt * 0.5));
    this.sum = this.slow && this.sum + dt;
    this.n = this.slow && this.n + 1;
    if (this.slow <= this.patience) return res;
    const mean = this.sum / this.n;
    this.slow = this.sum = this.n = 0;
    if (res > 0.99 || !this.first) this.first = mean;
    if (res > LOW + 0.01) return Math.max(LOW, res - CUT);
    if (mean < this.first * 0.9) return res;
    // drawing less changed nothing, so something else sets the pace: go back to a sharp picture and leave it be
    this.beat = mean;
    this.patience *= 8;
    return 1;
  }
}
