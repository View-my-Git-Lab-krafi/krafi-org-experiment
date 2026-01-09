/**
 * Optimized Search Service
 * Provides high-performance search with indexing, caching, and advanced filtering
 */

export interface SearchableContent {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  date: string;
  author: string;
  url: string;
  image?: string;
  contentType: string;
  popularity?: number;
}

export interface SearchResult {
  content: SearchableContent;
  score: number;
  matches: SearchMatch[];
  snippet: string;
}

export interface SearchMatch {
  field: string;
  match: string;
  position: number;
  relevance: number;
}

export interface SearchFilters {
  category?: string;
  contentType?: string;
  dateRange?: {
    start: Date;
    end: Date;
  };
  tags?: string[];
  author?: string;
}

export interface SearchOptions {
  limit?: number;
  offset?: number;
  sortBy?: "relevance" | "date-desc" | "date-asc" | "title" | "popularity";
  highlight?: boolean;
  includeSnippet?: boolean;
}

export interface SearchSuggestion {
  term: string;
  count: number;
  category?: string;
}

/**
 * Search Service with built-in indexing and caching
 */
export class OptimizedSearchService {
  private contentIndex: Map<string, SearchableContent[]> = new Map();
  private searchCache = new Map<string, SearchResult[]>();
  private categoryIndex = new Map<string, Set<string>>();
  private tagIndex = new Map<string, Set<string>>();
  private content: SearchableContent[] = [];
  private popularTerms: Map<string, number> = new Map();
  private readonly CACHE_SIZE_LIMIT = 100;
  private readonly MIN_SEARCH_LENGTH = 2;
  private readonly MAX_RESULTS = 50;

  constructor() {
    this.setupEventListeners();
  }

  /**
   * Initialize the search service with content data
   */
  initialize(content: SearchableContent[]): void {
    this.content = content;
    this.buildIndexes();
    this.generatePopularTerms();
  }

  /**
   * Perform optimized search with caching and indexing
   */
  search(
    query: string,
    filters: SearchFilters = {},
    options: SearchOptions = {},
  ): SearchResult[] {
    const {
      limit = 10,
      offset = 0,
      sortBy = "relevance",
      includeSnippet = true,
    } = options;

    // Validate query
    if (!query || query.trim().length < this.MIN_SEARCH_LENGTH) {
      const filteredContent = this.getFilteredContent(filters, options);
      // Convert SearchableContent to SearchResult format
      return filteredContent.map((content) => ({
        content,
        score: 0,
        matches: [],
        snippet: "",
      }));
    }

    // Create cache key
    const cacheKey = this.createCacheKey(query, filters, options);

    // Check cache first
    if (this.searchCache.has(cacheKey)) {
      const cached = this.searchCache.get(cacheKey)!;
      return this.paginateResults(cached, offset, limit);
    }

    const searchTerm = query.toLowerCase().trim();
    let results: SearchResult[] = [];

    // Perform indexed search
    if (this.isIndexedSearch(searchTerm)) {
      results = this.performIndexedSearch(searchTerm, filters);
    } else {
      // Fallback to linear search for complex queries
      results = this.performLinearSearch(searchTerm, filters);
    }

    // Sort results
    results = this.sortResults(results, sortBy);

    // Add snippets if requested
    if (includeSnippet) {
      results = results.map((result) => ({
        ...result,
        snippet: this.generateSnippet(result.content, searchTerm),
      }));
    }

    // Cache results
    this.cacheResults(cacheKey, results);

    // Update popular terms
    this.updatePopularTerms(searchTerm);

    return this.paginateResults(results, offset, limit);
  }

  /**
   * Get search suggestions based on popular terms and partial matches
   */
  getSuggestions(query: string, limit: number = 5): SearchSuggestion[] {
    if (!query || query.length < 2) {
      return [];
    }

    const term = query.toLowerCase();
    const suggestions: SearchSuggestion[] = [];

    // Get popular terms that start with query
    for (const [popularTerm, count] of this.popularTerms) {
      if (popularTerm.startsWith(term) && suggestions.length < limit) {
        suggestions.push({
          term: popularTerm,
          count,
          category: this.getTermCategory(popularTerm),
        });
      }
    }

    // Add tag suggestions
    for (const [tag, posts] of this.tagIndex) {
      if (tag.includes(term) && suggestions.length < limit * 2) {
        suggestions.push({
          term: tag,
          count: posts.size,
          category: "tag",
        });
      }
    }

    // Sort by popularity and return
    return suggestions.sort((a, b) => b.count - a.count).slice(0, limit);
  }

  /**
   * Get all available categories with counts
   */
  getCategoriesWithCounts(): Array<{ name: string; count: number }> {
    const categories = new Map<string, number>();

    for (const item of this.content) {
      const category = item.category || "Uncategorized";
      categories.set(category, (categories.get(category) || 0) + 1);
    }

    return Array.from(categories.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }

  /**
   * Get popular tags with counts
   */
  getPopularTags(limit: number = 20): Array<{ name: string; count: number }> {
    const tagCounts = new Map<string, number>();

    for (const item of this.content) {
      for (const tag of item.tags || []) {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      }
    }

    return Array.from(tagCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  }

  /**
   * Get search analytics data
   */
  getSearchAnalytics(): {
    totalContent: number;
    categories: number;
    tags: number;
    popularSearches: Array<{ term: string; count: number }>;
  } {
    return {
      totalContent: this.content.length,
      categories: this.categoryIndex.size,
      tags: this.tagIndex.size,
      popularSearches: Array.from(this.popularTerms.entries())
        .map(([term, count]) => ({ term, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10),
    };
  }

  // Private methods

  private buildIndexes(): void {
    // Clear existing indexes
    this.contentIndex.clear();
    this.categoryIndex.clear();
    this.tagIndex.clear();

    // Build content index
    for (const item of this.content) {
      const category = item.category || "Uncategorized";
      const contentType = item.contentType || "post";

      if (!this.contentIndex.has(contentType)) {
        this.contentIndex.set(contentType, []);
      }
      this.contentIndex.get(contentType)!.push(item);

      // Build category index
      if (!this.categoryIndex.has(category)) {
        this.categoryIndex.set(category, new Set());
      }
      this.categoryIndex.get(category)!.add(item.id);

      // Build tag index
      for (const tag of item.tags || []) {
        if (!this.tagIndex.has(tag)) {
          this.tagIndex.set(tag, new Set());
        }
        this.tagIndex.get(tag)!.add(item.id);
      }
    }
  }

  private generatePopularTerms(): void {
    const termFrequency = new Map<string, number>();

    for (const item of this.content) {
      // Count title terms
      const titleTerms = this.tokenize(item.title);
      for (const term of titleTerms) {
        termFrequency.set(term, (termFrequency.get(term) || 0) + 3);
      }

      // Count description terms
      const descTerms = this.tokenize(item.description);
      for (const term of descTerms) {
        termFrequency.set(term, (termFrequency.get(term) || 0) + 2);
      }

      // Count tag terms
      for (const tag of item.tags || []) {
        termFrequency.set(
          tag.toLowerCase(),
          (termFrequency.get(tag.toLowerCase()) || 0) + 5,
        );
      }
    }

    this.popularTerms = new Map(
      Array.from(termFrequency.entries())
        .filter(([term]) => term.length >= 3)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 100),
    );
  }

  private performIndexedSearch(
    searchTerm: string,
    filters: SearchFilters,
  ): SearchResult[] {
    let candidateContent = this.getFilteredContent(filters, {
      limit: this.MAX_RESULTS,
    });

    // Tokenize search term
    const tokens = this.tokenize(searchTerm);
    const results: SearchResult[] = [];

    for (const item of candidateContent) {
      const matches = this.findMatches(item, tokens);
      if (matches.length > 0) {
        const score = this.calculateScore(matches, searchTerm);
        results.push({
          content: item,
          score,
          matches,
          snippet: "", // Will be generated later
        });
      }
    }

    return results;
  }

  private performLinearSearch(
    searchTerm: string,
    filters: SearchFilters,
  ): SearchResult[] {
    let candidateContent = this.getFilteredContent(filters, {
      limit: this.MAX_RESULTS,
    });
    const results: SearchResult[] = [];

    for (const item of candidateContent) {
      const matches = this.findFuzzyMatches(item, searchTerm);
      if (matches.length > 0) {
        const score = this.calculateFuzzyScore(matches);
        results.push({
          content: item,
          score,
          matches,
          snippet: "",
        });
      }
    }

    return results;
  }

  private findMatches(
    item: SearchableContent,
    tokens: string[],
  ): SearchMatch[] {
    const matches: SearchMatch[] = [];

    for (const token of tokens) {
      // Title matches (highest relevance)
      const titlePos = item.title.toLowerCase().indexOf(token);
      if (titlePos !== -1) {
        matches.push({
          field: "title",
          match: token,
          position: titlePos,
          relevance: 100,
        });
      }

      // Description matches
      const descPos = item.description.toLowerCase().indexOf(token);
      if (descPos !== -1) {
        matches.push({
          field: "description",
          match: token,
          position: descPos,
          relevance: 50,
        });
      }

      // Tag matches
      for (const tag of item.tags || []) {
        const tagPos = tag.toLowerCase().indexOf(token);
        if (tagPos !== -1) {
          matches.push({
            field: "tags",
            match: token,
            position: tagPos,
            relevance: 30,
          });
        }
      }

      // Category matches
      const catPos = item.category.toLowerCase().indexOf(token);
      if (catPos !== -1) {
        matches.push({
          field: "category",
          match: token,
          position: catPos,
          relevance: 20,
        });
      }
    }

    return matches;
  }

  private findFuzzyMatches(
    item: SearchableContent,
    searchTerm: string,
  ): SearchMatch[] {
    const matches: SearchMatch[] = [];
    const term = searchTerm.toLowerCase();

    // Fuzzy title matching
    const titleWords = this.tokenize(item.title);
    for (const word of titleWords) {
      if (this.calculateSimilarity(word, term) > 0.6) {
        matches.push({
          field: "title",
          match: term,
          position: 0,
          relevance: 80,
        });
      }
    }

    return matches;
  }

  private calculateScore(matches: SearchMatch[], searchTerm: string): number {
    return matches.reduce((score, match) => {
      // Bonus for exact phrase matches
      if (match.field === "title" && match.match === searchTerm) {
        return score + match.relevance + 50;
      }
      return score + match.relevance;
    }, 0);
  }

  private calculateFuzzyScore(matches: SearchMatch[]): number {
    return matches.reduce((score, match) => score + match.relevance, 0);
  }

  private sortResults(results: SearchResult[], sortBy: string): SearchResult[] {
    switch (sortBy) {
      case "date-desc":
        return results.sort(
          (a, b) =>
            new Date(b.content.date).getTime() -
            new Date(a.content.date).getTime(),
        );
      case "date-asc":
        return results.sort(
          (a, b) =>
            new Date(a.content.date).getTime() -
            new Date(b.content.date).getTime(),
        );
      case "title":
        return results.sort((a, b) =>
          a.content.title.localeCompare(b.content.title),
        );
      case "popularity":
        return results.sort(
          (a, b) => (b.content.popularity || 0) - (a.content.popularity || 0),
        );
      case "relevance":
      default:
        return results.sort((a, b) => b.score - a.score);
    }
  }

  private generateSnippet(
    content: SearchableContent,
    searchTerm: string,
  ): string {
    const text = content.description || content.content;
    const term = searchTerm.toLowerCase();
    const index = text.toLowerCase().indexOf(term);

    if (index === -1) {
      return text.length > 150 ? text.substring(0, 150) + "..." : text;
    }

    const start = Math.max(0, index - 50);
    const end = Math.min(text.length, start + 150);

    let snippet = text.substring(start, end);
    if (start > 0) snippet = "..." + snippet;
    if (end < text.length) snippet = snippet + "...";

    return snippet;
  }

  private getFilteredContent(
    filters: SearchFilters,
    options: SearchOptions,
  ): SearchableContent[] {
    let filtered = [...this.content];

    // Apply category filter
    if (filters.category && filters.category !== "all") {
      filtered = filtered.filter(
        (item) =>
          item.category.toLowerCase().replace(/\s+/g, "-") === filters.category,
      );
    }

    // Apply content type filter
    if (filters.contentType && filters.contentType !== "all") {
      filtered = this.filterByContentType(filtered, filters.contentType);
    }

    // Apply date range filter
    if (filters.dateRange) {
      filtered = filtered.filter((item) => {
        const itemDate = new Date(item.date);
        return (
          itemDate >= filters.dateRange!.start &&
          itemDate <= filters.dateRange!.end
        );
      });
    }

    // Apply tag filter
    if (filters.tags && filters.tags.length > 0) {
      filtered = filtered.filter((item) =>
        filters.tags!.some((tag) => item.tags.includes(tag)),
      );
    }

    // Apply author filter
    if (filters.author && filters.author !== "all") {
      filtered = filtered.filter(
        (item) => item.author.toLowerCase() === filters.author!.toLowerCase(),
      );
    }

    return filtered.slice(0, options.limit || this.MAX_RESULTS);
  }

  private filterByContentType(
    content: SearchableContent[],
    contentType: string,
  ): SearchableContent[] {
    return content.filter((item) => {
      const title = item.title.toLowerCase();
      const contentText = item.content.toLowerCase();

      switch (contentType) {
        case "tutorials":
          return (
            title.includes("tutorial") ||
            title.includes("guide") ||
            contentText.includes("tutorial") ||
            contentText.includes("step by step")
          );
        case "projects":
          return (
            title.includes("project") ||
            title.includes("made") ||
            title.includes("created") ||
            contentText.includes("project")
          );
        case "posts":
          return item.contentType === "post" || !item.contentType;
        default:
          return true;
      }
    });
  }

  private tokenize(text: string): string[] {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, " ")
      .split(/\s+/)
      .filter((token) => token.length >= 3);
  }

  private calculateSimilarity(str1: string, str2: string): number {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;

    if (longer.length === 0) return 1.0;

    const editDistance = this.levenshteinDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  }

  private levenshteinDistance(str1: string, str2: string): number {
    const matrix = [];

    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }

    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1,
          );
        }
      }
    }

    return matrix[str2.length][str1.length];
  }

  private isIndexedSearch(searchTerm: string): boolean {
    // Use indexing for simple, short queries
    return searchTerm.length <= 20 && !searchTerm.includes(" ");
  }

  private createCacheKey(
    query: string,
    filters: SearchFilters,
    options: SearchOptions,
  ): string {
    return JSON.stringify({
      query,
      filters,
      options: {
        limit: options.limit,
        offset: options.offset,
        sortBy: options.sortBy,
      },
    });
  }

  private cacheResults(key: string, results: SearchResult[]): void {
    // Manage cache size
    if (this.searchCache.size >= this.CACHE_SIZE_LIMIT) {
      const firstKey = this.searchCache.keys().next().value;
      if (firstKey) {
        this.searchCache.delete(firstKey);
      }
    }

    this.searchCache.set(key, results);
  }

  private paginateResults(
    results: SearchResult[],
    offset: number,
    limit: number,
  ): SearchResult[] {
    return results.slice(offset, offset + limit);
  }

  private getTermCategory(term: string): string | undefined {
    // Determine if term is a category or tag
    for (const [category] of this.categoryIndex) {
      if (category.toLowerCase().includes(term.toLowerCase())) {
        return "category";
      }
    }

    for (const [tag] of this.tagIndex) {
      if (tag.toLowerCase().includes(term.toLowerCase())) {
        return "tag";
      }
    }

    return undefined;
  }

  private updatePopularTerms(term: string): void {
    this.popularTerms.set(term, (this.popularTerms.get(term) || 0) + 1);
  }

  private setupEventListeners(): void {
    // Listen for memory pressure events
    if (typeof window !== "undefined") {
      window.addEventListener("memorypressure", () => {
        this.clearCache();
      });
    }
  }

  private clearCache(): void {
    this.searchCache.clear();
  }
}

// Singleton instance
export const searchService = new OptimizedSearchService();
