/**
 * Theme Manager Module
 *
 * Handles theme switching, persistence, and ARIA state management for accessibility.
 * This module provides the core functionality for the theme switching system,
 * including applying themes, tracking active states, and managing user preferences.
 *
 * @author Krafi Development Team
 * @version 1.0.0
 * @created 2025-12-28
 * @lastModified 2025-12-28
 * @copyright © 2025 Krafi. All rights reserved.
 *
 * Dependencies:
 * - ../config/themes: Theme configuration and application functions
 * - Theme: TypeScript interface for theme objects
 */

import {
  themes,
  getCurrentTheme,
  applyTheme as applyThemeConfig,
  type Theme,
} from "../config/themes.js";

export class ThemeManager {
  private currentTheme: string;
  private themeButtons: NodeListOf<Element> | null = null;
  private toggleButton: HTMLElement | null = null;

  constructor() {
    this.currentTheme = getCurrentTheme();
  }

  /**
   * Initializes the ThemeManager by applying the saved theme and setting up
   * event listeners for theme switching functionality.
   *
   * @returns {void}
   */
  init(): void {
    // Cache toggle button for ARIA updates
    this.toggleButton = document.getElementById("themeToggle");

    this.applyTheme(this.currentTheme);
    this.setupThemeSwitcher();
  }

  /**
   * Applies the specified theme to the document by updating CSS custom properties
   * and refreshing the active theme button states.
   *
   * @param {string} themeId - The unique identifier for the theme to apply (e.g., 'dark', 'dracula')
   * @returns {void}
   */
  applyTheme(themeId: string): void {
    applyThemeConfig(themeId);
    this.currentTheme = themeId;
    this.updateActiveThemeButton(themeId);
    this.updateAriaPressed(themeId);
  }

  /**
   * Cycles through available themes, applying the next theme in the list.
   * Wraps around to the first theme when reaching the end of the list.
   *
   * @returns {void}
   */
  toggleTheme(): void {
    const currentIndex = themes.findIndex(
      (t: Theme) => t.id === this.currentTheme,
    );
    const nextIndex = (currentIndex + 1) % themes.length;
    this.applyTheme(themes[nextIndex].id);
  }

  /**
   * Updates the ARIA pressed state on the theme toggle button to indicate
   * whether the current theme is a dark theme (for accessibility feedback).
   *
   * @param {string} themeId - The theme identifier to evaluate
   * @returns {void}
   * @private
   */
  private updateAriaPressed(themeId: string): void {
    if (this.toggleButton) {
      // Dark and Dracula themes are considered "dark" for accessibility purposes
      const isDarkTheme = themeId === "dark" || themeId === "dracula";
      this.toggleButton.setAttribute("aria-pressed", String(isDarkTheme));
    }
  }

  /**
   * Sets up click event listeners for theme switching buttons.
   * Binds the toggle button and all theme selection buttons in the accessibility menu.
   *
   * @returns {void}
   * @private
   */
  private setupThemeSwitcher(): void {
    // Desktop theme toggle
    const switcher = document.getElementById("themeToggle");
    if (switcher) {
      switcher.addEventListener("click", () => this.toggleTheme());
    }

    // Mobile theme toggle
    const mobileSwitcher = document.getElementById("mobileThemeToggle");
    if (mobileSwitcher) {
      mobileSwitcher.addEventListener("click", () => this.toggleTheme());
    }

    // Setup all theme buttons in accessibility menu
    this.themeButtons = document.querySelectorAll("[data-theme]");
    this.themeButtons.forEach((btn) => {
      btn.addEventListener("click", (e: Event) => {
        const target = e.currentTarget as HTMLElement;
        const themeId = target.dataset.theme;
        if (themeId) {
          this.applyTheme(themeId);
        }
      });
    });
  }

  /**
   * Updates visual and accessibility states for theme buttons to reflect
   * which theme is currently active.
   *
   * @param {string} activeThemeId - The identifier of the currently active theme
   * @returns {void}
   * @private
   */
  private updateActiveThemeButton(activeThemeId: string): void {
    if (this.themeButtons) {
      this.themeButtons.forEach((btn) => {
        const btnTheme = btn.getAttribute("data-theme");
        if (btnTheme === activeThemeId) {
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");
        } else {
          btn.classList.remove("is-active");
          btn.setAttribute("aria-pressed", "false");
        }
      });
    }
  }
}
