var _a2;
globalThis.process ?? (globalThis.process = {});
(_a2 = globalThis.process).env ?? (_a2.env = {});
import { a as createComponent, b as renderTemplate, r as renderComponent, m as maybeRenderHead, d as addAttribute } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../chunks/MainLayout_DeCIDJv1.mjs";
import { g as getAllBlogPosts } from "../chunks/blogData_BsmUAwso.mjs";
import { renderers } from "../renderers.mjs";
const PAGE_CONFIG = {
  // Page metadata
  title: "Categories & Tags - krafi.info",
  description: "Explore our comprehensive content taxonomy organized by technology stacks, categories, and tags",
  // UI Configuration
  ui: {
    superCategory: { title: "Technology Stacks", icon: "🌐" },
    category: { title: "Categories" },
    tag: { title: "Popular Tags" }
  },
  // Display limits for "more" button functionality
  initialDisplayLimits: {
    technologyStacks: 6,
    // Show 6 technology stacks initially
    categories: 8
    // Show 8 categories initially
  },
  // Grid layout breakpoints
  gridBreakpoints: {
    technologyStacks: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    categories: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
  }
};
const FALLBACK_SUPER_CATEGORIES = [
  {
    id: "ai-ml",
    name: "AI & Machine Learning",
    icon: "🤖",
    color: "#3B82F6",
    description: "AI and ML tutorials",
    tags: ["AI", "Machine Learning", "Python"],
    subcategories: ["Neural Networks", "LLM Training", "AI Integration"]
  },
  {
    id: "automation",
    name: "Automation",
    icon: "⚙️",
    color: "#10B981",
    description: "Automation scripts and tools",
    tags: ["Bash", "Python", "CLI"],
    subcategories: ["Desktop Automation", "System Scripts", "Productivity Tools"]
  },
  {
    id: "blockchain",
    name: "Blockchain",
    icon: "⛓️",
    color: "#8B5CF6",
    description: "Blockchain development",
    tags: ["Blockchain", "Ethereum", "Smart Contracts"],
    subcategories: ["Smart Contracts", "DeFi", "Web3 Applications"]
  },
  {
    id: "data-apis",
    name: "Data & APIs",
    icon: "📊",
    color: "#F59E0B",
    description: "Database and API design",
    tags: ["Database", "API", "REST"],
    subcategories: ["Database Design", "API Development", "Data Management"]
  },
  {
    id: "devops",
    name: "DevOps",
    icon: "🚀",
    color: "#EF4444",
    description: "DevOps and deployment",
    tags: ["Docker", "Kubernetes", "AWS"],
    subcategories: ["Containerization", "Cloud Services", "CI/CD Pipelines"]
  },
  {
    id: "gaming",
    name: "Gaming",
    icon: "🎮",
    color: "#06B6D4",
    description: "Game development",
    tags: ["Game Development", "Python", "Pygame"],
    subcategories: ["Desktop Games", "Web Games", "Interactive Apps"]
  },
  {
    id: "system-admin",
    name: "System Administration",
    icon: "🛠️",
    color: "#6B7280",
    description: "System administration",
    tags: ["Git", "Linux", "System Administration"],
    subcategories: ["Version Control", "System Administration", "Programming Patterns"]
  },
  {
    id: "web",
    name: "Web Development",
    icon: "🌐",
    color: "#F97316",
    description: "Web development tutorials",
    tags: ["JavaScript", "React", "TypeScript"],
    subcategories: ["Frontend", "Backend", "Full-Stack"]
  }
];
const CATEGORY_SLUG_MAP = /* @__PURE__ */ new Map([
  ["AI & Machine Learning", "ai-machine-learning"],
  ["AI/ML", "aiml"],
  ["Machine Learning", "machine-learning"],
  ["Web Development", "web-development"],
  ["api", "api"],
  ["database", "database"],
  ["programming", "programming"],
  ["software", "software"],
  ["tips", "tips"],
  ["tutorials", "tutorials"],
  ["technology", "technology"],
  ["linux", "linux"],
  ["blockchain", "blockchain"],
  ["python", "python"],
  ["backend", "backend"],
  ["architecture", "architecture"],
  ["cloud", "cloud"],
  ["devops", "devops"],
  ["frontend", "frontend"],
  ["javascript", "javascript"],
  ["web", "web"],
  ["open-source", "open-source"],
  ["tools", "tools"],
  ["gaming", "gaming"]
]);
function generateCategorySlug(name) {
  if (CATEGORY_SLUG_MAP.has(name)) {
    return CATEGORY_SLUG_MAP.get(name);
  }
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[&]/g, "").replace(/[\/]/g, "-").replace(/[^a-z0-9\-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}
async function processBlogPosts(allPosts) {
  const { getSuperCategoriesFromPosts, getSuperCategoryForPost } = await import("../chunks/contentOrganization_C39Pssbv.mjs");
  let superCategories = getSuperCategoriesFromPosts(allPosts);
  if (superCategories.length === 0) {
    console.warn("⚠️ No super categories found from posts, using fallback");
    superCategories = FALLBACK_SUPER_CATEGORIES;
  }
  const superCategoryCounts = superCategories.map((category) => {
    const postCount = allPosts.filter(
      (post) => getSuperCategoryForPost(post.url) === category.id
    ).length;
    const subcategories = Array.isArray(category.subcategories) ? category.subcategories : [];
    const tags2 = Array.isArray(category.tags) ? category.tags : [];
    return {
      ...category,
      subcategories,
      tags: tags2,
      count: postCount,
      isEmpty: postCount === 0
    };
  });
  const categoryCounts = /* @__PURE__ */ new Map();
  const tagCounts = /* @__PURE__ */ new Map();
  const categoryTagsMap = /* @__PURE__ */ new Map();
  allPosts.forEach((post) => {
    if (post.frontmatter.category) {
      const category = post.frontmatter.category;
      categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
    }
    if (post.frontmatter.tags) {
      post.frontmatter.tags.forEach((tag) => {
        tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
      });
    }
    if (post.frontmatter.category && post.frontmatter.tags) {
      const categoryName = post.frontmatter.category;
      const categorySlug = generateCategorySlug(categoryName);
      if (!categoryTagsMap.has(categorySlug)) {
        categoryTagsMap.set(categorySlug, []);
      }
      const existingTags = categoryTagsMap.get(categorySlug);
      post.frontmatter.tags.forEach((tag) => {
        if (!existingTags.includes(tag)) {
          existingTags.push(tag);
        }
      });
    }
  });
  const categories = Array.from(categoryCounts.entries()).map(([name, count]) => {
    const slug = generateCategorySlug(name);
    const categoryTags = categoryTagsMap.get(slug) || [];
    return {
      id: slug,
      name,
      count,
      url: `/category/${slug}/`,
      tags: categoryTags
    };
  }).sort((a, b) => b.count - a.count);
  const tags = Array.from(tagCounts.entries()).map(([name, count]) => ({
    id: name.toLowerCase().replace(/\s+/g, "-"),
    name,
    count,
    url: `/tag/${name.toLowerCase().replace(/\s+/g, "-")}/`
  })).sort((a, b) => b.count - a.count);
  const stats = {
    totalSuperCategories: superCategoryCounts.length,
    totalCategories: categories.length,
    totalTags: tags.length,
    totalPosts: allPosts.length
  };
  return {
    superCategoryCounts,
    categories,
    tags,
    stats
  };
}
var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a, _b;
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const processedData = await processBlogPosts(getAllBlogPosts());
  const { superCategoryCounts, categories, tags, stats } = processedData;
  return renderTemplate(_b || (_b = __template(["", "\n\n<!-- Client-side Search and Animation Script -->\n<script type=\"module\">\n  // Search functionality\n  const searchInput = document.getElementById('searchInput');\n  const clearButton = document.getElementById('clearSearch');\n  const searchResults = document.getElementById('searchResults');\n  const searchResultsText = document.getElementById('searchResultsText');\n\n  // Add keyboard shortcut to focus search (press '/')\n  document.addEventListener('keydown', (e) => {\n    if (e.key === '/' && !e.target.matches('input, textarea')) {\n      e.preventDefault();\n      searchInput?.focus();\n    }\n  });\n\n  // Search functionality implementation\n  if (searchInput && clearButton && searchResults && searchResultsText) {\n    let searchTimeout;\n\n    searchInput.addEventListener('input', (e) => {\n      clearTimeout(searchTimeout);\n      const query = e.target.value.trim();\n\n      if (query.length === 0) {\n        clearSearchResults();\n        return;\n      }\n\n      searchTimeout = setTimeout(() => {\n        performSearch(query);\n      }, 300);\n    });\n\n    clearButton.addEventListener('click', () => {\n      searchInput.value = '';\n      clearSearchResults();\n      searchInput.focus();\n    });\n\n    function performSearch(query) {\n      // This is a simplified search - in a real implementation, you'd want to index the content\n      const cards = document.querySelectorAll('.tech-stack-card, .category-card, .cat-tag-cloud-item');\n      let visibleCount = 0;\n\n      cards.forEach(card => {\n        const text = card.textContent?.toLowerCase() || '';\n        const matches = text.includes(query.toLowerCase());\n\n        if (matches) {\n          card.style.display = 'block';\n          visibleCount++;\n        } else {\n          card.style.display = 'none';\n        }\n      });\n\n      // Update search results display\n      searchResults.style.display = 'block';\n      searchResultsText.textContent = `Found ${visibleCount} result${visibleCount !== 1 ? 's' : ''} for \"${query}\"`;\n      clearButton.style.display = query ? 'block' : 'none';\n    }\n\n    function clearSearchResults() {\n      const cards = document.querySelectorAll('.tech-stack-card, .category-card, .cat-tag-cloud-item');\n      cards.forEach(card => {\n        card.style.display = '';\n      });\n      searchResults.style.display = 'none';\n      clearButton.style.display = 'none';\n    }\n  }\n\n  // Enhanced functionality for expandable subcategories and tags within cards\n  function initializeCardExpandables() {\n    // Handle subcategory expansion in tech stack cards\n    document.addEventListener('click', (e) => {\n      const target = e.target;\n\n      // Handle subcategory expansion\n      if (target.classList.contains('cat-expand-subcategories-btn')) {\n        e.preventDefault();\n        const button = target;\n        const superCategoryId = button.getAttribute('data-super-category-id');\n        const totalCount = parseInt(button.getAttribute('data-total-count') || '0');\n        const visibleCount = parseInt(button.getAttribute('data-visible-count') || '0');\n        const isExpanded = button.getAttribute('aria-expanded') === 'true';\n\n        const container = button.closest('[data-super-category-id]');\n        if (!container) return;\n\n        const allSubcategories = container.querySelectorAll('.cat-subcategory-item');\n\n        if (!isExpanded) {\n          // Expand: show hidden subcategories\n          const hiddenCount = totalCount - visibleCount;\n\n          // Update button state\n          button.setAttribute('aria-expanded', 'true');\n          button.textContent = 'Show Less';\n          button.setAttribute('aria-label', `Show fewer subcategories for this technology stack`);\n\n          // Add hidden subcategories with animation\n          for (let i = visibleCount; i < totalCount; i++) {\n            const subcategoryData = allSubcategories[i];\n            if (subcategoryData && !subcategoryData.classList.contains('cat-subcategory-expanded')) {\n              const newElement = subcategoryData.cloneNode(true);\n              newElement.classList.add('cat-subcategory-expanded');\n              newElement.style.opacity = '0';\n              newElement.style.transform = 'translateY(-10px)';\n              newElement.style.transition = 'all 0.3s ease';\n\n              container.insertBefore(newElement, button);\n\n              // Animate in\n              setTimeout(() => {\n                newElement.style.opacity = '1';\n                newElement.style.transform = 'translateY(0)';\n              }, 50);\n            }\n          }\n        } else {\n          // Collapse: hide extra subcategories\n          const expandedItems = container.querySelectorAll('.cat-subcategory-expanded');\n\n          // Update button state\n          button.setAttribute('aria-expanded', 'false');\n          button.textContent = `+${totalCount - visibleCount} more`;\n          button.setAttribute('aria-label', `Show all ${totalCount} subcategories for this technology stack`);\n\n          // Animate out and remove\n          expandedItems.forEach((item, index) => {\n            const element = item;\n            element.style.opacity = '0';\n            element.style.transform = 'translateY(-10px)';\n\n            setTimeout(() => {\n              element.remove();\n            }, 300);\n          });\n        }\n      }\n\n      // Handle tag expansion in category cards\n      if (target.classList.contains('cat-expand-tags-btn')) {\n        e.preventDefault();\n        const button = target;\n        const categoryId = button.getAttribute('data-category-id');\n        const totalCount = parseInt(button.getAttribute('data-total-count') || '0');\n        const visibleCount = parseInt(button.getAttribute('data-visible-count') || '0');\n        const isExpanded = button.getAttribute('aria-expanded') === 'true';\n\n        const container = button.closest('[data-category-id]');\n        if (!container) return;\n\n        const allTags = container.querySelectorAll('.cat-tag-item');\n\n        if (!isExpanded) {\n          // Expand: show hidden tags\n          const hiddenCount = totalCount - visibleCount;\n\n          // Update button state\n          button.setAttribute('aria-expanded', 'true');\n          button.textContent = 'Show Less';\n          button.setAttribute('aria-label', `Show fewer tags for this category`);\n\n          // Add hidden tags with animation\n          for (let i = visibleCount; i < totalCount; i++) {\n            const tagData = allTags[i];\n            if (tagData && !tagData.classList.contains('cat-tag-expanded')) {\n              const newElement = tagData.cloneNode(true);\n              newElement.classList.add('cat-tag-expanded');\n              newElement.style.opacity = '0';\n              newElement.style.transform = 'translateY(-10px)';\n              newElement.style.transition = 'all 0.3s ease';\n\n              container.insertBefore(newElement, button);\n\n              // Animate in\n              setTimeout(() => {\n                newElement.style.opacity = '1';\n                newElement.style.transform = 'translateY(0)';\n              }, 50);\n            }\n          }\n        } else {\n          // Collapse: hide extra tags\n          const expandedItems = container.querySelectorAll('.cat-tag-expanded');\n\n          // Update button state\n          button.setAttribute('aria-expanded', 'false');\n          button.textContent = `+${totalCount - visibleCount} more`;\n          button.setAttribute('aria-label', `Show all ${totalCount} tags for this category`);\n\n          // Animate out and remove\n          expandedItems.forEach((item, index) => {\n            const element = item;\n            element.style.opacity = '0';\n            element.style.transform = 'translateY(-10px)';\n\n            setTimeout(() => {\n              element.remove();\n            }, 300);\n          });\n        }\n      }\n    });\n  }\n\n  // Initialize expandable functionality\n  if (document.readyState === 'loading') {\n    document.addEventListener('DOMContentLoaded', initializeCardExpandables);\n  } else {\n    initializeCardExpandables();\n  }\n<\/script>"], ["", "\n\n<!-- Client-side Search and Animation Script -->\n<script type=\"module\">\n  // Search functionality\n  const searchInput = document.getElementById('searchInput');\n  const clearButton = document.getElementById('clearSearch');\n  const searchResults = document.getElementById('searchResults');\n  const searchResultsText = document.getElementById('searchResultsText');\n\n  // Add keyboard shortcut to focus search (press '/')\n  document.addEventListener('keydown', (e) => {\n    if (e.key === '/' && !e.target.matches('input, textarea')) {\n      e.preventDefault();\n      searchInput?.focus();\n    }\n  });\n\n  // Search functionality implementation\n  if (searchInput && clearButton && searchResults && searchResultsText) {\n    let searchTimeout;\n\n    searchInput.addEventListener('input', (e) => {\n      clearTimeout(searchTimeout);\n      const query = e.target.value.trim();\n\n      if (query.length === 0) {\n        clearSearchResults();\n        return;\n      }\n\n      searchTimeout = setTimeout(() => {\n        performSearch(query);\n      }, 300);\n    });\n\n    clearButton.addEventListener('click', () => {\n      searchInput.value = '';\n      clearSearchResults();\n      searchInput.focus();\n    });\n\n    function performSearch(query) {\n      // This is a simplified search - in a real implementation, you'd want to index the content\n      const cards = document.querySelectorAll('.tech-stack-card, .category-card, .cat-tag-cloud-item');\n      let visibleCount = 0;\n\n      cards.forEach(card => {\n        const text = card.textContent?.toLowerCase() || '';\n        const matches = text.includes(query.toLowerCase());\n\n        if (matches) {\n          card.style.display = 'block';\n          visibleCount++;\n        } else {\n          card.style.display = 'none';\n        }\n      });\n\n      // Update search results display\n      searchResults.style.display = 'block';\n      searchResultsText.textContent = \\`Found \\${visibleCount} result\\${visibleCount !== 1 ? 's' : ''} for \"\\${query}\"\\`;\n      clearButton.style.display = query ? 'block' : 'none';\n    }\n\n    function clearSearchResults() {\n      const cards = document.querySelectorAll('.tech-stack-card, .category-card, .cat-tag-cloud-item');\n      cards.forEach(card => {\n        card.style.display = '';\n      });\n      searchResults.style.display = 'none';\n      clearButton.style.display = 'none';\n    }\n  }\n\n  // Enhanced functionality for expandable subcategories and tags within cards\n  function initializeCardExpandables() {\n    // Handle subcategory expansion in tech stack cards\n    document.addEventListener('click', (e) => {\n      const target = e.target;\n\n      // Handle subcategory expansion\n      if (target.classList.contains('cat-expand-subcategories-btn')) {\n        e.preventDefault();\n        const button = target;\n        const superCategoryId = button.getAttribute('data-super-category-id');\n        const totalCount = parseInt(button.getAttribute('data-total-count') || '0');\n        const visibleCount = parseInt(button.getAttribute('data-visible-count') || '0');\n        const isExpanded = button.getAttribute('aria-expanded') === 'true';\n\n        const container = button.closest('[data-super-category-id]');\n        if (!container) return;\n\n        const allSubcategories = container.querySelectorAll('.cat-subcategory-item');\n\n        if (!isExpanded) {\n          // Expand: show hidden subcategories\n          const hiddenCount = totalCount - visibleCount;\n\n          // Update button state\n          button.setAttribute('aria-expanded', 'true');\n          button.textContent = 'Show Less';\n          button.setAttribute('aria-label', \\`Show fewer subcategories for this technology stack\\`);\n\n          // Add hidden subcategories with animation\n          for (let i = visibleCount; i < totalCount; i++) {\n            const subcategoryData = allSubcategories[i];\n            if (subcategoryData && !subcategoryData.classList.contains('cat-subcategory-expanded')) {\n              const newElement = subcategoryData.cloneNode(true);\n              newElement.classList.add('cat-subcategory-expanded');\n              newElement.style.opacity = '0';\n              newElement.style.transform = 'translateY(-10px)';\n              newElement.style.transition = 'all 0.3s ease';\n\n              container.insertBefore(newElement, button);\n\n              // Animate in\n              setTimeout(() => {\n                newElement.style.opacity = '1';\n                newElement.style.transform = 'translateY(0)';\n              }, 50);\n            }\n          }\n        } else {\n          // Collapse: hide extra subcategories\n          const expandedItems = container.querySelectorAll('.cat-subcategory-expanded');\n\n          // Update button state\n          button.setAttribute('aria-expanded', 'false');\n          button.textContent = \\`+\\${totalCount - visibleCount} more\\`;\n          button.setAttribute('aria-label', \\`Show all \\${totalCount} subcategories for this technology stack\\`);\n\n          // Animate out and remove\n          expandedItems.forEach((item, index) => {\n            const element = item;\n            element.style.opacity = '0';\n            element.style.transform = 'translateY(-10px)';\n\n            setTimeout(() => {\n              element.remove();\n            }, 300);\n          });\n        }\n      }\n\n      // Handle tag expansion in category cards\n      if (target.classList.contains('cat-expand-tags-btn')) {\n        e.preventDefault();\n        const button = target;\n        const categoryId = button.getAttribute('data-category-id');\n        const totalCount = parseInt(button.getAttribute('data-total-count') || '0');\n        const visibleCount = parseInt(button.getAttribute('data-visible-count') || '0');\n        const isExpanded = button.getAttribute('aria-expanded') === 'true';\n\n        const container = button.closest('[data-category-id]');\n        if (!container) return;\n\n        const allTags = container.querySelectorAll('.cat-tag-item');\n\n        if (!isExpanded) {\n          // Expand: show hidden tags\n          const hiddenCount = totalCount - visibleCount;\n\n          // Update button state\n          button.setAttribute('aria-expanded', 'true');\n          button.textContent = 'Show Less';\n          button.setAttribute('aria-label', \\`Show fewer tags for this category\\`);\n\n          // Add hidden tags with animation\n          for (let i = visibleCount; i < totalCount; i++) {\n            const tagData = allTags[i];\n            if (tagData && !tagData.classList.contains('cat-tag-expanded')) {\n              const newElement = tagData.cloneNode(true);\n              newElement.classList.add('cat-tag-expanded');\n              newElement.style.opacity = '0';\n              newElement.style.transform = 'translateY(-10px)';\n              newElement.style.transition = 'all 0.3s ease';\n\n              container.insertBefore(newElement, button);\n\n              // Animate in\n              setTimeout(() => {\n                newElement.style.opacity = '1';\n                newElement.style.transform = 'translateY(0)';\n              }, 50);\n            }\n          }\n        } else {\n          // Collapse: hide extra tags\n          const expandedItems = container.querySelectorAll('.cat-tag-expanded');\n\n          // Update button state\n          button.setAttribute('aria-expanded', 'false');\n          button.textContent = \\`+\\${totalCount - visibleCount} more\\`;\n          button.setAttribute('aria-label', \\`Show all \\${totalCount} tags for this category\\`);\n\n          // Animate out and remove\n          expandedItems.forEach((item, index) => {\n            const element = item;\n            element.style.opacity = '0';\n            element.style.transform = 'translateY(-10px)';\n\n            setTimeout(() => {\n              element.remove();\n            }, 300);\n          });\n        }\n      }\n    });\n  }\n\n  // Initialize expandable functionality\n  if (document.readyState === 'loading') {\n    document.addEventListener('DOMContentLoaded', initializeCardExpandables);\n  } else {\n    initializeCardExpandables();\n  }\n<\/script>"])), renderComponent($$result, "MainLayout", $$MainLayout, { "title": PAGE_CONFIG.title }, { "default": async ($$result2) => renderTemplate(_a || (_a = __template(["\n  \n  ", '<section class="min-h-screen bg-gradient-to-br from-surface via-surface to-background" aria-label="Categories and Tags">\n\n    <!-- Header Section -->\n    <div class="container margin-inline-auto py-20">\n      <div class="text-center margin-block-20">\n        <!-- Icon and Title -->\n        <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 radius-[2rem] margin-block-8 backdrop-blur-xl border border-primary/20 shadow-2xl">\n          <svg class="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">\n            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>\n          </svg>\n        </div>\n\n        <h1 class="text-5xl md:text-7xl font-bold bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent margin-block-8 tracking-tight">\n          Categories & Tags\n        </h1>\n\n        <p class="text-2xl text-muted-foreground max-width-3xl margin-inline-auto leading-relaxed font-light margin-block-8">\n          ', '\n        </p>\n\n        <!-- Statistics Display -->\n        <div class="flex justify-center gap-8 margin-block-12 text-sm text-tertiary">\n          <div class="flex items-center gap-2">\n            <span class="w-2 h-2 bg-primary radius-full"></span>\n            <span>', ' Technology Stacks</span>\n          </div>\n          <div class="flex items-center gap-2">\n            <span class="w-2 h-2 bg-secondary radius-full"></span>\n            <span>', ' Categories</span>\n          </div>\n          <div class="flex items-center gap-2">\n            <span class="w-2 h-2 bg-success radius-full"></span>\n            <span>', ' Tags</span>\n          </div>\n          <div class="flex items-center gap-2">\n            <span class="w-2 h-2 bg-accent radius-full"></span>\n            <span>', ` Articles</span>
          </div>
        </div>

        <!-- Enhanced Search Input -->
        <div class="max-width-xl margin-inline-auto">
          <div class="relative group">
            <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <svg class="h-6 w-6 text-muted-foreground/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
            <input type="text" id="searchInput" placeholder="Search categories, tags, and technology stacks..." class="width-full pl-14 pr-14 py-4 bg-white/10 backdrop-blur-xl border border-white/20 radius-[1.5rem] text-foreground placeholder-muted-foreground/70 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 focus:bg-white/15 transition-all duration-300 shadow-xl" autocomplete="off" aria-describedby="search-help" role="searchbox">
            <button id="clearSearch" class="absolute inset-y-0 right-0 pr-5 flex items-center text-muted-foreground/50 hover:text-foreground transition-colors duration-200 opacity-0 group-focus-within:opacity-100" style="display: none;" aria-label="Clear search">
              <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            <!-- Glow effect -->
            <div class="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 radius-[1.5rem] opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 blur-xl -z-10"></div>
          </div>
          <p id="search-help" class="sr-only">Search through all categories, tags, and technology stacks. Press slash to focus the search input.</p>
        </div>

        <div class="w-32 h-1.5 bg-gradient-to-r from-primary via-secondary to-accent margin-inline-auto radius-full margin-block-10 shadow-lg"></div>
      </div>
    </div>

    <!-- Client-side JavaScript for "More" Button Functionality -->
    <script type="module">
      // Enhanced implementation with proper card selection
      function initializeMoreButtons() {
        // Technology Stacks
        const techStacksButton = document.getElementById('toggleTechStacks');
        const techStacksGrid = document.getElementById('techStacksGrid');

        if (techStacksButton && techStacksGrid) {
          const allTechStackCards = techStacksGrid.querySelectorAll('.tech-stack-card');
          const techStackLimit = 6;

          // Find initially hidden cards (those with tech-stack-hidden class or beyond limit)
          const hiddenCards = Array.from(allTechStackCards).filter((card, index) => {
            return card.classList.contains('tech-stack-hidden') || index >= techStackLimit;
          });

          console.log('Total tech stack cards:', allTechStackCards.length);
          console.log('Hidden tech stack cards:', hiddenCards.length);

          // Toggle functionality
          techStacksButton.addEventListener('click', () => {
            const isExpanded = techStacksButton.getAttribute('aria-expanded') === 'true';
            console.log('Tech Stacks button clicked, current state:', isExpanded);

            if (!isExpanded) {
              // Show hidden tech stacks
              hiddenCards.forEach((card, index) => {
                console.log('Showing tech stack card:', card);
                card.style.transition = 'all 0.3s ease';
                card.style.visibility = 'visible';
                card.style.height = '';
                card.style.margin = '';
                card.style.padding = '';
                card.style.overflow = '';
                card.style.opacity = '0';
                card.classList.remove('tech-stack-hidden');

                setTimeout(() => {
                  card.style.opacity = '1';
                }, index * 100);
              });
              techStacksButton.setAttribute('aria-expanded', 'true');
              techStacksButton.innerHTML = \`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                </svg>
                Show Less
              \`;
            } else {
              // Hide excess tech stacks
              hiddenCards.forEach((card, index) => {
                console.log('Hiding tech stack card:', card);
                card.style.transition = 'all 0.3s ease';
                card.style.opacity = '0';
                setTimeout(() => {
                  card.style.visibility = 'hidden';
                  card.style.height = '0';
                  card.style.margin = '0';
                  card.style.padding = '0';
                  card.style.overflow = 'hidden';
                  card.classList.add('tech-stack-hidden');
                }, 300);
              });
              techStacksButton.setAttribute('aria-expanded', 'false');
              techStacksButton.innerHTML = \`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
                Show More
              \`;
            }
          });
        }

        // Categories
        const categoriesButton = document.getElementById('toggleCategories');
        const categoriesGrid = document.getElementById('categoriesGrid');

        if (categoriesButton && categoriesGrid) {
          const allCategoryCards = categoriesGrid.querySelectorAll('.category-card');
          const categoryLimit = 8;

          // Find initially hidden cards (those with category-hidden class or beyond limit)
          const hiddenCards = Array.from(allCategoryCards).filter((card, index) => {
            return card.classList.contains('category-hidden') || index >= categoryLimit;
          });

          console.log('Total category cards:', allCategoryCards.length);
          console.log('Hidden category cards:', hiddenCards.length);

          // Toggle functionality
          categoriesButton.addEventListener('click', () => {
            const isExpanded = categoriesButton.getAttribute('aria-expanded') === 'true';
            console.log('Categories button clicked, current state:', isExpanded);

            if (!isExpanded) {
              // Show hidden categories
              hiddenCards.forEach((card, index) => {
                console.log('Showing category card:', card);
                card.style.transition = 'all 0.3s ease';
                card.style.visibility = 'visible';
                card.style.height = '';
                card.style.margin = '';
                card.style.padding = '';
                card.style.overflow = '';
                card.style.opacity = '0';
                card.classList.remove('category-hidden');

                setTimeout(() => {
                  card.style.opacity = '1';
                }, index * 100);
              });
              categoriesButton.setAttribute('aria-expanded', 'true');
              categoriesButton.innerHTML = \`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                </svg>
                Show Less
              \`;
            } else {
              // Hide excess categories
              hiddenCards.forEach((card, index) => {
                console.log('Hiding category card:', card);
                card.style.transition = 'all 0.3s ease';
                card.style.opacity = '0';
                setTimeout(() => {
                  card.style.visibility = 'hidden';
                  card.style.height = '0';
                  card.style.margin = '0';
                  card.style.padding = '0';
                  card.style.overflow = 'hidden';
                  card.classList.add('category-hidden');
                }, 300);
              });
              categoriesButton.setAttribute('aria-expanded', 'false');
              categoriesButton.innerHTML = \`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
                Show More
              \`;
            }
          });
        }
      }

      // Initialize when DOM is ready
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeMoreButtons);
      } else {
        initializeMoreButtons();
      }
    <\/script>

    <!-- Content Sections -->
    <div class="container margin-inline-auto pb-16">

      <!-- Search Results Info -->
      <div id="searchResults" class="margin-block-8 text-center" style="display: none;">
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary radius-full border border-primary/20">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <span id="searchResultsText" class="text-sm font-medium"></span>
        </div>
      </div>

      <!-- Technology Stacks Section -->
      `, '\n\n      <!-- Categories Section -->\n      <section class="margin-block-24" aria-labelledby="categories-heading">\n        <div class="flex items-center justify-between margin-block-16">\n          <div class="flex items-center gap-6">\n            <div class="w-16 h-16 bg-gradient-to-br from-secondary/30 via-accent/20 to-primary/30 rounded-[1.5rem] flex items-center justify-center backdrop-blur-xl border border-secondary/30 shadow-xl">\n              <svg class="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">\n                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>\n              </svg>\n            </div>\n            <div>\n              <h2 id="categories-heading" class="text-4xl font-bold text-foreground tracking-tight">', '</h2>\n              <p class="text-muted-foreground mt-2 text-lg font-medium">', ' categories • Medium format display</p>\n            </div>\n          </div>\n        </div>\n\n        <!-- Categories Grid -->\n        <div id="categoriesGrid"', ">\n          ", "\n        </div>\n\n        <!-- Show More Button for Categories -->\n        ", '\n      </section>\n\n      <!-- Tags Section -->\n      <section aria-labelledby="tags-heading">\n        <div class="flex items-center justify-between margin-block-16">\n          <div class="flex items-center gap-6">\n            <div class="w-16 h-16 bg-gradient-to-br from-success/30 via-warning/20 to-primary/30 rounded-[1.5rem] flex items-center justify-center backdrop-blur-xl border border-success/30 shadow-xl">\n              <svg class="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">\n                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>\n              </svg>\n            </div>\n            <div>\n              <h2 id="tags-heading" class="text-4xl font-bold text-primary tracking-tight">', '</h2>\n              <p class="text-tertiary mt-2 text-lg font-medium">', ' popular tags • Interactive display</p>\n            </div>\n          </div>\n        </div>\n\n        <!-- Tags Cloud -->\n        <div class="tags-cloud-container flex flex-wrap gap-3 justify-center">\n          ', "\n        </div>\n      </section>\n    </div>\n  </section>\n"], ["\n  \n  ", '<section class="min-h-screen bg-gradient-to-br from-surface via-surface to-background" aria-label="Categories and Tags">\n\n    <!-- Header Section -->\n    <div class="container margin-inline-auto py-20">\n      <div class="text-center margin-block-20">\n        <!-- Icon and Title -->\n        <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 radius-[2rem] margin-block-8 backdrop-blur-xl border border-primary/20 shadow-2xl">\n          <svg class="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">\n            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>\n          </svg>\n        </div>\n\n        <h1 class="text-5xl md:text-7xl font-bold bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent margin-block-8 tracking-tight">\n          Categories & Tags\n        </h1>\n\n        <p class="text-2xl text-muted-foreground max-width-3xl margin-inline-auto leading-relaxed font-light margin-block-8">\n          ', '\n        </p>\n\n        <!-- Statistics Display -->\n        <div class="flex justify-center gap-8 margin-block-12 text-sm text-tertiary">\n          <div class="flex items-center gap-2">\n            <span class="w-2 h-2 bg-primary radius-full"></span>\n            <span>', ' Technology Stacks</span>\n          </div>\n          <div class="flex items-center gap-2">\n            <span class="w-2 h-2 bg-secondary radius-full"></span>\n            <span>', ' Categories</span>\n          </div>\n          <div class="flex items-center gap-2">\n            <span class="w-2 h-2 bg-success radius-full"></span>\n            <span>', ' Tags</span>\n          </div>\n          <div class="flex items-center gap-2">\n            <span class="w-2 h-2 bg-accent radius-full"></span>\n            <span>', ` Articles</span>
          </div>
        </div>

        <!-- Enhanced Search Input -->
        <div class="max-width-xl margin-inline-auto">
          <div class="relative group">
            <div class="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <svg class="h-6 w-6 text-muted-foreground/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
            <input type="text" id="searchInput" placeholder="Search categories, tags, and technology stacks..." class="width-full pl-14 pr-14 py-4 bg-white/10 backdrop-blur-xl border border-white/20 radius-[1.5rem] text-foreground placeholder-muted-foreground/70 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 focus:bg-white/15 transition-all duration-300 shadow-xl" autocomplete="off" aria-describedby="search-help" role="searchbox">
            <button id="clearSearch" class="absolute inset-y-0 right-0 pr-5 flex items-center text-muted-foreground/50 hover:text-foreground transition-colors duration-200 opacity-0 group-focus-within:opacity-100" style="display: none;" aria-label="Clear search">
              <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            <!-- Glow effect -->
            <div class="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 radius-[1.5rem] opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 blur-xl -z-10"></div>
          </div>
          <p id="search-help" class="sr-only">Search through all categories, tags, and technology stacks. Press slash to focus the search input.</p>
        </div>

        <div class="w-32 h-1.5 bg-gradient-to-r from-primary via-secondary to-accent margin-inline-auto radius-full margin-block-10 shadow-lg"></div>
      </div>
    </div>

    <!-- Client-side JavaScript for "More" Button Functionality -->
    <script type="module">
      // Enhanced implementation with proper card selection
      function initializeMoreButtons() {
        // Technology Stacks
        const techStacksButton = document.getElementById('toggleTechStacks');
        const techStacksGrid = document.getElementById('techStacksGrid');

        if (techStacksButton && techStacksGrid) {
          const allTechStackCards = techStacksGrid.querySelectorAll('.tech-stack-card');
          const techStackLimit = 6;

          // Find initially hidden cards (those with tech-stack-hidden class or beyond limit)
          const hiddenCards = Array.from(allTechStackCards).filter((card, index) => {
            return card.classList.contains('tech-stack-hidden') || index >= techStackLimit;
          });

          console.log('Total tech stack cards:', allTechStackCards.length);
          console.log('Hidden tech stack cards:', hiddenCards.length);

          // Toggle functionality
          techStacksButton.addEventListener('click', () => {
            const isExpanded = techStacksButton.getAttribute('aria-expanded') === 'true';
            console.log('Tech Stacks button clicked, current state:', isExpanded);

            if (!isExpanded) {
              // Show hidden tech stacks
              hiddenCards.forEach((card, index) => {
                console.log('Showing tech stack card:', card);
                card.style.transition = 'all 0.3s ease';
                card.style.visibility = 'visible';
                card.style.height = '';
                card.style.margin = '';
                card.style.padding = '';
                card.style.overflow = '';
                card.style.opacity = '0';
                card.classList.remove('tech-stack-hidden');

                setTimeout(() => {
                  card.style.opacity = '1';
                }, index * 100);
              });
              techStacksButton.setAttribute('aria-expanded', 'true');
              techStacksButton.innerHTML = \\\`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                </svg>
                Show Less
              \\\`;
            } else {
              // Hide excess tech stacks
              hiddenCards.forEach((card, index) => {
                console.log('Hiding tech stack card:', card);
                card.style.transition = 'all 0.3s ease';
                card.style.opacity = '0';
                setTimeout(() => {
                  card.style.visibility = 'hidden';
                  card.style.height = '0';
                  card.style.margin = '0';
                  card.style.padding = '0';
                  card.style.overflow = 'hidden';
                  card.classList.add('tech-stack-hidden');
                }, 300);
              });
              techStacksButton.setAttribute('aria-expanded', 'false');
              techStacksButton.innerHTML = \\\`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
                Show More
              \\\`;
            }
          });
        }

        // Categories
        const categoriesButton = document.getElementById('toggleCategories');
        const categoriesGrid = document.getElementById('categoriesGrid');

        if (categoriesButton && categoriesGrid) {
          const allCategoryCards = categoriesGrid.querySelectorAll('.category-card');
          const categoryLimit = 8;

          // Find initially hidden cards (those with category-hidden class or beyond limit)
          const hiddenCards = Array.from(allCategoryCards).filter((card, index) => {
            return card.classList.contains('category-hidden') || index >= categoryLimit;
          });

          console.log('Total category cards:', allCategoryCards.length);
          console.log('Hidden category cards:', hiddenCards.length);

          // Toggle functionality
          categoriesButton.addEventListener('click', () => {
            const isExpanded = categoriesButton.getAttribute('aria-expanded') === 'true';
            console.log('Categories button clicked, current state:', isExpanded);

            if (!isExpanded) {
              // Show hidden categories
              hiddenCards.forEach((card, index) => {
                console.log('Showing category card:', card);
                card.style.transition = 'all 0.3s ease';
                card.style.visibility = 'visible';
                card.style.height = '';
                card.style.margin = '';
                card.style.padding = '';
                card.style.overflow = '';
                card.style.opacity = '0';
                card.classList.remove('category-hidden');

                setTimeout(() => {
                  card.style.opacity = '1';
                }, index * 100);
              });
              categoriesButton.setAttribute('aria-expanded', 'true');
              categoriesButton.innerHTML = \\\`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
                </svg>
                Show Less
              \\\`;
            } else {
              // Hide excess categories
              hiddenCards.forEach((card, index) => {
                console.log('Hiding category card:', card);
                card.style.transition = 'all 0.3s ease';
                card.style.opacity = '0';
                setTimeout(() => {
                  card.style.visibility = 'hidden';
                  card.style.height = '0';
                  card.style.margin = '0';
                  card.style.padding = '0';
                  card.style.overflow = 'hidden';
                  card.classList.add('category-hidden');
                }, 300);
              });
              categoriesButton.setAttribute('aria-expanded', 'false');
              categoriesButton.innerHTML = \\\`
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
                Show More
              \\\`;
            }
          });
        }
      }

      // Initialize when DOM is ready
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeMoreButtons);
      } else {
        initializeMoreButtons();
      }
    <\/script>

    <!-- Content Sections -->
    <div class="container margin-inline-auto pb-16">

      <!-- Search Results Info -->
      <div id="searchResults" class="margin-block-8 text-center" style="display: none;">
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary radius-full border border-primary/20">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <span id="searchResultsText" class="text-sm font-medium"></span>
        </div>
      </div>

      <!-- Technology Stacks Section -->
      `, '\n\n      <!-- Categories Section -->\n      <section class="margin-block-24" aria-labelledby="categories-heading">\n        <div class="flex items-center justify-between margin-block-16">\n          <div class="flex items-center gap-6">\n            <div class="w-16 h-16 bg-gradient-to-br from-secondary/30 via-accent/20 to-primary/30 rounded-[1.5rem] flex items-center justify-center backdrop-blur-xl border border-secondary/30 shadow-xl">\n              <svg class="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">\n                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>\n              </svg>\n            </div>\n            <div>\n              <h2 id="categories-heading" class="text-4xl font-bold text-foreground tracking-tight">', '</h2>\n              <p class="text-muted-foreground mt-2 text-lg font-medium">', ' categories • Medium format display</p>\n            </div>\n          </div>\n        </div>\n\n        <!-- Categories Grid -->\n        <div id="categoriesGrid"', ">\n          ", "\n        </div>\n\n        <!-- Show More Button for Categories -->\n        ", '\n      </section>\n\n      <!-- Tags Section -->\n      <section aria-labelledby="tags-heading">\n        <div class="flex items-center justify-between margin-block-16">\n          <div class="flex items-center gap-6">\n            <div class="w-16 h-16 bg-gradient-to-br from-success/30 via-warning/20 to-primary/30 rounded-[1.5rem] flex items-center justify-center backdrop-blur-xl border border-success/30 shadow-xl">\n              <svg class="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">\n                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>\n              </svg>\n            </div>\n            <div>\n              <h2 id="tags-heading" class="text-4xl font-bold text-primary tracking-tight">', '</h2>\n              <p class="text-tertiary mt-2 text-lg font-medium">', ' popular tags • Interactive display</p>\n            </div>\n          </div>\n        </div>\n\n        <!-- Tags Cloud -->\n        <div class="tags-cloud-container flex flex-wrap gap-3 justify-center">\n          ', "\n        </div>\n      </section>\n    </div>\n  </section>\n"])), maybeRenderHead(), PAGE_CONFIG.description, stats.totalSuperCategories, stats.totalCategories, stats.totalTags, stats.totalPosts, renderTemplate`<section class="margin-block-24" aria-labelledby="super-categories-heading">
          <div class="flex items-center justify-between margin-block-16">
            <div class="flex items-center gap-6">
              <div class="w-16 h-16 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 rounded-[1.5rem] flex items-center justify-center backdrop-blur-xl border border-primary/30 shadow-xl">
                <span class="text-3xl" aria-hidden="true">${PAGE_CONFIG.ui.superCategory.icon}</span>
              </div>
              <div>
                <h2 id="super-categories-heading" class="text-4xl font-bold text-primary tracking-tight">${PAGE_CONFIG.ui.superCategory.title}</h2>
                <p class="text-tertiary mt-2 text-lg font-medium">${superCategoryCounts.length} technology stacks • Large format display</p>
              </div>
            </div>
          </div>

          <!-- Technology Stacks Grid -->
          <div id="techStacksGrid"${addAttribute(PAGE_CONFIG.gridBreakpoints.technologyStacks + " gap-6", "class")}>
            ${superCategoryCounts.map((superCategory, _index) => {
    const bgColor = superCategory.color || "#3B82F6";
    const hex = bgColor.replace("#", "");
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    const uniqueId = `tech-${superCategory.id}-${_index}`;
    const isHidden = _index >= PAGE_CONFIG.initialDisplayLimits.technologyStacks;
    const displayClass = isHidden ? "tech-stack-hidden" : "";
    return renderTemplate`<a${addAttribute(`/super-category/${superCategory.id}/`, "href")}${addAttribute(`tech-stack-card group relative bg-gradient-to-br backdrop-blur-xl border border-border radius-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 overflow-hidden ${displayClass}`, "class")}${addAttribute(`animation-delay: ${_index * 150}ms; background: linear-gradient(135deg, hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.15), hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.25))`, "style")}${addAttribute(`${superCategory.name} technology stack with ${superCategory.count} articles`, "aria-label")} role="button" tabindex="0">
                  <!-- Image Header -->
                  <div class="relative width-full h-48 margin-block-6 radius-xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
                    <img${addAttribute(`/images/super-categories/light/${superCategory.id}.webp`, "src")}${addAttribute(`${superCategory.name} technology stack`, "alt")} class="width-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" onerror="this.src='/images/super-categories/light/default.webp'">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                    <!-- Icon Overlay -->
                    <div class="absolute top-3 left-3 w-12 h-12 radius-xl bg-white/90 dark:bg-gray-900/90 flex items-center justify-center border border-white/30 dark:border-gray-700/50 backdrop-blur-sm">
                      <span class="text-2xl">${superCategory.icon}</span>
                    </div>

                    <!-- Count Badge -->
                    <div class="absolute top-3 right-3 flex items-center gap-1 px-3 py-1.5 bg-primary/90 text-white text-sm font-semibold radius-lg border border-primary/50 backdrop-blur-sm">
                      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                      </svg>
                      <span>${superCategory.count}</span>
                    </div>
                  </div>

                  <!-- Content -->
                  <div class="stack gap-4">
                    <h3 class="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2">
                      ${superCategory.name}
                    </h3>

                    <p class="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      ${superCategory.description}
                    </p>

                    <!-- Subcategories -->
                    ${superCategory.subcategories && superCategory.subcategories.length > 0 ? renderTemplate`<div class="flex flex-wrap gap-2"${addAttribute(uniqueId, "data-super-category-id")}>
                        ${superCategory.subcategories.slice(0, 4).map((category) => renderTemplate`<span${addAttribute(`cat-subcategory-item cat-subcategory-${uniqueId} px-3 py-1.5 text-xs font-medium radius-full border transition-all duration-200 relative z-10 pointer-events-auto`, "class")}${addAttribute(`background-color: hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.15); border-color: hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.30); color: ${bgColor};`, "style")}${addAttribute(`this.style.backgroundColor='hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.25)'; this.style.borderColor='hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.50)'; this.style.transform='translateY(-2px)';`, "onmouseover")}${addAttribute(`this.style.backgroundColor='hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.15)'; this.style.borderColor='hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.30)'; this.style.transform='translateY(0)';`, "onmouseout")}>
                            ${category}
                          </span>`)}
                        ${superCategory.subcategories.length > 4 && renderTemplate`<button${addAttribute(`cat-expand-subcategories-btn cat-expand-subcategories-${uniqueId} px-3 py-1.5 text-xs font-medium radius-full border transition-all duration-200 relative z-10 pointer-events-auto`, "class")}${addAttribute(`background-color: hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.10); border-color: hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.25); color: ${bgColor};`, "style")}${addAttribute(uniqueId, "data-super-category-id")}${addAttribute(superCategory.subcategories.length, "data-total-count")} data-visible-count="4" aria-expanded="false"${addAttribute(`Show all ${superCategory.subcategories.length} subcategories for ${superCategory.name}`, "aria-label")}${addAttribute(`this.style.backgroundColor='hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.20)'; this.style.borderColor='hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.45)'; this.style.transform='translateY(-2px)';`, "onmouseover")}${addAttribute(`this.style.backgroundColor='hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.10)'; this.style.borderColor='hsla(${Math.round(r / 255 * 360)}, ${Math.round(g / 255 * 100)}%, ${Math.round(b / 255 * 100)}%, 0.25)'; this.style.transform='translateY(0)';`, "onmouseout")}>
                            +${superCategory.subcategories.length - 4} more
                          </button>`}
                      </div>` : superCategory.tags && superCategory.tags.length > 0 ? renderTemplate`<div class="flex flex-wrap gap-2">
                        <span class="px-3 py-1.5 text-xs font-medium text-muted-foreground">
                          Categories: ${superCategory.tags.join(", ")}
                        </span>
                      </div>` : null}
                  </div>

                  <!-- Footer -->
                  <div class="flex items-center justify-between mt-6 pt-4 border-t border-border">
                    <span class="text-sm text-tertiary font-medium">
                      ${superCategory.count} article${superCategory.count !== 1 ? "s" : ""}
                    </span>
                    <div class="w-8 h-8 radius-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-all duration-300">
                      <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </div>
                  </div>
                </a>`;
  })}
          </div>

          <!-- Show More Button for Technology Stacks -->
          ${superCategoryCounts.length > PAGE_CONFIG.initialDisplayLimits.technologyStacks && renderTemplate`<div class="flex justify-center mt-12">
              <button id="toggleTechStacks" class="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 border border-primary/30 hover:border-primary/50 radius-2xl text-foreground font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 backdrop-blur-xl" style="transform-origin: center;" aria-label="Show more technology stacks">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                </svg>
                Show More
              </button>
            </div>`}
        </section>`, PAGE_CONFIG.ui.category.title, categories.length, addAttribute(PAGE_CONFIG.gridBreakpoints.categories + " gap-6", "class"), categories.map((category, _index) => {
    const hue = hashString(category.id) % 360;
    const bgColor = `hsl(${hue}, 70%, 65%)`;
    const isHidden = _index >= PAGE_CONFIG.initialDisplayLimits.categories;
    const displayClass = isHidden ? "category-hidden" : "";
    const categoryUniqueId = `cat-${category.id}-${_index}`;
    return renderTemplate`<a${addAttribute(category.url, "href")}${addAttribute(`category-card group relative bg-gradient-to-br backdrop-blur-xl border border-border radius-xl p-5 hover:border-secondary/50 transition-all duration-300 hover:shadow-lg hover:shadow-secondary/10 hover:-translate-y-1 overflow-hidden ${displayClass}`, "class")}${addAttribute(`animation-delay: ${_index * 50}ms; background: linear-gradient(135deg, hsla(${hue}, 70%, 65%, 0.15), hsla(${hue}, 70%, 65%, 0.30))`, "style")}${addAttribute(`${category.name} category with ${category.count} articles`, "aria-label")} role="button" tabindex="0">
                <!-- Image Header -->
                <div class="relative width-full h-40 margin-block-4 radius-lg overflow-hidden bg-gradient-to-br from-secondary/10 to-accent/10">
                  <img${addAttribute(`/images/categories/light/${category.id}.webp`, "src")}${addAttribute(`${category.name} category`, "alt")} class="width-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" onerror="this.src='/images/categories/light/default.webp'">
                  <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                  <!-- Icon Overlay -->
                  <div class="absolute top-2 left-2 w-8 h-8 radius-lg bg-white/90 dark:bg-gray-900/90 flex items-center justify-center border border-white/30 dark:border-gray-700/50 backdrop-blur-sm">
                    <svg class="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                    </svg>
                  </div>

                  <!-- Count Badge -->
                  <div class="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-secondary/90 text-white text-xs font-semibold radius-md border border-secondary/50 backdrop-blur-sm">
                    <span>${category.count}</span>
                  </div>
                </div>

                <!-- Content -->
                <div class="stack gap-3">
                  <h3 class="text-base font-bold text-primary group-hover:text-secondary transition-colors duration-300 line-clamp-2 leading-tight">
                    ${category.name}
                  </h3>

                  <!-- Tags -->
                  ${category.tags && category.tags.length > 0 && renderTemplate`<div class="flex flex-wrap gap-2"${addAttribute(categoryUniqueId, "data-category-id")}>
                      ${category.tags.slice(0, 3).map((tag) => renderTemplate`<span${addAttribute(`cat-tag-item cat-tag-${categoryUniqueId} px-2 py-1 text-xs font-medium radius-full border transition-all duration-200 relative z-10 pointer-events-auto`, "class")}${addAttribute(`background-color: hsla(${hue}, 70%, 65%, 0.15); border-color: hsla(${hue}, 70%, 65%, 0.30); color: ${bgColor};`, "style")}${addAttribute(`this.style.backgroundColor='hsla(${hue}, 70%, 65%, 0.25)'; this.style.borderColor='hsla(${hue}, 70%, 65%, 0.50)'; this.style.transform='translateY(-2px)';`, "onmouseover")}${addAttribute(`this.style.backgroundColor='hsla(${hue}, 70%, 65%, 0.15)'; this.style.borderColor='hsla(${hue}, 70%, 65%, 0.30)'; this.style.transform='translateY(0)';`, "onmouseout")}>
                          ${tag}
                        </span>`)}
                      ${category.tags.length > 3 && renderTemplate`<button${addAttribute(`cat-expand-tags-btn cat-expand-tags-${categoryUniqueId} px-2 py-1 text-xs font-medium radius-full border transition-all duration-200 relative z-10 pointer-events-auto`, "class")}${addAttribute(`background-color: hsla(${hue}, 70%, 65%, 0.10); border-color: hsla(${hue}, 70%, 65%, 0.25); color: ${bgColor};`, "style")}${addAttribute(categoryUniqueId, "data-category-id")}${addAttribute(category.tags.length, "data-total-count")} data-visible-count="3" aria-expanded="false"${addAttribute(`Show all ${category.tags.length} tags for ${category.name}`, "aria-label")}${addAttribute(`this.style.backgroundColor='hsla(${hue}, 70%, 65%, 0.20)'; this.style.borderColor='hsla(${hue}, 70%, 65%, 0.45)'; this.style.transform='translateY(-2px)';`, "onmouseover")}${addAttribute(`this.style.backgroundColor='hsla(${hue}, 70%, 65%, 0.10)'; this.style.borderColor='hsla(${hue}, 70%, 65%, 0.25)'; this.style.transform='translateY(0)';`, "onmouseout")}>
                          +${category.tags.length - 3} more
                        </button>`}
                    </div>`}
                </div>

                <!-- Footer -->
                <div class="flex items-center justify-between mt-4 pt-3 border-t border-border">
                  <span class="text-sm text-tertiary font-medium">
                    ${category.count} article${category.count !== 1 ? "s" : ""}
                  </span>
                  <div class="w-6 h-6 radius-md bg-secondary/10 dark:bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/20 dark:group-hover:bg-secondary/30 transition-all duration-300">
                    <svg class="w-3 h-3 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </div>
                </div>
              </a>`;
  }), categories.length > PAGE_CONFIG.initialDisplayLimits.categories && renderTemplate`<div class="flex justify-center mt-12">
            <button id="toggleCategories" class="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-secondary/10 to-accent/10 hover:from-secondary/20 hover:to-accent/20 border border-secondary/30 hover:border-secondary/50 radius-2xl text-foreground font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-secondary/20 backdrop-blur-xl" style="transform-origin: center;" aria-label="Show more categories">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
              Show More
            </button>
          </div>`, PAGE_CONFIG.ui.tag.title, tags.length, tags.map((tag) => {
    const hue = hashString(tag.id) % 360;
    return renderTemplate`<a${addAttribute(tag.url, "href")} class="cat-tag-cloud-item group inline-flex items-center gap-2 px-4 py-2 backdrop-blur-xl border radius-full text-sm font-medium"${addAttribute(`
                  --hue: ${hue};
                  background: linear-gradient(135deg, hsla(${hue}, 70%, 60%, 0.2), hsla(${hue}, 70%, 60%, 0.4));
                  animation-delay: ${Math.random() * 200}ms
                `, "style")}${addAttribute(`${tag.name} tag with ${tag.count} articles`, "aria-label")}>
                <svg class="w-3 h-3 text-current" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                </svg>
                <span class="text-current">${tag.name}</span>
                <span class="text-xs px-1.5 py-0.5 radius-full count-badge">
                  ${tag.count}
                </span>
              </a>`;
  })) }));
}, "/home/krafi/web/krafi-site/src/pages/category_and_tag/index.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/category_and_tag/index.astro";
const $$url = "/category_and_tag";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
