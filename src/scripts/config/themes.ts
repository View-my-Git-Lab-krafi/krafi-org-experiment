/**
 * Theme Configuration
 * Centralized theme definitions for consistent usage across the application
 */

import { THEMES, type ThemeDefinition } from "../../data/themes.js";

export type Theme = ThemeDefinition;
export { THEMES as themes };

export function getCurrentTheme(): string {
  if (typeof document !== "undefined") {
    // Try cookie first (for SSR consistency)
    const cookieMatch = document.cookie.match(/theme=([^;]+)/);
    if (cookieMatch) return cookieMatch[1];
  }
  if (typeof localStorage !== "undefined") {
    return localStorage.getItem("theme") || "light";
  }
  return "light";
}

export function applyTheme(themeId: string): void {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", themeId);
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("theme", themeId);
    }
    // Set cookie for SSR theme persistence (Secure = HTTPS only)
    document.cookie = `theme=${themeId};path=/;max-age=31536000;SameSite=Lax;Secure`;
  }
}
