/**
 * Shared data processing utilities for category/tag index pages
 * Used by super-category/, category/, and tag/ index pages
 */

import type { BlogPost } from "../../types/index.js";
import { slugify, formatBlogPosts } from "../../js/utils.js";
import {
  SUPER_CATEGORIES,
  getSuperCategoryForPost,
  getSuperCategoriesFromPosts,
} from "../../utils/contentOrganization.js";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface SuperCategoryIndexItem {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  tags: string[];
  subcategories: string[];
  postCount: number;
  latestPosts: Array<{ frontmatter: Record<string, any>; url: string }>;
}

export interface CategoryIndexItem {
  id: string;
  name: string;
  slug: string;
  postCount: number;
  tags: string[];
  url: string;
}

export interface TagIndexItem {
  id: string;
  name: string;
  slug: string;
  postCount: number;
  url: string;
}

export interface IndexPageStats {
  totalPosts: number;
  totalCategories: number;
  totalTags: number;
  totalSuperCategories: number;
}

// -----------------------------------------------------------------------------
// Super Category Processing
// -----------------------------------------------------------------------------

export interface ProcessedSuperCategoryIndex {
  items: SuperCategoryIndexItem[];
  stats: IndexPageStats;
  categoriesWithPosts: SuperCategoryIndexItem[];
  allCategories: SuperCategoryIndexItem[];
}

export function processSuperCategoryIndex(
  posts: BlogPost[],
): ProcessedSuperCategoryIndex {
  const formattedPosts = formatBlogPosts(posts);
  const superCategories = getSuperCategoriesFromPosts(posts);

  // Use fallback if no super categories found
  if (superCategories.length === 0) {
    console.warn("⚠️ No super categories found from posts, using fallback");
  }

  const superCategoryItems: SuperCategoryIndexItem[] = superCategories.map(
    (category) => {
      const categoryPosts = formattedPosts.filter(
        (post) => getSuperCategoryForPost(post.url) === category.id,
      );

      return {
        id: category.id,
        name: category.name,
        icon: category.icon,
        color: category.color,
        description: category.description,
        tags: category.tags || [],
        subcategories: category.subcategories || [],
        postCount: categoryPosts.length,
        latestPosts: categoryPosts.slice(0, 3),
      };
    },
  );

  const categoriesWithPosts = superCategoryItems.filter(
    (cat) => cat.postCount > 0,
  );

  return {
    items: superCategoryItems,
    stats: {
      totalPosts: formattedPosts.length,
      totalSuperCategories: superCategoryItems.length,
      totalCategories: 0, // Will be populated if needed
      totalTags: 0, // Will be populated if needed
    },
    categoriesWithPosts,
    allCategories: superCategoryItems,
  };
}

// -----------------------------------------------------------------------------
// Category Processing
// -----------------------------------------------------------------------------

export interface ProcessedCategoryIndex {
  items: CategoryIndexItem[];
  stats: IndexPageStats;
}

export function processCategoryIndex(
  posts: BlogPost[],
): ProcessedCategoryIndex {
  const formattedPosts = formatBlogPosts(posts);

  const categoryCounts = new Map<
    string,
    { name: string; count: number; tags: Set<string> }
  >();

  formattedPosts.forEach((post) => {
    const category = post.frontmatter?.category;
    if (category && category.trim() !== "") {
      const slug = slugify(category);

      if (!categoryCounts.has(slug)) {
        categoryCounts.set(slug, {
          name: category,
          count: 0,
          tags: new Set(),
        });
      }

      const existing = categoryCounts.get(slug)!;
      existing.count++;

      // Collect tags for this category
      if (post.frontmatter?.tags && Array.isArray(post.frontmatter.tags)) {
        post.frontmatter.tags.forEach((tag: string) => {
          existing.tags.add(tag);
        });
      }
    }
  });

  const items: CategoryIndexItem[] = Array.from(categoryCounts.entries())
    .map(([slug, data]) => ({
      id: slug,
      name: data.name,
      slug,
      postCount: data.count,
      tags: Array.from(data.tags),
      url: `/category/${slug}/`,
    }))
    .sort((a, b) => b.postCount - a.postCount);

  return {
    items,
    stats: {
      totalPosts: formattedPosts.length,
      totalCategories: items.length,
      totalTags: 0,
      totalSuperCategories: 0,
    },
  };
}

// -----------------------------------------------------------------------------
// Tag Processing
// -----------------------------------------------------------------------------

export interface ProcessedTagIndex {
  items: TagIndexItem[];
  stats: IndexPageStats;
}

export function processTagIndex(posts: BlogPost[]): ProcessedTagIndex {
  const formattedPosts = formatBlogPosts(posts);

  const tagCounts = new Map<string, { name: string; count: number }>();

  formattedPosts.forEach((post) => {
    if (post.frontmatter?.tags && Array.isArray(post.frontmatter.tags)) {
      post.frontmatter.tags.forEach((tag) => {
        if (tag && tag.trim() !== "") {
          const slug = slugify(tag);

          if (!tagCounts.has(slug)) {
            tagCounts.set(slug, { name: tag, count: 0 });
          }

          tagCounts.get(slug)!.count++;
        }
      });
    }
  });

  const items: TagIndexItem[] = Array.from(tagCounts.entries())
    .map(([slug, data]) => ({
      id: slug,
      name: data.name,
      slug,
      postCount: data.count,
      url: `/tag/${slug}/`,
    }))
    .sort((a, b) => b.postCount - a.postCount);

  return {
    items,
    stats: {
      totalPosts: formattedPosts.length,
      totalTags: items.length,
      totalCategories: 0,
      totalSuperCategories: 0,
    },
  };
}

// -----------------------------------------------------------------------------
// Single Item Page Processing
// -----------------------------------------------------------------------------

export interface ProcessedCategoryPage {
  name: string;
  slug: string;
  posts: Array<{ frontmatter: Record<string, any>; url: string }>;
  hasPosts: boolean;
  allCategories: string[];
  tagCounts: Record<string, number>;
}

export function processCategoryPage(
  posts: BlogPost[],
  categorySlug: string,
): ProcessedCategoryPage {
  const formattedPosts = formatBlogPosts(posts);

  const categoryPosts = formattedPosts.filter(
    (post) =>
      post.frontmatter?.category &&
      slugify(post.frontmatter.category) === categorySlug,
  );

  const allCategories = [
    ...new Set(
      formattedPosts
        .map((post) => post.frontmatter?.category)
        .filter((cat) => cat && cat.trim() !== ""),
    ),
  ];

  const tagCounts = formattedPosts.reduce(
    (acc: Record<string, number>, post: any) => {
      if (post.frontmatter?.tags && Array.isArray(post.frontmatter.tags)) {
        post.frontmatter.tags.forEach((tag: string) => {
          acc[tag] = (acc[tag] || 0) + 1;
        });
      }
      return acc;
    },
    {},
  );

  const firstPost = categoryPosts[0];
  const name = firstPost?.frontmatter?.category || categorySlug;

  return {
    name,
    slug: categorySlug,
    posts: categoryPosts,
    hasPosts: categoryPosts.length > 0,
    allCategories,
    tagCounts,
  };
}

export interface ProcessedSuperCategoryPage {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  posts: Array<{ frontmatter: Record<string, any>; url: string }>;
  hasPosts: boolean;
  allSuperCategories: typeof SUPER_CATEGORIES;
  tagCounts: Record<string, number>;
}

export function processSuperCategoryPage(
  posts: BlogPost[],
  superCategoryId: string,
): ProcessedSuperCategoryPage {
  const formattedPosts = formatBlogPosts(posts);
  const superCategoryDetails = SUPER_CATEGORIES.find(
    (cat) => cat.id === superCategoryId,
  );

  const superCategoryPosts = formattedPosts.filter(
    (post) => getSuperCategoryForPost(post.url) === superCategoryId,
  );

  const usedSuperCategories = new Set(
    formattedPosts.map((post) => getSuperCategoryForPost(post.url)),
  );

  const allSuperCategories = SUPER_CATEGORIES.filter((cat) =>
    usedSuperCategories.has(cat.id),
  );

  const tagCounts = formattedPosts.reduce(
    (acc: Record<string, number>, post: any) => {
      if (post.frontmatter?.tags && Array.isArray(post.frontmatter.tags)) {
        post.frontmatter.tags.forEach((tag: string) => {
          acc[tag] = (acc[tag] || 0) + 1;
        });
      }
      return acc;
    },
    {},
  );

  return {
    id: superCategoryId,
    name: superCategoryDetails?.name || superCategoryId,
    description: superCategoryDetails?.description || "",
    icon: superCategoryDetails?.icon || "📁",
    color: superCategoryDetails?.color || "#6B7280",
    posts: superCategoryPosts,
    hasPosts: superCategoryPosts.length > 0,
    allSuperCategories,
    tagCounts,
  };
}

export interface ProcessedTagPage {
  name: string;
  slug: string;
  posts: Array<{ frontmatter: Record<string, any>; url: string }>;
  hasPosts: boolean;
  allTags: string[];
  tagCounts: Record<string, number>;
}

export function processTagPage(
  posts: BlogPost[],
  tagSlug: string,
): ProcessedTagPage {
  const formattedPosts = formatBlogPosts(posts);

  // First find the actual tag name by searching through posts
  let actualTagName = tagSlug;
  for (const post of formattedPosts) {
    if (post.frontmatter?.tags && Array.isArray(post.frontmatter.tags)) {
      const match = post.frontmatter.tags.find(
        (tag: string) => slugify(tag) === tagSlug,
      );
      if (match) {
        actualTagName = match;
        break;
      }
    }
  }

  const tagPosts = formattedPosts.filter((post) => {
    if (!post.frontmatter?.tags) return false;
    const tags = Array.isArray(post.frontmatter.tags)
      ? post.frontmatter.tags
      : [post.frontmatter.tags];
    return tags.some((tag: string) => slugify(tag) === tagSlug);
  });

  const allTags = [
    ...new Set(
      formattedPosts
        .flatMap((post) => post.frontmatter?.tags || [])
        .filter((tag) => tag && tag.trim() !== ""),
    ),
  ];

  const tagCounts = formattedPosts.reduce(
    (acc: Record<string, number>, post: any) => {
      if (post.frontmatter?.tags && Array.isArray(post.frontmatter.tags)) {
        post.frontmatter.tags.forEach((tag: string) => {
          acc[tag] = (acc[tag] || 0) + 1;
        });
      }
      return acc;
    },
    {},
  );

  return {
    name: actualTagName,
    slug: tagSlug,
    posts: tagPosts,
    hasPosts: tagPosts.length > 0,
    allTags,
    tagCounts,
  };
}
