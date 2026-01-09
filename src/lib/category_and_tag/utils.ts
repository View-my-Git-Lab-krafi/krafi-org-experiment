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
 * Generate dynamic background color for category cards
 */
export function generateCategoryColor(categoryId: string): string {
  const hue = hashString(categoryId) % 360;
  return `hsl(${hue}, 70%, 65%)`;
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
