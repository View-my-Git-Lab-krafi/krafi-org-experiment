import siteData from "../data/siteData";
import { slugify } from "./utils";

interface Post {
  title: string;
  description: string;
  image: {
    src: string;
  };
  author: string;
  date: string;
}

interface JsonLDParams {
  type: "post" | "website";
  post?: Post;
  url: string;
}

/**
 * Escape HTML special characters to prevent XSS attacks
 * Works in both SSR and client-side contexts
 */
function escapeHtml(text: unknown): string {
  // Handle non-string values by converting to string first
  const str = String(text ?? "");

  if (typeof document !== "undefined") {
    // Client-side: Use DOM methods
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  } else {
    // Server-side: Use string replacement
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
}

export default function jsonLDGenerator({
  type,
  post,
  url,
}: JsonLDParams): string {
  if (type === "post" && post) {
    // Escape all dynamic content to prevent XSS
    const escapedTitle = escapeHtml(post.title);
    const escapedDescription = escapeHtml(post.description);
    const escapedImage = escapeHtml(post.image.src);
    const escapedAuthor = escapeHtml(post.author);
    const escapedAuthorUrl = `/author/${slugify(post.author)}`;

    return `<script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "${escapeHtml(url)}"
        },
        "headline": "${escapedTitle}",
        "description": "${escapedDescription}",
        "image": "${escapedImage}",
        "author": {
          "@type": "Person",
          "name": "${escapedAuthor}",
          "url": "${escapeHtml(escapedAuthorUrl)}"
        },
        "datePublished": "${escapeHtml(post.date)}"
      }
    </script>`;
  }
  return `<script type="application/ld+json">
      {
      "@context": "https://schema.org/",
      "@type": "WebSite",
      "name": "${escapeHtml(siteData.title)}",
      "url": "${escapeHtml("http://localhost:4321")}",
      "description": "${escapeHtml(siteData.description)}",
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "${escapeHtml("http://localhost:4321")}/search?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      },
      "publisher": {
        "@type": "Person",
        "name": "${escapeHtml(siteData.seo.author)}"
      }
      }
    </script>`;
}
