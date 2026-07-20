import { BrandConfig } from './config/BrandConfig.js';
import { HeaderScrollController } from './modules/HeaderScrollController.js';
import { NavigationController } from './modules/NavigationController.js';
import { ScrollRevealController } from './modules/ScrollRevealController.js';
import { MapLoader } from './modules/MapLoader.js';

/**
 * Entry point: wires up every page controller. Vanilla, no dependencies.
 * Everything degrades — without JS the page is fully readable (reveals
 * only apply under the .js class this class sets on init).
 */
export class App {
  constructor(doc = document) {
    this.doc = doc;
    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  init() {
    this.doc.documentElement.classList.add('js');

    new HeaderScrollController(this.doc.querySelector('.site-header')).init();

    new NavigationController(
      this.doc.querySelector('.nav-toggle'),
      this.doc.getElementById('nav-menu')
    ).init();

    new ScrollRevealController(this.doc.querySelectorAll('[data-reveal]'), {
      reduceMotion: this.reduceMotion,
    }).init();

    new MapLoader(this.doc.getElementById('map'), BrandConfig).init();

    this.setFooterYear();
  }

  setFooterYear() {
    const yearEl = this.doc.querySelector('[data-year]');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }
}
