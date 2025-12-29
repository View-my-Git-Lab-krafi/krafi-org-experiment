// src/config/pwa.ts
// PWA Manifest configuration
// Used by: BaseLayout.astro, public/manifest.json

import { SITE } from "./site";
import { THEMES } from "../data/themes";

export interface PwaManifestConfig {
  name: string;
  shortName: string;
  startUrl: string;
  display: "fullscreen" | "standalone" | "minimal-ui" | "browser";
  backgroundColor: string;
  themeColor: string;
  description: string;
  icons: PwaIcon[];
}

export interface PwaIcon {
  src: string;
  sizes: string;
  type: string;
  purpose?: string;
}

// Get light theme meta color for PWA
const lightTheme = THEMES.find((t) => t.id === "light");
const lightMetaColor = lightTheme?.metaColor || "#ffffff";

export const PWA_CONFIG: PwaManifestConfig = {
  name: SITE.name,
  shortName: "Krafi",
  startUrl: "/",
  display: "standalone",
  backgroundColor: "#ffffff",
  themeColor: lightMetaColor,
  description:
    "Exploring the frontiers of technology, development, and digital innovation.",
  icons: [
    {
      src: "/icons/favicons/icon-192.png",
      sizes: "192x192",
      type: "image/png",
    },
    {
      src: "/icons/favicons/icon-512.png",
      sizes: "512x512",
      type: "image/png",
    },
    {
      src: "/icons/favicons/icon-512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any maskable",
    },
  ],
};

export const PWA_DEFAULTS = {
  display: "standalone",
  orientation: "portrait-primary",
  scope: "/",
  preferRelatedApplications: false,
} as const;
