/**
 * Single source of truth for the brand facts JavaScript itself needs.
 * Page content stays static in index.html (server-rendered, SEO-visible);
 * this only covers the handful of values that are wired up at runtime.
 */
export const BrandConfig = Object.freeze({
  name: 'Roshan Gym',
  mapQuery: 'Roshan Gym, 2910 Juan Luna St. corner Bontoc St., Gagalangin, Tondo, Manila',
});
