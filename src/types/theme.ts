// Theme system type definitions for better type safety

export type ThemeClass =
  | "light"
  | "dark"
  | "dracula"
  | "peachoff"
  | "purplegems";

export interface ThemeConfig {
  readonly name: string;
  readonly class: ThemeClass;
  readonly description: string;
  readonly colors?: Readonly<Record<string, string>>;
  readonly gradient?: string;
}

export interface FontFamily {
  readonly name: string;
  readonly class: string;
  readonly description: string;
  readonly availableWeights: readonly string[];
}

export interface FontStyle {
  readonly name: string;
  readonly weight: string;
  readonly class: string;
  readonly available: boolean;
}

export interface ThemeState {
  readonly theme: ThemeClass;
  readonly font: string;
  readonly style: string;
}

export interface ThemePreferences {
  readonly theme: ThemeClass;
  readonly fontFamily: string;
  readonly fontStyle: string;
}

// Enhanced theme manager interface
export interface ThemeManager {
  readonly getCurrentTheme: () => ThemeClass | null;
  readonly setTheme: (theme: ThemeClass) => void;
  readonly toggleTheme: () => void;
  readonly getThemeColors: () => Readonly<Record<string, string>>;
  readonly getAvailableThemes: () => readonly ThemeClass[];
  readonly isDarkMode: () => boolean;
  readonly prefersColorScheme: () => "light" | "dark" | "no-preference";
}

// Font manager interface
export interface FontManager {
  readonly testFont: (fontName: string) => Promise<boolean>;
  readonly loadFont: (fontName: string, weight?: string) => Promise<void>;
  readonly getAvailableFonts: () => readonly string[];
  readonly getCurrentFont: () => string;
  readonly getFontFallbacks: (fontName: string) => readonly string[];
}

export const THEME_CLASSES: Record<string, ThemeClass> = {
  LIGHT: "light",
  DARK: "dark",
  DRACULA: "dracula",
  PEACHOFF: "peachoff",
  PURPLEGEMS: "purplegems",
} as const;

export const STORAGE_KEYS = {
  THEME: "COLOR_MODE",
  FONT_FAMILY: "FONT_FAMILY",
  FONT_STYLE: "FONT_STYLE",
} as const;

// Font weight mappings for type safety
export const FONT_WEIGHT_MAP: Readonly<Record<string, string>> = {
  "font-normal": "400",
  "font-medium": "500",
  "font-semibold": "600",
  "font-bold": "700",
} as const;

// Available font families with their classes
export const FONT_FAMILIES = {
  SANS: "font-sans",
  SECONDARY: "font-secondary",
  TECHNICAL: "font-technical",
  DISPLAY: "font-display",
} as const;

// Theme validation
export const isValidTheme = (theme: unknown): theme is ThemeClass => {
  return (
    typeof theme === "string" &&
    Object.values(THEME_CLASSES).includes(theme as ThemeClass)
  );
};

// Helper type for theme-specific CSS custom properties
export type ThemeCSSVariables = {
  readonly [K in ThemeClass]?: Readonly<Record<string, string>>;
};
