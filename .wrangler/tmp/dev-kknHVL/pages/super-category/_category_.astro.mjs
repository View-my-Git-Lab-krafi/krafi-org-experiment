var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute, am as Fragment } from "../../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../../chunks/MainLayout_DeCIDJv1.mjs";
import { $ as $$PostCard } from "../../chunks/PostCard_BKKsuOAP.mjs";
import { f as formatBlogPosts } from "../../chunks/BlogPostLayout_DOsN5Gsf.mjs";
import { g as getAllBlogPosts } from "../../chunks/blogData_BsmUAwso.mjs";
import { filterPostsBySuperCategory, getSmartEmoji, getSuperCategoryFromUrl, SUPER_CATEGORIES } from "../../chunks/contentOrganization_C39Pssbv.mjs";
/* empty css                                         */
import { renderers } from "../../renderers.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
async function getStaticPaths() {
  const allPosts = getAllBlogPosts();
  const formattedPosts = formatBlogPosts(allPosts);
  const usedSuperCategories = new Set(
    formattedPosts.map((post) => {
      const superCategory = getSuperCategoryFromUrl(post.url);
      return superCategory || "web";
    })
  );
  const superCategoryDetails = SUPER_CATEGORIES.filter(
    (cat) => usedSuperCategories.has(cat.id)
  );
  return superCategoryDetails.map((category) => ({
    params: { category: category.id },
    props: {
      categoryDetails: category,
      allSuperCategories: superCategoryDetails
    }
  }));
}
const $$category = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$category;
  function generateDisplayName(dirName) {
    return dirName.split(/[-_]/g).map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  }
  const { category } = Astro2.params;
  const { categoryDetails, allSuperCategories } = Astro2.props;
  const allPosts = getAllBlogPosts();
  const formattedPosts = formatBlogPosts(allPosts);
  const superCategoryPosts = filterPostsBySuperCategory(formattedPosts, category);
  const tagCounts = formattedPosts.reduce((acc, post) => {
    if (post.frontmatter.tags && Array.isArray(post.frontmatter.tags)) {
      post.frontmatter.tags.forEach((tag) => {
        const tagName = String(tag);
        acc[tagName] = (acc[tagName] || 0) + 1;
      });
    }
    return acc;
  }, {});
  const hasPosts = superCategoryPosts.length > 0;
  const displayName = categoryDetails?.name || generateDisplayName(category);
  const displayEmoji = categoryDetails?.icon || getSmartEmoji(category);
  const breadcrumb = [
    { name: "Home", url: "/" },
    { name: "Super Categories", url: "/super-category/" },
    { name: displayName, url: `/super-category/${category}/` }
  ];
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": displayName, "data-astro-cid-iglbauoh": true }, { "default": ($$result2) => renderTemplate`
  ${maybeRenderHead()}<section class="container mx-auto"${addAttribute(`Posts in ${displayName}`, "aria-label")} data-astro-cid-iglbauoh>
    <!-- Breadcrumb Navigation -->
    <nav class="breadcrumb mb-6" aria-label="Breadcrumb" data-astro-cid-iglbauoh>
      <ol class="flex items-center gap-2 text-sm text-tertiary" data-astro-cid-iglbauoh>
        ${breadcrumb.map((item, index) => renderTemplate`<li class="flex items-center" data-astro-cid-iglbauoh>
            ${index > 0 && renderTemplate`<span class="mx-2" data-astro-cid-iglbauoh>/</span>`}
            ${index === breadcrumb.length - 1 ? renderTemplate`<span class="text-foreground font-medium" data-astro-cid-iglbauoh>${item.name}</span>` : renderTemplate`<a${addAttribute(item.url, "href")} class="hover:text-foreground transition-colors" data-astro-cid-iglbauoh>
                ${item.name}
              </a>`}
          </li>`)}
      </ol>
    </nav>

    <!-- Category Header -->
    <div class="category-header mb-8" data-astro-cid-iglbauoh>
      <div class="flex items-center gap-4 mb-4" data-astro-cid-iglbauoh>
        <div class="text-4xl" data-astro-cid-iglbauoh>${displayEmoji}</div>
        <div data-astro-cid-iglbauoh>
          <h1 class="text-3xl md:text-4xl font-bold text-primary" data-astro-cid-iglbauoh>
            ${hasPosts ? renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "data-astro-cid-iglbauoh": true }, { "default": ($$result3) => renderTemplate`Posts in <span class="text-primary" data-astro-cid-iglbauoh>${displayName}</span>` })}` : renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "data-astro-cid-iglbauoh": true }, { "default": ($$result3) => renderTemplate`Super Category: <span class="text-primary" data-astro-cid-iglbauoh>${displayName}</span>` })}`}
          </h1>
          ${categoryDetails?.description && renderTemplate`<p class="text-tertiary mt-2 text-lg max-w-2xl" data-astro-cid-iglbauoh>
              ${categoryDetails.description}
            </p>`}
        </div>
      </div>

      <!-- Category Stats -->
      ${hasPosts && renderTemplate`<div class="flex items-center gap-6 text-sm text-tertiary" data-astro-cid-iglbauoh>
          <span class="flex items-center gap-2" data-astro-cid-iglbauoh>
            <span class="width-2 height-2 radius-full bg-primary" data-astro-cid-iglbauoh></span>
            ${superCategoryPosts.length} post${superCategoryPosts.length !== 1 ? "s" : ""}
          </span>
          ${categoryDetails?.tags && renderTemplate`<span class="flex items-center gap-2" data-astro-cid-iglbauoh>
              <span class="w-2 h-2 rounded-full bg-secondary" data-astro-cid-iglbauoh></span>
              ${categoryDetails.tags.length} tag${categoryDetails.tags.length !== 1 ? "s" : ""}
            </span>`}
        </div>`}
    </div>

    <!-- Posts Grid -->
    ${hasPosts ? renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "data-astro-cid-iglbauoh": true }, { "default": ($$result3) => renderTemplate`
        
        <div class="flex items-center justify-between mb-6" data-astro-cid-iglbauoh>
          <div class="text-sm text-tertiary" data-astro-cid-iglbauoh>
            Showing ${superCategoryPosts.length} post${superCategoryPosts.length !== 1 ? "s" : ""} in ${displayName}
          </div>
          <!-- You could add sort options here in the future -->
        </div>

        <div class="post-container grid gap-6" data-astro-cid-iglbauoh>
          ${superCategoryPosts.map((post) => renderTemplate`${renderComponent($$result3, "PostCard", $$PostCard, { "frontmatter": post.frontmatter, "url": post.url, "tagType": "h2", "tagCounts": tagCounts, "data-astro-cid-iglbauoh": true })}`)}
        </div>
      ` })}` : renderTemplate`<!-- Empty State -->
      <div class="empty-category-message text-center py-12" data-astro-cid-iglbauoh>
        <div class="text-6xl mb-4 opacity-50" data-astro-cid-iglbauoh>${displayEmoji}</div>
        <p class="text-lg text-primary mb-6" data-astro-cid-iglbauoh>
          No posts found in the <strong data-astro-cid-iglbauoh>${displayName}</strong> super category yet.
        </p>
        <p class="text-tertiary mb-8" data-astro-cid-iglbauoh>Check out these available super categories:</p>

        <!-- Show other available super categories -->
        <div class="category-links grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-width-4xl margin-inline-auto" data-astro-cid-iglbauoh>
          ${allSuperCategories.filter((cat) => cat.id !== category).map((cat) => renderTemplate`<a${addAttribute(`/super-category/${cat.id}/`, "href")} class="category-link p-4 bg-surface-muted hover:bg-surface-secondary transition-all text-sm font-medium border border-border/20 hover:border-border/40 radius-lg" data-astro-cid-iglbauoh>
                <div class="text-2xl margin-block-2" data-astro-cid-iglbauoh>${cat.icon}</div>
                <div class="font-semibold text-foreground" data-astro-cid-iglbauoh>${cat.name}</div>
                <div class="text-xs text-muted-foreground mt-1" data-astro-cid-iglbauoh>
                  ${cat.description}
                </div>
              </a>`)}
        </div>
      </div>`}

    <!-- Related Categories (when posts exist) -->
    ${hasPosts && allSuperCategories.length > 1 && renderTemplate`<div class="related-categories mt-12 pt-8 border-t border-border/20" data-astro-cid-iglbauoh>
        <h2 class="text-xl font-semibold text-foreground mb-4" data-astro-cid-iglbauoh>Explore Other Super Categories</h2>
        <div class="category-links grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" data-astro-cid-iglbauoh>
          ${allSuperCategories.filter((cat) => cat.id !== category).slice(0, 8).map((cat) => renderTemplate`<a${addAttribute(`/super-category/${cat.id}/`, "href")} class="category-link p-3 bg-surface-light hover:bg-surface-muted transition-colors text-sm font-medium radius-lg" data-astro-cid-iglbauoh>
                <div class="text-xl margin-block-1" data-astro-cid-iglbauoh>${cat.icon}</div>
                <div class="font-medium text-foreground" data-astro-cid-iglbauoh>${cat.name}</div>
              </a>`)}
        </div>
      </div>`}
  </section>
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/super-category/[category].astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/super-category/[category].astro";
const $$url = "/super-category/[category]";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$category,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
