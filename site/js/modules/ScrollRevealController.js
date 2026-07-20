/**
 * One orchestrated reveal system: [data-reveal] elements fade/rise as they
 * enter the viewport, staggered by their --i custom property. Skipped
 * entirely under reduced motion or without IntersectionObserver support.
 */
export class ScrollRevealController {
  constructor(elements, { reduceMotion = false, rootMargin = '0px 0px -10% 0px', threshold = 0.1 } = {}) {
    this.elements = elements;
    this.reduceMotion = reduceMotion;
    this.rootMargin = rootMargin;
    this.threshold = threshold;
  }

  init() {
    if (this.reduceMotion || !('IntersectionObserver' in window)) {
      this.elements.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: this.rootMargin, threshold: this.threshold }
    );

    this.elements.forEach((el) => observer.observe(el));
  }
}
