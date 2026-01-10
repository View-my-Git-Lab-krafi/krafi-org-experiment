/**
 * Font Configuration
 * Centralized font definitions for accessibility features
 */

export interface FontFamily {
  id: string;
  name: string;
  family: string;
}

export interface FontStyle {
  id: string;
  name: string;
  weight: number;
  style?: "normal" | "italic";
}

export const fontFamilies: FontFamily[] = [
  { id: "default", name: "Default (Inter)", family: "var(--font-sans)" },
  { id: "poppins", name: "Poppins", family: "var(--font-secondary)" },
  { id: "sora", name: "Sora", family: "var(--font-display)" },
  { id: "mono", name: "JetBrains Mono", family: "var(--font-mono)" },
  { id: "tinos", name: "Tinos", family: "var(--font-tinos)" },
  {
    id: "serif",
    name: "Source Serif Pro",
    family: "var(--font-source-serif-pro)",
  },
  { id: "lora", name: "Lora", family: "var(--font-lora)" },
];

export const fontStyles: FontStyle[] = [
  { id: "normal", name: "Normal", weight: 400 },
  { id: "medium", name: "Medium", weight: 500 },
  { id: "semibold", name: "Semi-Bold", weight: 600 },
  { id: "bold", name: "Bold", weight: 700 },
  { id: "italic", name: "Italic", weight: 400, style: "italic" },
  { id: "thin-italic", name: "Thin Italic", weight: 100, style: "italic" },
  {
    id: "regular-italic",
    name: "Regular Italic",
    weight: 400,
    style: "italic",
  },
  { id: "medium-italic", name: "Medium Italic", weight: 500, style: "italic" },
  {
    id: "semibold-italic",
    name: "Semi-Bold Italic",
    weight: 600,
    style: "italic",
  },
  { id: "bold-italic", name: "Bold Italic", weight: 700, style: "italic" },
];

// Default font URL for primary font (Inter)
export const defaultFontUrl =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap";

// Accessibility fonts URL - loaded on demand
export const accessibilityFontsUrl =
  "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Sora:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Tinos:wght@400;700&family=Source+Serif+Pro:wght@400;600;700&family=Lora:wght@400;500;600;700&display=swap";

export function getSavedFontFamily(): string | null {
  if (typeof localStorage !== "undefined") {
    return localStorage.getItem("fontFamily");
  }
  return null;
}

export function getSavedFontStyle(): string | null {
  if (typeof localStorage !== "undefined") {
    return localStorage.getItem("fontStyle");
  }
  return null;
}

export function applyFontFamily(familyId: string): void {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-font-family", familyId);
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("fontFamily", familyId);
    }
  }
}

export function applyFontStyle(styleId: string): void {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-font-style", styleId);
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("fontStyle", styleId);
    }
  }
}
