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
import {
  CodeBlockCopy,
  FormHandler,
  ButtonSystem,
  DescriptionToggle,
  TagsToggle,
} from "./modules/ui-components.js";
import { initCookieConsent } from "./modules/cookie-consent.js";
import { initAccessibilityFonts } from "./modules/accessibility-fonts.js";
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
 * Initializes all application modules in the correct order.
 * This function coordinates the setup of all client-side functionality.
 *
 * The initialization order is important:
 * 1. Font settings (no dependencies)
 * 2. ThemeManager (depends on DOM ready)
 * 3. AccessibilityManager (depends on DOM ready)
 * 4. MobileNavigation (depends on DOM ready)
 * 5. ScrollUtilities (depends on DOM ready)
 * 6. UI Components (depend on DOM ready)
 *
 * @returns {void}
 * @private
 */
function initializeApp(): void {
  loadSavedFontSettings();

  // Initialize modules
  const themeManager = new ThemeManager();
  const accessibilityManager = new AccessibilityManager();
  const mobileNav = new MobileNavigation();
  const scrollUtils = new ScrollUtilities();
  const codeBlockCopy = new CodeBlockCopy();
  const formHandler = new FormHandler();
  const buttonSystem = new ButtonSystem();
  const descriptionToggle = new DescriptionToggle();
  const tagsToggle = new TagsToggle();

  // Initialize with error handling for each module
  try {
    themeManager.init();
  } catch (error) {
    console.error("ThemeManager initialization failed:", error);
  }

  try {
    accessibilityManager.init();
  } catch (error) {
    console.error("AccessibilityManager initialization failed:", error);
  }

  try {
    mobileNav.init();
  } catch (error) {
    console.error("MobileNavigation initialization failed:", error);
  }

  try {
    scrollUtils.init();
  } catch (error) {
    console.error("ScrollUtilities initialization failed:", error);
  }

  try {
    codeBlockCopy.init();
  } catch (error) {
    console.error("CodeBlockCopy initialization failed:", error);
  }

  try {
    formHandler.init();
  } catch (error) {
    console.error("FormHandler initialization failed:", error);
  }

  try {
    buttonSystem.init();
  } catch (error) {
    console.error("ButtonSystem initialization failed:", error);
  }

  try {
    descriptionToggle.init();
  } catch (error) {
    console.error("DescriptionToggle initialization failed:", error);
  }

  try {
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
  CodeBlockCopy,
  FormHandler,
  ButtonSystem,
  DescriptionToggle,
  TagsToggle,
};
