/**
 * Unified data fetching for taxonomy index pages
 * Single source of truth for category/tag/super-category data
 */

import { getAllBlogPosts } from "../../js/blogData.js";
import {
  processCategoryIndex,
  processTagIndex,
  processSuperCategoryIndex,
} from "./indexPages.js";
import type {
  CategoryItem,
  TagItem,
  SuperCategoryItem,
  TaxonomyStats,
  TaxonomyIndexData,
  SuperCategoryIndexData,
} from "./types.js";

/**
 * Fetch and process category index data
 */
export function getCategoryIndexData(): TaxonomyIndexData<CategoryItem> {
  const allPosts = getAllBlogPosts();
  const result = processCategoryIndex(allPosts);

  const items: CategoryItem[] = result.items.map((item) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    url: item.url,
    postCount: item.postCount,
    tags: item.tags,
  }));

  const stats: TaxonomyStats = {
    totalPosts: result.stats.totalPosts,
    totalItems: items.length,
  };

  return { items, stats };
}

/**
 * Fetch and process tag index data
 */
export function getTagIndexData(): TaxonomyIndexData<TagItem> {
  const allPosts = getAllBlogPosts();
  const result = processTagIndex(allPosts);

  const items: TagItem[] = result.items.map((item) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    url: item.url,
    postCount: item.postCount,
  }));

  const stats: TaxonomyStats = {
    totalPosts: result.stats.totalPosts,
    totalItems: items.length,
  };

  return { items, stats };
}

/**
 * Fetch and process super-category index data
 */
export function getSuperCategoryIndexData(): SuperCategoryIndexData {
  const allPosts = getAllBlogPosts();
  const result = processSuperCategoryIndex(allPosts);

  const withPosts = result.items.filter((cat) => cat.postCount > 0);

  const stats: TaxonomyStats = {
    totalPosts: result.stats.totalPosts,
    totalItems: withPosts.length,
  };

  const items: SuperCategoryItem[] = result.items.map((item) => ({
    ...item,
    slug: item.id,
    url: `/super-category/${item.id}/`,
  }));

  const withPostsItems: SuperCategoryItem[] = withPosts.map((item) => ({
    ...item,
    slug: item.id,
    url: `/super-category/${item.id}/`,
  }));

  return {
    items,
    withPosts: withPostsItems,
    stats,
  };
}
