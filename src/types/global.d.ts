// Global type declarations for browser APIs and custom window objects

import type { ThemeClass, ThemeState } from "./theme";

// Cookie Consent Types
export interface CookiePreferences {
  readonly essential: boolean;
  readonly analytics: boolean;
  readonly marketing: boolean;
  readonly consentGiven: boolean;
  readonly consentDate: string;
  readonly version: string;
}

export interface CookieConsentInstance {
  readonly isConsentGiven: boolean;
  readonly preferences: CookiePreferences | null;

  // Core methods
  readonly showNotice: () => void;
  readonly dismissNotice: () => void;
  readonly showCustomize: () => void;
  readonly showPolicy: () => void;
  readonly hideModal: () => void;
  readonly hidePolicyModal: () => void;
  readonly acceptAll: () => void;
  readonly rejectAll: () => void;
  readonly savePreferences: () => void;

  // Utility methods
  readonly getPreferences: () => CookiePreferences | null;
  readonly hasConsent: (
    type: "essential" | "analytics" | "marketing",
  ) => boolean;
  readonly resetConsent: () => void;
}

// DOM Element type helpers for cookie components
export type CookieNoticeElement = HTMLElement & { hidden: boolean };
export type CookieModalElement = HTMLElement & { hidden: boolean };
export type CookieBackdropElement = HTMLElement & { hidden: boolean };
export type CookieCheckboxElement = HTMLInputElement & { checked: boolean };

declare global {
  interface Window {
    // Theme Manager - properly typed
    UnifiedThemeManager?: {
      getCurrentTheme: () => ThemeClass | null;
      setTheme: (theme: ThemeClass) => void;
      toggleTheme: () => void;
      getThemeColors: () => Record<string, string>;
      getAvailableThemes: () => ThemeClass[];
      changeFont: (font: string) => void;
      changeFontStyle: (style: string) => void;
    };

    FontManager?: {
      testFont: (fontName: string) => Promise<boolean>;
      loadFont: (fontName: string, weight?: string) => Promise<void>;
      getAvailableFonts: () => string[];
      getCurrentFont: () => string;
    };

    // Theme control functions with proper typing
    switchTheme?: (theme: ThemeClass) => void;
    getCurrentTheme?: () => ThemeClass | null;
    getThemeColors?: () => Record<string, string>;
    testFont?: (font: string) => Promise<boolean>;
    forceThemeRefresh?: () => void;

    // SSR Guards with proper boolean typing
    readonly __IS_STATIC_SITE__?: boolean;
    readonly __SSR_GUARDS_ACTIVE__?: boolean;
    readonly __PROTECT_THEME_SYSTEM__?: boolean;
    readonly __IS_SSR__?: boolean;

    // Cookie Consent Management - properly typed
    cookieConsent?: CookieConsentInstance;

    // Analytics libraries - properly typed
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;

    // Astro global with proper Request typing
    readonly Astro?: {
      readonly request?: {
        readonly headers?: {
          get: (key: string) => string | null;
          has: (key: string) => boolean;
          forEach: (callback: (value: string, key: string) => void) => void;
          entries: () => IterableIterator<[string, string]>;
          keys: () => IterableIterator<string>;
          values: () => IterableIterator<string>;
        };
      };
    };
  }

  // Import.meta extensions with strict typing
  interface ImportMeta {
    readonly env: {
      readonly SITE?: string;
      readonly SSR?: boolean;
      readonly DEV?: boolean;
      readonly PROD?: boolean;
      readonly [key: string]: string | boolean | undefined;
    };
    readonly glob: (
      pattern: string,
      options?: { eager?: boolean; import?: string },
    ) => Record<string, () => Promise<any>>;
  }
}

export {};
