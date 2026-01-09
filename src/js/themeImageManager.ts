/**
 * Theme-based image management utilities
 * Handles dynamic selection of light/dark images based on current theme
 */

// Define theme categories
export const LIGHT_THEMES = ['light', 'peachoff'] as const;
export const DARK_THEMES = ['dark', 'dracula', 'purplegems'] as const;

// Type definitions
export type ThemeName = typeof LIGHT_THEMES[number] | typeof DARK_THEMES[number];
export type ImageThemeType = 'light' | 'dark';

/**
 * Determine if a theme is a light theme
 */
export function isLightTheme(theme: string): boolean {
  return LIGHT_THEMES.includes(theme as typeof LIGHT_THEMES[number]);
}

/**
 * Determine if a theme is a dark theme
 */
export function isDarkTheme(theme: string): boolean {
  return DARK_THEMES.includes(theme as typeof DARK_THEMES[number]);
}

/**
 * Get the appropriate image theme type for a given theme
 */
export function getImageThemeType(theme: string): ImageThemeType {
  return isLightTheme(theme) ? 'light' : 'dark';
}

/**
 * Get the appropriate category image path for a given category and theme
 */
export function getCategoryImagePath(categoryId: string, currentTheme: string): string {
  const imageThemeType = getImageThemeType(currentTheme);
  const imagePath = `/images/categories/${imageThemeType}/${categoryId}`;
  
  // Try SVG first, then WebP, then default
  return `${imagePath}.svg` || `${imagePath}.webp` || `/images/categories/default.webp`;
}

/**
 * Get the appropriate super-category image path for a given super-category and theme
 */
export function getSuperCategoryImagePath(superCategoryId: string, currentTheme: string): string {
  const imageThemeType = getImageThemeType(currentTheme);
  const imagePath = `/images/super-categories/${imageThemeType}/${superCategoryId}`;
  
  // Try SVG first, then WebP, then default
  return `${imagePath}.svg` || `${imagePath}.webp` || `/images/super-categories/default.webp`;
}

/**
 * Get the appropriate text color class based on image theme type
 */
export function getTextColorClass(imageThemeType: ImageThemeType): string {
  return imageThemeType === 'light' ? 'text-gray-900' : 'text-white';
}

/**
 * Get the appropriate overlay class based on image theme type
 */
export function getOverlayClass(imageThemeType: ImageThemeType): string {
  return imageThemeType === 'light' 
    ? 'overlay-light-theme' 
    : 'overlay-dark-theme';
}

/**
 * Get theme-appropriate CSS custom properties for text and background
 */
export function getThemeImageCSS(imageThemeType: ImageThemeType): Record<string, string> {
  if (imageThemeType === 'light') {
    return {
      '--text-primary': '#1a202c',
      '--text-secondary': '#4a5568',
      '--text-inverse': '#ffffff',
      '--background-overlay': 'rgba(255, 255, 255, 0.8)'
    };
  } else {
    return {
      '--text-primary': '#f7fafc',
      '--text-secondary': '#e2e8f0',
      '--text-inverse': '#1a202c',
      '--background-overlay': 'rgba(0, 0, 0, 0.8)'
    };
  }
}