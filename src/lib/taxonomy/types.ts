/**
 * TypeScript definitions for unified taxonomy system
 */

import type { BlogPost } from "../../types/index.js";
import type { SuperCategory } from "../../utils/contentOrganization.js";

// ---------------------------------------------------------------------------
// Taxonomy Types
// ---------------------------------------------------------------------------

export type TaxonomyType = "category" | "super-category" | "tag";

export interface TaxonomyConfig {
  type: TaxonomyType;
  dataSource: "category" | "superCategory" | "tags";
  pathPrefix: string;
  indexPath: string;
  pluralName: string;
  itemTypeName: string;
  hasBreadcrumb: boolean;
  hasColorTheming: boolean;
  emptyLinksType: "categories" | "superCategories" | "tags";
  icon: string;
  headerPrefix: string;
  emptyStatePrefix: string;
  showIcon: boolean;
  showDescription: boolean;
}

// ---------------------------------------------------------------------------
// Processed Page Data
// ---------------------------------------------------------------------------

export interface ProcessedTaxonomyPage {
  // Core data
  name: string;
  slug: string;
  posts: Array<{ frontmatter: Record<string, unknown>; url: string }>;
  hasPosts: boolean;

  // Related data
  allItems: string[];
  tagCounts: Record<string, number>;

  // Co-occurrence based related items (NEW)
  relatedItems?: string[];

  // Full data for CategoryTagCard components
  relatedSuperCategories?: RelatedSuperCategory[];
  relatedCategories?: RelatedCategory[];

  // Optional metadata (super-category only)
  description?: string;
  icon?: string;
  color?: string;

  // For theming (tag only)
  themeColor?: string;
}

// ---------------------------------------------------------------------------
// Index Page Data
// ---------------------------------------------------------------------------

export interface TaxonomyIndexItem {
  id: string;
  name: string;
  slug: string;
  postCount: number;
  url: string;
  // Optional
  icon?: string;
  color?: string;
  description?: string;
  tags?: string[];
}

export interface ProcessedTaxonomyIndex {
  items: TaxonomyIndexItem[];
  stats: {
    totalPosts: number;
    totalItems: number;
  };
}

// ---------------------------------------------------------------------------
// Related Item Types (for co-occurrence based recommendations)
// ---------------------------------------------------------------------------

export interface RelatedSuperCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  count: number;
  subcategories: string[];
  imageSrc: string;
  searchText: string;
}

export interface RelatedCategory {
  id: string;
  name: string;
  slug: string;
  count: number;
  imageSrc: string;
  imageAlt: string;
  items: Array<{ name: string; hue: number }>;
  themeColor: string;
  themeRgb: string;
  searchText: string;
  href: string;
}

export interface RelatedTag {
  id: string;
  name: string;
  slug: string;
  count: number;
}

// ---------------------------------------------------------------------------
// Super Category Specific Types
// ---------------------------------------------------------------------------

export interface ProcessedSuperCategoryPage extends ProcessedTaxonomyPage {
  description: string;
  icon: string;
  color: string;
  allSuperCategories: SuperCategory[];
}

export interface SuperCategoryIndexItem extends TaxonomyIndexItem {
  icon: string;
  color: string;
  description: string;
  subcategories: string[];
  latestPosts: Array<{ frontmatter: Record<string, unknown>; url: string }>;
}

export interface ProcessedSuperCategoryIndex {
  items: SuperCategoryIndexItem[];
  stats: {
    totalPosts: number;
    totalItems: number;
  };
  categoriesWithPosts: SuperCategoryIndexItem[];
}

// ---------------------------------------------------------------------------
// Props for Components
// ---------------------------------------------------------------------------

export interface TaxonomyPageProps {
  type: TaxonomyType;
  name: string;
  slug: string;
  posts: Array<{ frontmatter: Record<string, unknown>; url: string }>;
  hasPosts: boolean;
  allItems: string[];
  tagCounts: Record<string, number>;
  description?: string;
  icon?: string;
  color?: string;
  themeColor?: string;
}

export interface TaxonomyHeaderProps {
  type: TaxonomyType;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  themeColor?: string;
  postCount: number;
  uniqueTagsCount: number;
}

export interface TaxonomyEmptyStateProps {
  type: TaxonomyType;
  name: string;
  allItems: string[];
  description?: string;
  icon?: string;
  color?: string;
  themeColor?: string;
}

export interface TaxonomyRelatedProps {
  type: TaxonomyType;
  currentSlug: string;
  items: string[];
  maxItems?: number;
}

// ---------------------------------------------------------------------------
// Processor Options
// ---------------------------------------------------------------------------

export interface ProcessTaxonomyOptions {
  posts: BlogPost[];
  type: TaxonomyType;
  slug: string;
}

export interface ProcessIndexOptions {
  posts: BlogPost[];
  type: TaxonomyType;
}
