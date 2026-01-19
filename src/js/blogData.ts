// /src/js/blogData.ts
import type { BlogPost } from "../types/index.js";
import { slugify, getStarRating } from "./utils";

// Use import.meta.glob for blog post data - this provides type safety
// Using recursive search to support super category directory structure
const blogPosts = import.meta.glob("../pages/blog/**/*.{md,mdx}", {
  eager: true,
}) as Record<
  string,
  {
    frontmatter: BlogPost["frontmatter"];
    url: string;
    content?: string;
  }
>;

/**
 * Get all unique categories from blog posts
 * @returns Array of unique category names
 */
export function getAllCategories(): string[] {
  const allPosts = Object.values(blogPosts);

  const categories = allPosts
    .map((post) => post.frontmatter.category)
    .filter(
      (category): category is string =>
        category !== undefined && category !== null,
    );

  const uniqueCategories = [...new Set(categories)];

  return uniqueCategories;
}

/**
 * Get all unique tags from blog posts
 * @returns Array of unique tag names
 */
export function getAllTags(): string[] {
  const allPosts = Object.values(blogPosts);

  const tags = allPosts
    .flatMap((post) => post.frontmatter.tags || [])
    .filter((tag): tag is string => tag !== undefined && tag !== null);

  const uniqueTags = [...new Set(tags)];

  return uniqueTags;
}

/**
 * Get all unique authors from blog posts
 * @returns Array of unique author names
 */
export function getAllAuthors(): string[] {
  const allPosts = Object.values(blogPosts);

  const authors = allPosts
    .map((post) => post.frontmatter.author)
    .filter(
      (author): author is string => author !== undefined && author !== null,
    );

  const uniqueAuthors = [...new Set(authors)];

  return uniqueAuthors;
}

/**
 * Extract super category from file path
 * @param filepath - The file path relative to blog directory
 * @returns Super category directory name or empty string
 */
function extractSuperCategoryFromPath(filepath: string): string {
  const parts = filepath.split("/");

  // Handle different path patterns:
  // 1. ../pages/blog/web/post.md -> return "web"
  // 2. ./blog/web/post.md -> return "web"
  // 3. web/post.md -> return "web"
  // 4. post.md (flat) -> return ""

  // Pattern: ../pages/blog/web/post.md
  if (
    parts.length >= 4 &&
    parts[0] === ".." &&
    parts[1] === "pages" &&
    parts[2] === "blog"
  ) {
    return parts[3] || "";
  }

  // Pattern: ./blog/web/post.md
  if (parts.length >= 3 && parts[0] === "." && parts[1] === "blog") {
    return parts[2] || "";
  }

  // Pattern: web/post.md (direct directory reference)
  if (parts.length >= 2 && !parts[0].includes(".") && parts[1].includes(".")) {
    return parts[0];
  }

  // Pattern: post.md (flat structure)
  return "";
}

/**
 * Get all blog posts as typed objects
 * @returns Array of blog posts with full type information
 */
export function getAllBlogPosts(): BlogPost[] {
  const allPosts = Object.values(blogPosts);

  return allPosts.map((post, index) => {
    // Get the file path
    const filepath = Object.keys(blogPosts)[index];

    // Extract super category from path (directory name)
    const superCategory = extractSuperCategoryFromPath(filepath);

    // Generate slug from filename
    const generatedSlug = filepath
      ? filepath
          .split("/")
          .pop()
          ?.replace(".md", "")
          .replace(/^\d+\./, "")
      : "";

    // Generate URL with super category structure
    const url = superCategory
      ? `/blog/${superCategory}/${generatedSlug}/`
      : `/blog/${generatedSlug}/`;

    return {
      frontmatter: post.frontmatter,
      url: post.url || url,
      content: post.content,
    };
  });
}

/**
 * Get a single blog post by slug
 * @param slug - The slug of the blog post
 * @returns Blog post object or null if not found
 */
export function getBlogPostBySlug(slug: string): BlogPost | null {
  if (!slug || typeof slug !== "string") {
    return null;
  }

  const allPosts = getAllBlogPosts();
  const post = allPosts.find((post) => {
    const postSlug = slugify(post.frontmatter.title);
    const filenameSlug = slug.split("/").pop() || slug;
    return postSlug === filenameSlug || post.url.includes(filenameSlug);
  });

  return post || null;
}

/**
 * Get blog posts by category
 * @param category - Category name to filter by
 * @returns Array of blog posts in the specified category
 */
export function getBlogPostsByCategory(category: string): BlogPost[] {
  if (!category || typeof category !== "string") {
    return [];
  }

  const allPosts = getAllBlogPosts();
  return allPosts.filter(
    (post) =>
      post.frontmatter.category?.toLowerCase() === category.toLowerCase(),
  );
}

/**
 * Get blog posts by tag
 * @param tag - Tag name to filter by
 * @returns Array of blog posts with the specified tag
 */
export function getBlogPostsByTag(tag: string): BlogPost[] {
  if (!tag || typeof tag !== "string") {
    return [];
  }

  const allPosts = getAllBlogPosts();
  return allPosts.filter((post) =>
    post.frontmatter.tags?.some(
      (postTag) => postTag.toLowerCase() === tag.toLowerCase(),
    ),
  );
}

/**
 * Get blog posts by author
 * @param author - Author name to filter by
 * @returns Array of blog posts by the specified author
 */
export function getBlogPostsByAuthor(author: string): BlogPost[] {
  if (!author || typeof author !== "string") {
    return [];
  }

  const allPosts = getAllBlogPosts();
  return allPosts.filter(
    (post) => post.frontmatter.author?.toLowerCase() === author.toLowerCase(),
  );
}

/**
 * Search blog posts by title and content
 * @param query - Search query
 * @returns Array of blog posts matching the search query
 */
export function searchBlogPosts(query: string): BlogPost[] {
  if (!query || typeof query !== "string" || query.trim() === "") {
    return [];
  }

  const searchTerm = query.toLowerCase().trim();
  const allPosts = getAllBlogPosts();

  return allPosts.filter((post) => {
    const titleMatch = post.frontmatter.title
      .toLowerCase()
      .includes(searchTerm);
    const descriptionMatch = post.frontmatter.description
      .toLowerCase()
      .includes(searchTerm);
    const contentMatch =
      post.content?.toLowerCase().includes(searchTerm) || false;
    const tagsMatch =
      post.frontmatter.tags?.some((tag) =>
        tag.toLowerCase().includes(searchTerm),
      ) || false;

    return titleMatch || descriptionMatch || contentMatch || tagsMatch;
  });
}

/**
 * Get the most recent blog posts
 * @param limit - Maximum number of posts to return
 * @returns Array of recent blog posts
 */
export function getRecentBlogPosts(limit: number = 5): BlogPost[] {
  if (typeof limit !== "number" || limit <= 0) {
    throw new Error("Limit must be a positive number");
  }

  const allPosts = getAllBlogPosts();
  return allPosts
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() -
        new Date(a.frontmatter.date).getTime(),
    )
    .slice(0, limit);
}

/**
 * Get blog posts published in a specific year
 * @param year - Year to filter by
 * @returns Array of blog posts published in the specified year
 */
export function getBlogPostsByYear(year: number): BlogPost[] {
  if (
    typeof year !== "number" ||
    year < 1900 ||
    year > new Date().getFullYear() + 1
  ) {
    return [];
  }

  const allPosts = getAllBlogPosts();
  return allPosts.filter((post) => {
    const postYear = new Date(post.frontmatter.date).getFullYear();
    return postYear === year;
  });
}

/**
 * Get blog posts published in a specific month and year
 * @param year - Year to filter by
 * @param month - Month to filter by (1-12)
 * @returns Array of blog posts published in the specified month and year
 */
export function getBlogPostsByMonthYear(
  year: number,
  month: number,
): BlogPost[] {
  if (
    typeof year !== "number" ||
    year < 1900 ||
    year > new Date().getFullYear() + 1 ||
    typeof month !== "number" ||
    month < 1 ||
    month > 12
  ) {
    return [];
  }

  const allPosts = getAllBlogPosts();
  return allPosts.filter((post) => {
    const postDate = new Date(post.frontmatter.date);
    return postDate.getFullYear() === year && postDate.getMonth() === month - 1;
  });
}

/**
 * Get statistics about the blog
 * @returns Object containing blog statistics
 */
export function getBlogStats(): {
  totalPosts: number;
  totalCategories: number;
  totalTags: number;
  totalAuthors: number;
  firstPostDate: string;
  lastPostDate: string;
  postsByCategory: Record<string, number>;
  postsByAuthor: Record<string, number>;
} {
  const allPosts = getAllBlogPosts();
  const categories = getAllCategories();
  const tags = getAllTags();
  const authors = getAllAuthors();

  const sortedPosts = allPosts.sort(
    (a, b) =>
      new Date(a.frontmatter.date).getTime() -
      new Date(b.frontmatter.date).getTime(),
  );

  const postsByCategory = categories.reduce(
    (acc, category) => {
      acc[category] = getBlogPostsByCategory(category).length;
      return acc;
    },
    {} as Record<string, number>,
  );

  const postsByAuthor = authors.reduce(
    (acc, author) => {
      acc[author] = getBlogPostsByAuthor(author).length;
      return acc;
    },
    {} as Record<string, number>,
  );

  return {
    totalPosts: allPosts.length,
    totalCategories: categories.length,
    totalTags: tags.length,
    totalAuthors: authors.length,
    firstPostDate: sortedPosts[0]?.frontmatter.date || "",
    lastPostDate: sortedPosts[sortedPosts.length - 1]?.frontmatter.date || "",
    postsByCategory,
    postsByAuthor,
  };
}

/**
 * Convert priority to star rating
 * @param priority - Priority value (1-20, lower = higher priority)
 * @returns Star rating (0.25 to 5.00)
 */
export function priorityToStars(priority: number): number {
  if (typeof priority !== "number" || priority < 1 || priority > 20) {
    return 3.0; // Default rating for invalid priority
  }
  return getStarRating(priority);
}

/**
 * Get high-rated blog posts by priority (top performers)
 * @param author - Author name to filter by (optional)
 * @param limit - Maximum number of posts to return
 * @param minRating - Minimum star rating (default: 3.0)
 * @returns Array of high-rated blog posts
 */
export function getHighRatedBlogPosts(
  author?: string,
  limit: number = 6,
  minRating: number = 3.0,
): BlogPost[] {
  const allPosts = getAllBlogPosts();
  const filteredPosts = author
    ? allPosts.filter(
        (post) =>
          post.frontmatter.author?.toLowerCase() === author.toLowerCase(),
      )
    : allPosts;

  // Convert priority to stars and filter by minimum rating
  return filteredPosts
    .filter((post) => {
      const priority = post.frontmatter.priority ?? 5;
      const stars = priorityToStars(priority);
      return stars >= minRating;
    })
    .sort((a, b) => {
      // Sort by priority (ascending = higher priority first)
      const priorityA = a.frontmatter.priority ?? 5;
      const priorityB = b.frontmatter.priority ?? 5;
      return priorityA - priorityB;
    })
    .slice(0, limit);
}

/**
 * Get top-rated posts by author
 * @param author - Author name
 * @param limit - Maximum number of posts to return
 * @returns Array of top-rated posts by author
 */
export function getTopRatedPostsByAuthor(
  author: string,
  limit: number = 3,
): BlogPost[] {
  return getHighRatedBlogPosts(author, limit, 3.5); // Top rated (3.5+ stars)
}

/**
 * Get featured posts (highest priority)
 * @param author - Author name to filter by (optional)
 * @param limit - Maximum number of posts to return
 * @returns Array of featured posts
 */
export function getFeaturedPosts(
  author?: string,
  limit: number = 3,
): BlogPost[] {
  return getHighRatedBlogPosts(author, limit, 4.0); // Featured (4.0+ stars)
}

/**
 * Extract super category from post URL
 * @param url - The post URL
 * @returns Super category name or empty string
 */
export function getSuperCategoryFromUrl(url: string): string {
  if (!url || typeof url !== "string") {
    return "";
  }

  // Extract super category from URL pattern: /blog/{superCategory}/{slug}/
  const urlParts = url.split("/");
  const blogIndex = urlParts.indexOf("blog");

  if (blogIndex !== -1 && blogIndex + 2 < urlParts.length) {
    const superCategory = urlParts[blogIndex + 1];
    // Filter out numeric page indexes
    if (!/^\d+$/.test(superCategory)) {
      return superCategory;
    }
  }

  return "";
}

/**
 * Get blog posts by super category
 * @param superCategory - Super category name to filter by
 * @returns Array of blog posts in the specified super category
 */
export function getBlogPostsBySuperCategory(superCategory: string): BlogPost[] {
  if (!superCategory || typeof superCategory !== "string") {
    return [];
  }

  const allPosts = getAllBlogPosts();
  return allPosts.filter((post) => {
    const postSuperCategory = getSuperCategoryFromUrl(post.url);
    return postSuperCategory === superCategory;
  });
}

/**
 * Count the number of quizzes in a blog post content
 * @param post - The blog post
 * @returns Number of quizzes in the post
 */
function countQuizzesInPost(post: BlogPost): number {
  if (!post.frontmatter.quiz || !post.content) {
    return 0;
  }

  // Count quiz questions in the content
  const quizMatches = post.content.match(
    /### Quiz Question|\n\d+\.\s*Question|\n#### Question/gi,
  );
  return quizMatches
    ? quizMatches.length
    : Array.isArray(post.frontmatter.quiz)
      ? post.frontmatter.quiz.length
      : 1;
}

/**
 * Generate dynamic view count based on post properties (DEPRECATED - replaced with quiz count)
 * @param post - The blog post
 * @returns Quiz count instead of fake views
 */
function generateDynamicViews(post: BlogPost): number {
  return countQuizzesInPost(post);
}

/**
 * Generate likes based on quiz engagement (1-3 likes per quiz)
 * @param post - The blog post
 * @returns Engagement likes count
 */
function generateDynamicLikes(post: BlogPost): number {
  const quizCount = countQuizzesInPost(post);
  const baseLikes = quizCount * 2; // 2 likes per quiz on average
  const randomVariation = 0.8 + Math.random() * 0.4; // ±20% variation
  return Math.max(1, Math.floor(baseLikes * randomVariation));
}

/**
 * Get enhanced blog post data with quiz counts and engagement
 * @param post - The blog post
 * @returns Enhanced post with quiz stats and engagement
 */
export function getEnhancedPostData(
  post: BlogPost,
): BlogPost & { views: number; likes: number } {
  return {
    ...post,
    views: generateDynamicViews(post), // Now returns quiz count
    likes: generateDynamicLikes(post),
  };
}

/**
 * Get all blog posts with enhanced quiz data
 * @returns Array of enhanced blog posts with quiz statistics
 */
export function getAllBlogPostsWithStats(): (BlogPost & {
  views: number;
  likes: number;
})[] {
  const allPosts = getAllBlogPosts();
  return allPosts.map((post) => getEnhancedPostData(post));
}
