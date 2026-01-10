var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../chunks/MainLayout_DeCIDJv1.mjs";
import { s as slugify } from "../chunks/BlogPostLayout_DOsN5Gsf.mjs";
import { g as getAllBlogPosts } from "../chunks/blogData_BsmUAwso.mjs";
import { renderers } from "../renderers.mjs";
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const allPosts = getAllBlogPosts();
  const tagCounts = {};
  allPosts.forEach((post) => {
    if (post.frontmatter.tags) {
      post.frontmatter.tags.forEach((tag) => {
        const sluggedTag = slugify(tag);
        if (tagCounts[sluggedTag]) {
          tagCounts[sluggedTag].count += 1;
        } else {
          tagCounts[sluggedTag] = { name: tag, count: 1 };
        }
      });
    }
  });
  const uniqueTags = Object.keys(tagCounts);
  const tagData = uniqueTags.map((sluggedTag) => ({
    sluggedTag,
    url: "/tag/" + sluggedTag + "/",
    name: tagCounts[sluggedTag].name,
    count: tagCounts[sluggedTag].count
  }));
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "All Tags" }, { "default": ($$result2) => renderTemplate`
  ${maybeRenderHead()}<section class="container margin-inline-auto" aria-label="All Tags">
    <div class="grid gap-lg">
      <div class="center">
        <h1 class="h1 margin-block-6">All Tags</h1>
        <p class="text-primary text-lg leading-relaxed max-width-xl margin-inline-auto">Browse all available tags to discover content by topic and find exactly what interests you.</p>
      </div>
      <div class="tag-list">
        <ul class="grid grid--auto-fit gap-4">
          ${tagData.map((tag) => renderTemplate`<li>
              <a${addAttribute(tag.url, "href")} class="flex--inline items-center justify-between width-full p-4 bg-surface border border-border/50 hover:bg-surface-muted/10 transition-all duration-300 hover-scale" style="border-radius: var(--radius-lg);">
                <span class="font-medium text-primary">${tag.name}</span>
                <span class="text-sm text-primary/70 bg-surface-muted/30 px-2 py-1" style="border-radius: var(--radius-md);">${tag.count}</span>
              </a>
            </li>`)}
        </ul>
      </div>
    </div>
    <div class="smile-wrapper margin-block-12">
        <div class="smile"></div>
    </div>
  </section>
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/tag/index.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/tag/index.astro";
const $$url = "/tag";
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
