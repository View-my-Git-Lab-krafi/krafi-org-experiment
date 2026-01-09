// Core type definitions - non-blog specific types
// These types are shared across the application and not specific to blog content

export interface ErrorBoundaryProps {
  readonly fallback?: string;
  readonly showDetails?: boolean;
  readonly retryUrl?: string;
}

// Astro-specific page props
export interface AstroPageProps {
  readonly url: URL;
  readonly params: Record<string, string>;
  readonly props: Record<string, unknown>;
}

// Image optimization types
export interface OptimizedImage {
  readonly src: string;
  readonly srcset?: string;
  readonly sizes?: string;
  readonly alt: string;
  readonly width?: number;
  readonly height?: number;
  readonly loading?: "lazy" | "eager";
}

// Performance types
export interface LighthouseMetrics {
  readonly performance: number;
  readonly accessibility: number;
  readonly bestPractices: number;
  readonly seo: number;
}

// Component Props with stricter typing
export interface ComponentProps {
  readonly class?: string;
  readonly [key: string]: unknown;
}

// API Configuration - consolidated API configuration
export interface ApiConfig {
  readonly endpoints: {
    readonly subscription: string;
    readonly message: string;
  };
  readonly external: {
    readonly termsUrl: string;
    readonly privacyUrl: string;
  };
}
