// Shared types for media components across the site

export type AspectRatio = '16:9' | '4:3' | '3:2' | '1:1' | '9:16' | '21:9' | 'auto';
export type ImageFit = 'cover' | 'contain' | 'fill';
export type ImageComponentType = 'figure' | 'picture' | 'enhanced';

// Base interface for all image components
export interface BaseImageProps {
  src: string;
  alt?: string;
  caption?: string;
  width?: number | string;
  height?: number | string;
  loading?: 'lazy' | 'eager';
  priority?: boolean;
  lightbox?: boolean;
  fullSrc?: string;
}

// Figure-specific props
export interface FigureProps extends BaseImageProps {
  type?: 'figure';
  align?: 'left' | 'center' | 'right';
  ratio?: AspectRatio;
  fit?: ImageFit;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}

// Picture-specific props
export interface PictureProps extends BaseImageProps {
  type?: 'picture';
  widths?: number[];
  sizes?: string;
  formats?: string[];
  responsive?: boolean;
}

// EnhancedImage-specific props
export interface EnhancedImageProps extends BaseImageProps {
  type?: 'enhanced';
  sizes?: string;
}

// Unified Media props (auto-detects type)
export interface MediaProps {
  src: string;
  alt?: string;
  caption?: string;
  type?: 'image' | 'video' | 'auto';
  // Image options
  ratio?: AspectRatio;
  widths?: number[];
  priority?: boolean;
  lightbox?: boolean;
  align?: 'left' | 'center' | 'right';
  width?: string;
  height?: string;
  fit?: ImageFit;
  sizes?: string;
  formats?: string[];
  // Video options
  poster?: string;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}

// YouTube video props
export interface YouTubeVideoProps {
  videoId: string;
  title?: string;
  autoplay?: boolean;
  start?: number;
  ratio?: AspectRatio;
}

// Video embed props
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

// Size presets for responsive images
export const MEDIA_SIZE_PRESETS = {
  thumbnail: { widths: [100, 200], sizes: '(max-width: 640px) 200px, 100px' },
  card: { widths: [320, 400], sizes: '(max-width: 640px) 400px, 320px' },
  responsive: { widths: [320, 640, 800, 1200], sizes: '(max-width: 640px) 320px, (max-width: 1024px) 640px, 800px' },
  hero: { widths: [640, 1024, 1920], sizes: '(max-width: 1024px) 1024px, 1920px' },
};

// Utility function to generate caption from filename
export function generateCaptionFromFilename(src: string): string {
  const filename = src.split('/').pop()?.split('.')[0] || '';
  // Convert kebab-case to Title Case
  return filename
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Utility function to check if source is video
export function isVideoSrc(src: string): boolean {
  const videoExtensions = ['.mp4', '.webm', '.mov', '.ogg', '.mkv'];
  const videoDomains = ['youtube.com', 'youtu.be', 'vimeo.com'];
  return (
    videoExtensions.some(ext => src.toLowerCase().endsWith(ext)) ||
    videoDomains.some(domain => src.includes(domain))
  );
}

// Utility function to extract YouTube video ID
export function getYouTubeVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

// Aspect ratio to CSS padding conversion
export function aspectRatioToPadding(ratio: AspectRatio): string {
  const ratios: Record<AspectRatio, string> = {
    '16:9': '56.25%',
    '4:3': '75%',
    '3:2': '66.67%',
    '1:1': '100%',
    '9:16': '177.78%',
    '21:9': '42.86%',
    'auto': '0%',
  };
  return ratios[ratio] || '0%';
}

// Aspect ratio to CSS value
export function aspectRatioToCSS(ratio: AspectRatio): string | undefined {
  if (ratio === 'auto') return undefined;
  return ratio;
}
