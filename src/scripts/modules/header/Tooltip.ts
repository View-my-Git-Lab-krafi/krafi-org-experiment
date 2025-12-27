/**
 * Tooltip Module
 * Mouse-following tooltip system for interactive elements
 */
export class Tooltip {
  private tooltip: HTMLElement | null;
  private content: HTMLElement | null;
  private isTouch: boolean = false;

  constructor() {
    this.tooltip = document.getElementById('tooltip');
    this.content = document.getElementById('tooltipContent');
    this.isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }

  public init(): void {
    // Disable tooltips on touch devices
    if (this.isTouch || !this.tooltip || !this.content) {
      return;
    }

    this.setupPositioning();
    this.setupElements();

    console.log('Tooltip initialized');
  }

  private setupPositioning(): void {
    if (!this.tooltip) return;

    // Initialize position
    this.tooltip.style.setProperty('--tooltip-x', '0px');
    this.tooltip.style.setProperty('--tooltip-y', '0px');

    // Track mouse position
    document.addEventListener('mousemove', (e: MouseEvent) => {
      this.tooltip?.style.setProperty('--tooltip-x', `${e.clientX}px`);
      this.tooltip?.style.setProperty('--tooltip-y', `${e.clientY}px`);
    }, { passive: true });
  }

  private setupElements(): void {
    const elements = document.querySelectorAll('[data-tooltip]');

    elements.forEach((element) => {
      element.addEventListener('mouseenter', (e) => this.show(e));
      element.addEventListener('mouseleave', () => this.hide());
    });
  }

  private show(e: Event): void {
    const target = e.currentTarget as HTMLElement;
    const text = target.getAttribute('data-tooltip');

    if (this.tooltip && this.content && text) {
      this.content.textContent = text;
      this.tooltip.classList.add('is-active');
    }
  }

  private hide(): void {
    this.tooltip?.classList.remove('is-active');
  }
}
