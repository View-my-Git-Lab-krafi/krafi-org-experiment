/**
 * Theme and Application Constants
 * 
 * Centralized constant definitions for theme IDs, storage keys, and other
 * application-wide values to ensure consistency and maintainability.
 * 
 * @author Krafi Development Team
 * @version 1.0.0
 * @created 2025-12-28
 * @lastModified 2025-12-28
 * @copyright © 2025 Krafi. All rights reserved.
 */

/**
 * Theme identifier constants following the application's theme naming convention.
 * These values are used throughout the application to reference and apply themes.
 */
export const THEME_IDS = {
  /** Light theme - default bright, high contrast theme */
  LIGHT: 'light',
  
  /** Dark theme - reduced eye strain theme with dark backgrounds */
  DARK: 'dark',
  
  /** Dracula theme - dark theme with purple accents */
  DRACULA: 'dracula',
  
  /** Peachoff theme - warm, peach-colored theme */
  PEACHOFF: 'peachoff',
  
  /** Purplegems theme - elegant purple theme */
  PURPLEGEMS: 'purplegems',
  
  /** Blue Professional theme - corporate blue theme */
  BLUE_PROFESSIONAL: 'blue-professional',
  
  /** Green Forest theme - natural green theme */
  GREEN_FOREST: 'green-forest',
  
  /** Accessible theme - high contrast WCAG AAA compliant theme */
  ACCESSIBLE: 'accessible',
} as const;

/**
 * LocalStorage key constants for persisting user preferences.
 * These keys are used to store and retrieve user settings across sessions.
 */
export const STORAGE_KEYS = {
  /** Key for storing the user's selected theme */
  THEME: 'theme',
  
  /** Key for storing the user's selected font family preference */
  FONT_FAMILY: 'fontFamily',
  
  /** Key for storing the user's selected font style preference */
  FONT_STYLE: 'fontStyle',
  
  /** Key for storing cookie consent status */
  COOKIE_CONSENT: 'cookieConsent',
} as const;

/**
 * CSS custom property prefixes for consistent naming across the application.
 */
export const CSS_VAR_PREFIX = {
  /** Theme-related CSS variable prefix */
  THEME: '--theme',
  
  /** Color-related CSS variable prefix */
  COLOR: '--color',
  
  /** Font-related CSS variable prefix */
  FONT: '--font',
  
  /** Border-related CSS variable prefix */
  BORDER: '--border',
  
  /** Background-related CSS variable prefix */
  BG: '--bg',
} as const;

/**
 * ARIA attribute constants for consistent accessibility implementation.
 */
export const ARIA_ATTRS = {
  /** ARIA attribute for indicating pressed state on toggle buttons */
  PRESSED: 'aria-pressed',
  
  /** ARIA attribute for indicating expanded state on collapsible elements */
  EXPANDED: 'aria-expanded',
  
  /** ARIA attribute for indicating hidden state */
  HIDDEN: 'aria-hidden',
  
  /** ARIA attribute for modal dialog role */
  MODAL: 'aria-modal',
  
  /** ARIA attribute for labeling dialogs */
  LABEL: 'aria-label',
  
  /** ARIA attribute for labeling by reference */
  LABELLEDBY: 'aria-labelledby',
  
  /** ARIA attribute for live regions */
  LIVE: 'aria-live',
} as const;

/**
 * Animation and transition duration constants for consistent timing.
 */
export const ANIMATION_DURATIONS = {
  /** Fast animation duration in milliseconds (150ms) */
  FAST: 150,
  
  /** Normal animation duration in milliseconds (300ms) */
  NORMAL: 300,
  
  /** Slow animation duration in milliseconds (500ms) */
  SLOW: 500,
} as const;

/**
 * Breakpoint constants for responsive design.
 * These values should match the CSS breakpoints defined in the SCSS architecture.
 */
export const BREAKPOINTS = {
  /** Small screen breakpoint (640px) */
  SM: 640,
  
  /** Medium screen breakpoint (768px) */
  MD: 768,
  
  /** Large screen breakpoint (1024px) */
  LG: 1024,
  
  /** Extra large screen breakpoint (1280px) */
  XL: 1280,
  
  /** Two extra large screen breakpoint (1536px) */
  '2XL': 1536,
} as const;

/**
 * Z-index scale for consistent layer management.
 * Using a scale allows for predictable stacking without magic numbers.
 */
export const Z_INDEX = {
  /** Base z-index level */
  BASE: 0,
  
  /** Dropdown and floating elements */
  DROPDOWN: 100,
  
  /** Fixed position elements */
  FIXED: 200,
  
  /** Sticky position elements */
  STICKY: 300,
  
  /** Modal backdrops */
  BACKDROP: 400,
  
  /** Modal dialogs and overlays */
  MODAL: 500,
  
  /** Tooltips and popovers */
  TOOLTIP: 600,
  
  /** Maximum z-index for special cases */
  MAX: 9999,
} as const;
