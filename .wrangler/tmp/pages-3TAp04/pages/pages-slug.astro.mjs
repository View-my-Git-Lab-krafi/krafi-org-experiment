var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, ao as renderScript, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$BaseLayout } from "../chunks/BaseLayout_CjEaCman.mjs";
/* empty css                                      */
import { renderers } from "../renderers.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$PagesSlug = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PagesSlug;
  const title = "Building Modern Web Applications: A Comprehensive Guide";
  const description = "Learn how to build performant, accessible, and beautiful web applications using modern technologies and best practices.";
  const publishDate = "2024-12-10T12:00:00+00:00";
  const author = "Rafi's Journal";
  const readTime = 4;
  const tags = ["Astro", "Web Development", "UX", "Accessibility", "JavaScript"];
  const featuredImage = { src: "https://picsum.photos/seed/webdev/1200/800", alt: "Abstract Technology Background featuring modern web development tools" };
  const authorRating = 4.8;
  const difficulty = "Intermediate";
  const formattedDate = new Date(publishDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const stars = Array(5).fill(false).map((_, i) => i < Math.floor(authorRating));
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": title, "description": description }, { "default": async ($$result2) => renderTemplate`
  ${maybeRenderHead()}<div class="co-container">
    <div class="co-main-wrapper" id="main-wrapper">
      <main class="co-main">
        <section class="hero">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><span>Web Development</span></li>
            </ol>
          </nav>
          <div class="featured-image-container">
            <span class="hero-badge left">Tutorial</span>
            <span class="hero-badge right">Web Development</span>
            <img${addAttribute(featuredImage.src, "src")}${addAttribute(featuredImage.alt, "alt")} loading="lazy" width="1200" height="800">
          </div>
          <div class="post-tags">
            ${tags.map((tag) => renderTemplate`<a href="#" class="tag-badge">${tag}</a>`)}
          </div>
          <h1 class="hero-title">${title}</h1>
          <p class="hero-description">${description}</p>
          <div class="card card-pad-lg co-grid-meta">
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
                <span class="meta-value">${formattedDate}</span>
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
                <span class="badge-difficulty diff-intermediate">${difficulty}</span>
              </div>
            </div>
          </div>
        </section>

        <article id="article-content" class="co-prose">
          <h2 id="introduction">Introduction</h2>
          <p>Modern web development requires a deep understanding of multiple technologies working in harmony. This guide explores the essential concepts that every professional web developer should master, from foundational HTML and CSS principles to advanced JavaScript patterns and accessibility best practices.</p>

          <div class="callout callout-info">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4M12 8h.01"></path></svg>
            <div>
              <div class="callout-title">Key Takeaway</div>
              <p class="callout-text">Building modern web applications requires balancing performance, accessibility, and user experience.</p>
            </div>
          </div>

          <p>We'll cover everything you need to know to build robust, scalable, and accessible web applications that stand the test of time.</p>

          <h2 id="getting-started">Getting Started</h2>
          <p>Before diving into complex frameworks and libraries, it's essential to have a solid grasp of the core web technologies.</p>

          <h3 id="html-basics">HTML Fundamentals</h3>
          <p>HTML (HyperText Markup Language) forms the foundation of every web page. Understanding semantic HTML is crucial for creating accessible and SEO-friendly content.</p>

          <div class="code-block">
            <div class="code-header">
              <span class="code-lang">HTML</span>
              <button class="code-copy" aria-label="Copy code">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                Copy
              </button>
            </div>
            <pre class="code-content"><code><span class="token-keyword">&lt;article&gt;</span>
  <span class="token-keyword">&lt;header&gt;</span>
    <span class="token-keyword">&lt;h1&gt;</span>Article Title<span class="token-keyword">&lt;/h1&gt;</span>
    <span class="token-keyword">&lt;time&gt;</span>2024-12-10<span class="token-keyword">&lt;/time&gt;</span>
  <span class="token-keyword">&lt;/header&gt;</span>
  <span class="token-keyword">&lt;p&gt;</span>Content goes here...<span class="token-keyword">&lt;/p&gt;</span>
<span class="token-keyword">&lt;/article&gt;</span></code></pre>
          </div>

          <h3 id="css-essentials">CSS Essentials</h3>
          <p>CSS (Cascading Style Sheets) brings your HTML to life with visual styling. Modern CSS has evolved significantly, offering powerful features like CSS Grid, Flexbox, and custom properties.</p>

          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Purpose</th>
                  <th>Browser Support</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>CSS Grid</strong></td><td>Two-dimensional layout system</td><td>All modern browsers</td></tr>
                <tr><td><strong>CSS Variables</strong></td><td>Theming and dynamic styling</td><td>All modern browsers</td></tr>
                <tr><td><strong>Flexbox</strong></td><td>One-dimensional layouts</td><td>All modern browsers</td></tr>
              </tbody>
            </table>
          </div>

          <blockquote>
            <p>The best code is no code at all. Every additional line adds complexity.</p>
            <cite>- Krafi Engineering Philosophy</cite>
          </blockquote>

          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>

          <h2 id="interactive-quiz">Knowledge Check</h2>
          <p>Test your understanding with this interactive quiz.</p>

          <div class="quiz-container" id="quiz-app">
            <div id="quiz-announcer" class="sr-only" aria-live="polite"></div>
            <div id="quiz-content-window" class="quiz-content-window"></div>
          </div>

          <h2 id="advanced-topics">Advanced Topics</h2>
          <p>Once you've mastered the basics, you can move on to more advanced concepts that will take your web development skills to the next level.</p>

          <div class="callout callout-warning">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            <div>
              <div class="callout-title">Pro Tip</div>
              <p class="callout-text">Always measure performance impact before optimizing. Premature optimization can lead to more complex code without significant benefits.</p>
            </div>
          </div>

          <h2 id="conclusion">Conclusion</h2>
          <p>Building modern web applications is a journey that requires continuous learning and adaptation. By following the principles and practices outlined in this guide, you'll be well-equipped to create exceptional web experiences that delight users and stand the test of time.</p>

          <p>Remember to always prioritize accessibility, performance, and user experience in your development process. These core principles will guide you toward building better web applications.</p>
        </article>
      </main>

      <aside class="sidebar">
        <div class="sidebar-scroll-wrapper">
          <div class="sidebar-inner">
            <nav class="toc" aria-label="Table of Contents">
              <div class="toc-title">On this page</div>
              <a href="#introduction" class="toc-link">Introduction</a>
              <a href="#getting-started" class="toc-link">Getting Started</a>
              <a href="#html-basics" class="toc-link">HTML Fundamentals</a>
              <a href="#css-essentials" class="toc-link">CSS Essentials</a>
              <a href="#interactive-quiz" class="toc-link">Knowledge Check</a>
              <a href="#advanced-topics" class="toc-link">Advanced Topics</a>
              <a href="#conclusion" class="toc-link">Conclusion</a>
            </nav>

            <div class="sidebar-section">
              <div class="toc-title">Share Article</div>
              <div class="share-buttons">
                <button class="share-btn share-x" aria-label="Share on X">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                  <span>X</span>
                </button>
                <button class="share-btn share-facebook" aria-label="Share on Facebook">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
                  <span>Facebook</span>
                </button>
                <button class="share-btn share-linkedin" aria-label="Share on LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
                  <span>LinkedIn</span>
                </button>
                <button class="share-btn share-reddit" aria-label="Share on Reddit">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"></path></svg>
                  <span>Reddit</span>
                </button>
                <button class="share-btn share-whatsapp" aria-label="Share on WhatsApp">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg>
                  <span>WhatsApp</span>
                </button>
                <button class="share-btn share-email" aria-label="Share via Email">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  <span>Email</span>
                </button>
                <button class="share-btn share-copy" aria-label="Copy Link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                  <span>Copy</span>
                </button>
              </div>
            </div>

            <div class="sidebar-section">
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
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>

  
  <div class="floating-reading-info" id="floating-widget" aria-live="polite">
    <div class="floating-header">
      <span class="floating-label">Reading Progress</span>
      <button class="btn-close-floating" id="btn-close-floating" aria-label="Dismiss widget">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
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

  <div class="toast-container" id="toast-container" aria-live="polite"></div>
` })}

${renderScript($$result, "/home/krafi/web/krafi-site/src/pages/pages-slug.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/krafi/web/krafi-site/src/pages/pages-slug.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/pages-slug.astro";
const $$url = "/pages-slug";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$PagesSlug,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
