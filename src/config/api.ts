/**
 * API Configuration
 * Centralized configuration for all API endpoints and URLs
 */

export interface ApiConfig {
  readonly version: string;
  readonly environment: "development" | "staging" | "production";
  readonly endpoints: EndpointsConfig;
  readonly external: ExternalUrls;
  readonly security: SecurityConfig;
  readonly rateLimit: RateLimitConfig;
  readonly caching: CachingConfig;
  readonly timeout: number;
  readonly retries: number;
}

export interface EndpointsConfig {
  readonly subscription: string;
  readonly message: string;
  readonly newsletter?: string;
  readonly analytics?: string;
}

export interface ExternalUrls {
  readonly termsUrl: string;
  readonly privacyUrl: string;
  readonly contactUrl?: string;
  readonly githubUrl?: string;
  readonly linkedinUrl?: string;
  readonly twitterUrl?: string;
}

export interface SecurityConfig {
  readonly allowedOrigins: readonly string[];
  readonly allowedMethods: readonly string[];
  readonly allowedHeaders: readonly string[];
  readonly corsEnabled: boolean;
  readonly rateLimitEnabled: boolean;
  readonly validationEnabled: boolean;
}

export interface RateLimitConfig {
  readonly windowMs: number;
  readonly maxRequests: number;
  readonly skipSuccessfulRequests: boolean;
  readonly skipFailedRequests: boolean;
}

export interface CachingConfig {
  readonly enabled: boolean;
  readonly ttl: number;
  readonly strategies: {
    readonly static: number;
    readonly dynamic: number;
    readonly api: number;
  };
}

const config: ApiConfig = {
  version: "1.0.0",
  environment: (import.meta.env.PROD ? "production" : "development") as
    | "development"
    | "production",
  endpoints: {
    subscription: "/subscribe", // Cloudflare Pages Function
    message: "/send-message", // Cloudflare Pages Function
    newsletter: "/api/newsletter",
    analytics: "/api/analytics",
  },
  external: {
    termsUrl: "/terms",
    privacyUrl: "/privacy",
    contactUrl: "/contact",
    githubUrl: "https://github.com/krafi",
    linkedinUrl: "https://linkedin.com/in/krafi",
    twitterUrl: "https://twitter.com/krafi",
  },
  security: {
    allowedOrigins: ["https://krafi.info", "https://www.krafi.info"],
    allowedMethods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    corsEnabled: true,
    rateLimitEnabled: true,
    validationEnabled: true,
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100,
    skipSuccessfulRequests: false,
    skipFailedRequests: true,
  },
  caching: {
    enabled: true,
    ttl: 3600, // 1 hour
    strategies: {
      static: 86400, // 24 hours
      dynamic: 3600, // 1 hour
      api: 300, // 5 minutes
    },
  },
  timeout: 10000, // 10 seconds
  retries: 3,
};

export default config;
