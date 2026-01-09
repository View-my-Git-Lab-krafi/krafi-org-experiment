import type { APIRoute } from "astro";

// Blog post data interface
interface PostData {
  frontmatter: {
    title: string;
    date: string;
    draft?: boolean;
    category?: string;
    tags?: string[];
    author?: string;
  };
  url: string;
}

// Site configuration
const SITE_CONFIG = {
  baseUrl: "https://krafi.info",
  defaultChangefreq: "weekly" as const,
  defaultPriority: "0.7" as const,
};

export const GET: APIRoute = async ({ site }) => {
  try {
    const baseUrl = site?.toString() || SITE_CONFIG.baseUrl;

    // Import all blog posts dynamically using recursive pattern
    const postImports = import.meta.glob("./blog/**/*.md", { eager: true });

    // Helper function to extract super category from file path (unified logic)
    const extractSuperCategoryFromPath = (filepath: string): string => {
      const parts = filepath.split('/');
      
      // Handle both patterns:
      // 1. ../pages/blog/web/post.md (blogData pattern)
      // 2. ./blog/web/post.md (RSS/Sitemap pattern)
      if (parts.length >= 4 && parts[0] === '..' && parts[1] === 'pages' && parts[2] === 'blog') {
        return parts[3] || '';
      }
      
      if (parts.length >= 3 && parts[0] === '.' && parts[1] === 'blog') {
        if (parts.length >= 4) {
          return parts[2];
        }
      }
      
      return '';
    };

    // Convert to structured data
    const posts: PostData[] = Object.entries(postImports)
      .map(([path, post]) => {
        const fileName = path.split("/").pop()?.replace(".md", "") || "";
        const postData = post as any;

        // Generate correct URL with super category structure
        const cleanSlug = fileName.replace(/^\d+\./, ""); // Remove number prefix
        
        // Get super category from directory structure
        const superCategory = extractSuperCategoryFromPath(path);
        
        const url = superCategory 
          ? `/blog/${superCategory}/${cleanSlug}`
          : `/blog/${cleanSlug}`;

        return {
          frontmatter: postData.frontmatter || {},
          url,
        };
      })
      .filter((post) => !post.frontmatter.draft); // Filter out drafts

    // Extract unique categories and tags for dynamic routes
    const categories = [
      ...new Set(
        posts.map((post) => post.frontmatter.category).filter(Boolean),
      ),
    ];
    const tags = [
      ...new Set(
        posts.flatMap((post) => post.frontmatter.tags || []).filter(Boolean),
      ),
    ];
    const authors = [
      ...new Set(posts.map((post) => post.frontmatter.author).filter(Boolean)),
    ];

    // Generate sitemap URLs
    const urls = [
      // Homepage
      {
        loc: `${baseUrl}/`,
        lastmod: new Date().toISOString().split("T")[0],
        changefreq: "weekly",
        priority: "1.0",
      },

      // Static pages
      {
        loc: `${baseUrl}/about`,
        lastmod: "2025-12-07",
        changefreq: "monthly",
        priority: "0.8",
      },
      {
        loc: `${baseUrl}/terms`,
        lastmod: "2025-12-07",
        changefreq: "yearly",
        priority: "0.3",
      },
      {
        loc: `${baseUrl}/subscribe`,
        lastmod: "2025-12-07",
        changefreq: "monthly",
        priority: "0.6",
      },

      // Blog index
      {
        loc: `${baseUrl}/blog`,
        lastmod: new Date().toISOString().split("T")[0],
        changefreq: "daily",
        priority: "0.9",
      },

      // Individual blog posts
      ...posts.map((post) => ({
        loc: `${baseUrl}${post.url}`,
        lastmod: post.frontmatter.date || "2025-12-07",
        changefreq: "yearly",
        priority: "0.7",
      })),

      // Search functionality
      {
        loc: `${baseUrl}/search`,
        lastmod: new Date().toISOString().split("T")[0],
        changefreq: "weekly",
        priority: "0.6",
      },

      // Dynamic routes - main index pages
      {
        loc: `${baseUrl}/author`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5",
      },
      {
        loc: `${baseUrl}/category`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5",
      },
      {
        loc: `${baseUrl}/category_and_tag`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5",
      },
      {
        loc: `${baseUrl}/tag`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5",
      },

      // Blog pagination routes
      {
        loc: `${baseUrl}/blog/0`,
        lastmod: new Date().toISOString().split("T")[0],
        changefreq: "daily",
        priority: "0.8",
      },
      {
        loc: `${baseUrl}/blog/page/[page]`,
        lastmod: new Date().toISOString().split("T")[0],
        changefreq: "daily",
        priority: "0.7",
      },

      // Individual category pages
      ...categories.map((category) => ({
        loc: `${baseUrl}/category/${category?.toLowerCase().replace(/\s+/g, "-") || "unknown"}`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.6",
      })),

      // Individual tag pages
      ...tags.map((tag) => ({
        loc: `${baseUrl}/tag/${tag?.toLowerCase().replace(/\s+/g, "-") || "unknown"}`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5",
      })),

      // Individual author pages
      ...authors.map((author) => ({
        loc: `${baseUrl}/author/${author?.toLowerCase().replace(/\s+/g, "-") || "unknown"}`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5",
      })),

      // RSS feed
      {
        loc: `${baseUrl}/rss.xml`,
        lastmod: new Date().toISOString().split("T")[0],
        changefreq: "daily",
        priority: "0.6",
      },
    ];

    // Generate XML sitemap
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 
                           http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urls
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

    return new Response(sitemap, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600", // Cache for 1 hour
        "Last-Modified": new Date().toUTCString(),
      },
    });
  } catch (error) {
    console.error("Sitemap generation error:", error);

    // Return minimal fallback sitemap
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://krafi.info/</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;

    return new Response(fallbackSitemap, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    });
  }
};
