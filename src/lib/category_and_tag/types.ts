/**
 * Centralized types for taxonomy (category/tag/super-category) components
 * Used by taxonomy index pages and their components
 */

export interface TaxonomyItem {
  /** URL-safe identifier */
  id: string;
  /** Display name */
  name: string;
  /** URL-safe slug */
  slug: string;
  /** Link to the taxonomy page */
  url: string;
  /** Number of posts in this taxonomy */
  postCount: number;
}

export interface CategoryItem extends TaxonomyItem {
  /** Tags associated with posts in this category */
  tags: string[];
}

export interface TagItem extends TaxonomyItem {}

export interface SuperCategoryItem {
  /** URL-safe identifier */
  id: string;
  /** Display name */
  name: string;
  /** URL-safe slug */
  slug: string;
  /** Link to the super-category page */
  url: string;
  /** Emoji or icon for the category */
  icon: string;
  /** Theme color (hex or CSS variable) */
  color: string;
  /** Description of the category */
  description: string;
  /** Tags associated with this category */
  tags: string[];
  /** Subcategories under this super-category */
  subcategories: string[];
  /** Number of posts in this category */
  postCount: number;
  /** Latest posts preview */
  latestPosts: Array<{ frontmatter: Record<string, unknown>; url: string }>;
}

export interface TaxonomyStats {
  /** Total number of posts across all taxonomies */
  totalPosts: number;
  /** Total number of taxonomy items (categories/tags/super-categories) */
  totalItems: number;
}

export interface TaxonomyIndexData<T extends TaxonomyItem = TaxonomyItem> {
  /** List of taxonomy items */
  items: T[];
  /** Statistics about the taxonomy */
  stats: TaxonomyStats;
}

export interface SuperCategoryIndexData {
  /** All super-category items */
  items: SuperCategoryItem[];
  /** Only categories with posts */
  withPosts: SuperCategoryItem[];
  /** Statistics */
  stats: TaxonomyStats;
}

// -----------------------------------------------------------------------------
// Color & Theme Types
// -----------------------------------------------------------------------------

export interface ThemeColors {
  /** CSS color value (hsl or hex) */
  color: string;
  /** RGB format for rgba() usage */
  rgb: string;
  /** Hue value for CSS variables */
  hue: number;
}

// Props interfaces for components

export interface TaxonomyHeaderProps {
  /** Page title */
  title: string;
  /** Optional description */
  description?: string;
  /** Icon for the title (e.g., emoji) */
  icon?: string;
  /** Stats to display */
  stats?: Array<{
    label: string;
    value: number | string;
    color?: string;
  }>;
  /** Additional CSS classes */
  class?: string;
}

export interface TaxonomyCTAProps {
  /** CTA title */
  title?: string;
  /** CTA description */
  description?: string;
  /** Links to display */
  links?: Array<{
    href: string;
    label: string;
    primary?: boolean;
  }>;
  /** Additional CSS classes */
  class?: string;
}

export interface CategoryIndexProps {
  /** Page title */
  title?: string;
  /** Page description */
  description?: string;
  /** Show post count */
  showCount?: boolean;
  /** Show tags preview */
  showTags?: boolean;
  /** Max tags to show */
  maxTags?: number;
  /** Card variant */
  variant?: "default" | "modern" | "compact";
}

export interface TagIndexProps {
  /** Page title */
  title?: string;
  /** Page description */
  description?: string;
  /** Display variant */
  variant?: "cloud" | "list" | "compact";
}

export interface SuperCategoryIndexProps {
  /** Page title */
  title?: string;
  /** Page description */
  description?: string;
  /** Show categories with 0 posts */
  showEmptyCategories?: boolean;
  /** Show CTA at bottom */
  showCTA?: boolean;
  /** Max latest posts to show */
  maxLatestPosts?: number;
}
