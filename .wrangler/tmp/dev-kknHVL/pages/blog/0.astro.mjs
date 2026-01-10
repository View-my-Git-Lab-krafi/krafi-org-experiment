var _a2;
globalThis.process ?? (globalThis.process = {});
(_a2 = globalThis.process).env ?? (_a2.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, d as addAttribute, m as maybeRenderHead } from "../../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../../chunks/MainLayout_DeCIDJv1.mjs";
import { $ as $$PostCard } from "../../chunks/PostCard_BKKsuOAP.mjs";
import { $ as $$CategoryCloud } from "../../chunks/CategoryCloud_D9JEC72l.mjs";
import { f as formatBlogPosts } from "../../chunks/BlogPostLayout_DOsN5Gsf.mjs";
import { g as getAllBlogPosts } from "../../chunks/blogData_BsmUAwso.mjs";
import { renderers } from "../../renderers.mjs";
var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://cube-css-demo.example.com");
const prerender = false;
const $$0 = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$0;
  const allPosts = getAllBlogPosts();
  const formattedPosts = formatBlogPosts(allPosts);
  const tagCounts = formattedPosts.reduce((acc, post) => {
    if (post.frontmatter.tags && Array.isArray(post.frontmatter.tags)) {
      post.frontmatter.tags.forEach((tag) => {
        const tagName = String(tag);
        acc[tagName] = (acc[tagName] || 0) + 1;
      });
    }
    return acc;
  }, {});
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "All Blog Posts - Krafi.info" }, { "default": ($$result2) => renderTemplate(_a || (_a = __template(["\n  \n  ", `<section class="relative pad-block-20 px-6 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 overflow-hidden">
    <div class="absolute inset-0 bg-[url('/images/noise.svg')] opacity-5"></div>
    <div class="container max-width-4xl margin-inline-auto text-center relative z-10 animate-fade-in-up">
      <h1 class="text-4xl font-bold text-primary margin-block-6">
        <span class="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          All Blog Posts
        </span>
      </h1>
      <p class="text-xl text-primary leading-relaxed max-width-2xl margin-inline-auto">
        Browse through all my blog posts and discover insights across various topics
      </p>

      <!-- Search Bar -->
      <div class="margin-block-8 max-width-xl margin-inline-auto">
        <div class="relative group">
          <input type="text" id="search-input" placeholder="Search posts..." aria-label="Search posts" class="width-full px-6 py-4 pl-12 bg-surface/80 backdrop-blur-sm border border-border/50 radius-2xl text-foreground placeholder-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-primary transition-all duration-300 text-lg">
          <div class="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground">
            🔍
          </div>
          <div class="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 radius-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
      </div>
    </div>
  </section>

  
  <div class="max-width-7xl margin-inline-auto px-6 py-12">
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-12">

      <!-- Posts Grid -->
      <div class="lg:col-span-3">
        <div class="margin-block-8">
          <div class="flex items-center justify-between margin-block-6">
            <h2 class="text-2xl font-bold text-primary flex items-center gap-3">
              <span class="w-8 h-8 bg-primary/10 radius-full flex items-center justify-center">
                <span class="text-primary text-lg">📚</span>
              </span>
              All Posts
            </h2>
            <div class="text-sm text-primary">
              `, ' posts found\n            </div>\n          </div>\n        </div>\n\n        <!-- Posts Grid -->\n        <div class="grid grid--1 md:grid--2 xl:grid--3 gap-8" id="post-container">\n          ', '\n        </div>\n      </div>\n\n      <!-- Sidebar -->\n      <aside class="lg:col-span-1">\n        <div class="sticky top-24 space-y-8">\n\n          <!-- Categories Widget -->\n          <div class="p-6 bg-surface radius-2xl border border-border/50 shadow-lg animate-fade-in-up">\n            <h3 class="text-xl font-bold text-primary margin-block-4 flex items-center gap-2">\n              <span class="w-8 h-8 bg-secondary/10 radius-full flex items-center justify-center">\n                <span class="text-secondary text-lg">🏷️</span>\n              </span>\n              Categories\n            </h3>\n            ', '\n          </div>\n\n          <!-- Blog Stats -->\n          <div class="p-6 bg-surface radius-2xl border border-border/50 shadow-lg animate-fade-in-up-1">\n            <h3 class="text-xl font-bold text-foreground margin-block-4 flex items-center gap-2">\n              <span class="w-8 h-8 bg-accent/10 radius-full flex items-center justify-center">\n                <span class="text-accent text-lg">📊</span>\n              </span>\n              Blog Stats\n            </h3>\n            <div class="space-y-4">\n              <div class="flex justify-between items-center">\n                <span class="text-foreground">Total Posts</span>\n                <span class="font-bold text-foreground">', '</span>\n              </div>\n              <div class="flex justify-between items-center">\n                <span class="text-foreground">Categories</span>\n                <span class="font-bold text-foreground">\n                  ', `
                </span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-foreground">Last Updated</span>
                <span class="font-bold text-foreground">Dec 2025</span>
              </div>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 radius-2xl border border-primary/20 shadow-lg animate-fade-in-up-2">
            <h3 class="text-xl font-bold text-foreground margin-block-4 flex items-center gap-2">
              <span class="w-8 h-8 bg-primary/20 radius-full flex items-center justify-center">
                <span class="text-primary text-lg">⚡</span>
              </span>
              Quick Actions
            </h3>
            <div class="space-y-3">
              <button data-action="show-all-posts" class="width-full px-4 py-3 bg-primary/10 hover-bg-primary/20 text-primary font-medium radius-xl transition-all duration-300 hover-scale-105 border border-primary/20">
                Show All Posts
              </button>
              <button data-action="toggle-random-post" class="width-full px-4 py-3 bg-secondary/10 hover-bg-secondary/20 text-secondary font-medium radius-xl transition-all duration-300 hover-scale-105 border border-secondary/20">
                Random Post
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>

  <script>
    /** @type {HTMLInputElement|null} */
    const searchInput = document.getElementById('search-input');
    const posts = document.querySelectorAll('.blog-post');

    // Event delegation for action buttons
    document.addEventListener('click', function(e) {
      if (e.target && (/** @type {Element} */(e.target)).hasAttribute('data-action')) {
        /** @type {Element} */
        const target = e.target;
        const action = target.getAttribute('data-action');
        switch(action) {
          case 'show-all-posts':
            showAllPosts();
            break;
          case 'toggle-random-post':
            toggleRandomPost();
            break;
        }
      }
    });

    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        if (e.target && 'value' in e.target) {
          /** @type {HTMLInputElement} */
          const target = e.target;
          const searchTerm = target.value.toLowerCase();

          posts.forEach(post => {
            const title = post.getAttribute('data-title');
            const content = post.getAttribute('data-content');
            const tags = post.getAttribute('data-tags');

            if (title && content && tags && (title.includes(searchTerm) || content.includes(searchTerm) || tags.includes(searchTerm))) {
          post.classList.remove('hidden');
          post.classList.add('display-block');
        } else {
          post.classList.add('hidden');
          post.classList.remove('display-block');
        }
      });

      // Update counter
      const visiblePosts = document.querySelectorAll('.blog-post:not(.hidden)').length;
      /** @type {HTMLElement|null} */
      const counterElement = document.querySelector('.text-sm.text-foreground');
      if (counterElement) {
        counterElement.textContent = \`\${visiblePosts} posts found\`;
      }
        }
      });
    }

    function showAllPosts() {
      if (searchInput) {
        searchInput.value = '';
      }
      posts.forEach(post => {
        post.classList.remove('hidden');
        post.classList.add('display-block');
      });
      /** @type {HTMLElement|null} */
      const counterElement = document.querySelector('.text-sm.text-foreground');
      if (counterElement) {
        counterElement.textContent = \`\${posts.length} posts found\`;
      }
    }

    function toggleRandomPost() {
      const visiblePosts = Array.from(posts).filter(post => !post.classList.contains('hidden'));
      if (visiblePosts.length > 0) {
        const randomPost = visiblePosts[Math.floor(Math.random() * visiblePosts.length)];
        /** @type {HTMLAnchorElement|null} */
        const link = randomPost.querySelector('a[href*="/blog/"]');
        if (link && link.href) {
          window.location.href = link.href;
        }
      }
    }
  <\/script>
`], ["\n  \n  ", `<section class="relative pad-block-20 px-6 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 overflow-hidden">
    <div class="absolute inset-0 bg-[url('/images/noise.svg')] opacity-5"></div>
    <div class="container max-width-4xl margin-inline-auto text-center relative z-10 animate-fade-in-up">
      <h1 class="text-4xl font-bold text-primary margin-block-6">
        <span class="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          All Blog Posts
        </span>
      </h1>
      <p class="text-xl text-primary leading-relaxed max-width-2xl margin-inline-auto">
        Browse through all my blog posts and discover insights across various topics
      </p>

      <!-- Search Bar -->
      <div class="margin-block-8 max-width-xl margin-inline-auto">
        <div class="relative group">
          <input type="text" id="search-input" placeholder="Search posts..." aria-label="Search posts" class="width-full px-6 py-4 pl-12 bg-surface/80 backdrop-blur-sm border border-border/50 radius-2xl text-foreground placeholder-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-primary transition-all duration-300 text-lg">
          <div class="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground">
            🔍
          </div>
          <div class="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 radius-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
      </div>
    </div>
  </section>

  
  <div class="max-width-7xl margin-inline-auto px-6 py-12">
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-12">

      <!-- Posts Grid -->
      <div class="lg:col-span-3">
        <div class="margin-block-8">
          <div class="flex items-center justify-between margin-block-6">
            <h2 class="text-2xl font-bold text-primary flex items-center gap-3">
              <span class="w-8 h-8 bg-primary/10 radius-full flex items-center justify-center">
                <span class="text-primary text-lg">📚</span>
              </span>
              All Posts
            </h2>
            <div class="text-sm text-primary">
              `, ' posts found\n            </div>\n          </div>\n        </div>\n\n        <!-- Posts Grid -->\n        <div class="grid grid--1 md:grid--2 xl:grid--3 gap-8" id="post-container">\n          ', '\n        </div>\n      </div>\n\n      <!-- Sidebar -->\n      <aside class="lg:col-span-1">\n        <div class="sticky top-24 space-y-8">\n\n          <!-- Categories Widget -->\n          <div class="p-6 bg-surface radius-2xl border border-border/50 shadow-lg animate-fade-in-up">\n            <h3 class="text-xl font-bold text-primary margin-block-4 flex items-center gap-2">\n              <span class="w-8 h-8 bg-secondary/10 radius-full flex items-center justify-center">\n                <span class="text-secondary text-lg">🏷️</span>\n              </span>\n              Categories\n            </h3>\n            ', '\n          </div>\n\n          <!-- Blog Stats -->\n          <div class="p-6 bg-surface radius-2xl border border-border/50 shadow-lg animate-fade-in-up-1">\n            <h3 class="text-xl font-bold text-foreground margin-block-4 flex items-center gap-2">\n              <span class="w-8 h-8 bg-accent/10 radius-full flex items-center justify-center">\n                <span class="text-accent text-lg">📊</span>\n              </span>\n              Blog Stats\n            </h3>\n            <div class="space-y-4">\n              <div class="flex justify-between items-center">\n                <span class="text-foreground">Total Posts</span>\n                <span class="font-bold text-foreground">', '</span>\n              </div>\n              <div class="flex justify-between items-center">\n                <span class="text-foreground">Categories</span>\n                <span class="font-bold text-foreground">\n                  ', `
                </span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-foreground">Last Updated</span>
                <span class="font-bold text-foreground">Dec 2025</span>
              </div>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 radius-2xl border border-primary/20 shadow-lg animate-fade-in-up-2">
            <h3 class="text-xl font-bold text-foreground margin-block-4 flex items-center gap-2">
              <span class="w-8 h-8 bg-primary/20 radius-full flex items-center justify-center">
                <span class="text-primary text-lg">⚡</span>
              </span>
              Quick Actions
            </h3>
            <div class="space-y-3">
              <button data-action="show-all-posts" class="width-full px-4 py-3 bg-primary/10 hover-bg-primary/20 text-primary font-medium radius-xl transition-all duration-300 hover-scale-105 border border-primary/20">
                Show All Posts
              </button>
              <button data-action="toggle-random-post" class="width-full px-4 py-3 bg-secondary/10 hover-bg-secondary/20 text-secondary font-medium radius-xl transition-all duration-300 hover-scale-105 border border-secondary/20">
                Random Post
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>

  <script>
    /** @type {HTMLInputElement|null} */
    const searchInput = document.getElementById('search-input');
    const posts = document.querySelectorAll('.blog-post');

    // Event delegation for action buttons
    document.addEventListener('click', function(e) {
      if (e.target && (/** @type {Element} */(e.target)).hasAttribute('data-action')) {
        /** @type {Element} */
        const target = e.target;
        const action = target.getAttribute('data-action');
        switch(action) {
          case 'show-all-posts':
            showAllPosts();
            break;
          case 'toggle-random-post':
            toggleRandomPost();
            break;
        }
      }
    });

    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        if (e.target && 'value' in e.target) {
          /** @type {HTMLInputElement} */
          const target = e.target;
          const searchTerm = target.value.toLowerCase();

          posts.forEach(post => {
            const title = post.getAttribute('data-title');
            const content = post.getAttribute('data-content');
            const tags = post.getAttribute('data-tags');

            if (title && content && tags && (title.includes(searchTerm) || content.includes(searchTerm) || tags.includes(searchTerm))) {
          post.classList.remove('hidden');
          post.classList.add('display-block');
        } else {
          post.classList.add('hidden');
          post.classList.remove('display-block');
        }
      });

      // Update counter
      const visiblePosts = document.querySelectorAll('.blog-post:not(.hidden)').length;
      /** @type {HTMLElement|null} */
      const counterElement = document.querySelector('.text-sm.text-foreground');
      if (counterElement) {
        counterElement.textContent = \\\`\\\${visiblePosts} posts found\\\`;
      }
        }
      });
    }

    function showAllPosts() {
      if (searchInput) {
        searchInput.value = '';
      }
      posts.forEach(post => {
        post.classList.remove('hidden');
        post.classList.add('display-block');
      });
      /** @type {HTMLElement|null} */
      const counterElement = document.querySelector('.text-sm.text-foreground');
      if (counterElement) {
        counterElement.textContent = \\\`\\\${posts.length} posts found\\\`;
      }
    }

    function toggleRandomPost() {
      const visiblePosts = Array.from(posts).filter(post => !post.classList.contains('hidden'));
      if (visiblePosts.length > 0) {
        const randomPost = visiblePosts[Math.floor(Math.random() * visiblePosts.length)];
        /** @type {HTMLAnchorElement|null} */
        const link = randomPost.querySelector('a[href*="/blog/"]');
        if (link && link.href) {
          window.location.href = link.href;
        }
      }
    }
  <\/script>
`])), maybeRenderHead(), formattedPosts.length, formattedPosts.map((post, index) => renderTemplate`<div${addAttribute(`animate-fade-in-up blog-post animation-delay-${Math.min((index % 6 + 1) * 100, 600)}`, "class")}${addAttribute((post.frontmatter.title || "").toLowerCase(), "data-title")}${addAttribute((post.frontmatter.description || "").toLowerCase(), "data-content")}${addAttribute((post.frontmatter.tags || []).join(" ").toLowerCase(), "data-tags")}>
                ${renderComponent($$result2, "PostCard", $$PostCard, { "frontmatter": post.frontmatter, "url": post.url, "tagType": "h2", "tagCounts": tagCounts })}
              </div>`), renderComponent($$result2, "CategoryCloud", $$CategoryCloud, { "showCount": true }), formattedPosts.length, [...new Set(formattedPosts.map((post) => post.frontmatter.category))].length) })}`;
}, "/home/krafi/web/krafi-site/src/pages/blog/0.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/blog/0.astro";
const $$url = "/blog/0";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$0,
  file: $$file,
  prerender,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
