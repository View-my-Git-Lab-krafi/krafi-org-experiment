/**
 * Search Service Interface
 * Provides TypeScript types and interfaces for search functionality
 * Note: This is a service layer interface - actual implementation would be in components
 */

import {
  searchService,
  type SearchableContent,
  type SearchFilters,
  type SearchOptions,
  type SearchResult,
} from "../services/optimizedSearchService";

/**
 * Search State Interface
 */
export interface SearchState {
  query: string;
  results: SearchResult[];
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  totalCount: number;
  filters: SearchFilters;
  options: SearchOptions;
  searchHistory: string[];
  suggestions: Array<{ term: string; count: number; category?: string }>;
  searchTime: number;
  lastSearchQuery: string;
}

/**
 * Search Actions Interface
 */
export interface SearchActions {
  initialize: (content?: SearchableContent[]) => void;
  performSearch: (
    query?: string,
    filters?: SearchFilters,
    options?: SearchOptions,
  ) => Promise<SearchResult[]>;
  clearSearch: () => void;
  updateFilters: (newFilters: Partial<SearchFilters>) => void;
  updateOptions: (newOptions: Partial<SearchOptions>) => void;
  getSuggestions: (
    query: string,
  ) => Array<{ term: string; count: number; category?: string }>;
  getPopularTags: (limit?: number) => Array<{ name: string; count: number }>;
  getCategories: () => Array<{ name: string; count: number }>;
  getAnalytics: () => any;
  reset: () => void;
  getState: () => SearchState & SearchActions;
}

/**
 * Debounced Search Interface
 */
export interface DebouncedSearchState {
  query: string;
  debouncedQuery: string;
  updateQuery: (newQuery: string) => void;
  clearDebouncedQuery: () => void;
}

/**
 * Search Filters Interface
 */
export interface SearchFiltersState {
  filters: SearchFilters;
  updateFilter: (key: keyof SearchFilters, value: any) => void;
  removeFilter: (key: keyof SearchFilters) => void;
  clearFilters: () => void;
  setFilters: (newFilters: Partial<SearchFilters>) => void;
}

/**
 * Keyboard Navigation Interface
 */
export interface KeyboardNavigationState {
  selectedIndex: number;
  isOpen: boolean;
  handleKeyDown: (event: KeyboardEvent) => void;
  openDropdown: () => void;
  closeDropdown: () => void;
  selectIndex: (index: number) => void;
  clearSelection: () => void;
}

/**
 * Search Analytics Interface
 */
export interface SearchAnalyticsState {
  searchCount: number;
  popularQueries: Array<{ term: string; count: number }>;
  averageSearchTime: number;
  lastSearchTime: number;
  recordSearch: (query: string, searchTime: number) => void;
  getStats: () => any;
  reset: () => void;
}

/**
 * Search Service Implementation
 * This provides the actual search functionality using the OptimizedSearchService
 */
export class SearchServiceWrapper {
  private state: SearchState;
  private analytics: SearchAnalyticsState;

  constructor() {
    this.state = {
      query: "",
      results: [],
      isLoading: false,
      isInitialized: false,
      error: null,
      totalCount: 0,
      filters: {},
      options: {
        limit: 10,
        sortBy: "relevance",
        highlight: true,
        includeSnippet: true,
      },
      searchHistory: [],
      suggestions: [],
      searchTime: 0,
      lastSearchQuery: "",
    };

    this.analytics = {
      searchCount: 0,
      popularQueries: [],
      averageSearchTime: 0,
      lastSearchTime: 0,
      recordSearch: (query: string, searchTime: number) => {
        this.analytics.searchCount++;
        this.analytics.lastSearchTime = searchTime;
        this.analytics.averageSearchTime =
          (this.analytics.averageSearchTime * (this.analytics.searchCount - 1) +
            searchTime) /
          this.analytics.searchCount;

        const existing = this.analytics.popularQueries.find(
          (item) => item.term === query,
        );
        if (existing) {
          existing.count++;
        } else {
          this.analytics.popularQueries.push({ term: query, count: 1 });
          this.analytics.popularQueries = this.analytics.popularQueries
            .sort((a, b) => b.count - a.count)
            .slice(0, 20);
        }
      },
      getStats: () => ({
        searchCount: this.analytics.searchCount,
        popularQueries: [...this.analytics.popularQueries],
        averageSearchTime: this.analytics.averageSearchTime,
        lastSearchTime: this.analytics.lastSearchTime,
      }),
      reset: () => {
        this.analytics.searchCount = 0;
        this.analytics.popularQueries = [];
        this.analytics.averageSearchTime = 0;
        this.analytics.lastSearchTime = 0;
      },
    };
  }

  /**
   * Initialize the search service
   */
  initialize(content?: SearchableContent[]): void {
    if (content && content.length > 0) {
      searchService.initialize(content);
      this.state.isInitialized = true;
    }
  }

  /**
   * Perform search with the current query, filters, and options
   */
  async performSearch(
    searchQuery?: string,
    searchFilters?: SearchFilters,
    searchOptions?: SearchOptions,
  ): Promise<SearchResult[]> {
    if (!this.state.isInitialized) {
      throw new Error(
        "Search service not initialized. Call initialize() first.",
      );
    }

    const startTime = performance.now();
    this.state.isLoading = true;
    this.state.error = null;

    try {
      // Update state
      if (searchQuery !== undefined) this.state.query = searchQuery;
      if (searchFilters !== undefined)
        this.state.filters = { ...this.state.filters, ...searchFilters };
      if (searchOptions !== undefined)
        this.state.options = { ...this.state.options, ...searchOptions };

      const searchTerm = this.state.query.trim();

      // Don't search for very short queries
      if (searchTerm.length < 2) {
        this.state.results = [];
        this.state.totalCount = 0;
        this.state.isLoading = false;
        return [];
      }

      // Perform search
      const searchResults = searchService.search(
        searchTerm,
        this.state.filters,
        this.state.options,
      );

      // Update state
      this.state.results = searchResults;
      this.state.totalCount = searchResults.length;
      this.state.searchTime = performance.now() - startTime;
      this.state.lastSearchQuery = searchTerm;

      // Add to search history if it's a new search
      if (
        this.state.searchHistory.length === 0 ||
        this.state.searchHistory[0] !== searchTerm
      ) {
        this.state.searchHistory = [
          searchTerm,
          ...this.state.searchHistory.slice(0, 9),
        ];
      }

      // Generate suggestions
      this.state.suggestions = searchService.getSuggestions(searchTerm, 5);

      // Record analytics
      this.analytics.recordSearch(searchTerm, this.state.searchTime);

      return searchResults;
    } catch (err) {
      this.state.error = err instanceof Error ? err.message : "Search failed";
      this.state.results = [];
      this.state.totalCount = 0;
      throw err;
    } finally {
      this.state.isLoading = false;
    }
  }

  /**
   * Clear current search
   */
  clearSearch(): void {
    this.state.query = "";
    this.state.results = [];
    this.state.totalCount = 0;
    this.state.error = null;
    this.state.suggestions = [];
  }

  /**
   * Update filters
   */
  updateFilters(newFilters: Partial<SearchFilters>): void {
    this.state.filters = { ...this.state.filters, ...newFilters };
  }

  /**
   * Update search options
   */
  updateOptions(newOptions: Partial<SearchOptions>): void {
    this.state.options = { ...this.state.options, ...newOptions };
  }

  /**
   * Get search suggestions for a query
   */
  getSuggestions(
    searchQuery: string,
  ): Array<{ term: string; count: number; category?: string }> {
    if (!this.state.isInitialized || searchQuery.length < 2) {
      return [];
    }
    return searchService.getSuggestions(searchQuery, 5);
  }

  /**
   * Get popular tags
   */
  getPopularTags(limit: number = 20): Array<{ name: string; count: number }> {
    if (!this.state.isInitialized) return [];
    return searchService.getPopularTags(limit);
  }

  /**
   * Get categories with counts
   */
  getCategories(): Array<{ name: string; count: number }> {
    if (!this.state.isInitialized) return [];
    return searchService.getCategoriesWithCounts();
  }

  /**
   * Get search analytics
   */
  getAnalytics() {
    if (!this.state.isInitialized) return null;
    return searchService.getSearchAnalytics();
  }

  /**
   * Reset to initial state
   */
  reset(): void {
    this.state.query = "";
    this.state.results = [];
    this.state.isLoading = false;
    this.state.error = null;
    this.state.totalCount = 0;
    this.state.filters = {};
    this.state.options = {
      limit: 10,
      sortBy: "relevance",
      highlight: true,
      includeSnippet: true,
    };
    this.state.searchHistory = [];
    this.state.suggestions = [];
    this.state.searchTime = 0;
    this.state.lastSearchQuery = "";
  }

  /**
   * Get current state
   */
  getState(): SearchState & SearchActions {
    return {
      ...this.state,
      initialize: this.initialize.bind(this),
      performSearch: this.performSearch.bind(this),
      clearSearch: this.clearSearch.bind(this),
      updateFilters: this.updateFilters.bind(this),
      updateOptions: this.updateOptions.bind(this),
      getSuggestions: this.getSuggestions.bind(this),
      getPopularTags: this.getPopularTags.bind(this),
      getCategories: this.getCategories.bind(this),
      getAnalytics: this.getAnalytics.bind(this),
      reset: this.reset.bind(this),
      getState: this.getState.bind(this),
    };
  }

  /**
   * Get analytics state
   */
  getAnalyticsState(): SearchAnalyticsState {
    return this.analytics;
  }
}

/**
 * Debounced Search Implementation
 */
export class DebouncedSearch {
  private query = "";
  private debouncedQuery = "";
  private timeoutId: NodeJS.Timeout | null = null;
  private delay: number;
  private minLength: number;

  constructor(delay: number = 300, minLength: number = 2) {
    this.delay = delay;
    this.minLength = minLength;
  }

  updateQuery(newQuery: string): void {
    this.query = newQuery;

    // Clear existing timeout
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    // Set new timeout
    this.timeoutId = setTimeout(() => {
      if (this.query.trim().length >= this.minLength) {
        this.debouncedQuery = this.query.trim();
      } else {
        this.debouncedQuery = "";
      }
    }, this.delay);
  }

  clearDebouncedQuery(): void {
    this.debouncedQuery = "";
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  getState(): DebouncedSearchState {
    return {
      query: this.query,
      debouncedQuery: this.debouncedQuery,
      updateQuery: this.updateQuery.bind(this),
      clearDebouncedQuery: this.clearDebouncedQuery.bind(this),
    };
  }
}

/**
 * Search Filters Manager
 */
export class SearchFiltersManager {
  private filters: SearchFilters = {};

  constructor(initialFilters: SearchFilters = {}) {
    this.filters = { ...initialFilters };
  }

  updateFilter(key: keyof SearchFilters, value: any): void {
    this.filters = { ...this.filters, [key]: value };
  }

  removeFilter(key: keyof SearchFilters): void {
    const { [key]: removed, ...rest } = this.filters;
    this.filters = rest;
  }

  clearFilters(): void {
    this.filters = {};
  }

  setFilters(newFilters: Partial<SearchFilters>): void {
    this.filters = { ...this.filters, ...newFilters };
  }

  getState(): SearchFiltersState {
    return {
      filters: { ...this.filters },
      updateFilter: this.updateFilter.bind(this),
      removeFilter: this.removeFilter.bind(this),
      clearFilters: this.clearFilters.bind(this),
      setFilters: this.setFilters.bind(this),
    };
  }
}

/**
 * Keyboard Navigation Manager
 */
export class SearchKeyboardNavigation {
  private selectedIndex = -1;
  private isOpen = false;
  private results: SearchResult[] = [];
  private onSelect?: (result: SearchResult) => void;

  constructor(
    results: SearchResult[] = [],
    onSelect?: (result: SearchResult) => void,
  ) {
    this.results = results;
    this.onSelect = onSelect;
  }

  handleKeyDown(event: KeyboardEvent): void {
    if (!this.isOpen || this.results.length === 0) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        this.selectedIndex = Math.min(
          this.selectedIndex + 1,
          this.results.length - 1,
        );
        this.scrollSelectedIntoView();
        break;

      case "ArrowUp":
        event.preventDefault();
        this.selectedIndex = Math.max(this.selectedIndex - 1, 0);
        this.scrollSelectedIntoView();
        break;

      case "Enter":
        event.preventDefault();
        if (
          this.selectedIndex >= 0 &&
          this.selectedIndex < this.results.length
        ) {
          this.onSelect?.(this.results[this.selectedIndex]);
        }
        break;

      case "Escape":
        event.preventDefault();
        this.closeDropdown();
        break;
    }
  }

  private scrollSelectedIntoView(): void {
    const selectedElement = document.querySelector(
      `[data-index="${this.selectedIndex}"]`,
    );
    selectedElement?.scrollIntoView({ block: "nearest" });
  }

  openDropdown(): void {
    this.isOpen = true;
    this.selectedIndex = -1;
  }

  closeDropdown(): void {
    this.isOpen = false;
    this.selectedIndex = -1;
  }

  selectIndex(index: number): void {
    if (index >= 0 && index < this.results.length) {
      this.selectedIndex = index;
    }
  }

  clearSelection(): void {
    this.selectedIndex = -1;
  }

  updateResults(results: SearchResult[]): void {
    this.results = results;
  }

  getState(): KeyboardNavigationState {
    return {
      selectedIndex: this.selectedIndex,
      isOpen: this.isOpen,
      handleKeyDown: this.handleKeyDown.bind(this),
      openDropdown: this.openDropdown.bind(this),
      closeDropdown: this.closeDropdown.bind(this),
      selectIndex: this.selectIndex.bind(this),
      clearSelection: this.clearSelection.bind(this),
    };
  }
}

// Export singleton instances for convenience
export const searchServiceWrapper = new SearchServiceWrapper();
export const defaultDebouncedSearch = new DebouncedSearch();
export const defaultFiltersManager = new SearchFiltersManager();
