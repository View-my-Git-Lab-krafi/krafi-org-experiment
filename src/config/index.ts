// src/config/index.ts
// Central export for all configuration modules

export { SITE, FONTS, SITE_CONFIG, SOCIAL_LINKS } from "./site";
export {
  buildOpenGraphMeta,
  OG_IMAGE_SIZE,
  OPEN_GRAPH_DEFAULTS,
} from "./open-graph";
export {
  buildTwitterCardMeta,
  TWITTER_CARD_TYPES,
  TWITTER_CARDS_DEFAULTS,
} from "./twitter-cards";
export {
  PWA_CONFIG,
  PWA_DEFAULTS,
  type PwaManifestConfig,
  type PwaIcon,
} from "./pwa";
export { FAVICON_CONFIG, MANIFEST_LINK } from "./favicons";
