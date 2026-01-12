// ============================================================================
// Base Types
// ============================================================================

export type AspectRatio =
  | "16:9"
  | "4:3"
  | "3:2"
  | "1:1"
  | "9:16"
  | "21:9"
  | "auto";

export type ImageFit = "cover" | "contain" | "fill";

export type ImageAlign = "left" | "center" | "right";

export type AlertType =
  | "note"
  | "tip"
  | "warning"
  | "important"
  | "caution"
  | "info";

// ============================================================================
// Component Props Interfaces
// ============================================================================

/**
 * Base interface for all media components
 */
export interface BaseMediaProps {
  src: string;
  alt?: string;
  caption?: string;
}

/**
 * Figure component props
 */
export interface FigureProps extends BaseMediaProps {
  align?: ImageAlign;
  width?: string;
  height?: string;
  ratio?: AspectRatio;
  fit?: ImageFit;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  priority?: boolean;
  fullSrc?: string;
}

/**
 * EnhancedImage component props
 */
export interface EnhancedImageProps extends BaseMediaProps {
  loading?: "lazy" | "eager";
  class?: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  fullSrc?: string;
}

/**
 * Picture component props
 */
export interface PictureProps extends BaseMediaProps {
  width?: number;
  height?: number;
  class?: string;
  loading?: "lazy" | "eager";
  quality?: number;
  maxWidth?: string;
  responsive?: boolean;
  sizes?: string;
  widths?: number[];
  formats?: string[];
  priority?: boolean;
  fullSrc?: string;
}

/**
 * VideoEmbed component props
 */
export interface VideoEmbedProps {
  src: string;
  title?: string;
  width?: string;
  ratio?: AspectRatio;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  poster?: string;
}

/**
 * Collapsible component props
 */
export interface CollapsibleProps {
  title?: string;
  defaultCollapsed?: boolean;
  icon?: string;
}

/**
 * Media component props (unified API)
 */
export interface MediaProps extends BaseMediaProps {
  type?: "image" | "video" | "auto";
  ratio?: AspectRatio;
  widths?: number[];
  priority?: boolean;
  lightbox?: boolean;
  poster?: string;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  align?: ImageAlign;
  width?: string;
  height?: string;
  fit?: ImageFit;
}

// ============================================================================
// Size Presets
// ============================================================================

export interface MediaSizePreset {
  thumbnail: { widths: number[]; sizes: string };
  responsive: { widths: number[]; sizes: string };
  hero: { widths: number[]; sizes: string };
}

export const MEDIA_SIZE_PRESETS: MediaSizePreset = {
  thumbnail: {
    widths: [150, 300],
    sizes: "(max-width: 640px) 100vw, 300px",
  },
  responsive: {
    widths: [320, 640, 800, 1024, 1200],
    sizes: "(max-width: 768px) 100vw, (max-width: 1024px) 800px, 1200px",
  },
  hero: {
    widths: [640, 1024, 1600, 1920],
    sizes: "100vw",
  },
};

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Generate deterministic ID from content path
 */
export function generateId(prefix: string, content: string): string {
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return `${prefix}-${Math.abs(hash).toString(36)}`;
}

/**
 * Generate caption from filename
 */
export function generateCaptionFromFilename(src: string): string {
  const filename = src.split("/").pop()?.split(".")[0] || "";
  // Convert kebab-case to Title Case
  return filename
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Check if src is a video URL
 */
export function isVideoSrc(src: string): boolean {
  return (
    /\.(mp4|webm|mov|ogg)$/i.test(src) ||
    /youtube\.com|youtu\.be|vimeo\.com/i.test(src)
  );
}

// ============================================================================
// Aspect Ratio Mappings
// ============================================================================

export const aspectRatioToPadding: Record<AspectRatio, string> = {
  "16:9": "56.25%",
  "4:3": "75%",
  "3:2": "66.67%",
  "1:1": "100%",
  "9:16": "177.78%",
  "21:9": "42.86%",
  auto: "0",
};

export const aspectRatioToCSS: Record<AspectRatio, string> = {
  "16:9": "16 / 9",
  "4:3": "4 / 3",
  "3:2": "3 / 2",
  "1:1": "1 / 1",
  "9:16": "9 / 16",
  "21:9": "21 / 9",
  auto: "auto",
};

// ============================================================================
// CSS Class Names (for consistency)
// ============================================================================

export const MEDIA_CLASSES = {
  figure: {
    base: "cmp-figure",
    wrapper: "cmp-figure__wrapper",
    imageContainer: "cmp-figure__image-container",
    image: "cmp-figure__image",
    imageError: "cmp-figure__image--error",
    fallback: "cmp-figure__image-fallback",
    caption: "cmp-figure__caption",
    alignLeft: "cmp-figure--align-left",
    alignRight: "cmp-figure--align-right",
    alignCenter: "cmp-figure--align-center",
    collapsible: "cmp-figure--collapsible",
  },
  enhancedImage: {
    base: "cmp-enhanced-image",
    container: "cmp-enhanced-image__container",
    image: "cmp-enhanced-image__image",
    imageError: "cmp-enhanced-image__image--error",
    fallback: "cmp-enhanced-image__fallback",
    overlay: "cmp-enhanced-image__overlay",
    zoomIcon: "cmp-enhanced-image__zoom-icon",
    caption: "cmp-enhanced-image__caption",
  },
  picture: {
    base: "cmp-picture",
    imageWrapper: "cmp-picture__image-wrapper",
    image: "cmp-picture__image",
    imageError: "cmp-picture__image--error",
    fallback: "cmp-picture__fallback",
  },
  video: {
    base: "cmp-video",
    wrapper: "cmp-video__wrapper",
    aspectRatio: "cmp-video__aspect-ratio",
    iframe: "cmp-video__iframe",
    facade: "cmp-video__facade",
    play: "cmp-video__play",
    details: "cmp-video__details",
    summary: "cmp-video__summary",
    title: "cmp-video__title",
    icon: "cmp-video__icon",
    chevron: "cmp-video__chevron",
  },
  lightbox: {
    base: "cmp-lightbox",
    open: "cmp-lightbox--open",
    overlay: "cmp-lightbox__overlay",
    content: "cmp-lightbox__content",
    image: "cmp-lightbox__image",
    caption: "cmp-lightbox__caption",
    close: "cmp-lightbox__close",
    copy: "cmp-lightbox__copy",
    nav: "cmp-lightbox__nav",
    navPrev: "cmp-lightbox__nav--prev",
    navNext: "cmp-lightbox__nav--next",
    closing: "cmp-lightbox--closing",
  },
  skeleton: {
    base: "cmp-skeleton",
    image: "cmp-skeleton--image",
    video: "cmp-skeleton--video",
    shimmer: "cmp-skeleton__shimmer",
  },
} as const;
