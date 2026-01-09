import type { SiteData } from "../types/index";

const siteData: SiteData = {
  title: "krafi.info",
  description:
    "A comprehensive blog featuring tutorials, guides, and insights on web development, software engineering, and technology trends.",
  image: {
    src: "/images/logomark.webp",
    alt: "krafi.info - Web Development Blog",
  },
  seo: {
    keywords: [
      "web development",
      "software engineering",
      "programming",
      "tutorials",
      "tech blog",
      "javascript",
      "typescript",
      "astro",
      "linux",
      "open source",
    ],
    author: "krafi",
    language: "en-US",
    robots: "index, follow",
    canonical: "https://krafi.info",
    structuredData: true,
  },
  social: {
    twitter: {
      handle: "@krafi",
      card: "summary_large_image",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
    },
    linkedin: {
      profile: "krafi",
    },
  },
  analytics: {
    googleAnalytics: "GA_MEASUREMENT_ID", // Replace with actual ID
    googleTagManager: "GTM-XXXXXXX", // Replace with actual ID
    plausible: "krafi.info", // If using Plausible
    hotjar: "1234567", // If using Hotjar
  },
  performance: {
    cacheStrategy: "balanced",
    imageOptimization: true,
    lazyLoading: true,
    preconnectDomains: [
      "https://fonts.googleapis.com",
      "https://fonts.gstatic.com",
      "https://api.github.com",
    ],
  },
};

export default siteData;
