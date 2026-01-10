var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, m as maybeRenderHead, ao as renderScript, b as renderTemplate, d as addAttribute, r as renderComponent, an as renderSlot } from "./astro/server_BvsHFOkY.mjs";
import { $ as $$BaseLayout } from "./BaseLayout_CjEaCman.mjs";
function slugify(text) {
  if (text === null || text === void 0 || typeof text !== "string") {
    throw new Error("Text must be a non-empty string");
  }
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "").replace(/--+/g, "-").replace(/^-+/, "").replace(/-+$/, "");
}
function formatDate(date) {
  if (date == null || date === "") {
    throw new Error("Date is required");
  }
  const dateObj = typeof date === "string" ? new Date(date) : date;
  if (isNaN(dateObj.getTime())) {
    throw new Error("Invalid date provided");
  }
  return dateObj.toLocaleDateString("en-US", {
    timeZone: "UTC"
  });
}
function formatBlogPosts(posts, options = {}) {
  if (!Array.isArray(posts)) {
    throw new Error("Posts must be an array");
  }
  const {
    filterOutDrafts = true,
    filterOutFuturePosts = true,
    sortByDate = true,
    limit
  } = options;
  const filteredPosts = posts.reduce((acc, post) => {
    const { date, draft } = post.frontmatter;
    if (filterOutDrafts && draft) return acc;
    if (filterOutFuturePosts && new Date(date) > /* @__PURE__ */ new Date()) return acc;
    acc.push(post);
    return acc;
  }, []);
  if (sortByDate) {
    filteredPosts.sort(
      (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
    );
  } else {
    filteredPosts.sort(() => Math.random() - 0.5);
  }
  if (typeof limit === "number" && limit > 0) {
    return filteredPosts.slice(0, limit);
  }
  return filteredPosts;
}
const $$Astro$6 = createAstro("https://cube-css-demo.example.com");
const $$FloatingWidget = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$FloatingWidget;
  const { title = "" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="floating-reading-info" id="floating-widget" aria-live="polite">
  <div class="floating-header">
    <span class="floating-label">Reading Progress</span>
    <button class="btn-close-floating" id="btn-close-floating" aria-label="Dismiss widget">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>
  </div>
  <div class="progress-bar">
    <div class="progress-fill" id="reading-progress-fill"></div>
  </div>
  <div class="reading-stats">
    <span class="reading-time-left" id="reading-time-left">4 min left</span>
    <span class="reading-percent" id="reading-percent">0%</span>
  </div>
  <button class="nav-action-btn" id="nav-action-btn">
    <svg id="icon-nav-up" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
    </svg>
    <svg id="icon-nav-down" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" hidden>
      <path stroke-linecap="round" stroke-linejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
    </svg>
    <span id="nav-action-text" class="nav-action-text">Top</span>
  </button>
</div>

${renderScript($$result, "/home/krafi/web/krafi-site/src/components/pages-slug/FloatingWidget.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/krafi/web/krafi-site/src/components/pages-slug/FloatingWidget.astro", void 0);
const $$Astro$5 = createAstro("https://cube-css-demo.example.com");
const $$TableOfContents = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$TableOfContents;
  const { headings = [] } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<nav class="toc" aria-label="Table of Contents">
  <div class="toc-title">On this page</div>
  ${headings.length > 0 ? renderTemplate`<div class="toc-list">
      ${headings.map((heading) => renderTemplate`<a${addAttribute(`#${heading.id}`, "href")}${addAttribute(`toc-link toc-link--level-${heading.level}`, "class")}${addAttribute(`#${heading.id}`, "data-target")}>
          ${heading.text}
        </a>`)}
    </div>` : renderTemplate`<p class="toc-empty">No sections found</p>`}
</nav>

${renderScript($$result, "/home/krafi/web/krafi-site/src/components/pages-slug/TableOfContents.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/krafi/web/krafi-site/src/components/pages-slug/TableOfContents.astro", void 0);
const $$Astro$4 = createAstro("https://cube-css-demo.example.com");
const $$ShareButtons = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$ShareButtons;
  const { title = "", compact = false } = Astro2.props;
  Astro2.url.href;
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(`share-buttons ${compact ? "share-buttons--compact" : ""}`, "class")}>
  <button class="share-btn share-x" aria-label="Share on X" data-share="twitter">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
    ${!compact && renderTemplate`<span>X</span>`}
  </button>

  <button class="share-btn share-facebook" aria-label="Share on Facebook" data-share="facebook">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
    ${!compact && renderTemplate`<span>Facebook</span>`}
  </button>

  <button class="share-btn share-linkedin" aria-label="Share on LinkedIn" data-share="linkedin">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
    ${!compact && renderTemplate`<span>LinkedIn</span>`}
  </button>

  <button class="share-btn share-reddit" aria-label="Share on Reddit" data-share="reddit">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"></path></svg>
    ${!compact && renderTemplate`<span>Reddit</span>`}
  </button>

  <button class="share-btn share-whatsapp" aria-label="Share on WhatsApp" data-share="whatsapp">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg>
    ${!compact && renderTemplate`<span>WhatsApp</span>`}
  </button>

  <button class="share-btn share-email" aria-label="Share via Email" data-share="email">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
    ${!compact && renderTemplate`<span>Email</span>`}
  </button>

  ${!compact && renderTemplate`<button class="share-btn share-copy" aria-label="Copy Link" data-share="copy">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
      <span>Copy</span>
    </button>`}
</div>

${renderScript($$result, "/home/krafi/web/krafi-site/src/components/pages-slug/ShareButtons.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/krafi/web/krafi-site/src/components/pages-slug/ShareButtons.astro", void 0);
const $$Astro$3 = createAstro("https://cube-css-demo.example.com");
const $$RelatedCards = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$RelatedCards;
  const { currentSlug = "", limit = 3 } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="sidebar-section">
  <div class="toc-title">Related Articles</div>
  <div class="related-cards">
    <a href="#" class="related-card">
      <div class="related-thumb">📱</div>
      <div class="related-info">
        <h4 class="related-title">Mobile-First Design Principles</h4>
        <span class="related-meta">8 min read</span>
      </div>
    </a>
    <a href="#" class="related-card">
      <div class="related-thumb">⚡</div>
      <div class="related-info">
        <h4 class="related-title">Web Performance Optimization</h4>
        <span class="related-meta">6 min read</span>
      </div>
    </a>
  </div>
</div>`;
}, "/home/krafi/web/krafi-site/src/components/pages-slug/RelatedCards.astro", void 0);
const $$Astro$2 = createAstro("https://cube-css-demo.example.com");
const $$ArticleMeta = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$ArticleMeta;
  const { author, date, readTime, difficulty, authorRating = 4.5 } = Astro2.props;
  const difficultyLower = difficulty.toLowerCase();
  const difficultyClass = difficultyLower === "beginner" ? "diff-easy" : difficultyLower === "advanced" ? "diff-hard" : "diff-intermediate";
  const stars = Array(5).fill(false).map((_, i) => i < Math.floor(authorRating));
  return renderTemplate`${maybeRenderHead()}<div class="card card-pad-lg co-grid-meta">
  <div class="meta-item">
    <div class="author-avatar author-avatar-1"></div>
    <div class="meta-content">
      <span class="meta-label">Written by</span>
      <span class="meta-value">${author}</span>
      <div class="star-rating"${addAttribute(`Author Rating: ${authorRating}`, "title")}>
        ${stars.map((filled) => renderTemplate`<svg${addAttribute(`star-icon ${filled ? "filled" : ""}`, "class")} viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
          </svg>`)}
        <span class="rating-score">${authorRating}</span>
      </div>
    </div>
  </div>

  <div class="meta-item">
    <span class="meta-icon">📅</span>
    <div class="meta-content">
      <span class="meta-label">Published</span>
      <span class="meta-value">${date}</span>
    </div>
  </div>

  <div class="meta-item">
    <span class="meta-icon">⏱️</span>
    <div class="meta-content">
      <span class="meta-label">Read Time</span>
      <span class="meta-value">${readTime} min</span>
    </div>
  </div>

  <div class="meta-item">
    <span class="meta-icon">📊</span>
    <div class="meta-content">
      <span class="meta-label">Difficulty</span>
      <span${addAttribute(`badge-difficulty ${difficultyClass}`, "class")}>${difficulty}</span>
    </div>
  </div>
</div>`;
}, "/home/krafi/web/krafi-site/src/components/pages-slug/ArticleMeta.astro", void 0);
const $$Astro$1 = createAstro("https://cube-css-demo.example.com");
const $$Breadcrumb = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Breadcrumb;
  const { items } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<nav class="breadcrumb" aria-label="Breadcrumb">
  <ol>
    ${items.map((item, index) => renderTemplate`<li>
        ${item.isCurrent ? renderTemplate`<span aria-current="page">${item.label}</span>` : renderTemplate`<a${addAttribute(item.href, "href")}>${item.label}</a>`}
      </li>`)}
  </ol>
</nav>`;
}, "/home/krafi/web/krafi-site/src/components/pages-slug/Breadcrumb.astro", void 0);
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$BlogPostLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BlogPostLayout;
  const { frontmatter } = Astro2.props;
  const { title, description = "", date, author = "Rafi", category, tags = [], image, superCategory } = frontmatter;
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const categoryUrl = category ? `/category/${slugify(category)}/` : "/blog/";
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog/" }
  ];
  if (superCategory) {
    breadcrumbs.push({ label: superCategory, href: `/super-category/${slugify(superCategory)}/` });
  }
  if (category) {
    breadcrumbs.push({ label: category, href: categoryUrl });
  }
  breadcrumbs.push({ label: title, href: "#", isCurrent: true });
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": title, "description": description, "ogType": "article" }, { "default": ($$result2) => renderTemplate`
  ${maybeRenderHead()}<div class="co-container">
    <div class="co-main-wrapper" id="main-wrapper">
      <main class="co-main">
        <!-- Hero Section -->
        <section class="hero">
          ${renderComponent($$result2, "Breadcrumb", $$Breadcrumb, { "items": breadcrumbs })}

          ${image && renderTemplate`<div class="featured-image-container">
              <span class="hero-badge left">Article</span>
              ${category && renderTemplate`<span class="hero-badge right">${category}</span>`}
              <img${addAttribute(image.src, "src")}${addAttribute(image.alt || title, "alt")} loading="eager">
            </div>`}

          ${tags.length > 0 && renderTemplate`<div class="post-tags">
              ${tags.map((tag) => renderTemplate`<a${addAttribute(`/tag/${slugify(tag)}/`, "href")} class="tag-badge">${tag}</a>`)}
            </div>`}

          <h1 class="hero-title">${title}</h1>

          ${description && renderTemplate`<p class="hero-description">${description}</p>`}

          ${renderComponent($$result2, "ArticleMeta", $$ArticleMeta, { "author": author, "date": formattedDate, "readTime": 5, "difficulty": "Intermediate" })}
        </section>

        <!-- Article Content -->
        <article id="article-content" class="co-prose">
          ${renderSlot($$result2, $$slots["default"])}
        </article>

        <!-- Share Buttons -->
        ${renderComponent($$result2, "ShareButtons", $$ShareButtons, { "title": title })}
      </main>

      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-scroll-wrapper">
          ${renderComponent($$result2, "TableOfContents", $$TableOfContents, { "headings": [] })}

          <div class="sidebar-section">
            <div class="toc-title">Share Article</div>
            ${renderComponent($$result2, "ShareButtons", $$ShareButtons, { "title": title, "compact": true })}
          </div>

          ${renderComponent($$result2, "RelatedCards", $$RelatedCards, { "currentSlug": Astro2.url.pathname })}
        </div>
      </aside>
    </div>
  </div>

  ${renderComponent($$result2, "FloatingWidget", $$FloatingWidget, { "title": title })}
` })}`;
}, "/home/krafi/web/krafi-site/src/layouts/BlogPostLayout.astro", void 0);
export {
  $$BlogPostLayout as $,
  formatDate as a,
  formatBlogPosts as f,
  slugify as s
};
