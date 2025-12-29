/**
 * Modules - Main Entry Point
 * Exports all application modules organized by category
 *
 * Structure:
 * - Theme management and switching
 * - Accessibility menu and font settings
 * - Mobile navigation
 * - Scroll utilities
 * - UI components (code blocks, forms, buttons)
 */

// Theme management
export { ThemeManager } from "./theme-manager";

// Accessibility & font settings
export { AccessibilityManager } from "./accessibility";

// Mobile navigation
export { MobileNavigation } from "./mobile-nav";

// Scroll utilities
export { ScrollUtilities } from "./scroll-utils";

// UI components
export { CodeBlockCopy, FormHandler, ButtonSystem } from "./ui-components";

// Cookie consent
export { initCookieConsent } from "./cookie-consent";

// Accessibility fonts loader
export { initAccessibilityFonts } from "./accessibility-fonts";
