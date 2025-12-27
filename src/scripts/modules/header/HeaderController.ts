/**
 * Header Controller Module
 * Handles header scroll detection and state management
 */
export class HeaderController {
  private header: HTMLElement | null;
  private lastScrollY: number = 0;
  private isScrolled: boolean = false;
  private scrollThreshold: number;

  constructor(scrollThreshold: number = 50) {
    this.header = document.getElementById('siteHeader');
    this.scrollThreshold = scrollThreshold;
  }

  public init(): void {
    if (!this.header) {
      console.log('HeaderController: No header element found');
      return;
    }

    this.setupScrollDetection();
    console.log('HeaderController initialized');
  }

  private setupScrollDetection(): void {
    const updateScrollState = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > this.scrollThreshold && !this.isScrolled) {
        this.isScrolled = true;
        this.header?.setAttribute('data-scrolled', 'true');
      } else if (currentScrollY <= this.scrollThreshold && this.isScrolled) {
        this.isScrolled = false;
        this.header?.removeAttribute('data-scrolled');
      }

      this.lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
  }

  public getHeader(): HTMLElement | null {
    return this.header;
  }

  public isHeaderScrolled(): boolean {
    return this.isScrolled;
  }
}
