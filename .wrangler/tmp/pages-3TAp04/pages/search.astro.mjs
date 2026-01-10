var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a as createComponent, r as renderComponent, b as renderTemplate } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$SearchPage, u as uiConfig } from "../chunks/ui-config_WzM-V9-e.mjs";
import { g as getAllBlogPosts } from "../chunks/blogData_BsmUAwso.mjs";
import { getSuperCategoriesFromPosts, getSuperCategoryForPost } from "../chunks/contentOrganization_C39Pssbv.mjs";
import { renderers } from "../renderers.mjs";
const $$Search = createComponent(($$result, $$props, $$slots) => {
  const searchConfig = uiConfig.search;
  const pageTitle = "Search Blog Posts & Tutorials | krafi.info";
  const pageDescription = "Advanced search across all blog posts, tutorials, and articles. Find content about web development, programming, Linux, DevOps, AI/ML, and more. Filter by category, author, year, and tags.";
  const allPosts = getAllBlogPosts();
  let superCategories = getSuperCategoriesFromPosts(allPosts);
  if (superCategories.length === 0) {
    console.warn("⚠️ No super categories found from posts, using fallback");
    superCategories = [
      { id: "ai_ml", name: "AI & Machine Learning", icon: "🤖", color: "#3B82F6", description: "AI and ML tutorials", tags: ["AI", "Machine Learning", "Python"], subcategories: ["Neural Networks", "LLM Training", "AI Integration"] },
      { id: "automation", name: "Automation", icon: "⚙️", color: "#10B981", description: "Automation scripts and tools", tags: ["Bash", "Python", "CLI"], subcategories: ["Desktop Automation", "System Scripts", "Productivity Tools"] },
      { id: "blockchain", name: "Blockchain", icon: "⛓️", color: "#8B5CF6", description: "Blockchain development", tags: ["Blockchain", "Ethereum", "Smart Contracts"], subcategories: ["Smart Contracts", "DeFi", "Web3 Applications"] },
      { id: "data_apis", name: "Data & APIs", icon: "📊", color: "#F59E0B", description: "Database and API design", tags: ["Database", "API", "REST"], subcategories: ["Database Design", "API Development", "Data Management"] },
      { id: "devops", name: "DevOps", icon: "🚀", color: "#EF4444", description: "DevOps and deployment", tags: ["Docker", "Kubernetes", "AWS"], subcategories: ["Containerization", "Cloud Services", "CI/CD Pipelines"] },
      { id: "gaming", name: "Gaming", icon: "🎮", color: "#06B6D4", description: "Game development", tags: ["Game Development", "Python", "Pygame"], subcategories: ["Desktop Games", "Web Games", "Interactive Apps"] },
      { id: "system_admin", name: "System Administration", icon: "🛠️", color: "#6B7280", description: "System administration", tags: ["Git", "Linux", "System Administration"], subcategories: ["Version Control", "System Administration", "Programming Patterns"] },
      { id: "web", name: "Web Development", icon: "🌐", color: "#F97316", description: "Web development tutorials", tags: ["JavaScript", "React", "TypeScript"], subcategories: ["Frontend", "Backend", "Full-Stack"] }
    ];
  }
  const sortedPosts = allPosts.sort(
    (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  );
  const searchData = sortedPosts.map((post) => ({
    id: post.url,
    title: String(post.frontmatter.title || ""),
    description: String(post.frontmatter.description || ""),
    // Create searchable text from title, description, and tags only
    // This keeps the index lightweight while maintaining search quality
    searchableText: [
      String(post.frontmatter.title || ""),
      String(post.frontmatter.description || ""),
      ...Array.isArray(post.frontmatter.tags) ? post.frontmatter.tags.map((tag) => String(tag)) : []
    ].join(" ").toLowerCase(),
    category: String(post.frontmatter.category || ""),
    tags: Array.isArray(post.frontmatter.tags) ? post.frontmatter.tags.map((tag) => String(tag)) : [],
    date: String(post.frontmatter.date || ""),
    author: String(post.frontmatter.author || ""),
    url: String(post.url || ""),
    image: String(post.frontmatter.image?.src || ""),
    priority: Number(post.frontmatter.priority || 5),
    difficulty: String(post.frontmatter.difficulty || "Intermediate"),
    superCategory: getSuperCategoryForPost(post.url)
    // Add super category for filtering
  }));
  const superCategoryCounts = searchData.reduce((acc, post) => {
    const category = post.superCategory || "unknown";
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});
  superCategories = superCategories.map((category) => ({
    ...category,
    count: superCategoryCounts[category.id] || 0,
    isEmpty: (superCategoryCounts[category.id] || 0) === 0
  }));
  const allCategories = [...new Set(
    allPosts.map((post) => post.frontmatter?.category).filter((category) => category && category.trim() !== "")
  )];
  const categoryCounts = searchData.reduce((acc, post) => {
    const category = post.category || "unknown";
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});
  const allTags = [...new Set(
    allPosts.flatMap((post) => {
      if (!post.frontmatter?.tags) return [];
      return Array.isArray(post.frontmatter.tags) ? post.frontmatter.tags : [post.frontmatter.tags];
    }).filter((tag) => tag && tag.trim() !== "")
  )];
  const tagCounts = searchData.reduce((acc, post) => {
    if (post.tags && Array.isArray(post.tags)) {
      post.tags.forEach((tag) => {
        const tagName = String(tag);
        acc[tagName] = (acc[tagName] || 0) + 1;
      });
    }
    return acc;
  }, {});
  const allAuthors = [...new Set(
    allPosts.map((post) => post.frontmatter?.author).filter((author) => author && author.trim() !== "")
  )];
  const authorCounts = searchData.reduce((acc, post) => {
    const author = post.author || "unknown";
    acc[author] = (acc[author] || 0) + 1;
    return acc;
  }, {});
  const allYears = [...new Set(
    allPosts.map((post) => {
      const date = new Date(post.frontmatter?.date);
      return isNaN(date.getTime()) ? null : date.getFullYear();
    }).filter((year) => year !== null)
  )].sort((a, b) => b - a);
  const yearCounts = searchData.reduce((acc, post) => {
    const date = new Date(post.date);
    const year = isNaN(date.getTime()) ? null : date.getFullYear();
    if (year) {
      acc[year] = (acc[year] || 0) + 1;
    }
    return acc;
  }, {});
  return renderTemplate`${renderComponent($$result, "SearchPage", $$SearchPage, { "pageType": "search", "pageTitle": pageTitle, "pageDescription": pageDescription, "bodyClass": "search-page", "searchConfig": searchConfig, "superCategories": superCategories, "allCategories": allCategories, "allTags": allTags, "allAuthors": allAuthors, "allYears": allYears, "categoryCounts": categoryCounts, "tagCounts": tagCounts, "authorCounts": authorCounts, "yearCounts": yearCounts, "totalPosts": allPosts.length, "searchData": searchData, "sortedPosts": sortedPosts, "filtersInitiallyCollapsed": false })}`;
}, "/home/krafi/web/krafi-site/src/pages/search.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/search.astro";
const $$url = "/search";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$Search,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
