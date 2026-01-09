/**
 * Environment Configuration Manager
 * Handles different deployment environments (local, Cloudflare Pages)
 */

export interface EnvironmentConfig {
  readonly NODE_ENV: "development" | "production";
  readonly SITE_URL: string;
  readonly BUILD_TARGET: "local" | "cloudflare";
  readonly DEPLOYMENT_TARGET: "local" | "cloudflare-pages";
  readonly API_BASE_URL?: string;
  readonly ANALYTICS_ENABLED: boolean;
  readonly PERFORMANCE_MODE: "development" | "production";
}

interface BuildConfig {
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

// Environment detection
function detectEnvironment(): EnvironmentConfig {
  // Detect deployment target
  const deploymentTarget = detectDeploymentTarget();

  // Environment-specific configurations
  const envConfigs = {
    local: {
      NODE_ENV: "development" as const,
      SITE_URL: "http://localhost:4321",
      BUILD_TARGET: "local" as const,
      DEPLOYMENT_TARGET: "local" as const,
      API_BASE_URL: "http://localhost:4321",
      ANALYTICS_ENABLED: false, // Static site - no analytics needed
      PERFORMANCE_MODE: "development" as const,
    },
    "cloudflare-pages": {
      NODE_ENV: "production" as const,
      SITE_URL: "https://krafi.info",
      BUILD_TARGET: "cloudflare" as const,
      DEPLOYMENT_TARGET: "cloudflare-pages" as const,
      API_BASE_URL: "https://krafi.info",
      ANALYTICS_ENABLED: false, // Static site - no analytics needed
      PERFORMANCE_MODE: "production" as const,
    },
  };

  return envConfigs[deploymentTarget];
}

function detectDeploymentTarget(): "local" | "cloudflare-pages" {
  // Check for environment-specific indicators
  if (process.env.CF_PAGES || process.env.VERCEL || process.env.NETLIFY) {
    return "cloudflare-pages";
  }

  // Default to local development
  return "local";
}

export const environment = detectEnvironment();

// Build configuration based on environment
export const buildConfig: BuildConfig = {
  environment,
  siteConfig: {
    title: "krafi.info",
    description:
      "A comprehensive blog featuring tutorials, guides, and insights on web development, software engineering, and technology trends.",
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
    canonicalUrl: environment.SITE_URL,
  },
  cloudflarePages: {
    buildCommand: "pnpm run build",
    buildOutputDirectory: "dist",
    functionsDirectory: "dist/functions",
    environmentVariables: ["NODE_VERSION", "PNPM_VERSION", "BUILD_TARGET"],
  },
};

// Environment-specific helpers
export const isLocal = environment.DEPLOYMENT_TARGET === "local";
export const isCloudflarePages =
  environment.DEPLOYMENT_TARGET === "cloudflare-pages";
export const isProduction = environment.NODE_ENV === "production";
export const isDevelopment = environment.NODE_ENV === "development";

// Performance optimization flags
export const performanceFlags = {
  enableImageOptimization: isProduction,
  enableCodeSplitting: isProduction,
  enableMinification: isProduction,
  enableCompression: isProduction,
  enableServiceWorker: isProduction,
  enableAnalytics: environment.ANALYTICS_ENABLED,
  enablePerformanceMonitoring: isProduction,
  enableSourceMaps: !isProduction,
};

// Default export
export default environment;
