/**
 * Search Utilities
 * Provides search indexing, content processing, and search functionality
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
}

export interface SearchResult {
  content: SearchableContent;
  score: number;
  matches: string[];
}

/**
 * Tokenize text for search indexing
 */
export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 2);
}

/**
 * Calculate relevance score between search term and content
 */
export function calculateRelevanceScore(
  searchTerm: string,
  content: SearchableContent,
): { score: number; matches: string[] } {
  const term = searchTerm.toLowerCase();
  let score = 0;
  const matches: string[] = [];

  // Title matches (highest weight)
  const titleTokens = tokenize(content.title);
  const titleMatch = titleTokens.some(
    (token) => term.includes(token) || token.includes(term),
  );
  if (titleMatch) {
    score += 100;
    matches.push("title");
  }

  // Description matches (high weight)
  const descTokens = tokenize(content.description);
  const descMatch = descTokens.some(
    (token) => term.includes(token) || token.includes(term),
  );
  if (descMatch) {
    score += 50;
    matches.push("description");
  }

  // Tag matches (medium weight)
  const tagMatch = content.tags.some(
    (tag) =>
      tag.toLowerCase().includes(term) || term.includes(tag.toLowerCase()),
  );
  if (tagMatch) {
    score += 30;
    matches.push("tags");
  }

  // Category matches (medium weight)
  if (
    content.category.toLowerCase().includes(term) ||
    term.includes(content.category.toLowerCase())
  ) {
    score += 20;
    matches.push("category");
  }

  // Content matches (low weight)
  const contentTokens = tokenize(content.content);
  const contentMatch = contentTokens.some(
    (token) => term.includes(token) || token.includes(term),
  );
  if (contentMatch) {
    score += 10;
    matches.push("content");
  }

  // Exact phrase matches (bonus points)
  if (content.title.toLowerCase().includes(term)) {
    score += 20;
    matches.push("exact_title");
  }

  if (content.description.toLowerCase().includes(term)) {
    score += 15;
    matches.push("exact_description");
  }

  return { score, matches };
}

/**
 * Filter content by category
 */
export function filterByCategory(
  content: SearchableContent[],
  category: string,
): SearchableContent[] {
  if (category === "all") return content;

  return content.filter(
    (item) =>
      item.category.toLowerCase().replace(/\s+/g, "-") ===
      category.toLowerCase(),
  );
}

/**
 * Filter content by content type
 */
export function filterByContentType(
  content: SearchableContent[],
  contentType: string,
): SearchableContent[] {
  if (contentType === "all") return content;

  return content.filter((item) => {
    const title = item.title.toLowerCase();
    const content_text = item.content.toLowerCase();

    switch (contentType) {
      case "tutorials":
        return (
          title.includes("tutorial") ||
          title.includes("guide") ||
          content_text.includes("tutorial") ||
          content_text.includes("step by step")
        );
      case "projects":
        return (
          title.includes("project") ||
          title.includes("made") ||
          title.includes("created") ||
          content_text.includes("project")
        );
      case "guides":
        return (
          title.includes("guide") ||
          title.includes("how to") ||
          content_text.includes("guide") ||
          content_text.includes("how to")
        );
      default:
        return true;
    }
  });
}

/**
 * Sort search results
 */
export function sortSearchResults(
  results: SearchResult[],
  sortBy: "relevance" | "date-desc" | "date-asc" | "title",
): SearchResult[] {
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
    case "relevance":
    default:
      return results.sort((a, b) => b.score - a.score);
  }
}

/**
 * Perform comprehensive search
 */
export function searchContent(
  content: SearchableContent[],
  searchTerm: string,
  filters: {
    category?: string;
    contentType?: string;
    sortBy?: "relevance" | "date-desc" | "date-asc" | "title";
  } = {},
): SearchResult[] {
  const {
    category = "all",
    contentType = "all",
    sortBy = "relevance",
  } = filters;

  let filteredContent = [...content];

  // Apply category filter
  filteredContent = filterByCategory(filteredContent, category);

  // Apply content type filter
  filteredContent = filterByContentType(filteredContent, contentType);

  // If no search term, return filtered content
  if (!searchTerm || searchTerm.trim() === "") {
    return filteredContent.map((item) => ({
      content: item,
      score: 0,
      matches: [],
    }));
  }

  // Perform search
  const searchResults: SearchResult[] = [];

  filteredContent.forEach((item) => {
    const { score, matches } = calculateRelevanceScore(searchTerm, item);

    if (score > 0) {
      searchResults.push({
        content: item,
        score,
        matches,
      });
    }
  });

  // Sort results
  return sortSearchResults(searchResults, sortBy);
}

/**
 * Get search suggestions based on popular terms
 */
export function getSearchSuggestions(
  content: SearchableContent[],
  limit: number = 10,
): string[] {
  const tagFrequency: { [key: string]: number } = {};

  // Count tag frequency
  content.forEach((item) => {
    item.tags.forEach((tag) => {
      tagFrequency[tag] = (tagFrequency[tag] || 0) + 1;
    });
  });

  // Get most popular tags
  return Object.entries(tagFrequency)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([tag]) => tag);
}

/**
 * Highlight search terms in text
 */
export function highlightSearchTerms(text: string, searchTerm: string): string {
  if (!searchTerm || searchTerm.trim() === "") {
    return text;
  }

  const regex = new RegExp(
    `(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
    "gi",
  );
  return text.replace(
    regex,
    '<mark class="bg-primary/20 text-primary px-1 rounded">$1</mark>',
  );
}

/**
 * Create search snippet from content
 */
export function createSearchSnippet(
  content: SearchableContent,
  searchTerm: string,
  maxLength: number = 150,
): string {
  if (!searchTerm || searchTerm.trim() === "") {
    return content.description.length > maxLength
      ? content.description.substring(0, maxLength) + "..."
      : content.description;
  }

  const term = searchTerm.toLowerCase();
  const text = content.description || content.content;
  const index = text.toLowerCase().indexOf(term);

  if (index === -1) {
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  }

  // Find the best snippet around the search term
  const start = Math.max(0, index - Math.floor(maxLength / 3));
  const end = Math.min(text.length, start + maxLength);

  let snippet = text.substring(start, end);

  if (start > 0) snippet = "..." + snippet;
  if (end < text.length) snippet = snippet + "...";

  return snippet;
}
