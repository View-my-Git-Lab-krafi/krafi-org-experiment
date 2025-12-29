/**
 * Accessibility Module
 * 
 * Manages the accessibility menu, font loading, and user preference settings
 * for the application. This module provides functionality for users to customize
 * their experience including font families, font styles, and accessibility features.
 * 
 * @author Krafi Development Team
 * @version 1.0.0
 * @created 2025-12-28
 * @lastModified 2025-12-28
 * @copyright © 2025 Krafi. All rights reserved.
 * 
 * Dependencies:
 * - ../config/fonts: Font family and style definitions
 * - ../utils/dom: DOM manipulation utilities
 * 
 * @example
 * ```typescript
 * import { AccessibilityManager } from '../modules/accessibility.ts';
 * 
 * const a11y = new AccessibilityManager();
 * a11y.init();
 * ```
 */

import { applyFontFamily, applyFontStyle, fontFamilies, fontStyles } from '../config/fonts.js';
import { setState } from '../utils/dom.js';

/**
 * Interface representing the current accessibility settings state.
 * Tracks user preferences for motion reduction and high contrast mode.
 */
export interface AccessibilitySettings {
  /** Whether the user prefers reduced motion animations */
  reduceMotion: boolean;
  
  /** Whether high contrast mode is enabled */
  highContrast: boolean;
}

/**
 * AccessibilityManager handles all accessibility-related functionality
 * including the accessibility menu, font switching, and screen reader announcements.
 * 
 * @example
 * ```typescript
 * const manager = new AccessibilityManager();
 * manager.init();
 * ```
 */
export class AccessibilityManager {
  /** The accessibility menu container element */
  private menu: HTMLElement | null = null;
  
  /** The main accessibility toggle button */
  private toggle: HTMLElement | null = null;
  
  /** The mobile accessibility toggle button */
  private mobileToggle: HTMLElement | null = null;
  
  /** The close button within the accessibility menu */
  private close: HTMLElement | null = null;
  
  /** The reset button to restore default settings */
  private reset: HTMLElement | null = null;
  
  /** The backdrop overlay behind the menu */
  private backdrop: HTMLElement | null = null;
  
  /** The ARIA live region for screen reader announcements */
  private liveRegion: HTMLElement | null = null;
  
  /**
   * Initializes the AccessibilityManager by creating the live region,
   * caching DOM elements, and setting up event listeners.
   * 
   * @returns {void}
   */
  init(): void {
    this.createLiveRegion();
    this.cacheElements();
    this.setupFontFamilyButtons();
    this.setupFontStyleButtons();
    this.setupAccessibilityMenu();
  }
  
  /**
   * Creates an ARIA live region element for accessibility announcements.
   * This region allows the application to announce messages to screen readers
   * without interrupting the user's current focus.
   * 
   * @returns {void}
   * @private
   */
  private createLiveRegion(): void {
    this.liveRegion = document.createElement('div');
    this.liveRegion.setAttribute('aria-live', 'polite');
    this.liveRegion.setAttribute('aria-atomic', 'true');
    this.liveRegion.className = 'sr-only';
    this.liveRegion.id = 'a11y-announcements';
    document.body.appendChild(this.liveRegion);
  }
  
  /**
   * Announces a message to screen readers via the live region.
   * Messages are announced politely and won't interrupt ongoing announcements.
   * 
   * @param {string} message - The message to announce to screen readers
   * @returns {void}
   * @private
   */
  private announce(message: string): void {
    if (this.liveRegion) {
      // Clear and set to trigger announcement
      this.liveRegion.textContent = '';
      setTimeout(() => {
        if (this.liveRegion) {
          this.liveRegion.textContent = message;
        }
      }, 100);
    }
  }
  
  /**
   * Caches references to accessibility menu DOM elements for efficient access.
   * These elements are retrieved once during initialization and reused throughout.
   * 
   * @returns {void}
   * @private
   */
  private cacheElements(): void {
    this.menu = document.getElementById('accessibilityMenu');
    this.toggle = document.getElementById('accessibilityToggle');
    this.mobileToggle = document.getElementById('mobileAccessibilityToggle');
    this.close = document.getElementById('accessibilityMenuClose');
    this.reset = document.getElementById('accessibilityMenuReset');
    this.backdrop = document.getElementById('accessibilityMenuBackdrop');
  }
  
  /**
   * Sets up click event listeners for font family selection buttons.
   * Each button applies its associated font when clicked and announces the change.
   * Fonts are prefetched on hover for faster switching.
   * 
   * @returns {void}
   * @private
   */
  private setupFontFamilyButtons(): void {
    const buttons = document.querySelectorAll('.accessibility-menu__font-button');
    buttons.forEach(btn => {
      // Prefetch font on hover for faster switching
      btn.addEventListener('mouseenter', () => {
        const family = (btn as HTMLElement).dataset.fontFamily;
        if (family && family !== 'default' && family !== 'sans') {
          this.loadAccessibilityFonts();
        }
      });
      
      // Apply font on click
      btn.addEventListener('click', (e: Event) => {
        const target = e.currentTarget as HTMLElement;
        const fontEntry = fontFamilies.find(f => f.id === target.dataset.fontFamily);
        if (fontEntry) {
          applyFontFamily(fontEntry.id);
          this.updateActiveFontButton(fontEntry.id);
          this.announce(`Font family changed to ${fontEntry.name}`);
        }
      });
    });
  }
  
  /**
   * Sets up click event listeners for font style selection buttons.
   * Each button applies its associated font style when clicked.
   * 
   * @returns {void}
   * @private
   */
  private setupFontStyleButtons(): void {
    const buttons = document.querySelectorAll('.accessibility-menu__font-style-button');
    buttons.forEach(btn => {
      btn.addEventListener('click', (e: Event) => {
        const target = e.currentTarget as HTMLElement;
        const styleEntry = fontStyles.find(s => s.id === target.dataset.fontStyle);
        if (styleEntry) {
          applyFontStyle(styleEntry.id);
          this.updateActiveFontStyleButton(styleEntry.id);
          this.announce(`Font style changed to ${styleEntry.name}`);
        }
      });
    });
  }
  
  /**
   * Triggers the loading of accessibility fonts if not already loaded.
   * This function calls the global window method that handles font loading.
   * 
   * @returns {void}
   * @public
   */
  loadAccessibilityFonts(): void {
    const win = window as unknown as { __loadAccessibilityFonts?: () => void };
    if (win.__loadAccessibilityFonts) {
      win.__loadAccessibilityFonts();
    }
  }
  
  /**
   * Sets up all event listeners for the accessibility menu functionality.
   * Includes toggle buttons, close button, backdrop click, Escape key,
   * and the reset functionality.
   * 
   * @returns {void}
   * @private
   */
  private setupAccessibilityMenu(): void {
    const loadFontsOnOpen = () => this.loadAccessibilityFonts();
    
    const toggleMenu = () => {
      if (this.menu) {
        const isOpen = this.menu.dataset.state === 'open';
        if (isOpen) {
          setState(this.menu, null);
          this.backdrop?.classList.remove('is-visible');
          document.body.style.overflow = '';
          this.announce('Accessibility menu closed');
        } else {
          setState(this.menu, 'open');
          this.backdrop?.classList.add('is-visible');
          document.body.style.overflow = 'hidden';
          this.announce('Accessibility menu opened');
        }
      }
    };
    
    const closeMenu = () => {
      if (this.menu && this.menu.dataset.state === 'open') {
        setState(this.menu, null);
        this.backdrop?.classList.remove('is-visible');
        document.body.style.overflow = '';
        this.announce('Accessibility menu closed');
      }
    };
    
    // Toggle menu using data-state
    if (this.toggle && this.menu) {
      this.toggle.addEventListener('click', () => {
        loadFontsOnOpen();
        toggleMenu();
      });
    }
    
    // Mobile toggle
    if (this.mobileToggle && this.menu) {
      this.mobileToggle.addEventListener('click', () => {
        loadFontsOnOpen();
        toggleMenu();
      });
    }
    
    // Close menu on backdrop click
    if (this.backdrop) {
      this.backdrop.addEventListener('click', () => {
        closeMenu();
      });
    }
    
    // Close menu on close button click
    if (this.close && this.menu) {
      this.close.addEventListener('click', () => {
        closeMenu();
      });
    }
    
    // Close menu on Escape key
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Escape' && this.menu && this.menu.dataset.state === 'open') {
        closeMenu();
      }
    });
    
    // Reset settings
    if (this.reset) {
      this.reset.addEventListener('click', () => {
        // Reset theme to light
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage?.setItem('theme', 'light');
        
        // Reset font settings
        localStorage?.removeItem('fontFamily');
        localStorage?.removeItem('fontStyle');
        document.documentElement.removeAttribute('data-font-family');
        document.documentElement.removeAttribute('data-font-style');
        
        this.announce('All accessibility settings have been reset to defaults');
        
        location.reload();
      });
    }
  }
  
  /**
   * Updates the visual active state of font family buttons.
   * The currently selected font button receives the is-active class.
   * 
   * @param {string} activeFontId - The ID of the currently active font family
   * @returns {void}
   * @private
   */
  private updateActiveFontButton(activeFontId: string): void {
    document.querySelectorAll('.accessibility-menu__font-button').forEach(btn => {
      const btnFont = btn.getAttribute('data-font-family');
      if (btnFont === activeFontId) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    });
  }
  
  /**
   * Updates the visual active state of font style buttons.
   * The currently selected style button receives the is-active class.
   * 
   * @param {string} activeStyleId - The ID of the currently active font style
   * @returns {void}
   * @private
   */
  private updateActiveFontStyleButton(activeStyleId: string): void {
    document.querySelectorAll('.accessibility-menu__font-style-button').forEach(btn => {
      const btnStyle = btn.getAttribute('data-font-style');
      if (btnStyle === activeStyleId) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    });
  }
}
