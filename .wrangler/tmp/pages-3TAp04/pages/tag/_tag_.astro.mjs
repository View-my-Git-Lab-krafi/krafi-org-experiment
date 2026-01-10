var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, d as addAttribute } from "../../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../../chunks/MainLayout_DeCIDJv1.mjs";
import { $ as $$PostCard } from "../../chunks/PostCard_BKKsuOAP.mjs";
import { f as formatBlogPosts, s as slugify } from "../../chunks/BlogPostLayout_DOsN5Gsf.mjs";
import { g as getAllBlogPosts } from "../../chunks/blogData_BsmUAwso.mjs";
import { renderers } from "../../renderers.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
async function getStaticPaths() {
  const allPosts = getAllBlogPosts();
  let allTags = [];
  allPosts.forEach((post) => {
    if (post.frontmatter?.tags) {
      const tags = Array.isArray(post.frontmatter.tags) ? post.frontmatter.tags.filter((tag) => tag && tag.trim() !== "") : typeof post.frontmatter.tags === "string" ? [post.frontmatter.tags].filter((tag) => tag && tag.trim() !== "") : [];
      allTags = allTags.concat(tags);
    }
  });
  const uniqueTags = [...new Set(allTags)].filter((tag) => tag && tag.trim() !== "");
  return uniqueTags.map((tag) => ({
    params: { tag: slugify(tag) },
    props: { name: tag }
  }));
}
const $$tag = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$tag;
  const { name } = Astro2.props;
  const allPosts = getAllBlogPosts();
  const formattedPosts = formatBlogPosts(allPosts);
  const tagPosts = formattedPosts.filter((post) => {
    if (!post.frontmatter?.tags) return false;
    const tags = Array.isArray(post.frontmatter.tags) ? post.frontmatter.tags : [post.frontmatter.tags];
    return tags.includes(name);
  });
  const tagCounts = formattedPosts.reduce((acc, post) => {
    if (post.frontmatter.tags && Array.isArray(post.frontmatter.tags)) {
      post.frontmatter.tags.forEach((tag) => {
        const tagName = String(tag);
        acc[tagName] = (acc[tagName] || 0) + 1;
      });
    }
    return acc;
  }, {});
  if (tagPosts.length === 0) {
    [...new Set(
      formattedPosts.flatMap((post) => {
        if (!post.frontmatter?.tags) return [];
        return Array.isArray(post.frontmatter.tags) ? post.frontmatter.tags : [post.frontmatter.tags];
      }).filter((tag) => tag && tag.trim() !== "")
    )];
  }
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": name }, { "default": ($$result2) => renderTemplate`
  ${maybeRenderHead()}<section class="container margin-inline-auto"${addAttribute(`Posts tagged with ${name}`, "aria-label")}>
    <h1 class="text-3xl md:text-4xl font-bold text-primary margin-block-8">Posts tagged with <span class="text-primary">${name}</span></h1>
    <div class="post-container grid gap-6 margin-block-6">
      ${tagPosts.map((post) => renderTemplate`${renderComponent($$result2, "PostCard", $$PostCard, { "frontmatter": post.frontmatter, "url": post.url, "tagType": "h2", "tagCounts": tagCounts })}`)}
    </div>
  </section>
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/tag/[tag].astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/tag/[tag].astro";
const $$url = "/tag/[tag]";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$tag,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
