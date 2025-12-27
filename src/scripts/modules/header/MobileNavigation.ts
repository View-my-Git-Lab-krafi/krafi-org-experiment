/**
 * Mobile Navigation Module
 * Handles mobile menu toggle, overlay, scroll lock, and accessibility
 */
export class MobileNavigation {
  private header: HTMLElement | null;
  private toggle: HTMLElement | null;
  private overlay: HTMLElement | null;
  private menu: HTMLElement | null;
  private scrollY: number = 0;
  private isLocked: boolean = false;

  constructor() {
    this.header = document.getElementById('siteHeader');
    this.toggle = document.getElementById('mobileToggle');
    this.overlay = document.getElementById('mobileOverlay');
    this.menu = document.getElementById('mobileMenu');
  }

  public init(): void {
    if (!this.toggle || !this.overlay || !this.menu || !this.header) {
      return;
    }

    this.setupToggle();
    this.setupOverlay();
    this.setupKeyboard();
    this.setupLinks();

    console.log('MobileNavigation initialized');
  }

  private setupToggle(): void {
    if (!this.toggle) return;

    // Support both click and touch
    this.toggle.addEventListener('click', () => this.toggleNav());
  }

  private setupOverlay(): void {
    if (!this.overlay) return;
    this.overlay.addEventListener('click', () => this.closeNav());
  }

  private setupKeyboard(): void {
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.closeNav();
      }
    });
  }

  private setupLinks(): void {
    if (!this.menu) return;

    this.menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => this.closeNav());
      link.addEventListener('touchend', () => {
        setTimeout(() => this.closeNav(), 100);
      }, { passive: true });
    });
  }

  private isOpen(): boolean {
    return this.header?.getAttribute('data-mobile-open') === 'true';
  }

  private toggleNav(): void {
    if (this.isOpen()) {
      this.closeNav();
    } else {
      this.openNav();
    }
  }

  private openNav(): void {
    if (!this.header || !this.toggle || !this.menu) return;

    this.lockScroll();
    this.header.setAttribute('data-mobile-open', 'true');
    this.toggle.setAttribute('aria-expanded', 'true');

    // Focus first focusable element
    const firstFocusable = this.menu.querySelector<HTMLElement>(
      'a, button, input, [tabindex]:not([tabindex="-1"])'
    );
    firstFocusable?.focus();
  }

  private closeNav(): void {
    if (!this.header || !this.toggle) return;

    this.header.removeAttribute('data-mobile-open');
    this.toggle.setAttribute('aria-expanded', 'false');
    this.unlockScroll();
    this.toggle.focus();
  }

  private lockScroll(): void {
    if (this.isLocked) return;
    this.isLocked = true;
    this.scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${this.scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  }

  private unlockScroll(): void {
    if (!this.isLocked) return;
    this.isLocked = false;
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    window.scrollTo(0, this.scrollY);
  }
}
