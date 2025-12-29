/**
 * Mobile Navigation Module
 * 
 * Handles mobile menu toggle, open/close behavior, and focus management
 * for responsive navigation. This module provides a fully accessible
 * mobile navigation experience with proper ARIA attribute management.
 * 
 * @author Krafi Development Team
 * @version 1.0.0
 * @created 2025-12-28
 * @lastModified 2025-12-28
 * @copyright © 2025 Krafi. All rights reserved.
 * 
 * Dependencies:
 * - ../utils/dom: DOM manipulation utilities (setState, getState)
 * 
 * @example
 * ```typescript
 * import { MobileNavigation } from '../modules/mobile-nav.ts';
 * 
 * const nav = new MobileNavigation();
 * nav.init();
 * ```
 */

import { setState, getState } from '../utils/dom.js';

/**
 * MobileNavigation manages the mobile hamburger menu functionality.
 * It handles opening, closing, focus management, and accessibility features.
 * The class ensures proper keyboard navigation and screen reader support.
 * 
 * @example
 * ```typescript
 * const mobileNav = new MobileNavigation();
 * mobileNav.init();
 * ```
 */
export class MobileNavigation {
  /** The mobile menu toggle button (hamburger menu) */
  private toggle: HTMLElement | null = null;
  
  /** The mobile navigation container */
  private nav: HTMLElement | null = null;
  
  /** The overlay that appears behind the open menu */
  private overlay: HTMLElement | null = null;
  
  /** The site header element */
  private header: HTMLElement | null = null;
  
  /** The menu open icon element for visual state updates */
  private toggleIcon: HTMLElement | null = null;
  
  /** The element that was focused before the menu opened (for focus restoration) */
  private lastFocusedElement: HTMLElement | null = null;
  
  /** Array of focusable elements within the navigation for keyboard navigation */
  private focusableElements: HTMLElement[] = [];
  
  /**
   * Initializes the mobile navigation by caching DOM elements and setting up
   * event listeners. If required elements are not found, initialization is skipped.
   * 
   * @returns {void}
   */
  init(): void {
    this.cacheElements();
    
    if (!this.toggle || !this.nav || !this.overlay) {
      return;
    }
    
    this.setupEventListeners();
  }
  
  /**
   * Caches references to mobile navigation DOM elements.
   * These elements are retrieved once during initialization for performance.
   * 
   * @returns {void}
   * @private
   */
  private cacheElements(): void {
    this.toggle = document.getElementById('mobileToggle');
    this.nav = document.getElementById('mobileMenu');
    this.overlay = document.getElementById('mobileOverlay');
    this.header = document.getElementById('siteHeader');
    this.toggleIcon = this.toggle?.querySelector('.mobile-toggle__icon--open') as HTMLElement || null;
  }
  
  /**
   * Sets up all event listeners for the mobile navigation functionality.
   * Includes the toggle button, overlay click, Escape key, and link clicks.
   * 
   * @returns {void}
   * @private
   */
  private setupEventListeners(): void {
    // Add toggle event listener
    this.toggle?.addEventListener('click', () => this.toggleNav());
    
    // Add overlay click listener
    this.overlay?.addEventListener('click', () => this.closeNav());
    
    // Close on Escape key - provides keyboard accessibility
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Escape' && getState(this.nav) === 'open') {
        this.closeNav();
      }
    });
    
    // Close on link click - navigation closes when user selects a link
    const links = this.nav?.querySelectorAll('a');
    links?.forEach((link) => {
      link.addEventListener('click', () => this.closeNav(), { once: true });
    });
  }
  
  /**
   * Updates the cached list of focusable elements within the navigation.
   * This is used for keyboard navigation trapping within the menu.
   * 
   * @returns {void}
   * @private
   */
  private updateFocusableElements(): void {
    if (!this.nav) return;
    // Selector includes all elements that can receive focus
    const selector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    this.focusableElements = Array.from(this.nav.querySelectorAll(selector)) as HTMLElement[];
  }
  
  /**
   * Toggles the mobile navigation between open and closed states.
   * This is the primary method called when the hamburger menu is clicked.
   * 
   * @returns {void}
   * @public
   */
  private toggleNav(): void {
    const isOpen = getState(this.nav) === 'open';
    if (isOpen) {
      this.closeNav();
    } else {
      this.openNav();
    }
  }
  
  /**
   * Opens the mobile navigation menu with proper accessibility features.
   * This method handles focus management, ARIA updates, and scroll locking.
   * 
   * @returns {void}
   * @private
   */
  private openNav(): void {
    if (!this.nav || !this.overlay || !this.toggle) return;
    
    // Save the currently focused element to restore focus when closing
    this.lastFocusedElement = document.activeElement as HTMLElement;
    
    // Set states to trigger CSS transitions and visibility
    setState(this.nav, 'open');
    setState(this.overlay, 'active');
    if (this.header) setState(this.header, 'nav-open');
    
    // Update ARIA attribute for accessibility
    this.toggle.setAttribute('aria-expanded', 'true');
    if (this.toggleIcon) setState(this.toggleIcon, 'active');
    
    // Lock body scroll to prevent background scrolling
    document.body.style.overflow = 'hidden';
    
    // Update focusable elements and focus the first one
    this.updateFocusableElements();
    if (this.focusableElements.length > 0) {
      setTimeout(() => this.focusableElements[0].focus(), 100);
    }
  }
  
  /**
   * Closes the mobile navigation menu and restores the previous state.
   * This includes clearing states, restoring scroll, and returning focus.
   * 
   * @returns {void}
   * @private
   */
  private closeNav(): void {
    if (!this.nav || !this.overlay || !this.toggle) return;
    
    // Clear all visual states
    setState(this.nav, null);
    setState(this.overlay, null);
    if (this.header) setState(this.header, null);
    
    // Update ARIA attribute for accessibility
    this.toggle.setAttribute('aria-expanded', 'false');
    if (this.toggleIcon) setState(this.toggleIcon, null);
    
    // Restore body scroll
    document.body.style.overflow = '';
    
    // Restore focus to the element that opened the menu
    if (this.lastFocusedElement) {
      this.lastFocusedElement.focus();
    }
  }
}
