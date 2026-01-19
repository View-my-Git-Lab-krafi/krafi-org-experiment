import type { BlogPost, FormatBlogPostsOptions } from "../types/index.js";

/**
 * Convert a string to URL-friendly slug format
 * @param text - The text to slugify
 * @returns URL-friendly slug string
 */
export function slugify(text: string): string {
  if (text === null || text === undefined || typeof text !== "string") {
    throw new Error("Text must be a non-empty string");
  }

  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

/**
 * Format a date string to US locale date format in UTC timezone
 * @param date - Date string or Date object
 * @returns Formatted date string
 */
export function formatDate(date: string | Date): string {
  if (date == null || date === "") {
    throw new Error("Date is required");
  }

  const dateObj = typeof date === "string" ? new Date(date) : date;

  if (isNaN(dateObj.getTime())) {
    throw new Error("Invalid date provided");
  }

  return dateObj.toLocaleDateString("en-US", {
    timeZone: "UTC",
  });
}

/**
 * Format and filter blog posts based on provided options
 * @param posts - Array of blog posts
 * @param options - Formatting options
 * @returns Filtered and formatted blog posts
 */
export function formatBlogPosts(
  posts: BlogPost[],
  options: FormatBlogPostsOptions = {},
): BlogPost[] {
  if (!Array.isArray(posts)) {
    throw new Error("Posts must be an array");
  }

  const {
    filterOutDrafts = true,
    filterOutFuturePosts = true,
    sortByDate = true,
    limit,
  } = options;

  const filteredPosts = posts.reduce<BlogPost[]>((acc, post) => {
    const { date, draft } = post.frontmatter;

    // Filter out drafts if specified
    if (filterOutDrafts && draft) return acc;

    // Filter out future posts if specified
    if (filterOutFuturePosts && new Date(date) > new Date()) return acc;

    // Add post to accumulator
    acc.push(post);

    return acc;
  }, []);

  // Sort posts
  if (sortByDate) {
    filteredPosts.sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime(),
    );
  } else {
    filteredPosts.sort(() => Math.random() - 0.5);
  }

  // Apply limit if specified
  if (typeof limit === "number" && limit > 0) {
    return filteredPosts.slice(0, limit);
  }

  return filteredPosts;
}

/**
 * Extract text content from HTML string
 * @param html - HTML string
 * @returns Plain text content
 */
export function extractTextFromHTML(html: string): string {
  if (!html || typeof html !== "string") {
    return "";
  }

  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Truncate text to specified length with ellipsis
 * @param text - Text to truncate
 * @param maxLength - Maximum length
 * @returns Truncated text
 */
export function truncateText(text: string, maxLength: number = 150): string {
  if (!text || typeof text !== "string") {
    return "";
  }

  if (maxLength <= 0) {
    return "";
  }

  if (text.length <= maxLength) {
    return text;
  }

  // Reserve space for ellipsis (3 characters)
  const ellipsis = "...";
  const maxTextLength = maxLength - ellipsis.length;

  // If maxTextLength is negative or zero, return ellipsis only
  if (maxTextLength <= 0) {
    return ellipsis;
  }

  const truncated = text.slice(0, maxTextLength);

  // If the truncated text doesn't end with a space, try to cut at the last word boundary
  // Only do this if the space is very close to the end (within 1 character)
  if (!truncated.endsWith(" ")) {
    const lastSpaceIndex = truncated.lastIndexOf(" ");
    if (lastSpaceIndex > 0 && lastSpaceIndex >= maxTextLength - 1) {
      return text.slice(0, lastSpaceIndex) + ellipsis;
    }
  }

  return truncated + ellipsis;
}

/**
 * Validate email address format
 * @param email - Email string to validate
 * @returns True if valid email format
 */
export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== "string") {
    return false;
  }

  // Reject consecutive dots in the local part
  if (email.includes("..")) {
    return false;
  }

  const emailRegex =
    /^[a-zA-Z0-9+]([a-zA-Z0-9._+-]*[a-zA-Z0-9+])?@[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

/**
 * Generate a random string of specified length
 * @param length - Length of the random string
 * @param charset - Character set to use
 * @returns Random string
 */
export function generateRandomString(
  length: number = 8,
  charset: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
): string {
  if (length <= 0) {
    throw new Error("Length must be a positive number");
  }

  let result = "";
  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return result;
}

/**
 * Debounce function calls
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => void>(
  func: T,
  wait: number,
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Deep clone an object
 * @param obj - Object to clone
 * @returns Deep cloned object
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (obj instanceof Date) {
    return new Date(obj.getTime()) as T;
  }

  if (obj instanceof Array) {
    return obj.map((item) => deepClone(item)) as T;
  }

  if (typeof obj === "object") {
    const cloned = {} as T;
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  }

  return obj;
}

/**
 * Calculate reading time for content
 * @param content - Text content
 * @param wordsPerMinute - Reading speed (default: 200 WPM)
 * @returns Reading time in minutes
 */
export function calculateReadingTime(
  content: string,
  wordsPerMinute: number = 200,
): number {
  if (!content || typeof content !== "string") {
    return 0;
  }

  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Convert article priority to star rating (1=5.0 stars, 2=4.75 stars, ..., 20=0.25 stars)
 * Priority range: 1 (highest quality) to 20 (lowest quality)
 * @param priority - Article priority level
 * @returns Star rating (0.25 to 5.0), or 3.0 for invalid/undefined values
 */
export function getStarRating(priority: number): number {
  // Handle invalid values (NaN, undefined, null, Infinity, negative numbers)
  if (typeof priority !== "number" || !isFinite(priority) || priority < 0) {
    return 3.0; // Default middle rating for invalid priorities
  }
  return Math.max(0.25, (21 - priority) * 0.25);
}

/**
 * Generate per-star fill levels for quarter-star precision rendering
 * @param rating - Star rating (0.25 to 5.0)
 * @returns Array of fill percentages (0 to 1) for each of the 5 stars, or default [0.6, 0.6, 0.6, 0.6, 0] for invalid ratings
 */
export function getStarFills(rating: number): number[] {
  // Handle invalid values (NaN, undefined, null, Infinity)
  if (typeof rating !== "number" || !isFinite(rating)) {
    return [0.6, 0.6, 0.6, 0.6, 0]; // Default partially-filled state
  }
  return Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1;
    const prevStarValue = index;
    if (rating <= prevStarValue) return 0;
    if (rating >= starValue) return 1;
    return rating - prevStarValue;
  });
}
