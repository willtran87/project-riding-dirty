import { h } from './dom';

/** Everything the opening puts over the picture: black, bars, the title and the way out. */
export class FilmUi {
  readonly root = h('div.film', { hidden: true });
  private readonly black = h('div.f-black');
  private readonly mark = h('div.f-title', { 'aria-hidden': 'true' }, h('span', 'Riding'), h('span', 'Dirty'));
  private readonly out: HTMLElement;

  constructor(parent: HTMLElement, private readonly onSkip: () => void) {
    this.out = h('button.f-skip', { type: 'button', onclick: () => this.onSkip() }, 'Skip');
    this.root.append(this.black, h('i.f-bar'), h('i.f-bar.low'), this.mark, this.out);
    parent.append(this.root);
  }

  open() {
    this.root.hidden = false;
    this.dark(true);
    void this.root.offsetWidth;
    this.root.classList.add('on');
  }
  dark(on: boolean, soft = false) {
    this.black.classList.toggle('soft', soft);
    this.black.classList.toggle('in', on);
  }
  title(on: boolean) {
    this.mark.classList.toggle('in', on);
  }
  /** Slides the title into the menu's own and gets out of the way. */
  async handOver(to: Element | null) {
    this.root.classList.remove('on');
    this.out.hidden = true;
    if (!to || !this.mark.classList.contains('in')) {
      this.dark(false, true);
      await new Promise((r) => setTimeout(r, 420));
      return this.close();
    }
    const a = this.mark.getBoundingClientRect(), b = to.getBoundingClientRect(), k = b.width / a.width;
    this.mark.classList.add('go');
    this.mark.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${k})`;
    this.dark(false, true);
    await new Promise((r) => setTimeout(r, 900));
    this.close();
  }
  close() {
    this.root.remove();
  }
}
