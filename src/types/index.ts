// Core type definitions for the krafi.org blog
// This file serves as the main export point for all type definitions

// Export all interfaces and types from the main type files
export * from "./global";
export * from "./theme";

// Re-export all types from this file (blog-specific types)
export interface BlogPostFrontmatter {
  readonly title: string;
  readonly date: string;
  readonly author: string;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
  readonly description: string;
  readonly draft: boolean;
  readonly category: string;
  readonly tags: readonly string[];
  readonly content?: string;
  readonly contentType?: string;
  readonly views?: number;
  readonly likes?: number;
  readonly readingTime?: string;
  readonly difficulty?: "Beginner" | "Intermediate" | "Advanced";
  readonly prerequisites?: readonly string[];
  readonly priority?: number;
  readonly quiz?: {
    readonly title: string;
    readonly description: string;
    readonly questions: readonly {
      readonly q: string;
      readonly o: readonly string[];
    }[];
  };
}

export interface BlogPost {
  readonly frontmatter: BlogPostFrontmatter;
  readonly url: string;
  readonly slug?: string;
  readonly content?: string;
  readonly rawContent?: string;
}

export interface NavItem {
  readonly name: string;
  readonly path: string;
  readonly icon?: string;
  readonly external?: boolean;
  readonly activeMatch?: string;
  readonly mobile?: boolean;
  readonly priority?: number;
  readonly children?: readonly NavItem[];
}

export interface NavGroup {
  readonly name: string;
  readonly items: readonly NavItem[];
  readonly collapsible?: boolean;
  readonly defaultOpen?: boolean;
}

export interface SiteData {
  readonly title: string;
  readonly description: string;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
  readonly seo: SEOConfig;
  readonly social: SocialConfig;
  readonly analytics: AnalyticsConfig;
  readonly performance: PerformanceConfig;
}

export interface SEOConfig {
  readonly keywords: readonly string[];
  readonly author: string;
  readonly language: string;
  readonly robots: string;
  readonly canonical: string;
  readonly structuredData: boolean;
}

export interface SocialConfig {
  readonly twitter: {
    readonly handle: string;
    readonly card: "summary" | "summary_large_image" | "app" | "player";
  };
  readonly openGraph: {
    readonly type: "website" | "article";
    readonly locale: string;
  };
  readonly linkedin?: {
    readonly profile: string;
  };
}

export interface AnalyticsConfig {
  readonly googleAnalytics?: string;
  readonly googleTagManager?: string;
  readonly plausible?: string;
  readonly hotjar?: string;
}

export interface PerformanceConfig {
  readonly cacheStrategy: "aggressive" | "balanced" | "conservative";
  readonly imageOptimization: boolean;
  readonly lazyLoading: boolean;
  readonly preconnectDomains: readonly string[];
}

export interface FormData {
  readonly name?: string;
  readonly email?: string;
  readonly message?: string;
  readonly phone?: string;
  readonly countryCode?: string;
  readonly service?: string;
  readonly hasFile?: boolean;
  readonly timestamp?: string;
  readonly source?: string;
}

export interface ApiConfig {
  readonly version: string;
  readonly environment: "development" | "staging" | "production";
  readonly endpoints: {
    readonly subscription: string;
    readonly message: string;
    readonly newsletter?: string;
    readonly analytics?: string;
  };
  readonly external: {
    readonly termsUrl: string;
    readonly privacyUrl: string;
    readonly contactUrl?: string;
    readonly githubUrl?: string;
    readonly linkedinUrl?: string;
    readonly twitterUrl?: string;
  };
  readonly security: {
    readonly allowedOrigins: readonly string[];
    readonly allowedMethods: readonly string[];
    readonly allowedHeaders: readonly string[];
    readonly corsEnabled: boolean;
    readonly rateLimitEnabled: boolean;
    readonly validationEnabled: boolean;
  };
  readonly rateLimit: {
    readonly windowMs: number;
    readonly maxRequests: number;
    readonly skipSuccessfulRequests: boolean;
    readonly skipFailedRequests: boolean;
  };
  readonly caching: {
    readonly enabled: boolean;
    readonly ttl: number;
    readonly strategies: {
      readonly static: number;
      readonly dynamic: number;
      readonly api: number;
    };
  };
  readonly timeout: number;
  readonly retries: number;
}

export interface TelegramMessageData {
  readonly name?: string;
  readonly email?: string;
  readonly message?: string;
  readonly hasFile?: boolean;
  readonly timestamp: string;
  readonly source?: string;
}

export interface SubscriptionFormData {
  readonly name?: string;
  readonly email?: string;
  readonly phone?: string;
  readonly countryCode?: string;
  readonly service?: string;
  readonly message?: string;
  readonly timestamp: string;
}

export interface ApiResponse<T = unknown> {
  readonly success: boolean;
  readonly message?: string;
  readonly error?: string;
  readonly data?: T;
}

// Cloudflare Function types (replacing Netlify types)
export interface CloudflareFunctionEvent {
  readonly request: Request;
  readonly env: Record<string, unknown>;
  readonly context: {
    readonly waitUntil: (promise: Promise<unknown>) => void;
    readonly passThroughOnException: () => void;
  };
}

export interface CloudflareFunctionResponse {
  readonly status: number;
  readonly headers: Record<string, string>;
  readonly body: string | Uint8Array | ReadableStream;
}

// Component Props Types
export interface PostCardProps {
  // Support both frontmatter pattern and individual props pattern
  readonly frontmatter?: BlogPostFrontmatter;
  readonly url?: string;
  readonly title?: string;
  readonly description?: string;
  readonly date?: string;
  readonly category?: string;
  readonly tags?: readonly string[];
  readonly author?: string;
  readonly image?: {
    readonly src: string;
    readonly alt: string;
  };
  readonly readingTime?: string;
  readonly views?: number;
  readonly likes?: number;
  readonly difficulty?: "Beginner" | "Intermediate" | "Advanced";
  readonly prerequisites?: readonly string[];
  readonly priority?: number;
  readonly quiz?: {
    readonly title: string;
    readonly description: string;
    readonly questions: readonly {
      readonly q: string;
      readonly o: readonly string[];
    }[];
  };
  readonly tagType?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  readonly class?: string;

  // New standardized props for unified usage
  readonly context?: "home" | "search" | "blog" | "category" | "tag";
  readonly showExcerpt?: boolean;
  readonly showTags?: boolean;
  readonly showStats?: boolean;
  readonly compactMode?: boolean;
  readonly debug?: boolean;

  // Tag counts for displaying tag item counts (e.g., { "javascript": 42, "react": 38 })
  readonly tagCounts?: Record<string, number>;
}

export interface PostCardConfig {
  readonly context: "home" | "search" | "blog" | "category" | "tag";
  readonly defaultTagType: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  readonly showStats: boolean;
  readonly showTags: boolean;
  readonly showExcerpt: boolean;
  readonly compactMode: boolean;
}

// Search functionality types
export interface SearchData {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly searchableText: string;
  readonly category: string;
  readonly tags: readonly string[];
  readonly date: string;
  readonly author: string;
  readonly url: string;
  readonly image: string;
  readonly priority: number;
  readonly difficulty: "Beginner" | "Intermediate" | "Advanced";
  readonly superCategory: string;
}

export interface SearchFilters {
  readonly filterType: string;
  readonly category: string;
  readonly superCategory: string;
  readonly tag: string;
  readonly author: string;
  readonly year: string;
  readonly descriptionMatch: boolean;
  readonly contentMatch: boolean;
  readonly sort: string;
  readonly query: string;
}

export interface FilterCounts {
  readonly categories: Record<string, number>;
  readonly tags: Record<string, number>;
  readonly authors: Record<string, number>;
  readonly years: Record<string, number>;
  readonly superCategories: Record<string, number>;
}

export interface LinkProps {
  readonly href: string;
  readonly text?: string;
  readonly style?: "primary" | "secondary" | "ghost" | "outline";
  readonly isFilled?: boolean;
  readonly "data-navLink"?: boolean;
  readonly class?: string;
  readonly target?: string;
  readonly rel?: string;
  readonly external?: boolean;
}

export interface IconProps {
  readonly name: string;
  readonly width?: number | string;
  readonly height?: number | string;
  readonly class?: string;
  readonly title?: string;
}

// Theme Colors with stricter typing
export interface ThemeColors {
  readonly [key: string]: string;
}

// Theme State with proper typing
export interface ThemeState {
  readonly current: string;
  readonly available: readonly string[];
  readonly setTheme: (theme: string) => void;
  readonly toggle: () => void;
}

// Utility function types
export interface FormatBlogPostsOptions {
  readonly filterOutDrafts?: boolean;
  readonly filterOutFuturePosts?: boolean;
  readonly sortByDate?: boolean;
  readonly limit?: number;
}

export interface ImageOptimizationOptions {
  readonly width?: number;
  readonly height?: number;
  readonly format?: readonly ("webp" | "avif" | "jpeg" | "png")[];
  readonly quality?: number;
  readonly loading?: "lazy" | "eager";
}

// RSS Feed types
export interface RSSItem {
  readonly title: string;
  readonly description: string;
  readonly pubDate: string;
  readonly link: string;
  readonly guid: string;
}

export interface RSSFeed {
  readonly title: string;
  readonly description: string;
  readonly link: string;
  readonly items: readonly RSSItem[];
}

// SEO types
export interface SEOData {
  readonly title: string;
  readonly description: string;
  readonly image?: {
    readonly src: string;
    readonly alt: string;
  };
  readonly type?: "website" | "article";
  readonly publishedTime?: string;
  readonly modifiedTime?: string;
  readonly author?: string;
  readonly tags?: readonly string[];
}

// JSON-LD types
export interface JSONLDData {
  readonly "@context": string;
  readonly "@type": string;
  readonly [key: string]: unknown;
}

// Environment and Deployment types
export interface EnvironmentConfig {
  readonly NODE_ENV: "development" | "production";
  readonly SITE_URL: string;
  readonly BUILD_TARGET: "local" | "cloudflare";
  readonly DEPLOYMENT_TARGET: "local" | "cloudflare-pages";
  readonly API_BASE_URL?: string;
  readonly ANALYTICS_ENABLED: boolean;
  readonly PERFORMANCE_MODE: "development" | "production";
}

export interface BuildConfig {
  readonly environment: EnvironmentConfig;
  readonly siteConfig: {
    readonly title: string;
    readonly description: string;
    readonly keywords: readonly string[];
    readonly canonicalUrl: string;
  };
  readonly cloudflarePages: {
    readonly buildCommand: string;
    readonly buildOutputDirectory: string;
    readonly functionsDirectory: string;
    readonly environmentVariables: readonly string[];
  };
}

export interface DeploymentConfig {
  readonly port: number;
  readonly host: string;
  readonly hotReload: boolean;
  readonly openBrowser: boolean;
  readonly validationLevel: "strict" | "production";
  readonly buildCommand?: string;
  readonly outputDirectory?: string;
  readonly functionsDirectory?: string;
  readonly environmentVariables?: readonly string[];
}

export interface PerformanceFlags {
  readonly enableImageOptimization: boolean;
  readonly enableCodeSplitting: boolean;
  readonly enableMinification: boolean;
  readonly enableCompression: boolean;
  readonly enableServiceWorker: boolean;
  readonly enableAnalytics: boolean;
  readonly enablePerformanceMonitoring: boolean;
  readonly enableSourceMaps: boolean;
}

export interface CacheConfig {
  readonly enabled: boolean;
  readonly ttl: number;
  readonly maxSize: number;
  readonly strategy: "aggressive" | "balanced" | "conservative";
}

export interface FeatureFlags {
  readonly enableAnalytics: boolean;
  readonly enablePerformanceMonitoring: boolean;
  readonly enableABTesting: boolean;
  readonly enableAdvancedSEO: boolean;
  readonly enableSocialSharing: boolean;
  readonly enablePWA: boolean;
  readonly enableImageOptimization: boolean;
  readonly enableCodeSplitting: boolean;
  readonly enableMinification: boolean;
  readonly enableServiceWorker: boolean;
  readonly enableSourceMaps: boolean;
}
