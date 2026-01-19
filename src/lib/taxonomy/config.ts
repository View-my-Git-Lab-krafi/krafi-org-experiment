/**
 * Unified Taxonomy Configuration
 * Single source of truth for category/super-category/tag behavior
 */

import type { TaxonomyType, TaxonomyConfig } from './types.js';
import { slugify } from '../../js/utils.js';

export const TAXONOMY_TYPES = {
  category: {
    type: 'category' as TaxonomyType,
    dataSource: 'category' as const,
    pathPrefix: '/category/',
    indexPath: '/category/',
    pluralName: 'Categories',
    itemTypeName: 'category',
    hasBreadcrumb: false,
    hasColorTheming: false,
    emptyLinksType: 'categories' as const,
    icon: 'folder',
    headerPrefix: 'Posts in',
    emptyStatePrefix: 'category',
    showIcon: false,
    showDescription: false,
  },
  'super-category': {
    type: 'super-category' as TaxonomyType,
    dataSource: 'superCategory' as const,
    pathPrefix: '/super-category/',
    indexPath: '/super-category/',
    pluralName: 'Super Categories',
    itemTypeName: 'super category',
    hasBreadcrumb: true,
    hasColorTheming: true,
    emptyLinksType: 'superCategories' as const,
    icon: 'layout',
    headerPrefix: 'Posts in',
    emptyStatePrefix: 'super category',
    showIcon: true,
    showDescription: true,
  },
  tag: {
    type: 'tag' as TaxonomyType,
    dataSource: 'tags' as const,
    pathPrefix: '/tag/',
    indexPath: '/tag/',
    pluralName: 'Tags',
    itemTypeName: 'tag',
    hasBreadcrumb: true,
    hasColorTheming: true,
    emptyLinksType: 'tags' as const,
    icon: 'tag',
    headerPrefix: '#',
    emptyStatePrefix: 'tag',
    showIcon: false,
    showDescription: false,
  },
} as const satisfies Record<string, TaxonomyConfig>;

/**
 * Get taxonomy config by type
 */
export function getTaxonomyConfig(type: TaxonomyType): TaxonomyConfig {
  const config = TAXONOMY_TYPES[type];
  if (!config) {
    throw new Error(`Unknown taxonomy type: ${type}`);
  }
  return config;
}

/**
 * Get taxonomy config by path
 */
export function getTaxonomyConfigByPath(path: string): TaxonomyConfig | null {
  for (const config of Object.values(TAXONOMY_TYPES)) {
    if (path.startsWith(config.pathPrefix)) {
      return config;
    }
  }
  return null;
}

/**
 * Extract slug from URL path
 */
export function extractSlugFromPath(path: string, type: TaxonomyType): string | null {
  const config = getTaxonomyConfig(type);
  const prefix = config.pathPrefix;
  const match = path.match(new RegExp(`^${prefix}(.+)/?$`));
  return match ? match[1] : null;
}

/**
 * Generate static paths for all taxonomy items of a type
 */
export async function getTaxonomyStaticPaths<T extends { frontmatter: Record<string, unknown>; url: string }>(
  posts: T[],
  type: TaxonomyType,
  options?: {
    extraItems?: string[];
    getItemName?: (post: T) => string | undefined;
    getItemId?: (item: string) => string;
  }
): Promise<Array<{ params: { category?: string; tag?: string }; props: { name: string; [key: string]: unknown } }>> {
  const config = getTaxonomyConfig(type);
  const { extraItems = [], getItemName, getItemId = slugify } = options || {};

  // Collect all unique items
  const itemMap = new Map<string, string>(); // id -> name

  posts.forEach((post) => {
    if (config.dataSource === 'category' && post.frontmatter?.category) {
      const name = post.frontmatter.category as string;
      const id = getItemId(name);
      if (!itemMap.has(id)) {
        itemMap.set(id, name);
      }
    } else if (config.dataSource === 'tags' && post.frontmatter?.tags) {
      const tags = Array.isArray(post.frontmatter.tags)
        ? post.frontmatter.tags
        : [post.frontmatter.tags];
      tags.forEach((tag) => {
        if (tag && typeof tag === 'string') {
          const id = getItemId(tag);
          if (!itemMap.has(id)) {
            itemMap.set(id, tag);
          }
        }
      });
    } else if (config.dataSource === 'superCategory' && getItemName) {
      const name = getItemName(post);
      if (name) {
        const id = getItemId(name);
        if (!itemMap.has(id)) {
          itemMap.set(id, name);
        }
      }
    }
  });

  // Add extra items
  extraItems.forEach((item) => {
    const id = getItemId(item);
    if (!itemMap.has(id)) {
      itemMap.set(id, item);
    }
  });

  // Convert to static paths
  return Array.from(itemMap.entries()).map(([id, name]) => ({
    params: type === 'category' ? { category: id } : { tag: id },
    props: { name },
  }));
}
