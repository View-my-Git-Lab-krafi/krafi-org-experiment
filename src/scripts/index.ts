/**
 * Main Application Entry Point
 *
 * Initializes all JavaScript modules for the application including
 * theme management, accessibility features, navigation, scroll utilities,
 * and UI components. This module serves as the central coordinator
 * for client-side functionality.
 *
 * @author Krafi Development Team
 * @version 1.0.0
 * @created 2025-12-28
 * @lastModified 2025-12-28
 * @copyright © 2025 Krafi. All rights reserved.
 *
 * Dependencies:
 * - ThemeManager: Theme switching and persistence
 * - AccessibilityManager: Font and accessibility settings
 * - MobileNavigation: Responsive mobile menu
 * - ScrollUtilities: Scroll-based effects
 * - CodeBlockCopy: Code block copy functionality
 * - FormHandler: Form submission handling
 * - ButtonSystem: Enhanced button interactions
 *
 * @example
 * ```typescript
 * // The module is automatically executed on import
 * // No manual initialization required
 * import '../scripts/index.ts';
 * ```
 */

import { ThemeManager } from "./modules/theme-manager.js";
import { AccessibilityManager } from "./modules/accessibility.js";
import { MobileNavigation } from "./modules/mobile-nav.js";
import { ScrollUtilities } from "./modules/scroll-utils.js";
import { getSavedFontFamily, getSavedFontStyle } from "./config/fonts.js";

/**
 * Loads saved font settings from localStorage and applies them to the document.
 * This restores user preferences from previous sessions.
 *
 * @returns {void}
 * @throws {Error} May throw if localStorage is unavailable
 */
function loadSavedFontSettings(): void {
  try {
    const savedFontFamily = getSavedFontFamily();
    const savedFontStyle = getSavedFontStyle();

    if (savedFontFamily) {
      document.documentElement.setAttribute(
        "data-font-family",
        savedFontFamily,
      );
    }

    if (savedFontStyle) {
      document.documentElement.setAttribute("data-font-style", savedFontStyle);
    }
  } catch {
    // Silently handle font loading errors - non-critical functionality
  }
}

/**
 * Initialize critical modules that must load immediately for LCP and interactivity.
 */
function initializeCriticalModules(): void {
  loadSavedFontSettings();

  try {
    const themeManager = new ThemeManager();
    themeManager.init();
  } catch (error) {
    console.error("ThemeManager initialization failed:", error);
  }

  try {
    const accessibilityManager = new AccessibilityManager();
    accessibilityManager.init();
  } catch (error) {
    console.error("AccessibilityManager initialization failed:", error);
  }

  try {
    const mobileNav = new MobileNavigation();
    mobileNav.init();
  } catch (error) {
    console.error("MobileNavigation initialization failed:", error);
  }

  try {
    const scrollUtils = new ScrollUtilities();
    scrollUtils.init();
  } catch (error) {
    console.error("ScrollUtilities initialization failed:", error);
  }
}

/**
 * Initialize non-critical modules that can be deferred.
 * These modules enhance UX but aren't required for initial render.
 */
async function initializeNonCriticalModules(): Promise<void> {
  // Dynamic imports for non-critical modules
  const [
    { CodeBlockCopy, FormHandler, ButtonSystem, DescriptionToggle, TagsToggle },
    { initCookieConsent },
    { initAccessibilityFonts },
  ] = await Promise.all([
    import("./modules/ui-components.js"),
    import("./modules/cookie-consent.js"),
    import("./modules/accessibility-fonts.js"),
  ]);

  try {
    const codeBlockCopy = new CodeBlockCopy();
    codeBlockCopy.init();
  } catch (error) {
    console.error("CodeBlockCopy initialization failed:", error);
  }

  try {
    const formHandler = new FormHandler();
    formHandler.init();
  } catch (error) {
    console.error("FormHandler initialization failed:", error);
  }

  try {
    const buttonSystem = new ButtonSystem();
    buttonSystem.init();
  } catch (error) {
    console.error("ButtonSystem initialization failed:", error);
  }

  try {
    const descriptionToggle = new DescriptionToggle();
    descriptionToggle.init();
  } catch (error) {
    console.error("DescriptionToggle initialization failed:", error);
  }

  try {
    const tagsToggle = new TagsToggle();
    tagsToggle.init();
  } catch (error) {
    console.error("TagsToggle initialization failed:", error);
  }

  // Cookie consent - handles privacy preferences
  try {
    initCookieConsent();
  } catch (error) {
    console.error("CookieConsent initialization failed:", error);
  }

  // Accessibility fonts loader - sets up lazy loading function
  try {
    initAccessibilityFonts();
  } catch (error) {
    console.error("AccessibilityFonts initialization failed:", error);
  }
}

/**
 * Initialize application with critical modules immediately,
 * defer non-critical modules to reduce initial main thread work.
 */
function initializeApp(): void {
  // Initialize critical modules immediately
  initializeCriticalModules();

  // Defer non-critical modules
  if (typeof window !== "undefined") {
    if ("requestIdleCallback" in window) {
      requestIdleCallback(() => {
        initializeNonCriticalModules().catch(() => {
          // Fallback to setTimeout if Promise fails
          setTimeout(initializeNonCriticalModules, 100);
        });
      });
    } else {
      // Fallback for browsers without requestIdleCallback
      setTimeout(() => {
        initializeNonCriticalModules().catch(() => {
          setTimeout(initializeNonCriticalModules, 500);
        });
      }, 100);
    }
  }
}

// Initialize when DOM is ready
// Handles both cases: DOM already loaded or loading
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}

// Export modules for potential external use or testing
export {
  ThemeManager,
  AccessibilityManager,
  MobileNavigation,
  ScrollUtilities,
};
