var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../chunks/MainLayout_DeCIDJv1.mjs";
import { f as formatBlogPosts } from "../chunks/BlogPostLayout_DOsN5Gsf.mjs";
import { g as getAllBlogPosts } from "../chunks/blogData_BsmUAwso.mjs";
import { SUPER_CATEGORIES, filterPostsBySuperCategory } from "../chunks/contentOrganization_C39Pssbv.mjs";
/* empty css                                 */
import { renderers } from "../renderers.mjs";
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const allPosts = getAllBlogPosts();
  const formattedPosts = formatBlogPosts(allPosts);
  const superCategoriesWithStats = SUPER_CATEGORIES.map((category) => {
    const categoryPosts = filterPostsBySuperCategory(formattedPosts, category.id);
    return {
      ...category,
      postCount: categoryPosts.length,
      latestPosts: categoryPosts.slice(0, 3)
      // Get latest 3 posts for preview
    };
  });
  const categoriesWithPosts = superCategoriesWithStats.filter((cat) => cat.postCount > 0);
  const allCategories = superCategoriesWithStats;
  const totalPosts = formattedPosts.length;
  const totalCategories = categoriesWithPosts.length;
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Super Categories", "data-astro-cid-gxkee7tl": true }, { "default": ($$result2) => renderTemplate`
  ${maybeRenderHead()}<section class="container margin-inline-auto" aria-label="Super Categories Overview" data-astro-cid-gxkee7tl>
    <!-- Header Section -->
    <div class="center margin-block-12" data-astro-cid-gxkee7tl>
      <h1 class="text-4xl md:text-5xl font-bold text-primary mb-4" data-astro-cid-gxkee7tl>
        Super Categories
      </h1>
      <p class="text-xl text-tertiary max-width-3xl margin-inline-auto" data-astro-cid-gxkee7tl>
        Explore our content organized by super categories. Each category represents a major topic area
        with related tutorials, guides, and articles.
      </p>

      <!-- Stats -->
      <div class="flex items-center justify-center gap-8 mt-8 text-sm" data-astro-cid-gxkee7tl>
        <div class="flex items-center gap-2" data-astro-cid-gxkee7tl>
          <span class="width-3 height-3 radius-full bg-primary" data-astro-cid-gxkee7tl></span>
          <span class="text-tertiary" data-astro-cid-gxkee7tl>${totalPosts} Total Posts</span>
        </div>
        <div class="flex items-center gap-2" data-astro-cid-gxkee7tl>
          <span class="width-3 height-3 radius-full bg-secondary" data-astro-cid-gxkee7tl></span>
          <span class="text-tertiary" data-astro-cid-gxkee7tl>${totalCategories} Active Categories</span>
        </div>
      </div>
    </div>

    <!-- Categories with Posts -->
    ${categoriesWithPosts.length > 0 && renderTemplate`<div class="categories-section mb-12" data-astro-cid-gxkee7tl>
        <div class="flex items-center gap-3 margin-block-6" data-astro-cid-gxkee7tl>
          <h2 class="text-2xl font-semibold text-primary" data-astro-cid-gxkee7tl>Popular Categories</h2>
          <span class="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full" data-astro-cid-gxkee7tl>
            ${categoriesWithPosts.length} categories
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-astro-cid-gxkee7tl>
          ${categoriesWithPosts.sort((a, b) => b.postCount - a.postCount).map((category) => renderTemplate`<a${addAttribute(`/super-category/${category.id}/`, "href")} class="category-card group block p-6 bg-surface/50 hover:bg-surface/80 transition-all duration-200 border border-border/20 hover:border-border/40" style="border-radius: var(--radius-lg);" data-astro-cid-gxkee7tl>
                  <!-- Category Header -->
                  <div class="flex items-start gap-4 margin-block-4" data-astro-cid-gxkee7tl>
                    <div class="text-3xl group-hover:scale-110 transition-transform duration-200" data-astro-cid-gxkee7tl>
                      ${category.icon}
                    </div>
                    <div class="flex-1" data-astro-cid-gxkee7tl>
                      <h3 class="text-lg font-semibold text-primary group-hover:text-primary transition-colors" data-astro-cid-gxkee7tl>
                        ${category.name}
                      </h3>
                      <p class="text-sm text-tertiary margin-block-1 line-clamp-2" data-astro-cid-gxkee7tl>
                        ${category.description}
                      </p>
                    </div>
                  </div>

                  <!-- Category Stats -->
                  <div class="flex items-center gap-4 margin-block-4 text-xs text-tertiary" data-astro-cid-gxkee7tl>
                    <span class="flex items-center gap-1" data-astro-cid-gxkee7tl>
                      <span class="width-2 height-2 radius-full bg-primary" data-astro-cid-gxkee7tl></span>
                      ${category.postCount} post${category.postCount !== 1 ? "s" : ""}
                    </span>
                    ${category.tags && category.tags.length > 0 && renderTemplate`<span class="flex items-center gap-1" data-astro-cid-gxkee7tl>
                        <span class="width-2 height-2 radius-full bg-secondary" data-astro-cid-gxkee7tl></span>
                        ${category.tags.length} tags
                      </span>`}
                  </div>

                  <!-- Latest Posts Preview -->
                  ${category.latestPosts.length > 0 && renderTemplate`<div class="latest-posts" data-astro-cid-gxkee7tl>
                      <h4 class="text-xs font-medium text-tertiary mb-2 uppercase tracking-wide" data-astro-cid-gxkee7tl>
                        Latest Posts
                      </h4>
                      <div class="space-y-2" data-astro-cid-gxkee7tl>
                        ${category.latestPosts.slice(0, 2).map((post) => renderTemplate`<div class="text-sm text-primary/80 hover:text-primary transition-colors truncate" data-astro-cid-gxkee7tl>
                              ${post.frontmatter?.title || "Untitled Post"}
                            </div>`)}
                        ${category.postCount > 2 && renderTemplate`<div class="text-xs text-tertiary" data-astro-cid-gxkee7tl>
                            +${category.postCount - 2} more posts
                          </div>`}
                      </div>
                    </div>`}

                  <!-- View All Link -->
                  <div class="margin-block-4 padding-block-4 border-t border-border/20" data-astro-cid-gxkee7tl>
                    <span class="text-sm font-medium text-primary group-hover:underline" data-astro-cid-gxkee7tl>
                      View all posts →
                    </span>
                  </div>
                </a>`)}
        </div>
      </div>`}

    <!-- All Categories (including empty ones for discovery) -->
    ${allCategories.length > categoriesWithPosts.length && renderTemplate`<div class="all-categories-section" data-astro-cid-gxkee7tl>
        <div class="flex items-center gap-3 mb-6" data-astro-cid-gxkee7tl>
          <h2 class="text-2xl font-semibold text-primary" data-astro-cid-gxkee7tl>All Categories</h2>
          <span class="px-3 py-1 bg-tertiary text-primary text-sm rounded-full" data-astro-cid-gxkee7tl>
            ${allCategories.length} total
          </span>
        </div>

        <div class="grid gap-4 grid--md-3 grid--lg-4 grid--xl-6" data-astro-cid-gxkee7tl>
          ${allCategories.sort((a, b) => a.name.localeCompare(b.name)).map((category) => renderTemplate`<a${addAttribute(`/super-category/${category.id}/`, "href")} class="category-mini p-4 bg-surface/30 hover:bg-surface/50 transition-colors text-center group" style="border-radius: var(--radius-lg);" data-astro-cid-gxkee7tl>
                  <div class="text-2xl mb-2 group-hover:scale-110 transition-transform" data-astro-cid-gxkee7tl>
                    ${category.icon}
                  </div>
                  <div class="text-sm font-medium text-primary group-hover:text-primary transition-colors" data-astro-cid-gxkee7tl>
                    ${category.name}
                  </div>
                  ${category.postCount > 0 && renderTemplate`<div class="text-xs text-tertiary mt-1" data-astro-cid-gxkee7tl>
                      ${category.postCount} post${category.postCount !== 1 ? "s" : ""}
                    </div>`}
                </a>`)}
        </div>
      </div>`}

    <!-- Call to Action -->
    <div class="cta-section margin-block-12 text-center p-8 bg-gradient-to-r from-primary/5 to-secondary/5 radius-2xl border border-border/20" data-astro-cid-gxkee7tl>
      <h3 class="text-xl font-semibold text-primary margin-block-2" data-astro-cid-gxkee7tl>
        Can't find what you're looking for?
      </h3>
      <p class="text-tertiary margin-block-4" data-astro-cid-gxkee7tl>
        Browse all our posts or use the search function to find specific topics.
      </p>
      <div class="flex items-center justify-center gap-4" data-astro-cid-gxkee7tl>
        <a href="/blog/" class="inline-flex items-center gap-2 px-4 py-2 bg-primary text-inverse rounded-lg hover:bg-primary/90 transition-colors" data-astro-cid-gxkee7tl>
          Browse All Posts
        </a>
        <a href="/search/" class="inline-flex items-center gap-2 px-4 py-2 bg-surface text-primary rounded-lg hover:bg-surface/80 transition-colors border border-border" data-astro-cid-gxkee7tl>
          Search Content
        </a>
      </div>
    </div>
  </section>
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/super-category/index.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/super-category/index.astro";
const $$url = "/super-category";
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
