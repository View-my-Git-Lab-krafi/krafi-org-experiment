var _a2;
globalThis.process ?? (globalThis.process = {});
(_a2 = globalThis.process).env ?? (_a2.env = {});
import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate, r as renderComponent } from "../../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../../chunks/MainLayout_DeCIDJv1.mjs";
import { $ as $$PostCard } from "../../chunks/PostCard_BKKsuOAP.mjs";
import { $ as $$CategoryCloud } from "../../chunks/CategoryCloud_D9JEC72l.mjs";
import { f as formatBlogPosts } from "../../chunks/BlogPostLayout_DOsN5Gsf.mjs";
import { g as getAllBlogPosts } from "../../chunks/blogData_BsmUAwso.mjs";
import { renderers } from "../../renderers.mjs";
const $$Astro$1 = createAstro("https://cube-css-demo.example.com");
const $$Pagination = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Pagination;
  const { currentPage, totalPages, baseUrl } = Astro2.props;
  const prevUrl = baseUrl + "/" + (currentPage - 1);
  const lastPageUrl = baseUrl + "/" + totalPages;
  const nextUrl = baseUrl + "/" + (currentPage + 1);
  const getPageRange = () => {
    const range = [];
    const delta = 2;
    const start = Math.max(1, currentPage - delta);
    const end = Math.min(totalPages, currentPage + delta);
    for (let i = start; i <= end; i++) {
      range.push(i);
    }
    return range;
  };
  const pageRange = getPageRange();
  return renderTemplate`${maybeRenderHead()}<nav class="pagination" aria-label="Pagination Navigation" role="navigation">
  <h2 class="visually-hidden">Page navigation</h2>

    <!-- Previous button -->
    ${currentPage > 1 && renderTemplate`<a${addAttribute(prevUrl, "href")} class="pagination__link pagination__link--prev"${addAttribute(`Go to previous page (page ${currentPage - 1})`, "aria-label")}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"></path>
          </svg>
          <span class="pagination__label">Previous</span>
        </a>`}

    <!-- First page -->
    ${pageRange[0] > 1 && renderTemplate`<a${addAttribute(baseUrl, "href")} class="pagination__link">1</a>`}

    <!-- Ellipsis -->
    ${pageRange[0] > 2 && renderTemplate`<span class="pagination__ellipsis">...</span>`}

    <!-- Page numbers -->
    ${pageRange.map((page2) => renderTemplate`<a${addAttribute(page2 === 1 ? baseUrl : baseUrl + "/" + page2, "href")}${addAttribute(`pagination__link ${page2 === currentPage ? "pagination__link--active" : ""}`, "class")}${addAttribute(page2 === currentPage ? "Current page" : `Go to page ${page2}`, "aria-label")}${addAttribute(page2 === currentPage ? "page" : void 0, "aria-current")}>
          ${page2}
        </a>`)}

    <!-- Ellipsis -->
    ${pageRange[pageRange.length - 1] < totalPages - 1 && renderTemplate`<span class="pagination__ellipsis">...</span>`}

    <!-- Last page -->
    ${pageRange[pageRange.length - 1] < totalPages && renderTemplate`<a${addAttribute(lastPageUrl, "href")} class="pagination__link">${totalPages}</a>`}

    <!-- Next button -->
    ${currentPage < totalPages && renderTemplate`<a${addAttribute(nextUrl, "href")} class="pagination__link pagination__link--next"${addAttribute(`Go to next page (page ${currentPage + 1})`, "aria-label")}>
          <span class="pagination__label">Next</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path>
          </svg>
        </a>`}

    <!-- Page progress indicator -->
    <div class="pagination__progress" role="status" aria-live="polite">
      <span class="pagination__progress-text">
        Page <span class="pagination__current">${currentPage}</span> of <span class="pagination__total">${totalPages}</span>
      </span>
      <div class="pagination__progress-bar">
        <div class="pagination__progress-fill"${addAttribute(`width: ${currentPage / totalPages * 100}%`, "style")}></div>
      </div>
    </div>
</nav>`;
}, "/home/krafi/web/krafi-site/src/components/Pagination.astro", void 0);
var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://cube-css-demo.example.com");
async function getStaticPaths({ paginate }) {
  const allPosts = getAllBlogPosts();
  const formattedPosts = formatBlogPosts(allPosts);
  return paginate(formattedPosts, {
    pageSize: 9
  });
}
const $$ = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$;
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
  const { page: page2 } = Astro2.props;
  const totalPages = page2.lastPage;
  const currentPage = page2.currentPage || 1;
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Krafi.info Blog - Latest Posts" }, { "default": ($$result2) => renderTemplate(_a || (_a = __template(["\n  \n  ", `<section class="relative pad-block-20 px-6 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 overflow-hidden">
    <div class="absolute inset-0 bg-[url('/images/noise.svg')] opacity-5"></div>
    <div class="container max-width-4xl margin-inline-auto text-center relative z-10 animate-fade-in-up">
      <h1 class="text-4xl font-bold text-primary margin-block-6">
        <span class="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          Latest Blog Posts
        </span>
      </h1>
      <p class="text-xl text-primary leading-relaxed max-width-2xl margin-inline-auto">
        Discover insights, tutorials, and stories about web development, AI, and technology
      </p>

      <!-- Search Bar -->
      <div class="margin-block-8 max-width-xl margin-inline-auto">
        <div class="relative group">
          <input type="text" placeholder="Search posts..." aria-label="Search posts" id="fake-search-bar-2" class="width-full px-6 py-4 pl-12 bg-surface/80 backdrop-blur-sm border border-border/50 radius-2xl text-foreground placeholder-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 text-lg">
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
            <h2 class="text-2xl font-bold text-foreground flex items-center gap-3">
              <span class="w-8 h-8 bg-primary/10 radius-full flex items-center justify-center">
                <span class="text-primary text-lg">📝</span>
              </span>
              Recent Posts
            </h2>
            <div class="text-sm text-foreground">
              Page `, " of ", '\n            </div>\n          </div>\n        </div>\n\n        <!-- Posts Grid -->\n        <div class="grid grid--1 md:grid--2 xl:grid--3 gap-8" id="post-container">\n          ', '\n        </div>\n\n        <!-- Pagination -->\n        <div class="margin-block-12">\n          ', '\n        </div>\n      </div>\n\n      <!-- Sidebar -->\n      <aside class="lg:col-span-1">\n        <div class="sticky top-24 space-y-8">\n\n          <!-- Categories Widget -->\n          <div class="p-6 bg-surface radius-2xl border border-border/50 shadow-lg animate-fade-in-up">\n            <h3 class="text-xl font-bold text-primary margin-block-4 flex items-center gap-2">\n              <span class="w-8 h-8 bg-secondary/10 radius-full flex items-center justify-center">\n                <span class="text-secondary text-lg">🏷️</span>\n              </span>\n              Categories\n            </h3>\n            ', '\n          </div>\n\n          <!-- Blog Stats -->\n          <div class="p-6 bg-surface radius-2xl border border-border/50 shadow-lg animate-fade-in-up-1">\n            <h3 class="text-xl font-bold text-primary margin-block-4 flex items-center gap-2">\n              <span class="w-8 h-8 bg-accent/10 radius-full flex items-center justify-center">\n                <span class="text-accent text-lg">📊</span>\n              </span>\n              Blog Stats\n            </h3>\n            <div class="space-y-4">\n              <div class="flex justify-between items-center">\n                <span class="text-primary">Total Posts</span>\n                <span class="font-bold text-primary">', `</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-primary">Categories</span>
                <span class="font-bold text-primary">8</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-primary">Updated</span>
                <span class="font-bold text-primary">Recently</span>
              </div>
            </div>
          </div>

          <!-- Newsletter Signup -->
          <div class="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 radius-2xl border border-primary/20 shadow-lg animate-fade-in-up-2">
            <h3 class="text-xl font-bold text-primary margin-block-4 flex items-center gap-2">
              <span class="w-8 h-8 bg-primary/20 radius-full flex items-center justify-center">
                <span class="text-primary text-lg">📧</span>
              </span>
              Newsletter
            </h3>
            <p class="text-primary margin-block-4">Get the latest posts delivered to your inbox</p>
            <button data-action="open-subscribe" class="width-full px-4 py-3 bg-primary hover-bg-primary/90 text-white font-medium radius-xl transition-all duration-300 hover-scale-105 shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
      </aside>
    </div>
  </div>

  <script>
    // Search bar functionality with JSDoc type hints
    /** @type {HTMLInputElement|null} */
    const searchBar2 = document.getElementById('fake-search-bar-2');
    if (searchBar2) {
      searchBar2.addEventListener('focus', function () {
        window.location.href = '/blog/0';
      });
      searchBar2.addEventListener('click', function () {
        window.location.href = '/blog/0';
      });
    }

    // Event delegation for action buttons
    document.addEventListener('click', function(e) {
      if (e.target && (/** @type {Element} */(e.target)).hasAttribute('data-action')) {
        /** @type {Element} */
        const target = e.target;
        const action = target.getAttribute('data-action');
        if (action === 'open-subscribe') {
          // Trigger subscription form opening
          /** @type {HTMLButtonElement|null} */
          const subscribeButton = document.querySelector('[data-action="open-form"][data-target="my-susform"]');
          if (subscribeButton && typeof subscribeButton.click === 'function') {
            subscribeButton.click();
          }
        }
      }
    });
  <\/script>
`])), maybeRenderHead(), currentPage, totalPages, page2.data.map((post) => renderTemplate`<div class="animate-fade-in-up animation-delay-100">
              ${renderComponent($$result2, "PostCard", $$PostCard, { "frontmatter": post.frontmatter, "url": post.url, "tagType": "h2", "tagCounts": tagCounts })}
            </div>`), renderComponent($$result2, "Pagination", $$Pagination, { "currentPage": currentPage, "totalPages": totalPages, "baseUrl": "/blog" }), renderComponent($$result2, "CategoryCloud", $$CategoryCloud, { "showCount": true }), page2.data.length * currentPage) })}`;
}, "/home/krafi/web/krafi-site/src/pages/blog/[...page].astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/blog/[...page].astro";
const $$url = "/blog/[...page]";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
