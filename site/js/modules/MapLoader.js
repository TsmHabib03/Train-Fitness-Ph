/**
 * Lazily injects the Google Maps iframe once the contact section
 * approaches the viewport, so it never competes with the initial load.
 * Without JS, the facade shows the address and a link to Google Maps.
 */
export class MapLoader {
  constructor(facade, brand, { rootMargin = '600px 0px' } = {}) {
    this.facade = facade;
    this.brand = brand;
    this.rootMargin = rootMargin;
  }

  init() {
    if (!this.facade) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            this.load();
          }
        },
        { rootMargin: this.rootMargin }
      );
      observer.observe(this.facade);
    } else {
      this.load();
    }
  }

  load() {
    const frame = document.createElement('iframe');
    frame.src = this.facade.dataset.mapSrc;
    frame.title = `Map showing the location of ${this.brand.name}`;
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    frame.allowFullscreen = true;

    const holder = document.createElement('div');
    holder.className = 'map-frame';
    holder.appendChild(frame);
    this.facade.replaceWith(holder);
  }
}
