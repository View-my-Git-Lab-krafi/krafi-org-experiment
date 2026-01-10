var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$BaseLayout } from "../chunks/BaseLayout_CjEaCman.mjs";
import { renderers } from "../renderers.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
const prerender = false;
const $$slug = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { slug } = Astro2.params;
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": slug }, { "default": ($$result2) => renderTemplate`
  ${maybeRenderHead()}<h1>${slug}</h1>
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/[slug].astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/[slug].astro";
const $$url = "/[slug]";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  prerender,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
