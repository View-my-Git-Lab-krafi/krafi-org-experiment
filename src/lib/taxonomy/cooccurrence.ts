/**
 * Co-occurrence computation for taxonomy recommendations
 * Uses Jaccard similarity and raw co-occurrence counts
 */

import type { BlogPost } from '../../types/index.js';
import { formatBlogPosts } from '../../js/utils.js';
import { getSuperCategoryForPost } from '../../utils/contentOrganization.js';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Tag ↔ Tag co-occurrence: tag1 → { tag2: count } */
export type TagCooccurrence = Record<string, Record<string, number>>;

/** Category ↔ Tag associations: category → { tag: count } */
export type CategoryTagProfile = Record<string, Record<string, number>>;

/** Super-Category ↔ Tag associations: sc → { tag: count } */
export type SCTagProfile = Record<string, Record<string, number>>;

/** Similarity scores: "source→target" → score (0-1) */
export type SimilarityScores = Record<string, number>;

// ---------------------------------------------------------------------------
// Tag Co-occurrence
// ---------------------------------------------------------------------------

/**
 * Compute co-occurrence matrix for tags
 * Counts how often pairs of tags appear together in posts
 */
export function computeTagCooccurrence(posts: BlogPost[]): TagCooccurrence {
  const formattedPosts = formatBlogPosts(posts);
  const cooccurrence: TagCooccurrence = {};

  formattedPosts.forEach((post) => {
    const tags = post.frontmatter?.tags || [];
    const tagArray = Array.isArray(tags) ? tags : [];

    // Count co-occurrence for each pair
    for (let i = 0; i < tagArray.length; i++) {
      for (let j = i + 1; j < tagArray.length; j++) {
        const tag1 = tagArray[i];
        const tag2 = tagArray[j];

        if (!tag1 || !tag2) continue;

        cooccurrence[tag1] = cooccurrence[tag1] || {};
        cooccurrence[tag2] = cooccurrence[tag2] || {};

        cooccurrence[tag1][tag2] = (cooccurrence[tag1][tag2] || 0) + 1;
        cooccurrence[tag2][tag1] = (cooccurrence[tag2][tag1] || 0) + 1;
      }
    }
  });

  return cooccurrence;
}

/**
 * Get top related tags based on co-occurrence
 */
export function getRelatedTags(
  tag: string,
  cooccurrence: TagCooccurrence,
  allTags: string[],
  limit: number = 8
): string[] {
  const scores: Array<{ item: string; score: number }> = [];

  allTags.forEach((other) => {
    if (other !== tag) {
      const directCount = cooccurrence[tag]?.[other] || 0;
      if (directCount > 0) {
        scores.push({ item: other, score: directCount });
      }
    }
  });

  return scores
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.item);
}

// ---------------------------------------------------------------------------
// Category Tag Profiles & Similarity
// ---------------------------------------------------------------------------

/**
 * Build tag profile for each category
 */
export function computeCategoryTagProfiles(posts: BlogPost[]): CategoryTagProfile {
  const formattedPosts = formatBlogPosts(posts);
  const profiles: CategoryTagProfile = {};

  formattedPosts.forEach((post) => {
    const category = post.frontmatter?.category;
    const tags = post.frontmatter?.tags || [];
    const tagArray = Array.isArray(tags) ? tags : [];

    if (category && category.trim()) {
      profiles[category] = profiles[category] || {};
      tagArray.forEach((tag) => {
        if (tag) {
          profiles[category][tag] = (profiles[category][tag] || 0) + 1;
        }
      });
    }
  });

  return profiles;
}

/**
 * Compute Jaccard similarity between two tag profiles
 */
function jaccardSimilarity(
  set1: Record<string, number>,
  set2: Record<string, number>
): number {
  const keys1 = Object.keys(set1);
  const keys2 = Object.keys(set2);

  if (keys1.length === 0 || keys2.length === 0) return 0;

  const intersection = keys1.filter((k) => keys2.includes(k)).length;
  const union = new Set([...keys1, ...keys2]).size;

  return intersection / union;
}

/**
 * Compute similarity matrix for all categories
 */
export function computeCategorySimilarity(
  profiles: CategoryTagProfile
): SimilarityScores {
  const categories = Object.keys(profiles);
  const similarity: SimilarityScores = {};

  categories.forEach((cat1) => {
    categories.forEach((cat2) => {
      if (cat1 !== cat2) {
        const score = jaccardSimilarity(profiles[cat1], profiles[cat2]);
        if (score > 0) {
          similarity[`${cat1}→${cat2}`] = score;
        }
      }
    });
  });

  return similarity;
}

/**
 * Get top similar categories based on tag profile similarity
 */
export function getRelatedCategories(
  category: string,
  similarity: SimilarityScores,
  allCategories: string[],
  limit: number = 8
): string[] {
  const scores: Array<{ item: string; score: number }> = [];

  allCategories.forEach((other) => {
    if (other !== category) {
      const key = `${category}→${other}`;
      const score = similarity[key] || 0;
      if (score > 0) {
        scores.push({ item: other, score });
      }
    }
  });

  return scores
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.item);
}

// ---------------------------------------------------------------------------
// Super-Category Tag Profiles & Similarity
// ---------------------------------------------------------------------------

/**
 * Build tag profile for each super-category
 */
export function computeSCTagProfiles(posts: BlogPost[]): SCTagProfile {
  const formattedPosts = formatBlogPosts(posts);
  const profiles: SCTagProfile = {};

  formattedPosts.forEach((post) => {
    const sc = getSuperCategoryForPost(post.url);
    const tags = post.frontmatter?.tags || [];
    const tagArray = Array.isArray(tags) ? tags : [];

    profiles[sc] = profiles[sc] || {};
    tagArray.forEach((tag) => {
      if (tag) {
        profiles[sc][tag] = (profiles[sc][tag] || 0) + 1;
      }
    });
  });

  return profiles;
}

/**
 * Compute similarity matrix for all super-categories
 */
export function computeSCSimilarity(profiles: SCTagProfile): SimilarityScores {
  const scs = Object.keys(profiles);
  const similarity: SimilarityScores = {};

  scs.forEach((sc1) => {
    scs.forEach((sc2) => {
      if (sc1 !== sc2) {
        const score = jaccardSimilarity(profiles[sc1], profiles[sc2]);
        if (score > 0) {
          similarity[`${sc1}→${sc2}`] = score;
        }
      }
    });
  });

  return similarity;
}

/**
 * Get top similar super-categories based on tag profile similarity
 */
export function getRelatedSuperCategories(
  sc: string,
  similarity: SimilarityScores,
  allSCs: string[],
  limit: number = 8
): string[] {
  const scores: Array<{ item: string; score: number }> = [];

  allSCs.forEach((other) => {
    if (other !== sc) {
      const key = `${sc}→${other}`;
      const score = similarity[key] || 0;
      if (score > 0) {
        scores.push({ item: other, score });
      }
    }
  });

  return scores
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.item);
}
