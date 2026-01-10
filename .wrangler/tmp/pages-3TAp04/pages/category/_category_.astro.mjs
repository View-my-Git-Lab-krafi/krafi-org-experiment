var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute, am as Fragment } from "../../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../../chunks/MainLayout_DeCIDJv1.mjs";
import { $ as $$PostCard } from "../../chunks/PostCard_BKKsuOAP.mjs";
import { f as formatBlogPosts, s as slugify } from "../../chunks/BlogPostLayout_DOsN5Gsf.mjs";
import { g as getAllBlogPosts } from "../../chunks/blogData_BsmUAwso.mjs";
import { renderers } from "../../renderers.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
async function getStaticPaths() {
  const allPosts = getAllBlogPosts();
  const categories = allPosts.map((post) => post.frontmatter?.category).filter((category) => category && category.trim() !== "");
  const commonCategories = [
    "open-source",
    "programming",
    "tutorials",
    "tools",
    "tips",
    "AI & Machine Learning",
    "Linux",
    "Python",
    "Web",
    "Technology",
    "Gaming",
    // Additional commonly requested categories
    "DevOps",
    "Web Development",
    "Machine Learning"
  ];
  const uniqueCategories = [.../* @__PURE__ */ new Set([...categories, ...commonCategories])];
  return uniqueCategories.map((category) => ({
    params: { category: slugify(category) },
    props: { name: category }
  }));
}
const $$category = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$category;
  const { category } = Astro2.params;
  const { name } = Astro2.props;
  const allPosts = getAllBlogPosts();
  const formattedPosts = formatBlogPosts(allPosts);
  const catPosts = formattedPosts.filter(
    (post) => post.frontmatter.category && slugify(post.frontmatter.category) === category
  );
  const tagCounts = formattedPosts.reduce((acc, post) => {
    if (post.frontmatter.tags && Array.isArray(post.frontmatter.tags)) {
      post.frontmatter.tags.forEach((tag) => {
        const tagName = String(tag);
        acc[tagName] = (acc[tagName] || 0) + 1;
      });
    }
    return acc;
  }, {});
  const hasPosts = catPosts.length > 0;
  const allCategories = [...new Set(
    formattedPosts.map((post) => post.frontmatter?.category).filter((cat) => cat && cat.trim() !== "")
  )];
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": name }, { "default": ($$result2) => renderTemplate`
  ${maybeRenderHead()}<section class="container margin-inline-auto"${addAttribute(`Posts about ${name}`, "aria-label")}>
    <h1 class="text-3xl md:text-4xl font-bold text-primary margin-block-8" style="margin-bottom: var(--radius-lg);">
      ${hasPosts ? renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate`
          Posts about <span class="text-primary">${name}</span>
        ` })}` : renderTemplate`${renderComponent($$result2, "Fragment", Fragment, {}, { "default": ($$result3) => renderTemplate`
          Category: <span class="text-primary">${name}</span>
        ` })}`}
    </h1>

    ${hasPosts ? renderTemplate`<div class="post-container grid gap-6 margin-block-6">
        ${catPosts.map((post) => renderTemplate`${renderComponent($$result2, "PostCard", $$PostCard, { "frontmatter": post.frontmatter, "url": post.url, "tagType": "h2", "tagCounts": tagCounts })}`)}
      </div>` : renderTemplate`<div class="empty-category-message center py-12" style="padding: 3rem 0;">
        <p class="text-lg text-primary margin-block-6">
          No posts found in the <strong>${name}</strong> category yet.
        </p>
        <p class="text-tertiary margin-block-8">Check out these available categories:</p>
        <div class="category-links grid gap-4 grid--md-3 grid--lg-4 max-width-4xl margin-inline-auto">
          ${allCategories.map((category2) => renderTemplate`<a${addAttribute(`/category/${slugify(category2)}`, "href")} class="category-link p-3 bg-surface/50 hover:bg-surface/80 transition-colors text-sm font-medium" style="border-radius: var(--radius-lg);">
                ${category2}
              </a>`)}
        </div>
      </div>`}
  </section>
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/category/[category].astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/category/[category].astro";
const $$url = "/category/[category]";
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
