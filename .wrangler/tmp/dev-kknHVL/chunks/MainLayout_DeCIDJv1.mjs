var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, an as renderSlot } from "./astro/server_BvsHFOkY.mjs";
import { $ as $$BaseLayout } from "./BaseLayout_CjEaCman.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$MainLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$MainLayout;
  const {
    title = "Rafi's Journal - Technology, Development, and Innovation",
    description = "Exploring the frontiers of technology, development, and digital innovation through tutorials, guides, and insights.",
    canonicalUrl,
    image,
    ogType = "website",
    noIndex = false
  } = Astro2.props;
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": title, "description": description, "canonicalUrl": canonicalUrl, "image": image, "ogType": ogType, "noIndex": noIndex }, { "default": ($$result2) => renderTemplate`
  ${renderSlot($$result2, $$slots["default"])}
` })}`;
}, "/home/krafi/web/krafi-site/src/layouts/MainLayout.astro", void 0);
export {
  $$MainLayout as $
};
