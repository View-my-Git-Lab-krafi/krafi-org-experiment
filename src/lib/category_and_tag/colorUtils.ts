/**
 * Color utilities for taxonomy components
 * Handles theme color generation and conversions
 */

import { getTagHue } from "./utils.js";

// -----------------------------------------------------------------------------
// Color Conversions
// -----------------------------------------------------------------------------

/**
 * Convert hex color to RGB format
 */
export function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
  }
  return "0, 0, 0";
}

/**
 * Convert HSL to RGB format
 */
export function hslToRgb(h: number, s: number, l: number): string {
  let r = 0, g = 0, b = 0;
  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h / 360 + 1/3);
    g = hue2rgb(p, q, h / 360);
    b = hue2rgb(p, q, h / 360 - 1/3);
  }
  return `${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}`;
}

// -----------------------------------------------------------------------------
// Theme Color Generation
// -----------------------------------------------------------------------------

export interface ThemeColors {
  /** CSS color value (hsl or hex) */
  color: string;
  /** RGB format for rgba() usage */
  rgb: string;
  /** Hue value for CSS variables */
  hue: number;
}

/**
 * Generate theme colors from an ID string
 * Uses consistent hashing for stable colors
 */
export function generateThemeColor(id: string): ThemeColors {
  const hue = getTagHue(id);
  const color = `hsl(${hue}, 70%, 65%)`;
  const rgb = hslToRgb(hue, 0.7, 0.65);
  return { color, rgb, hue };
}

/**
 * Generate theme colors from a hex color
 */
export function themeColorFromHex(hex: string): ThemeColors {
  const hue = getTagHue(hex);
  const rgb = hexToRgb(hex);
  return { color: hex, rgb, hue };
}

// -----------------------------------------------------------------------------
// Search Text
// -----------------------------------------------------------------------------

/**
 * Generate search-friendly text from item data
 */
export function getSearchText(name: string, items: string[]): string {
  return `${name} ${items?.join(' ') || ''}`.toLowerCase();
}
