/**
 * Toggles the fixed header's "scrolled" background/border once the page
 * has moved past a small threshold.
 */
export class HeaderScrollController {
  constructor(header, { threshold = 24 } = {}) {
    this.header = header;
    this.threshold = threshold;
    this.onScroll = this.onScroll.bind(this);
  }

  init() {
    if (!this.header) return;
    this.onScroll();
    window.addEventListener('scroll', this.onScroll, { passive: true });
  }

  onScroll() {
    this.header.classList.toggle('is-scrolled', window.scrollY > this.threshold);
  }
}
