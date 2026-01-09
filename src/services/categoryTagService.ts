/**
 * Category & Tag Service
 * Centralized service for managing category and tag data processing
 */

import type { BlogPost } from "../types/index.js";
import { slugify } from "../js/utils.js";
import { 
  getSuperCategoriesFromPosts, 
  getSuperCategoryForPost
} from "../utils/contentOrganization.js";
import type {
  CategoryItem,
  TagItem,
  SuperCategoryItem,
  CategoryTagConfig
} from "../types/categoryTag.js";

export class CategoryTagService {
  private static instance: CategoryTagService;
  private config: CategoryTagConfig;
  private cache = new Map<string, any>();
  private readonly CACHE_TTL = 5 * 60 * 1000; // 5 minutes

  constructor(config: CategoryTagConfig) {
    this.config = config;
  }

  static getInstance(config: CategoryTagConfig): CategoryTagService {
    if (!CategoryTagService.instance) {
      CategoryTagService.instance = new CategoryTagService(config);
    }
    return CategoryTagService.instance;
  }

  /**
   * Process all posts to generate organized category and tag data
   */
  processPosts(posts: BlogPost[]): {
    superCategories: SuperCategoryItem[];
    categories: CategoryItem[];
    tags: TagItem[];
  } {
    const cacheKey = `processed-posts-${posts.length}`;
    
    if (this.isCacheValid(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    const result = {
      superCategories: this.processSuperCategories(posts),
      categories: this.processCategories(posts),
      tags: this.processTags(posts)
    };

    this.setCache(cacheKey, result);
    return result;
  }

  /**
   * Process super categories from posts
   */
  private processSuperCategories(posts: BlogPost[]): SuperCategoryItem[] {
    const superCategories = getSuperCategoriesFromPosts(posts);
    
    return superCategories.map(superCategory => {
      // Count posts for this super category
      const postsInCategory = posts.filter(post => 
        getSuperCategoryForPost(post.url) === superCategory.id
      );

      return {
        id: superCategory.id,
        name: superCategory.name,
        description: superCategory.description,
        icon: superCategory.icon,
        color: superCategory.color,
        count: postsInCategory.length,
        url: `/super-category/${superCategory.id}/`,
        image: this.getSuperCategoryImage(superCategory.id),
        tags: superCategory.tags,
        subcategories: superCategory.subcategories
      };
    }).sort((a, b) => b.count - a.count);
  }

  /**
   * Process categories from posts
   */
  private processCategories(posts: BlogPost[]): CategoryItem[] {
    const categoryCounts = new Map<string, CategoryItem>();

    posts.forEach(post => {
      if (post.frontmatter.category) {
        const sluggedCategory = slugify(post.frontmatter.category);
        
        if (categoryCounts.has(sluggedCategory)) {
          const existing = categoryCounts.get(sluggedCategory)!;
          existing.count++;
        } else {
          categoryCounts.set(sluggedCategory, {
            id: sluggedCategory,
            slug: sluggedCategory,
            name: post.frontmatter.category,
            count: 1,
            url: `/category/${sluggedCategory}/`,
            image: this.getCategoryImage(post.frontmatter.category)
          });
        }
      }
    });

    return Array.from(categoryCounts.values())
      .map(category => ({
        ...category,
        url: `/category/${category.slug}/`
      }))
      .sort((a, b) => b.count - a.count);
  }

  /**
   * Process tags from posts
   */
  private processTags(posts: BlogPost[]): TagItem[] {
    const tagCounts = new Map<string, TagItem>();

    posts.forEach(post => {
      if (post.frontmatter.tags) {
        post.frontmatter.tags.forEach(tag => {
          const sluggedTag = slugify(tag);
          
          if (tagCounts.has(sluggedTag)) {
            const existing = tagCounts.get(sluggedTag)!;
            existing.count++;
          } else {
            tagCounts.set(sluggedTag, {
              id: sluggedTag,
              slug: sluggedTag,
              name: tag,
              count: 1,
              url: `/tag/${sluggedTag}/`,
              image: '' // Tags don't use images
            });
          }
        });
      }
    });

    return Array.from(tagCounts.values())
      .map(tag => ({
        ...tag,
        url: `/tag/${tag.slug}/`
      }))
      .sort((a, b) => b.count - a.count);
  }

  /**
   * Get optimized image for super category
   */
  private getSuperCategoryImage(superCategoryId: string): string {
    const mapping = this.config.images.superCategories;
    
    // Direct match
    if (mapping.exact[superCategoryId]) {
      return mapping.exact[superCategoryId];
    }

    // Check partial matches
    for (const [key, image] of Object.entries(mapping.partial)) {
      if (superCategoryId.includes(key) || key.includes(superCategoryId)) {
        return image;
      }
    }

    // Check variations
    for (const [variation, image] of Object.entries(mapping.variations)) {
      if (superCategoryId === variation || superCategoryId.includes(variation)) {
        return image;
      }
    }

    return mapping.fallback;
  }

  /**
   * Get optimized image for category
   */
  private getCategoryImage(categoryName: string): string {
    const mapping = this.config.images.categories;
    const sluggedCategory = slugify(categoryName);

    // Direct match
    if (mapping.exact[sluggedCategory]) {
      return mapping.exact[sluggedCategory];
    }

    // Check partial matches
    for (const [key, image] of Object.entries(mapping.partial)) {
      if (sluggedCategory.includes(key) || key.includes(sluggedCategory)) {
        return image;
      }
    }

    // Case insensitive match
    for (const [key, image] of Object.entries(mapping.exact)) {
      if (sluggedCategory.toLowerCase() === key.toLowerCase()) {
        return image;
      }
    }

    // Check variations
    for (const [variation, image] of Object.entries(mapping.variations)) {
      if (sluggedCategory.includes(variation)) {
        return image;
      }
    }

    return mapping.fallback;
  }

/**
   * Search through all items
   */
  searchItems(
    superCategories: SuperCategoryItem[],
    categories: CategoryItem[],
    tags: TagItem[],
    query: string
  ): {
    filteredSuperCategories: SuperCategoryItem[];
    filteredCategories: CategoryItem[];
    filteredTags: TagItem[];
    result: { superCategories: number; categories: number; tags: number; total: number };
  } {
    const searchTerm = query.toLowerCase().trim();
    
    if (!searchTerm) {
      const total = superCategories.length + categories.length + tags.length;
      return {
        filteredSuperCategories: superCategories,
        filteredCategories: categories,
        filteredTags: tags,
        result: { 
          superCategories: superCategories.length,
          categories: categories.length,
          tags: tags.length,
          total 
        }
      };
    }

    const filteredSuperCategories = superCategories.filter(item =>
      item.name.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm)
    );

    const filteredCategories = categories.filter(item =>
      item.name.toLowerCase().includes(searchTerm)
    );

    const filteredTags = tags.filter(item =>
      item.name.toLowerCase().includes(searchTerm)
    );

    const result = {
      superCategories: filteredSuperCategories.length,
      categories: filteredCategories.length,
      tags: filteredTags.length,
      total: filteredSuperCategories.length + filteredCategories.length + filteredTags.length
    };

    return {
      filteredSuperCategories,
      filteredCategories,
      filteredTags,
      result
    };
  }

  /**
   * Get search suggestions based on partial input
   */
  getSuggestions(
    superCategories: SuperCategoryItem[],
    categories: CategoryItem[],
    tags: TagItem[],
    query: string,
    limit: number = 5
  ): Array<{ type: string; name: string; count: number; url: string }> {
    const searchTerm = query.toLowerCase();
    const suggestions: Array<{ type: string; name: string; count: number; url: string }> = [];

    // Get super category suggestions
    superCategories
      .filter(item => item.name.toLowerCase().includes(searchTerm))
      .slice(0, limit)
      .forEach(item => {
        suggestions.push({
          type: 'Super Category',
          name: item.name,
          count: item.count,
          url: item.url
        });
      });

    // Get category suggestions
    if (suggestions.length < limit) {
      categories
        .filter(item => item.name.toLowerCase().includes(searchTerm))
        .slice(0, limit - suggestions.length)
        .forEach(item => {
          suggestions.push({
            type: 'Category',
            name: item.name,
            count: item.count,
            url: item.url
          });
        });
    }

    // Get tag suggestions
    if (suggestions.length < limit) {
      tags
        .filter(item => item.name.toLowerCase().includes(searchTerm))
        .slice(0, limit - suggestions.length)
        .forEach(item => {
          suggestions.push({
            type: 'Tag',
            name: item.name,
            count: item.count,
            url: item.url
          });
        });
    }

    return suggestions.slice(0, limit);
  }

  /**
   * Cache management
   */
  private isCacheValid(key: string): boolean {
    const cached = this.cache.get(key);
    if (!cached) return false;
    
    return Date.now() - cached.timestamp < this.CACHE_TTL;
  }

  private setCache(key: string, data: any): void {
    if (this.cache.size >= 50) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        this.cache.delete(firstKey);
      }
    }
    
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  /**
   * Clear all caches
   */
  clearCache(): void {
    this.cache.clear();
  }

  /**
   * Get cache statistics
   */
  getCacheStats(): { size: number; keys: string[] } {
    return {
      size: this.cache.size,
      keys: Array.from(this.cache.keys())
    };
  }
}