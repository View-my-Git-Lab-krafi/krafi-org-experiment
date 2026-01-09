// Type definitions for Category & Tag system
export interface CategoryItem {
  id: string;
  slug: string;
  name: string;
  count: number;
  url: string;
  image: string;
  description?: string;
  color?: string;
}

export interface TagItem {
  id: string;
  slug: string;
  name: string;
  count: number;
  url: string;
  image: string;
}

export interface SuperCategoryItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  count: number;
  url: string;
  image: string;
  tags?: string[];
  subcategories?: string[];
}

export interface SearchableItem {
  name: string;
  count: number;
  searchable: string;
}

export interface ImageMapping {
  exact: Record<string, string>;
  partial: Record<string, string>;
  variations: Record<string, string>;
  fallback: string;
}

export interface SearchResult {
  superCategories: number;
  categories: number;
  tags: number;
  total: number;
}

export interface SearchOptions {
  query: string;
  showResults: boolean;
  debounceMs: number;
}

export interface AnimationConfig {
  entranceDuration: number;
  staggerDelay: number;
  hoverScale: number;
  transitionDuration: number;
}

export interface AccessibilityConfig {
  reducedMotion: boolean;
  highContrast: boolean;
  keyboardNavigation: boolean;
}

export interface CategoryTagConfig {
  sections: {
    superCategory: {
      enabled: boolean;
      title: string;
      description: string;
      icon: string;
    };
    category: {
      title: string;
      description: string;
      icon: string;
    };
    tag: {
      title: string;
      description: string;
      icon: string;
    };
  };
  images: {
    superCategories: ImageMapping;
    categories: ImageMapping;
    tags: ImageMapping;
  };
  animations: AnimationConfig;
  accessibility: AccessibilityConfig;
  responsive: {
    breakpoints: {
      sm: string;
      md: string;
      lg: string;
      xl: string;
    };
    cardSizes: {
      superCategory: { width: number; height: number };
      category: { width: number; height: number };
      tag: { width: number; height: number };
    };
  };
  performance: {
    searchDebounce: number;
    animationDelay: number;
    maxCards: number;
    enableCaching: boolean;
  };
}