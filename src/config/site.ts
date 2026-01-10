// src/config/site.ts
// Site-wide configuration - single source of truth

export const SITE = {
  name: "Krafi.org",
  url: "https://krafi.org",
  locale: "en_US",
  defaultImage: "/social-share.png",
  twitter: "@krafi",
} as const;

export const FONTS = {
  primary:
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap&font-display=swap",
} as const;

// Reusable social links configuration
export const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/krafi", icon: "github" },
  { label: "Twitter", href: "https://twitter.com/krafi", icon: "twitter" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/krafi",
    icon: "linkedin",
  },
  { label: "RSS", href: "/rss.xml", icon: "rss" },
] as const;

export const SITE_CONFIG = {
  favicon: {
    path: "/icons/favicons/favicon.svg",
    sizes: ["any", "192x192"],
    appleTouchIcon: "/icons/favicons/apple-touch-icon.png",
  },
  manifest: "/icons/favicons/site.webmanifest",
} as const;
