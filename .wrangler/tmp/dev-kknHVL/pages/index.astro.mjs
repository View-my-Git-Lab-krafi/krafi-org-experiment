var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, al as unescapeHTML, b as renderTemplate, r as renderComponent } from "../chunks/astro/server_BvsHFOkY.mjs";
import { S as SOCIAL_LINKS, g as getIcon, $ as $$BaseLayout } from "../chunks/BaseLayout_CjEaCman.mjs";
import { renderers } from "../renderers.mjs";
const $$Astro$1 = createAstro("https://cube-css-demo.example.com");
const $$Hero = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Hero;
  const {
    name = "Krafi",
    tagline = "Tech & Innovation",
    description = "Welcome to Krafi.org! My name is Rafi. I am studying Information Technology at RUDN University in Moscow, Russia. This is not just a community—it's a reflection of my journey in the world of Free and Open Source Software (FOSS). We're a non-profit, open-source collective dedicated to creating projects that solve real-world problems.",
    profileImage = "/images/authors/rafi/Rafi_profile1.webp",
    showSocial = true,
    showButtons = true
  } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section class="hero-wrapper">
  <div class="hero">
    <!-- Image Section -->
    <div class="hero-media">
      <div class="surface surface--lg">
        <div class="hero-media-wrapper">
          <div class="hero-image-container">
            <img${addAttribute(profileImage, "src")}${addAttribute(`${name} - ${tagline}`, "alt")} class="hero-image" width="400" height="400" loading="eager" fetchpriority="high">
          </div>
        </div>
        ${showSocial && renderTemplate`<div class="hero-socials">
            ${SOCIAL_LINKS.map((social) => renderTemplate`<a${addAttribute(social.href, "href")} class="action action--icon" target="_blank" rel="noopenerferrer"${addAttribute(social.label, "aria-label")}>
                <span>${unescapeHTML(getIcon(social.icon))}</span>
              </a>`)}
          </div>`}
      </div>
    </div>

    <!-- Content Section -->
    <div class="hero-text">
      <div class="surface surface--lg">
        <h1 class="hero-heading">${name}</h1>
        <p class="hero-tagline">${tagline}</p>
        <p class="hero-description">${description}</p>
        ${showButtons && renderTemplate`<div class="hero-actions">
            <a href="/tools" class="action">
              <span>Explore Tools</span>
            </a>
            <a href="#features" class="action action--outline">
              <span>Learn More</span>
            </a>
          </div>`}
      </div>
    </div>
  </div>
</section>`;
}, "/home/krafi/web/krafi-site/src/components/Hero.astro", void 0);
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$Features = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Features;
  const {
    id = "features",
    features = [
      {
        title: "Modern Web",
        description: "Building cutting-edge web applications with the latest technologies and best practices.",
        icon: "globe",
        href: "#modern-web"
      },
      {
        title: "Open Source",
        description: "Contributing to and maintaining open source projects that empower developers worldwide.",
        icon: "code",
        href: "#open-source"
      },
      {
        title: "Design Systems",
        description: "Creating scalable, maintainable design systems using Cube CSS architecture.",
        icon: "palette",
        href: "#design-systems"
      }
    ]
  } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(id, "id")} class="features-wrapper">
  <div class="surface surface--lg">
    <div class="features-grid">
      ${features.map((feature) => renderTemplate`<a${addAttribute(feature.href, "href")} class="feature-card">
          <div class="feature-card__header">
            <span class="feature-card__icon">${unescapeHTML(getIcon(feature.icon))}</span>
            <div class="feature-card__text">
              <h3 class="feature-card__title">${feature.title}</h3>
            </div>
            <span class="feature-card__arrow">${unescapeHTML(getIcon("arrow"))}</span>
          </div>
          <p class="feature-card__description">${feature.description}</p>
        </a>`)}
    </div>
  </div>
</section>`;
}, "/home/krafi/web/krafi-site/src/components/Features.astro", void 0);
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const title = "Krafi.org - Tech & Innovation";
  const description = "Welcome to Krafi.org! My name is Rafi. I am studying Information Technology at RUDN University in Moscow, Russia. This is not just a community—it's a reflection of my journey in the world of Free and Open Source Software (FOSS).";
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": title, "description": description }, { "default": ($$result2) => renderTemplate`
  ${renderComponent($$result2, "Hero", $$Hero, {})}

  ${renderComponent($$result2, "Features", $$Features, {})}
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/index.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/index.astro";
const $$url = "";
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
