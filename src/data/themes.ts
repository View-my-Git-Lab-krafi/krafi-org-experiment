/**
 * Theme Data
 * Centralized theme definitions for consistent usage across the application
 */

export interface ThemeDefinition {
  id: string;
  name: string;
  bg: string;
  text: string;
  metaColor: string;
}

export const THEMES: ThemeDefinition[] = [
  {
    id: "light",
    name: "Light",
    bg: "#ffffff",
    text: "#1a1a2e",
    metaColor: "#ffffff",
  },
  {
    id: "dark",
    name: "Dark",
    bg: "#0f0f23",
    text: "#eaeaea",
    metaColor: "#0f172a",
  },
  {
    id: "blue-professional",
    name: "Blue Pro",
    bg: "#e8f0fe",
    text: "#1a365d",
    metaColor: "#eff6ff",
  },
  {
    id: "green-forest",
    name: "Green",
    bg: "#e6ffe6",
    text: "#1a5c1a",
    metaColor: "#f0fdf4",
  },
  {
    id: "dracula",
    name: "Dracula",
    bg: "#282a36",
    text: "#f8f8f2",
    metaColor: "#282a36",
  },
  {
    id: "peachoff",
    name: "Peachoff",
    bg: "#fff0e6",
    text: "#5c3a21",
    metaColor: "#fff5ee",
  },
  {
    id: "purplegems",
    name: "Purplegems",
    bg: "#f5e6ff",
    text: "#4a2c6b",
    metaColor: "#f5f3ff",
  },
  {
    id: "accessible",
    name: "Accessible",
    bg: "#ffffff",
    text: "#000000",
    metaColor: "#1a1a1a",
  },
];

// Export theme colors for BaseLayout - single source of truth
export const THEME_COLORS: Record<string, string> = THEMES.reduce(
  (acc, theme) => {
    acc[theme.id] = theme.metaColor;
    return acc;
  },
  {} as Record<string, string>,
);

export type FontFamilyId =
  | "default"
  | "poppins"
  | "sora"
  | "mono"
  | "tinos"
  | "serif"
  | "lora";

export interface FontFamilyDefinition {
  id: FontFamilyId;
  name: string;
  family: string;
}

export const FONT_FAMILIES: FontFamilyDefinition[] = [
  { id: "default", name: "Default", family: "var(--font-sans)" },
  { id: "poppins", name: "Poppins", family: "var(--font-secondary)" },
  { id: "sora", name: "Sora", family: "var(--font-display)" },
  { id: "mono", name: "Mono", family: "var(--font-mono)" },
  { id: "tinos", name: "Tinos", family: "var(--font-tinos)" },
  { id: "serif", name: "Serif", family: "var(--font-source-serif-pro)" },
  { id: "lora", name: "Lora", family: "var(--font-lora)" },
];

export interface FontStyleDefinition {
  id: string;
  name: string;
  weight: number;
  style?: "normal" | "italic";
}

export const FONT_STYLES: FontStyleDefinition[] = [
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
