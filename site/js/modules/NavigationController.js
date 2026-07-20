/**
 * Mobile nav: toggle button, close-on-link-click, Escape-to-close with
 * focus returned to the toggle.
 */
export class NavigationController {
  constructor(toggle, menu) {
    this.toggle = toggle;
    this.menu = menu;
    this.onToggleClick = this.onToggleClick.bind(this);
    this.onMenuClick = this.onMenuClick.bind(this);
    this.onKeydown = this.onKeydown.bind(this);
  }

  init() {
    if (!this.toggle || !this.menu) return;
    this.toggle.addEventListener('click', this.onToggleClick);
    this.menu.addEventListener('click', this.onMenuClick);
    document.addEventListener('keydown', this.onKeydown);
  }

  isOpen() {
    return document.body.classList.contains('menu-open');
  }

  setOpen(open) {
    document.body.classList.toggle('menu-open', open);
    this.toggle.setAttribute('aria-expanded', String(open));
  }

  onToggleClick() {
    this.setOpen(!this.isOpen());
  }

  onMenuClick(event) {
    if (event.target.closest('a')) this.setOpen(false);
  }

  onKeydown(event) {
    if (event.key === 'Escape' && this.isOpen()) {
      this.setOpen(false);
      this.toggle.focus();
    }
  }
}
