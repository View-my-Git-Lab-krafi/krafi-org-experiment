/**
 * Unified Taxonomy Processor
 * Handles data processing for category, super-category, and tag pages
 */

import type { BlogPost } from "../../types/index.js";
import { slugify, formatBlogPosts } from "../../js/utils.js";
import {
  SUPER_CATEGORIES,
  getSuperCategoryForPost,
} from "../../utils/contentOrganization.js";
import type {
  TaxonomyType,
  ProcessedTaxonomyPage,
  ProcessedTaxonomyIndex,
  ProcessedSuperCategoryPage,
  ProcessedSuperCategoryIndex,
  RelatedSuperCategory,
  RelatedCategory,
} from "./types.js";
import { getTaxonomyConfig } from "./config.js";
import {
  generateThemeColor,
  getSearchText,
} from "../category_and_tag/colorUtils.js";
import { getTagHue } from "../category_and_tag/utils.js";
import {
  computeTagCooccurrence,
  computeCategoryTagProfiles,
  computeSCTagProfiles,
  computeCategorySimilarity,
  computeSCSimilarity,
  getRelatedTags,
  getRelatedCategories,
  getRelatedSuperCategories,
} from "./cooccurrence.js";

// ---------------------------------------------------------------------------
// Utility Functions
// ---------------------------------------------------------------------------

/**
 * Generate a hue from a string for consistent color theming
 * Reuses getTagHue from category_and_tag/utils to avoid duplication
 */
function getHue(str: string): number {
  return getTagHue(str);
}

/**
 * Count tag frequencies across posts
 */
function countTagCounts(posts: BlogPost[]): Record<string, number> {
  return posts.reduce((acc: Record<string, number>, post: any) => {
    if (post.frontmatter?.tags && Array.isArray(post.frontmatter.tags)) {
      post.frontmatter.tags.forEach((tag: string) => {
        acc[tag] = (acc[tag] || 0) + 1;
      });
    }
    return acc;
  }, {});
}

/**
 * Build RelatedSuperCategory with full data for CategoryTagCard
 */
function buildRelatedSuperCategories(
  scIds: string[],
  allSuperCategories: typeof SUPER_CATEGORIES,
  formattedPosts: ReturnType<typeof formatBlogPosts>,
): RelatedSuperCategory[] {
  return scIds.map((scId) => {
    const sc = allSuperCategories.find((cat) => cat.id === scId);
    const postsInSC = formattedPosts.filter(
      (post) => getSuperCategoryForPost(post.url) === scId,
    );

    // Generate search text for filtering
    const searchText = `${sc?.name || scId} ${(sc?.subcategories || []).join(" ")}`;

    return {
      id: scId,
      name: sc?.name || scId,
      icon: sc?.icon || "📁",
      color: sc?.color || "#6B7280",
      description: sc?.description || "",
      count: postsInSC.length,
      subcategories: sc?.subcategories || [],
      imageSrc: `/images/super-categories/light/${scId}.webp`,
      searchText,
    };
  });
}

/**
 * Build RelatedCategory with full data for CategoryTagCard
 */
function buildRelatedCategories(
  categoryNames: string[],
  formattedPosts: ReturnType<typeof formatBlogPosts>,
): RelatedCategory[] {
  return categoryNames.map((catName) => {
    const slug = slugify(catName);
    const postsInCat = formattedPosts.filter(
      (post) =>
        post.frontmatter?.category &&
        slugify(post.frontmatter.category as string) === slug,
    );

    // Collect unique tags from posts in this category
    const tags = new Set<string>();
    postsInCat.forEach((post) => {
      (post.frontmatter?.tags || []).forEach((tag: string) => {
        tags.add(tag);
      });
    });

    const tagArray = Array.from(tags);
    const searchText = getSearchText(catName, tagArray);
    const { color: themeColor, rgb: themeRgb } = generateThemeColor(slug);

    return {
      id: slug,
      name: catName,
      slug,
      count: postsInCat.length,
      imageSrc: `/images/categories/light/${slug}.webp`,
      imageAlt: `${catName} category`,
      items: tagArray.map((tag) => ({
        name: tag,
        hue: getHue(tag.toLowerCase().replace(/\s+/g, "-")),
      })),
      themeColor,
      themeRgb,
      searchText,
      href: `/category/${slug}/`,
    };
  });
}

// ---------------------------------------------------------------------------
// Single Page Processing
// ---------------------------------------------------------------------------

/**
 * Process a single category page
 */
function processCategoryPage(
  posts: BlogPost[],
  categorySlug: string,
): ProcessedTaxonomyPage {
  const formattedPosts = formatBlogPosts(posts);

  const categoryPosts = formattedPosts.filter(
    (post) =>
      post.frontmatter?.category &&
      slugify(post.frontmatter.category as string) === categorySlug,
  );

  const allCategories = [
    ...new Set(
      formattedPosts
        .map((post) => post.frontmatter?.category)
        .filter((cat) => cat && (cat as string).trim() !== ""),
    ),
  ];

  const tagCounts = countTagCounts(formattedPosts);

  const firstPost = categoryPosts[0];
  const name = (firstPost?.frontmatter?.category as string) || categorySlug;

  // Compute related categories based on tag profile similarity
  const categoryProfiles = computeCategoryTagProfiles(formattedPosts);
  const categorySimilarity = computeCategorySimilarity(categoryProfiles);
  const relatedCategoryNames = getRelatedCategories(
    name,
    categorySimilarity,
    allCategories as string[],
    8,
  );

  // Build full related category data for CategoryTagCard
  const relatedCategories = buildRelatedCategories(
    relatedCategoryNames,
    formattedPosts,
  );

  return {
    name,
    slug: categorySlug,
    posts: categoryPosts,
    hasPosts: categoryPosts.length > 0,
    allItems: allCategories as string[],
    tagCounts,
    relatedItems: relatedCategoryNames,
    relatedCategories,
  };
}

/**
 * Process a single super-category page
 */
function processSuperCategoryPage(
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

  const tagCounts = countTagCounts(formattedPosts);

  // Compute related super-categories based on tag profile similarity
  const scProfiles = computeSCTagProfiles(formattedPosts);
  const scSimilarity = computeSCSimilarity(scProfiles);
  const relatedSCs = getRelatedSuperCategories(
    superCategoryId,
    scSimilarity,
    allSuperCategories.map((cat) => cat.id),
    8,
  );

  // Build full related super-category data for CategoryTagCard
  const relatedSuperCategories = buildRelatedSuperCategories(
    relatedSCs,
    allSuperCategories,
    formattedPosts,
  );

  return {
    name: superCategoryDetails?.name || superCategoryId,
    slug: superCategoryId,
    description: superCategoryDetails?.description || "",
    icon: superCategoryDetails?.icon || "📁",
    color: superCategoryDetails?.color || "#6B7280",
    posts: superCategoryPosts,
    hasPosts: superCategoryPosts.length > 0,
    allItems: allSuperCategories.map((cat) => cat.id),
    tagCounts,
    allSuperCategories,
    relatedItems: relatedSCs,
    relatedSuperCategories,
  };
}

/**
 * Process a single tag page
 */
function processTagPage(
  posts: BlogPost[],
  tagSlug: string,
): ProcessedTaxonomyPage {
  const formattedPosts = formatBlogPosts(posts);

  // Find the actual tag name by searching through posts
  let actualTagName = tagSlug;
  for (const post of formattedPosts) {
    if (post.frontmatter?.tags && Array.isArray(post.frontmatter.tags)) {
      const match = (post.frontmatter.tags as string[]).find(
        (tag) => slugify(tag) === tagSlug,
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
    return (tags as string[]).some((tag: string) => slugify(tag) === tagSlug);
  });

  const allTags = [
    ...new Set(
      formattedPosts
        .flatMap((post) => post.frontmatter?.tags || [])
        .filter((tag) => tag && (tag as string).trim() !== ""),
    ),
  ];

  const tagCounts = countTagCounts(formattedPosts);

  const hue = getHue(tagSlug);
  const themeColor = `hsl(${hue}, 70%, 65%)`;

  // Compute related tags based on co-occurrence
  const tagCooccurrence = computeTagCooccurrence(formattedPosts);
  const relatedTags = getRelatedTags(
    actualTagName,
    tagCooccurrence,
    allTags as string[],
    8,
  );

  return {
    name: actualTagName,
    slug: tagSlug,
    posts: tagPosts,
    hasPosts: tagPosts.length > 0,
    allItems: allTags as string[],
    tagCounts,
    themeColor,
    relatedItems: relatedTags,
  };
}

/**
 * Unified processor for any taxonomy type
 */
export function processTaxonomyPage(
  posts: BlogPost[],
  type: TaxonomyType,
  slug: string,
): ProcessedTaxonomyPage {
  switch (type) {
    case "category":
      return processCategoryPage(posts, slug);
    case "super-category":
      return processSuperCategoryPage(posts, slug);
    case "tag":
      return processTagPage(posts, slug);
    default:
      throw new Error(`Unknown taxonomy type: ${type}`);
  }
}

// ---------------------------------------------------------------------------
// Index Page Processing
// ---------------------------------------------------------------------------

/**
 * Process category index page
 */
function processCategoryIndex(posts: BlogPost[]): ProcessedTaxonomyIndex {
  const formattedPosts = formatBlogPosts(posts);

  const categoryCounts = new Map<
    string,
    { name: string; count: number; tags: Set<string> }
  >();

  formattedPosts.forEach((post) => {
    const category = post.frontmatter?.category;
    if (category && (category as string).trim() !== "") {
      const slug = slugify(category as string);

      if (!categoryCounts.has(slug)) {
        categoryCounts.set(slug, {
          name: category as string,
          count: 0,
          tags: new Set(),
        });
      }

      const existing = categoryCounts.get(slug)!;
      existing.count++;

      // Collect tags for this category
      if (post.frontmatter?.tags && Array.isArray(post.frontmatter.tags)) {
        (post.frontmatter.tags as string[]).forEach((tag) => {
          existing.tags.add(tag);
        });
      }
    }
  });

  const items = Array.from(categoryCounts.entries())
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
      totalItems: items.length,
    },
  };
}

/**
 * Process super-category index page
 */
function processSuperCategoryIndex(
  posts: BlogPost[],
): ProcessedSuperCategoryIndex {
  const formattedPosts = formatBlogPosts(posts);
  const superCategories = SUPER_CATEGORIES;

  const superCategoryItems = superCategories.map((category) => {
    const categoryPosts = formattedPosts.filter(
      (post) => getSuperCategoryForPost(post.url) === category.id,
    );

    return {
      id: category.id,
      name: category.name,
      slug: category.id,
      postCount: categoryPosts.length,
      url: `/super-category/${category.id}/`,
      icon: category.icon,
      color: category.color,
      description: category.description,
      subcategories: category.subcategories || [],
      latestPosts: categoryPosts.slice(0, 3),
    };
  });

  const categoriesWithPosts = superCategoryItems.filter(
    (cat) => cat.postCount > 0,
  );

  return {
    items: superCategoryItems,
    stats: {
      totalPosts: formattedPosts.length,
      totalItems: superCategoryItems.length,
    },
    categoriesWithPosts,
  };
}

/**
 * Process tag index page
 */
function processTagIndex(posts: BlogPost[]): ProcessedTaxonomyIndex {
  const formattedPosts = formatBlogPosts(posts);

  const tagCountsMap = new Map<string, { name: string; count: number }>();

  formattedPosts.forEach((post) => {
    if (post.frontmatter?.tags && Array.isArray(post.frontmatter.tags)) {
      (post.frontmatter.tags as string[]).forEach((tag) => {
        if (tag && (tag as string).trim() !== "") {
          const slug = slugify(tag);

          if (!tagCountsMap.has(slug)) {
            tagCountsMap.set(slug, { name: tag, count: 0 });
          }

          tagCountsMap.get(slug)!.count++;
        }
      });
    }
  });

  const items = Array.from(tagCountsMap.entries())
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
      totalItems: items.length,
    },
  };
}

/**
 * Unified processor for index pages
 */
export function processTaxonomyIndex(
  posts: BlogPost[],
  type: TaxonomyType,
): ProcessedTaxonomyIndex {
  switch (type) {
    case "category":
      return processCategoryIndex(posts);
    case "super-category":
      return processSuperCategoryIndex(posts);
    case "tag":
      return processTagIndex(posts);
    default:
      throw new Error(`Unknown taxonomy type: ${type}`);
  }
}
