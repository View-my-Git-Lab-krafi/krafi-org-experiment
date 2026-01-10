var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../chunks/MainLayout_DeCIDJv1.mjs";
import { $ as $$CategoryCloud } from "../chunks/CategoryCloud_D9JEC72l.mjs";
import { renderers } from "../renderers.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
const prerender = false;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Categories" }, { "default": ($$result2) => renderTemplate`
  ${maybeRenderHead()}<section class="container mx-auto" aria-label="Blog categories">
    <div class="grid gap-lg">
      <div class="text-center">
        <h1 class="h1 mb-6">Blog Categories</h1>
        <p class="text-primary text-lg leading-relaxed max-width-2xl mx-auto">Explore our blog posts organized by categories to find exactly what you're looking for.</p>
      </div>
      ${renderComponent($$result2, "CategoryCloud", $$CategoryCloud, { "showCount": true })}
    </div>
    <div class="smile-wrapper mt-12">
      <div class="smile"></div>
    </div>
  </section>
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/category/index.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/category/index.astro";
const $$url = "/category";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  prerender,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
