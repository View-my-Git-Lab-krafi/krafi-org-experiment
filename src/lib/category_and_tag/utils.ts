/**
 * Data Processing Utilities for Categories & Tags Page
 */

import type { BlogPost } from "../../types/index.js";
import { FALLBACK_SUPER_CATEGORIES, CATEGORY_SLUG_MAP } from "./constants";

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

// -----------------------------------------------------------------------------
// String Utilities
// -----------------------------------------------------------------------------

/**
 * Generate consistent hash value from string
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

/**
 * Generate stable hue (0-360) from string ID for CSS theming
 * CSS handles lightness/saturation based on active theme
 */
export function getTagHue(id: string): number {
  return hashString(id) % 360;
}

/**
 * Convert category name to URL-friendly slug
 */
export function generateCategorySlug(name: string): string {
  if (CATEGORY_SLUG_MAP.has(name)) return CATEGORY_SLUG_MAP.get(name)!;
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[&]/g, "")
    .replace(/[\/]/g, "-")
    .replace(/[^a-z0-9\-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// -----------------------------------------------------------------------------
// Data Processing
// -----------------------------------------------------------------------------

export async function processBlogPosts(
  allPosts: BlogPost[],
): Promise<ProcessedData> {
  const { getSuperCategoriesFromPosts, getSuperCategoryForPost } =
    await import("../../utils/contentOrganization.ts");

  let superCategories = getSuperCategoriesFromPosts(allPosts);

  if (superCategories.length === 0) {
    console.warn("⚠️ No super categories found from posts, using fallback");
    superCategories = FALLBACK_SUPER_CATEGORIES;
  }

  // Build super-category counts
  const superCategoryCounts = superCategories.map((category: any) => {
    const postCount = allPosts.filter(
      (post) => getSuperCategoryForPost(post.url) === category.id,
    ).length;

    return {
      ...category,
      subcategories: Array.isArray(category.subcategories)
        ? category.subcategories
        : [],
      tags: Array.isArray(category.tags) ? category.tags : [],
      count: postCount,
      isEmpty: postCount === 0,
    };
  });

  // Extract categories and tags
  const categoryCounts = new Map<string, number>();
  const tagCounts = new Map<string, number>();
  const categoryTagsMap = new Map<string, string[]>();

  allPosts.forEach((post) => {
    // Categories
    if (post.frontmatter.category) {
      const category = post.frontmatter.category;
      categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
    }

    // Tags
    if (post.frontmatter.tags) {
      post.frontmatter.tags.forEach((tag: string) => {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      });
    }

    // Category-tag associations
    if (post.frontmatter.category && post.frontmatter.tags) {
      const categorySlug = generateCategorySlug(post.frontmatter.category);
      if (!categoryTagsMap.has(categorySlug)) {
        categoryTagsMap.set(categorySlug, []);
      }
      const existingTags = categoryTagsMap.get(categorySlug)!;
      post.frontmatter.tags.forEach((tag: string) => {
        if (!existingTags.includes(tag)) existingTags.push(tag);
      });
    }
  });

  // Build final data structures
  const categories = Array.from(categoryCounts.entries())
    .map(([name, count]) => ({
      id: generateCategorySlug(name),
      name,
      count,
      url: `/category/${generateCategorySlug(name)}/`,
      tags: categoryTagsMap.get(generateCategorySlug(name)) || [],
    }))
    .sort((a, b) => b.count - a.count);

  const tags = Array.from(tagCounts.entries())
    .map(([name, count]) => ({
      id: name.toLowerCase().replace(/\s+/g, "-"),
      name,
      count,
      url: `/tag/${name.toLowerCase().replace(/\s+/g, "-")}/`,
    }))
    .sort((a, b) => b.count - a.count);

  return {
    superCategoryCounts,
    categories,
    tags,
    stats: {
      totalSuperCategories: superCategoryCounts.length,
      totalCategories: categories.length,
      totalTags: tags.length,
      totalPosts: allPosts.length,
    },
  };
}

// -----------------------------------------------------------------------------
// Array Utilities
// -----------------------------------------------------------------------------

export function truncateArray<T>(
  array: T[],
  limit: number,
): { displayed: T[]; hasMore: boolean; moreCount?: number } {
  if (array.length <= limit) return { displayed: array, hasMore: false };
  return {
    displayed: array.slice(0, limit),
    hasMore: true,
    moreCount: array.length - limit,
  };
}
