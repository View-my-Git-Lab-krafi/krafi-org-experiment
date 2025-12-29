// src/config/favicons.ts
// Favicon configuration for browser tabs, bookmarks, and taskbars
// Used by: BaseLayout.astro

import { SITE_CONFIG } from "./site";

export interface FaviconConfig {
    rel: string;
    type: string;
    href: string;
    sizes?: string;
}

export const FAVICON_CONFIG: FaviconConfig[] = [
    {
        rel: "icon",
        type: "image/svg+xml",
        href: SITE_CONFIG.favicon.path,
        sizes: "any",
    },
    {
        rel: "icon",
        type: "image/svg+xml",
        href: SITE_CONFIG.favicon.path,
        sizes: "192x192",
    },
    {
        rel: "apple-touch-icon",
        type: "image/png",
        href: SITE_CONFIG.favicon.appleTouchIcon,
    },
];

export const MANIFEST_LINK = {
    rel: "manifest",
    href: SITE_CONFIG.manifest,
} as const;
