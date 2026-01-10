var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead, al as unescapeHTML } from "../../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$BlogPostLayout } from "../../chunks/BlogPostLayout_DOsN5Gsf.mjs";
import { g as getAllBlogPosts } from "../../chunks/blogData_BsmUAwso.mjs";
import { renderers } from "../../renderers.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
async function getStaticPaths() {
  const allPosts = getAllBlogPosts();
  return allPosts.map((post) => {
    const urlParts = post.url.split("/").filter((part) => part && part !== "blog" && part !== "");
    let slug;
    if (urlParts.length === 2) {
      slug = `${urlParts[0]}/${urlParts[1]}`;
    } else if (urlParts.length === 1) {
      slug = urlParts[0];
    } else {
      slug = urlParts[urlParts.length - 1] || "unknown";
    }
    return {
      params: {
        slug
      },
      props: {
        post
      }
    };
  });
}
const $$ = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$;
  const { post } = Astro2.props;
  const { frontmatter, content } = post;
  const urlParts = post.url.split("/").filter((part) => part && part !== "blog" && part !== "");
  const hasSuperCategory = urlParts.length === 2;
  const superCategory = hasSuperCategory ? urlParts[0] : null;
  const enhancedFrontmatter = {
    ...frontmatter,
    superCategory,
    url: post.url
  };
  return renderTemplate`${hasSuperCategory ? renderTemplate`${renderComponent($$result, "BlogPostLayout", $$BlogPostLayout, { "frontmatter": enhancedFrontmatter }, { "default": ($$result2) => renderTemplate`
    ${maybeRenderHead()}<div class="mb-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
      <p class="text-sm text-primary">
        <span class="font-semibold">Category:</span> ${superCategory}
      </p>
    </div>
    <div>${unescapeHTML(content)}</div>
  ` })}` : renderTemplate`${renderComponent($$result, "BlogPostLayout", $$BlogPostLayout, { "frontmatter": enhancedFrontmatter }, { "default": ($$result2) => renderTemplate`
    <div>${unescapeHTML(content)}</div>
  ` })}`}`;
}, "/home/krafi/web/krafi-site/src/pages/blog/[...slug].astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/blog/[...slug].astro";
const $$url = "/blog/[...slug]";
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
