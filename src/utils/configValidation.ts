/**
 * Configuration Validation Utilities
 * Ensures data integrity and runtime validation of configuration objects
 */

import type { SiteData, NavItem, ApiConfig } from "../types/index";

/**
 * Validation result interface
 */
interface ValidationResult {
  readonly isValid: boolean;
  readonly errors: readonly string[];
  readonly warnings: readonly string[];
}

/**
 * Create validation result
 */
function createResult(
  isValid: boolean,
  errors: string[] = [],
  warnings: string[] = [],
): ValidationResult {
  return {
    isValid,
    errors: Object.freeze(errors),
    warnings: Object.freeze(warnings),
  };
}

/**
 * Validate Site Data configuration
 */
export function validateSiteData(data: unknown): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!data || typeof data !== "object") {
    return createResult(false, ["Site data must be an object"]);
  }

  const siteData = data as SiteData;

  // Required fields validation
  if (!siteData.title || typeof siteData.title !== "string") {
    errors.push("Site title is required and must be a string");
  }

  if (!siteData.description || typeof siteData.description !== "string") {
    errors.push("Site description is required and must be a string");
  }

  if (!siteData.image || typeof siteData.image !== "object") {
    errors.push("Site image configuration is required");
  } else {
    if (!siteData.image.src || typeof siteData.image.src !== "string") {
      errors.push("Image src is required and must be a string");
    }
    if (!siteData.image.alt || typeof siteData.image.alt !== "string") {
      errors.push("Image alt text is required and must be a string");
    }
  }

  // SEO validation
  if (!siteData.seo) {
    warnings.push(
      "SEO configuration is missing - this may impact search rankings",
    );
  } else {
    if (!siteData.seo.keywords || !Array.isArray(siteData.seo.keywords)) {
      errors.push("SEO keywords must be an array");
    }
    if (!siteData.seo.author || typeof siteData.seo.author !== "string") {
      errors.push("SEO author is required");
    }
  }

  // Social media validation
  if (!siteData.social) {
    warnings.push(
      "Social media configuration is missing - social sharing may be limited",
    );
  }

  // Performance configuration validation
  if (!siteData.performance) {
    warnings.push(
      "Performance configuration is missing - optimization opportunities may be missed",
    );
  }

  return createResult(errors.length === 0, errors, warnings);
}

/**
 * Validate Navigation Data
 */
export function validateNavData(data: unknown): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!data || !Array.isArray(data)) {
    return createResult(false, ["Navigation data must be an array"]);
  }

  const navItems = data as NavItem[];

  if (navItems.length === 0) {
    warnings.push("Navigation data is empty - this may impact site usability");
  }

  // Validate each navigation item
  navItems.forEach((item, index) => {
    if (!item.name || typeof item.name !== "string") {
      errors.push(
        `Navigation item ${index}: name is required and must be a string`,
      );
    }

    if (!item.path || typeof item.path !== "string") {
      errors.push(
        `Navigation item ${index}: path is required and must be a string`,
      );
    }

    // Validate external links
    if (item.external && !item.path.startsWith("http")) {
      errors.push(
        `Navigation item ${index}: external links must start with http:// or https://`,
      );
    }

    // Validate priority
    if (
      item.priority !== undefined &&
      (typeof item.priority !== "number" || item.priority < 0)
    ) {
      errors.push(
        `Navigation item ${index}: priority must be a non-negative number`,
      );
    }

    // Validate children
    if (item.children && !Array.isArray(item.children)) {
      errors.push(`Navigation item ${index}: children must be an array`);
    }
  });

  return createResult(errors.length === 0, errors, warnings);
}

/**
 * Validate API Configuration
 */
export function validateApiConfig(data: unknown): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!data || typeof data !== "object") {
    return createResult(false, ["API configuration must be an object"]);
  }

  const apiConfig = data as ApiConfig;

  // Required fields validation
  if (!apiConfig.version || typeof apiConfig.version !== "string") {
    errors.push("API version is required and must be a string");
  }

  if (
    !apiConfig.environment ||
    !["development", "staging", "production"].includes(apiConfig.environment)
  ) {
    errors.push("API environment must be development, staging, or production");
  }

  // Endpoints validation
  if (!apiConfig.endpoints || typeof apiConfig.endpoints !== "object") {
    errors.push("API endpoints configuration is required");
  } else {
    if (
      !apiConfig.endpoints.subscription ||
      typeof apiConfig.endpoints.subscription !== "string"
    ) {
      errors.push("Subscription endpoint is required");
    }
    if (
      !apiConfig.endpoints.message ||
      typeof apiConfig.endpoints.message !== "string"
    ) {
      errors.push("Message endpoint is required");
    }
  }

  // Security configuration validation
  if (!apiConfig.security) {
    warnings.push(
      "Security configuration is missing - this may impact API security",
    );
  }

  // Rate limiting validation
  if (!apiConfig.rateLimit) {
    warnings.push(
      "Rate limiting configuration is missing - API may be vulnerable to abuse",
    );
  } else {
    if (apiConfig.rateLimit.maxRequests <= 0) {
      errors.push("Rate limit max requests must be greater than 0");
    }
    if (apiConfig.rateLimit.windowMs <= 0) {
      errors.push("Rate limit window must be greater than 0");
    }
  }

  return createResult(errors.length === 0, errors, warnings);
}

/**
 * Validate all configuration objects
 */
export function validateAllConfigs(configs: {
  siteData: unknown;
  navData: unknown;
  apiConfig: unknown;
}): {
  readonly siteData: ValidationResult;
  readonly navData: ValidationResult;
  readonly apiConfig: ValidationResult;
} {
  return {
    siteData: validateSiteData(configs.siteData),
    navData: validateNavData(configs.navData),
    apiConfig: validateApiConfig(configs.apiConfig),
  };
}

/**
 * Log validation results for debugging
 */
export function logValidationResults(
  results: ValidationResult,
  configName: string,
): void {
  if (results.isValid) {
    console.log(`✅ ${configName} validation passed`);
  } else {
    console.error(`❌ ${configName} validation failed:`);
    results.errors.forEach((error) => console.error(`  - ${error}`));
  }

  if (results.warnings.length > 0) {
    console.warn(`⚠️ ${configName} warnings:`);
    results.warnings.forEach((warning) => console.warn(`  - ${warning}`));
  }
}

/**
 * Strict validation that throws errors for invalid configurations
 */
export function validateStrict(
  name: string,
  validator: (data: unknown) => ValidationResult,
  data: unknown,
): void {
  const result = validator(data);

  if (!result.isValid) {
    throw new Error(
      `Configuration validation failed for ${name}:\n${result.errors.join("\n")}`,
    );
  }

  if (result.warnings.length > 0) {
    console.warn(
      `Configuration warnings for ${name}:\n${result.warnings.join("\n")}`,
    );
  }
}
