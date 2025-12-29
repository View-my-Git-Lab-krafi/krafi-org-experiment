// scripts/test-meta.ts
// Quick script to verify meta tags are generated correctly

import { SITE, buildOpenGraphMeta, buildTwitterCardMeta, FAVICON_CONFIG } from "../src/config";

console.log("=== Site Config ===");
console.log("Name:", SITE.name);
console.log("URL:", SITE.url);
console.log("Default Image:", SITE.defaultImage);

console.log("\n=== Open Graph Meta ===");
const ogMeta = buildOpenGraphMeta({ title: "Test Page", description: "Test description" });
Object.entries(ogMeta).forEach(([key, value]) => {
    console.log(`<meta property="${key}" content="${value}" />`);
});

console.log("\n=== Twitter Card Meta ===");
const twitterMeta = buildTwitterCardMeta({ title: "Test Page", description: "Test description" });
Object.entries(twitterMeta).forEach(([key, value]) => {
    console.log(`<meta name="${key}" content="${value}" />`);
});

console.log("\n=== Favicon Config ===");
FAVICON_CONFIG.forEach((icon) => {
    console.log(`<link rel="${icon.rel}" type="${icon.type}" href="${icon.href}" ${icon.sizes ? `sizes="${icon.sizes}"` : ""} />`);
});

console.log("\n=== PWA Manifest ===");
console.log("Manifest URL:", "/icons/favicons/site.webmanifest");
