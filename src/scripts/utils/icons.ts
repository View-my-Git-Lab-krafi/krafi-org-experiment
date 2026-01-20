/**
 * Icon Registry
 *
 * SVG icons loaded from assets/icons directory.
 * Organized by category: ui/ and social/
 *
 * Uses Vite's ?raw import for build-time SVG loading.
 */

import home from "../../assets/icons/ui/home.svg?raw";
import user from "../../assets/icons/ui/user.svg?raw";
import book from "../../assets/icons/ui/book.svg?raw";
import code from "../../assets/icons/ui/code.svg?raw";
import mail from "../../assets/icons/ui/mail.svg?raw";
import menu from "../../assets/icons/ui/menu.svg?raw";
import close from "../../assets/icons/ui/close.svg?raw";
import chevron from "../../assets/icons/ui/chevron.svg?raw";
import arrow from "../../assets/icons/ui/arrow.svg?raw";
import copy from "../../assets/icons/ui/copy.svg?raw";
import check from "../../assets/icons/ui/check.svg?raw";
import globe from "../../assets/icons/ui/globe.svg?raw";
import palette from "../../assets/icons/ui/palette.svg?raw";
import sun from "../../assets/icons/ui/sun.svg?raw";
import reset from "../../assets/icons/ui/reset.svg?raw";
import folder from "../../assets/icons/ui/folder.svg?raw";
import sitemap from "../../assets/icons/ui/sitemap.svg?raw";
import cookie from "../../assets/icons/ui/cookie.svg?raw";
import settings from "../../assets/icons/ui/settings.svg?raw";
import tag from "../../assets/icons/ui/tag.svg?raw";
import arrowRight from "../../assets/icons/ui/arrow-right.svg?raw";
import arrowLeft from "../../assets/icons/ui/arrow-left.svg?raw";
import github from "../../assets/icons/social/github.svg?raw";
import twitter from "../../assets/icons/social/twitter.svg?raw";
import linkedin from "../../assets/icons/social/linkedin.svg?raw";
import rss from "../../assets/icons/social/rss.svg?raw";

export interface IconDefinition {
  name: string;
  svg: string;
}

/**
 * Icon registry - SVG content loaded at build time
 */
const iconData: Record<string, string> = {
  home,
  user,
  book,
  code,
  mail,
  menu,
  close,
  chevron,
  arrow,
  copy,
  check,
  globe,
  palette,
  sun,
  reset,
  folder,
  sitemap,
  cookie,
  settings,
  tag,
  arrowRight,
  arrowLeft,
  github,
  twitter,
  linkedin,
  rss,
};

// Export icons array for testing
export const icons: IconDefinition[] = Object.entries(iconData).map(
  ([name, svg]) => ({
    name,
    svg,
  }),
);

/**
 * Get SVG markup for an icon by name
 * Use in Astro: <span set:html={getIcon('home')} />
 */
export function getIcon(iconName: string): string {
  return iconData[iconName] || "";
}

/**
 * Get all icons as a map for batch operations
 */
export function getIconMap(): Map<string, string> {
  return new Map(Object.entries(iconData));
}

/**
 * Check if an icon exists
 */
export function hasIcon(iconName: string): boolean {
  return iconName in iconData;
}

/**
 * Get icon names list
 */
export function getIconNames(): string[] {
  return Object.keys(iconData);
}
