/* Train Fitness Ph — main.js
   Vanilla, no dependencies. Everything degrades: without JS the page is
   fully readable (reveals only apply under the .js class set below). */

document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------- header */
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ------------------------------------------------------------ mobile menu */
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');

function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => {
  setMenu(!document.body.classList.contains('menu-open'));
});

menu.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false); // close after navigating
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
    setMenu(false);
    toggle.focus();
  }
});

/* ------------------------------------------------------------ scroll reveal
   One orchestrated system: [data-reveal] elements fade/rise as they enter,
   staggered by their --i custom property. Skipped under reduced motion. */
const revealables = document.querySelectorAll('[data-reveal]');

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealables.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
  );
  revealables.forEach((el) => io.observe(el));
}

/* -------------------------------------------------------------- map embed
   The Google Maps iframe is injected only when the contact section
   approaches the viewport, so it never competes with the initial load.
   Without JS, the facade shows the address and a link to Google Maps. */
const facade = document.getElementById('map');

function loadMap() {
  const frame = document.createElement('iframe');
  frame.src = facade.dataset.mapSrc;
  frame.title = 'Map showing the location of Train Fitness Ph';
  frame.loading = 'lazy';
  frame.referrerPolicy = 'no-referrer-when-downgrade';
  frame.allowFullscreen = true;

  const holder = document.createElement('div');
  holder.className = 'map-frame';
  holder.appendChild(frame);
  facade.replaceWith(holder);
}

if (facade) {
  if ('IntersectionObserver' in window) {
    const mapIo = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          mapIo.disconnect();
          loadMap();
        }
      },
      { rootMargin: '600px 0px' }
    );
    mapIo.observe(facade);
  } else {
    loadMap();
  }
}

/* ------------------------------------------------------------------ footer */
const yearEl = document.querySelector('[data-year]');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
