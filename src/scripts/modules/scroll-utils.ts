/**
 * Scroll Utilities Module
 * 
 * Handles scroll-based effects including the scroll progress indicator
 * and header state management. This module uses requestAnimationFrame
 * for performance-optimized scroll handling.
 * 
 * @author Krafi Development Team
 * @version 1.0.0
 * @created 2025-12-28
 * @lastModified 2025-12-28
 * @copyright © 2025 Krafi. All rights reserved.
 * 
 * @example
 * ```typescript
 * import { ScrollUtilities } from '../modules/scroll-utils.ts';
 * 
 * const scrollUtils = new ScrollUtilities();
 * scrollUtils.init();
 * ```
 */

/**
 * ScrollUtilities manages scroll-based visual effects for the application.
 * It provides a scroll progress indicator at the top of the page and
 * manages header state based on scroll position.
 * 
 * The class uses requestAnimationFrame for smooth, performant scroll handling
 * that won't block the main thread during scrolling.
 * 
 * @example
 * ```typescript
 * const scrollUtils = new ScrollUtilities();
 * scrollUtils.init();
 * ```
 */
export class ScrollUtilities {
  /** The scroll progress indicator element at the top of the page */
  private scrollIndicator: HTMLElement | null = null;
  
  /** The site header element for scroll-based state changes */
  private header: HTMLElement | null = null;
  
  /** Flag to prevent excessive frame updates (throttling) */
  private ticking = false;
  
  /** Cached document scroll height for performance */
  private scrollHeight = 0;
  
  /** Cached window inner height for performance */
  private windowHeight = 0;
  
  /**
   * Initializes the scroll utilities by caching elements, calculating
   * dimensions, and setting up scroll event listeners.
   * 
   * @returns {void}
   */
  init(): void {
    this.cacheElements();
    this.updateDimensions();
    this.setupScrollEffects();
    window.addEventListener('resize', () => this.updateDimensions(), { passive: true });
  }
  
  /**
   * Caches references to scroll-related DOM elements.
   * These elements are retrieved once during initialization for efficiency.
   * 
   * @returns {void}
   * @private
   */
  private cacheElements(): void {
    this.scrollIndicator = document.getElementById('scrollIndicator');
    this.header = document.getElementById('siteHeader');
  }
  
  /**
   * Updates cached dimension values for scroll calculations.
   * This should be called on initialization and window resize events.
   * 
   * The scroll height and window height are cached to avoid repeated
   * DOM reads during scroll events, which can impact performance.
   * 
   * @returns {void}
   * @private
   */
  private updateDimensions(): void {
    this.scrollHeight = document.documentElement.scrollHeight;
    this.windowHeight = window.innerHeight;
  }
  
  /**
   * Sets up scroll-based effects using requestAnimationFrame for performance.
   * This method handles both the scroll progress indicator and header state.
   * 
   * The scroll handler uses a throttling pattern via the ticking flag
   * to ensure scroll updates don't overwhelm the browser's rendering cycle.
   * 
   * @returns {void}
   * @private
   */
  private setupScrollEffects(): void {
    const handleScroll = () => {
      // Throttle updates using requestAnimationFrame for smooth performance
      if (!this.ticking) {
        requestAnimationFrame(() => {
          const currentScroll = window.pageYOffset;
          
          // Calculate and update scroll progress indicator
          // Using cached dimensions avoids repeated DOM reads
          const scrollPercent = (currentScroll / (this.scrollHeight - this.windowHeight)) * 100;
          if (this.scrollIndicator) {
            this.scrollIndicator.style.width = `${Math.min(scrollPercent, 100)}%`;
            // Update ARIA value for screen reader accessibility
            this.scrollIndicator.setAttribute('aria-valuenow', String(Math.round(scrollPercent)));
          }
          
          // Update header state based on scroll position
          // The header receives a scrolled attribute when past the threshold
          if (this.header) {
            if (currentScroll > 50) {
              this.header.dataset.scrolled = 'true';
            } else {
              delete this.header.dataset.scrolled;
            }
          }
          
          this.ticking = false;
        });
        this.ticking = true;
      }
    };
    
    // Use passive listener for better scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true });
  }
}
