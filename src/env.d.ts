/// <reference path="../.astro/types.d.ts" />
/// <reference types="@astrojs/image/client" />

// Environment variable types
declare namespace NodeJS {
  interface ProcessEnv {
    PUBLIC_SITE_URL?: string;
    BOT_TOKEN?: string;
    CHAT_ID?: string;
    NODE_ENV?: "development" | "production" | "test";
  }
}

// Import.meta environment extensions
declare interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly BOT_TOKEN?: string;
  readonly CHAT_ID?: string;
  readonly SSR?: boolean;
  readonly DEV?: boolean;
  readonly PROD?: boolean;
}

declare interface ImportMeta {
  readonly env: ImportMetaEnv;
  glob: (
    pattern: string,
    options?: { eager?: boolean; import?: string },
  ) => Record<string, () => Promise<any>>;
}

// Astro global types
declare const Astro: {
  request?: {
    headers?: {
      get: (key: string) => string | null;
      has: (key: string) => boolean;
      forEach: (callback: (value: string, key: string) => void) => void;
      entries: () => IterableIterator<[string, string]>;
      keys: () => IterableIterator<string>;
      values: () => IterableIterator<string>;
    };
  };
};

// Cloudflare function types
export interface CloudflareFunctionEvent {
  request: Request;
  env: Record<string, unknown>;
  context: {
    waitUntil: (promise: Promise<any>) => void;
    passThroughOnException: () => void;
  };
}

export interface CloudflareFunctionResponse {
  status: number;
  headers: Record<string, string>;
  body: string | Uint8Array | ReadableStream;
}

// SSR/SSG type guards
export const __IS_STATIC_SITE__: boolean;
export const __SSR_GUARDS_ACTIVE__: boolean;
export const __PROTECT_THEME_SYSTEM__: boolean;
export const __IS_SSR__: boolean;
