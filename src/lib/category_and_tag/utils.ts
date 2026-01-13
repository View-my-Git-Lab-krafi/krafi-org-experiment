/**
 * Data Processing Utilities for Categories & Tags Page
 * Handles data extraction, transformation, and aggregation
 */

import type { BlogPost } from "../../types/index.js";
import { FALLBACK_SUPER_CATEGORIES, CATEGORY_SLUG_MAP } from "./constants";

/**
 * Types for data structures
 */
export interface SuperCategoryData {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  tags: string[];
  subcategories: string[];
  count: number;
  isEmpty: boolean;
}

export interface CategoryData {
  id: string;
  name: string;
  count: number;
  url: string;
  tags: string[];
}

export interface TagData {
  id: string;
  name: string;
  count: number;
  url: string;
}

export interface ProcessedData {
  superCategoryCounts: SuperCategoryData[];
  categories: CategoryData[];
  tags: TagData[];
  stats: {
    totalSuperCategories: number;
    totalCategories: number;
    totalTags: number;
    totalPosts: number;
  };
}

/**
 * Generate proper category URL slug
 */
export function generateCategorySlug(name: string): string {
  // First check if we have a mapping for this exact name
  if (CATEGORY_SLUG_MAP.has(name)) {
    return CATEGORY_SLUG_MAP.get(name)!;
  }

  // If no mapping exists, create a safe slug
  return name
    .toLowerCase()
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/[&]/g, "") // Remove ampersands
    .replace(/[\/]/g, "-") // Replace slashes with hyphens
    .replace(/[^a-z0-9\-]/g, "") // Remove special characters except hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single
    .replace(/^-|-$/g, ""); // Remove leading/trailing hyphens
}

/**
 * Hash function to generate consistent colors for categories
 */
export function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

/**
 * Generate a stable hue (0-360) from a string ID for use with CSS theming
 * Returns just the hue - CSS handles lightness/saturation based on active theme
 */
export function getTagHue(id: string): number {
  return hashString(id) % 360;
}

/**
 * Process all blog posts and extract categorized data
 */
export async function processBlogPosts(
  allPosts: BlogPost[],
): Promise<ProcessedData> {
  // Extract super-categories from posts
  const { getSuperCategoriesFromPosts, getSuperCategoryForPost } =
    await import("../../utils/contentOrganization.ts");

  let superCategories = getSuperCategoriesFromPosts(allPosts);

  // Fallback: Ensure we always have super categories
  if (superCategories.length === 0) {
    console.warn("⚠️ No super categories found from posts, using fallback");
    superCategories = FALLBACK_SUPER_CATEGORIES;
  }

  // Calculate counts for super-categories
  const superCategoryCounts = superCategories.map((category: any) => {
    const postCount = allPosts.filter(
      (post) => getSuperCategoryForPost(post.url) === category.id,
    ).length;

    // Ensure subcategories and tags are always arrays
    const subcategories = Array.isArray(category.subcategories)
      ? category.subcategories
      : [];
    const tags = Array.isArray(category.tags) ? category.tags : [];

    return {
      ...category,
      subcategories,
      tags,
      count: postCount,
      isEmpty: postCount === 0,
    };
  });

  // Extract categories and tags with counts
  const categoryCounts = new Map<string, number>();
  const tagCounts = new Map<string, number>();
  const categoryTagsMap = new Map<string, string[]>();

  // Process each post
  allPosts.forEach((post) => {
    // Process categories
    if (post.frontmatter.category) {
      const category = post.frontmatter.category;
      categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
    }

    // Process tags
    if (post.frontmatter.tags) {
      post.frontmatter.tags.forEach((tag: string) => {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      });
    }

    // Build category-tag associations
    if (post.frontmatter.category && post.frontmatter.tags) {
      const categoryName = post.frontmatter.category;
      const categorySlug = generateCategorySlug(categoryName);

      if (!categoryTagsMap.has(categorySlug)) {
        categoryTagsMap.set(categorySlug, []);
      }

      // Add unique tags to the category
      const existingTags = categoryTagsMap.get(categorySlug)!;
      post.frontmatter.tags.forEach((tag: string) => {
        if (!existingTags.includes(tag)) {
          existingTags.push(tag);
        }
      });
    }
  });

  // Create category data structure
  const categories = Array.from(categoryCounts.entries())
    .map(([name, count]) => {
      const slug = generateCategorySlug(name);
      const categoryTags = categoryTagsMap.get(slug) || [];

      return {
        id: slug,
        name,
        count,
        url: `/category/${slug}/`,
        tags: categoryTags,
      };
    })
    .sort((a, b) => b.count - a.count);

  // Create tag data structure
  const tags = Array.from(tagCounts.entries())
    .map(([name, count]) => ({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
      count,
      url: `/tag/${name.toLowerCase().replace(/\s+/g, "-")}/`,
    }))
    .sort((a, b) => b.count - a.count);

  // Calculate statistics
  const stats = {
    totalSuperCategories: superCategoryCounts.length,
    totalCategories: categories.length,
    totalTags: tags.length,
    totalPosts: allPosts.length,
  };

  return {
    superCategoryCounts,
    categories,
    tags,
    stats,
  };
}

/**
 * List of light themes that need darker colors
 */
const LIGHT_THEMES = [
  "light",
  "blue-professional",
  "green-forest",
  "peachoff",
  "purplegems",
  "accessible",
];

/**
 * Theme IDs that are dark (need lighter colors)
 */
const DARK_THEMES = ["dark", "dracula"];

/**
 * Check if theme is light (needs darker generated colors)
 */
export function isLightTheme(themeId: string): boolean {
  return LIGHT_THEMES.includes(themeId);
}

/**
 * Check if theme is dark (needs lighter generated colors)
 */
export function isDarkTheme(themeId: string): boolean {
  return DARK_THEMES.includes(themeId);
}

/**
 * Generate dynamic background color for category cards
 * Uses theme-aware lightness for better accessibility
 */
export function generateCategoryColor(
  categoryId: string,
  themeId: string = "light",
): string {
  const hue = hashString(categoryId) % 360;

  // Problematic hue ranges that need special handling
  const isYellowHue = hue >= 40 && hue <= 65;
  const isLight = isLightTheme(themeId);
  const isDark = isDarkTheme(themeId);

  // Adjust saturation and lightness based on theme and hue
  let saturation = 70;
  let lightness = 60; // Medium value works for both themes

  if (isLight) {
    // Light theme: darker colors for better contrast
    saturation = isYellowHue ? 85 : 70;
    lightness = isYellowHue ? 45 : 55;
  } else if (isDark) {
    // Dark theme: lighter colors for better contrast
    saturation = isYellowHue ? 75 : 65;
    lightness = isYellowHue ? 70 : 78;
  }

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

/**
 * Generate a universal color that works on both light and dark themes
 * Uses adjusted values for maximum accessibility
 */
export function generateUniversalColor(categoryId: string): string {
  const hue = hashString(categoryId) % 360;
  const isYellowHue = hue >= 40 && hue <= 65;

  // Universal values that work on most themes
  const saturation = isYellowHue ? 80 : 70;
  const lightness = 58; // Sweet spot between light and dark

  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

/**
 * Truncate array to initial limit with "more" indicator
 */
export function truncateArray<T>(
  array: T[],
  limit: number,
): {
  displayed: T[];
  hasMore: boolean;
  moreCount?: number;
} {
  if (array.length <= limit) {
    return { displayed: array, hasMore: false };
  }

  const displayed = array.slice(0, limit);
  const moreCount = array.length - limit;

  return {
    displayed,
    hasMore: true,
    moreCount,
    // Note: The moreText would be added in the template
  };
}
