var _a2;
globalThis.process ?? (globalThis.process = {});
(_a2 = globalThis.process).env ?? (_a2.env = {});
import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate, r as renderComponent, al as unescapeHTML, ao as renderScript, an as renderSlot, ap as renderHead, aq as defineScriptVars } from "./astro/server_BvsHFOkY.mjs";
/* empty css                          */
const $$Astro$4 = createAstro("https://cube-css-demo.example.com");
const $$BrandLogo = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$BrandLogo;
  const { class: className } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<svg${addAttribute(`brand-logo ${className || ""}`, "class")} viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" data-astro-cid-sn75uigh>
  <g transform="translate(0.000000,1024.000000) scale(0.100000,-0.100000)" data-astro-cid-sn75uigh>
    <!-- Border with breathing animation -->
    <rect class="brand-logo__border" x="400" y="400" width="9200" height="9200" rx="1400" data-astro-cid-sn75uigh></rect>

    <!-- Inner paths with color morphing animation -->
    <path class="brand-logo__path" d="M3732 7702 c-27 -11 -177 -131 -419 -337 -599 -508 -717 -610 -756 -650 -91 -93 -101 -258 -22 -361 27 -35 177 -166 516 -450 91 -76 260 -218 375 -315 116 -97 230 -187 255 -200 35 -19 60 -24 119 -24 90 0 138 22 197 89 66 75 80 171 38 259 -20 42 -47 66 -521 458 -170 142 -319 268 -332 282 -30 32 -39 94 -19 133 20 38 33 50 475 423 204 172 381 328 392 345 59 96 44 211 -38 295 -68 71 -165 91 -260 53z" data-astro-cid-sn75uigh></path>
    <path class="brand-logo__path" d="M6325 7701 c-129 -59 -180 -191 -124 -322 22 -50 117 -135 705 -627 67 -56 133 -115 147 -132 32 -38 42 -81 27 -123 -11 -36 -17 -41 -465 -412 -132 -109 -272 -225 -311 -258 -84 -69 -113 -117 -121 -192 -19 -178 163 -316 342 -260 60 19 161 100 835 671 349 296 352 298 380 354 35 66 34 176 -2 245 -38 72 -10 47 -846 750 -350 294 -358 301 -402 314 -54 16 -119 13 -165 -8z" data-astro-cid-sn75uigh></path>
    <path class="brand-logo__path" d="M4612 5890 c-52 -12 -109 -56 -139 -107 -25 -43 -28 -58 -28 -134 0 -78 3 -90 30 -134 19 -31 49 -61 79 -80 l49 -30 509 -3 c325 -2 523 1 547 8 57 15 102 50 136 104 27 44 30 58 30 130 0 112 -39 180 -130 229 -39 22 -48 22 -545 24 -278 1 -520 -2 -538 -7z" data-astro-cid-sn75uigh></path>
    <path class="brand-logo__path" d="M1781 5130 c-92 -34 -159 -94 -199 -180 -35 -75 -35 -166 2 -275 67 -199 250 -511 442 -750 117 -146 379 -406 534 -530 572 -459 1269 -762 1975 -859 369 -51 800 -51 1155 0 592 86 1140 297 1664 641 600 394 1073 928 1281 1448 81 203 72 300 -38 410 -87 86 -147 109 -287 110 -99 0 -109 -2 -172 -33 -83 -41 -116 -80 -168 -198 -119 -270 -287 -512 -520 -744 -253 -254 -497 -427 -835 -595 -236 -117 -417 -187 -615 -239 -264 -70 -502 -104 -780 -113 -850 -27 -1685 260 -2285 783 -301 263 -522 553 -656 860 -72 166 -104 204 -209 253 -75 34 -210 40 -289 11z" data-astro-cid-sn75uigh></path>
  </g>
</svg>`;
}, "/home/krafi/web/krafi-site/src/components/header/BrandLogo.astro", void 0);
const home = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\n';
const user = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>\n';
const book = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>\n';
const code = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>\n';
const mail = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>\n';
const menu = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>\n';
const close = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>\n';
const chevron = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>\n';
const arrow = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>\n';
const copy = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>\n';
const check = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>\n';
const globe = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>\n';
const palette = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/></svg>\n';
const sun = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2"/><path d="M12 21v2"/><path d="M4.22 4.22l1.42 1.42"/><path d="M18.36 18.36l1.42 1.42"/><path d="M1 12h2"/><path d="M21 12h2"/><path d="M4.22 19.78l1.42-1.42"/><path d="M18.36 5.64l1.42-1.42"/></svg>\n';
const reset = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>\n';
const folder = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>\n';
const cookie = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n  <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"></path>\n  <circle cx="8.5" cy="8.5" r="1"></circle>\n  <circle cx="10.5" cy="15.5" r="1"></circle>\n  <circle cx="15.5" cy="12.5" r="1"></circle>\n</svg>\n';
const settings = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n  <circle cx="12" cy="12" r="3"></circle>\n  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path>\n</svg>\n';
const github = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>\n';
const twitter = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>\n';
const linkedin = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9" rx="2"/><circle cx="4" cy="4" r="2"/></svg>\n';
const rss = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>\n';
const iconData = {
  home,
  user,
  book,
  code,
  mail,
  menu,
  close,
  chevron,
  arrow,
  copy,
  check,
  globe,
  palette,
  sun,
  reset,
  folder,
  cookie,
  settings,
  github,
  twitter,
  linkedin,
  rss
};
Object.entries(iconData).map(
  ([name, svg]) => ({
    name,
    svg
  })
);
function getIcon(iconName) {
  return iconData[iconName] || "";
}
const $$Astro$3 = createAstro("https://cube-css-demo.example.com");
const $$Header = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$Header;
  const {
    siteName: _siteName = "Krafi.org",
    tagline = "Tech & Innovation",
    logoIcon: _logoIcon = "K",
    navItems = [
      { label: "Home", href: "/", icon: "home" },
      { label: "Blog", href: "/blog", icon: "book" },
      {
        label: "Resources",
        href: "/resources",
        icon: "folder",
        children: [
          { label: "Projects", href: "/tools", description: "View our latest work" }
        ]
      },
      { label: "About", href: "/about", icon: "user" },
      { label: "Contact", href: "/contact", icon: "mail" }
    ],
    showSearch = true
  } = Astro2.props;
  const currentPath = Astro2.url.pathname;
  return renderTemplate`${maybeRenderHead()}<header class="site-header" id="siteHeader">
  <!-- Scroll Progress Indicator - positioned at top of header -->
  <div id="scrollIndicator" class="scroll-indicator" role="progressbar" aria-label="Scroll progress"></div>

  <div class="site-header__inner container container--1400">
    <!-- Left Section: Brand Identity -->
    <a href="/" class="site-brand" aria-label="Krafi.org - Home" data-tooltip="Go to Homepage">
      <div class="site-brand__logo">
        ${renderComponent($$result, "BrandLogo", $$BrandLogo, {})}
      </div>
      <div class="site-brand__content">
        <span class="site-brand__name">${_siteName}</span>
        <span class="site-brand__tagline">${tagline}</span>
      </div>
    </a>

    <!-- Center Section: Primary Navigation -->
    <nav class="site-nav" aria-label="Primary navigation">
      <ul class="site-nav__list">
        ${navItems.map((item) => renderTemplate`<li${addAttribute(["site-nav__item", item.children && "site-nav__item--has-dropdown"], "class:list")}>
            <a${addAttribute(item.href, "href")}${addAttribute(["site-nav__link", currentPath === item.href && "site-nav__link--active"], "class:list")}${addAttribute(currentPath === item.href ? "page" : void 0, "aria-current")}${addAttribute(item.label === "Home" ? "Return to Homepage" : item.label === "Blog" ? "Read our latest articles" : item.label === "Resources" ? "Browse tools and guides" : item.label === "About" ? "Learn about Krafi and our mission" : item.label === "Contact" ? "Get in touch with us" : "", "data-tooltip")}>
              <span class="site-nav__icon">${unescapeHTML(getIcon(item.icon || ""))}</span>
              <span class="site-nav__label">${item.label}</span>
              ${item.children && renderTemplate`<span class="site-nav__chevron">${unescapeHTML(getIcon("chevron"))}</span>`}
            </a>
            ${item.children && renderTemplate`<div class="site-nav__dropdown">
                <ul class="site-nav__dropdown-list">
                  ${item.children.map((child) => renderTemplate`<li class="site-nav__dropdown-item">
                      <a${addAttribute(child.href, "href")} class="site-nav__dropdown-link" data-tooltip="View our latest projects and work">
                        <span class="site-nav__dropdown-label">${child.label}</span>
                        ${child.description && renderTemplate`<span class="site-nav__dropdown-description">${child.description}</span>`}
                      </a>
                    </li>`)}
                </ul>
              </div>`}
          </li>`)}
      </ul>
    </nav>

    <!-- Right Section: Actions & Accessibility -->
    <div class="site-actions">
      ${showSearch && renderTemplate`<a href="/search" class="site-search" data-tooltip="Search articles & content">
          <input type="search" class="site-search__input" placeholder="Search articles..." aria-label="Search site content" readonly>
          <span class="site-search__icon">${unescapeHTML(getIcon("search"))}</span>
        </a>`}

      <!-- Theme Toggle -->
      <button class="button button--secondary button--icon" id="themeToggle" aria-label="Toggle theme" data-tooltip="Toggle theme">
        <span class="theme-toggle__icon">
          <span>${unescapeHTML(getIcon("sun"))}</span>
        </span>
      </button>

      <!-- Accessibility Menu Toggle -->
      <button class="button button--secondary button--icon accessibility-toggle" id="accessibilityMenuToggle" aria-label="Open accessibility menu" data-tooltip="Accessibility settings">
        <span class="accessibility-toggle__icon">
          <span>${unescapeHTML(getIcon("settings"))}</span>
        </span>
      </button>

      <!-- Mobile Menu Toggle -->
      <button class="button button--secondary button--icon mobile-toggle" id="mobileToggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobileMenu" data-tooltip="Open navigation menu">
        <span class="mobile-toggle__icon mobile-toggle__icon--open">${unescapeHTML(getIcon("menu"))}</span>
        <span class="mobile-toggle__icon mobile-toggle__icon--close">${unescapeHTML(getIcon("close"))}</span>
      </button>
    </div>
  </div>

  <!-- Mobile Navigation Overlay -->
  <div class="mobile-overlay" id="mobileOverlay"></div>

  <!-- Mobile Navigation Menu -->
  <nav class="mobile-nav" id="mobileMenu" aria-label="Mobile navigation">
    <div class="mobile-nav__content">
      <!-- Mobile Brand -->
      <a href="/" class="mobile-brand" data-tooltip="Return to Homepage">
        <div class="site-brand__logo">
          ${renderComponent($$result, "BrandLogo", $$BrandLogo, {})}
        </div>
        <div class="site-brand__content">
          <span class="site-brand__name">${_siteName}</span>
          <span class="site-brand__tagline">${tagline}</span>
        </div>
      </a>

      <!-- Mobile Search -->
      ${showSearch && renderTemplate`<a href="/search" class="mobile-search" data-tooltip="Search articles & content">
          <input type="search" class="mobile-search__input" placeholder="Search articles..." aria-label="Search site content" readonly>
        </a>`}

      <!-- Mobile Navigation Links -->
      <ul class="mobile-nav__list">
        ${navItems.map((item) => renderTemplate`<li class="mobile-nav__item">
            <a${addAttribute(item.href, "href")} class="mobile-nav__link"${addAttribute(currentPath === item.href ? "page" : void 0, "aria-current")}${addAttribute(item.label === "Home" ? "Return to Homepage" : item.label === "Blog" ? "Read our latest articles" : item.label === "Resources" ? "Browse tools and guides" : item.label === "About" ? "Learn about Krafi and our mission" : item.label === "Contact" ? "Get in touch with us" : "", "data-tooltip")}>
              <span class="mobile-nav__icon">${unescapeHTML(getIcon(item.icon || ""))}</span>
              <span class="mobile-nav__label">${item.label}</span>
            </a>
            ${item.children && renderTemplate`<ul class="mobile-nav__sublist">
                ${item.children.map((child) => renderTemplate`<li class="mobile-nav__subitem">
                    <a${addAttribute(child.href, "href")} class="mobile-nav__sublink">
                      ${child.label}
                      ${child.description && renderTemplate`<span class="mobile-nav__subdescription">${child.description}</span>`}
                    </a>
                  </li>`)}
              </ul>`}
          </li>`)}
      </ul>

      <!-- Mobile Theme Quick Link -->
      <div class="mobile-accessibility">
        <button class="mobile-accessibility__link" id="mobileThemeToggle">
          <span class="mobile-accessibility__icon">
            <span>${unescapeHTML(getIcon("sun"))}</span>
          </span>
          <span class="mobile-accessibility__label">Toggle Theme</span>
        </button>
      </div>
    </div>
  </nav>
</header>

<!-- Tooltip Element -->
<div class="tooltip" id="tooltip">
  <span class="tooltip__content" id="tooltipContent"></span>
</div>

${renderScript($$result, "/home/krafi/web/krafi-site/src/components/header/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/krafi/web/krafi-site/src/components/header/Header.astro", void 0);
const SITE = {
  name: "Krafi.org",
  url: "https://krafi.org",
  locale: "en_US",
  defaultImage: "/social-share.png",
  twitter: "@krafi"
};
const FONTS = {
  primary: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
};
const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/krafi", icon: "github" },
  { label: "Twitter", href: "https://twitter.com/krafi", icon: "twitter" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/krafi",
    icon: "linkedin"
  },
  { label: "RSS", href: "/rss.xml", icon: "rss" }
];
const SITE_CONFIG = {
  favicon: {
    path: "/icons/favicons/favicon.svg",
    appleTouchIcon: "/icons/favicons/apple-touch-icon.png"
  },
  manifest: "/icons/favicons/site.webmanifest"
};
const $$Astro$2 = createAstro("https://cube-css-demo.example.com");
const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Footer;
  const {
    siteName = "Krafi.org",
    tagline = "Tech & Innovation",
    description = "Exploring the frontiers of technology, development, and digital innovation. Building tools and resources for the modern web.",
    footerLinks = [
      {
        title: "Resources",
        links: [
          { label: "Documentation", href: "#docs", description: "Guides and API references" },
          { label: "Tutorials", href: "#tutorials", description: "Step-by-step learning paths" },
          { label: "Examples", href: "#examples", description: "Code samples and demos" },
          { label: "Tools", href: "#tools", description: "Developer utilities" }
        ]
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "#about", description: "Our mission and team" },
          { label: "Blog", href: "#blog", description: "Latest news and updates" },
          { label: "Careers", href: "#careers", description: "Join our team" },
          { label: "Contact", href: "#contact", description: "Get in touch" }
        ]
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy Policy", href: "#privacy", description: "How we handle your data" },
          { label: "Terms of Service", href: "#terms", description: "Usage terms and conditions" },
          { label: "Cookie Policy", href: "#cookies", description: "Cookie usage information" }
        ]
      }
    ],
    showNewsletter = true
  } = Astro2.props;
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  return renderTemplate`${maybeRenderHead()}<footer class="site-footer" id="siteFooter">
  <div class="site-footer__inner">
    <!-- Top Section: Brand & Newsletter -->
    <div class="site-footer__top">
      <!-- Brand Section -->
      <div class="site-footer__brand">
        <a href="/" class="footer-brand"${addAttribute(`${siteName} - Home`, "aria-label")}>
          <div class="footer-brand__logo">
            ${renderComponent($$result, "BrandLogo", $$BrandLogo, {})}
          </div>
          <div class="footer-brand__content">
            <span class="footer-brand__name">${siteName}</span>
            <span class="footer-brand__tagline">${tagline}</span>
          </div>
        </a>
        <p class="site-footer__description">${description}</p>
        <div class="site-footer__social">
          ${SOCIAL_LINKS.map((social) => renderTemplate`<a${addAttribute(social.href, "href")} class="button button--icon button--ghost-secondary" target="_blank" rel="noopener noreferrer"${addAttribute(social.label, "aria-label")}${addAttribute(`Follow us on ${social.label}`, "data-tooltip")}>
              <span>${unescapeHTML(getIcon(social.icon))}</span>
            </a>`)}
        </div>
      </div>

      <!-- Newsletter Section -->
      ${showNewsletter && renderTemplate`<div class="site-footer__newsletter">
          <div class="newsletter">
            <div class="newsletter__content">
              <div class="newsletter__header">
                <div class="newsletter__icon-wrapper">
                  <span>${unescapeHTML(getIcon("mail"))}</span>
                </div>
                <h3 class="newsletter__title">Stay Updated</h3>
                <p class="newsletter__description">Get the latest articles, tutorials, and updates delivered to your inbox.</p>
              </div>
              <form class="newsletter__form" action="/api/newsletter" method="POST">
                <div class="newsletter__input-wrapper">
                  <input type="email" id="newsletter-email" class="newsletter__input" placeholder="Enter your email" aria-label="Email address for newsletter" required>
                  <span class="newsletter__input-icon">${unescapeHTML(getIcon("mail"))}</span>
                </div>
                <button type="submit" class="button button--primary button--md newsletter__button">
                  <span>Subscribe</span>
                  <span class="newsletter__button-icon">${unescapeHTML(getIcon("arrow"))}</span>
                </button>
              </form>
              <div class="newsletter__footer">
                <label class="newsletter__checkbox-wrapper">
                  <input type="checkbox" id="newsletter-consent" class="newsletter__checkbox" required>
                  <span class="newsletter__checkbox-label">
                    I agree to receive updates and accept the <a href="#privacy">Privacy Policy</a>
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>`}
    </div>

    <!-- Middle Section: Navigation Links -->
    <div class="site-footer__middle">
      ${footerLinks.map((section) => renderTemplate`<nav class="footer-nav" aria-label="{section.title} navigation">
          <h3 class="footer-nav__title">${section.title}</h3>
          <ul class="footer-nav__list">
            ${section.links.map((link) => renderTemplate`<li class="footer-nav__item">
                <a${addAttribute(link.href, "href")} class="footer-nav__link"${addAttribute(link.description || link.label, "data-tooltip")}>
                  <span class="footer-nav__label">${link.label}</span>
                  ${link.description && renderTemplate`<span class="footer-nav__description">${link.description}</span>`}
                </a>
              </li>`)}
          </ul>
        </nav>`)}
    </div>

    <!-- Bottom Section: Copyright & Legal -->
    <div class="site-footer__bottom">
      <div class="site-footer__copyright">
        <p>&copy; ${currentYear} ${siteName}. All rights reserved.</p>
      </div>
      <div class="site-footer__legal">
        <p>Built with modern web technologies. Performance optimized.</p>
      </div>
    </div>
  </div>
</footer>

<!-- Cookie Consent Banner -->
<div class="cookie-banner" id="cookieBanner" role="dialog" aria-labelledby="cookieTitle" aria-describedby="cookieDesc" data-preferences="false">
    <div class="cookie-banner__container">
        <div class="cookie-banner__content">
            <div class="cookie-banner__icon">
                <span>${unescapeHTML(getIcon("cookie"))}</span>
            </div>
            <div class="cookie-banner__text">
                <h3 id="cookieTitle">We Value Your Privacy</h3>
                <p id="cookieDesc">
                    We use cookies to enhance your browsing experience and remember your preferences
                    (theme, font settings). We do <strong>not</strong> track you or share data with third parties.
                </p>
            </div>
        </div>
        <div class="cookie-banner__actions">
            <button class="button button--outline button--sm" id="cookieSettings">
                <span>${unescapeHTML(getIcon("settings"))}</span>
                <span>Preferences</span>
            </button>
            <button class="button button--ghost button--sm" id="cookieReject">Decline</button>
            <button class="button button--primary button--sm" id="cookieAccept">Accept All</button>
        </div>
    </div>

    <!-- Preferences Panel -->
    <div class="cookie-banner__preferences">
        <div class="cookie-banner__pref-header">
            <h4>Cookie Preferences</h4>
            <button class="cookie-banner__pref-close button button--ghost button--icon button--sm" id="closeCookiePrefs" aria-label="Close preferences">
                <span>${unescapeHTML(getIcon("close"))}</span>
            </button>
        </div>
        <div class="cookie-banner__pref-list">
            <label class="cookie-banner__pref-item">
                <input type="checkbox" checked disabled>
                <span><strong>Essential</strong> — Required for site functionality</span>
            </label>
            <label class="cookie-banner__pref-item">
                <input type="checkbox" id="prefFunctional" checked>
                <span><strong>Functional</strong> — Remember your preferences (theme, fonts)</span>
            </label>
        </div>
        <div class="cookie-banner__pref-actions">
            <button class="button button--primary button--sm" id="saveCookiePrefs">Save Preferences</button>
        </div>
    </div>
</div>`;
}, "/home/krafi/web/krafi-site/src/components/footer/Footer.astro", void 0);
const THEMES = [
  {
    id: "light",
    name: "Light",
    bg: "#ffffff",
    text: "#1a1a2e",
    metaColor: "#ffffff"
  },
  {
    id: "dark",
    name: "Dark",
    bg: "#0f0f23",
    text: "#eaeaea",
    metaColor: "#0f172a"
  },
  {
    id: "blue-professional",
    name: "Blue Pro",
    bg: "#e8f0fe",
    text: "#1a365d",
    metaColor: "#eff6ff"
  },
  {
    id: "green-forest",
    name: "Green",
    bg: "#e6ffe6",
    text: "#1a5c1a",
    metaColor: "#f0fdf4"
  },
  {
    id: "dracula",
    name: "Dracula",
    bg: "#282a36",
    text: "#f8f8f2",
    metaColor: "#282a36"
  },
  {
    id: "peachoff",
    name: "Peachoff",
    bg: "#fff0e6",
    text: "#5c3a21",
    metaColor: "#fff5ee"
  },
  {
    id: "purplegems",
    name: "Purplegems",
    bg: "#f5e6ff",
    text: "#4a2c6b",
    metaColor: "#f5f3ff"
  },
  {
    id: "accessible",
    name: "Accessible",
    bg: "#ffffff",
    text: "#000000",
    metaColor: "#1a1a1a"
  }
];
const THEME_COLORS = THEMES.reduce(
  (acc, theme) => {
    acc[theme.id] = theme.metaColor;
    return acc;
  },
  {}
);
const FONT_FAMILIES = [
  { id: "default", name: "Default", family: "var(--font-sans)" },
  { id: "poppins", name: "Poppins", family: "var(--font-secondary)" },
  { id: "sora", name: "Sora", family: "var(--font-display)" },
  { id: "mono", name: "Mono", family: "var(--font-mono)" },
  { id: "tinos", name: "Tinos", family: "var(--font-tinos)" },
  { id: "serif", name: "Serif", family: "var(--font-source-serif-pro)" },
  { id: "lora", name: "Lora", family: "var(--font-lora)" }
];
const FONT_STYLES = [
  { id: "normal", name: "Normal", weight: 400 },
  { id: "medium", name: "Medium", weight: 500 },
  { id: "semibold", name: "Semi-Bold", weight: 600 },
  { id: "bold", name: "Bold", weight: 700 },
  { id: "italic", name: "Italic", weight: 400, style: "italic" },
  { id: "thin-italic", name: "Thin Italic", weight: 100, style: "italic" },
  {
    id: "regular-italic",
    name: "Regular Italic",
    weight: 400,
    style: "italic"
  },
  { id: "medium-italic", name: "Medium Italic", weight: 500, style: "italic" },
  {
    id: "semibold-italic",
    name: "Semi-Bold Italic",
    weight: 600,
    style: "italic"
  },
  { id: "bold-italic", name: "Bold Italic", weight: 700, style: "italic" }
];
const $$Astro$1 = createAstro("https://cube-css-demo.example.com");
const $$AccessibilityMenu = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$AccessibilityMenu;
  const { siteName: _siteName = "Krafi.org" } = Astro2.props;
  const themes = THEMES;
  const fontFamilies = FONT_FAMILIES;
  const fontStyles = FONT_STYLES;
  return renderTemplate`${maybeRenderHead()}<div class="accessibility-menu__backdrop" id="accessibilityMenuBackdrop"></div>

<aside class="accessibility-menu" id="accessibilityMenu" role="dialog" aria-label="Accessibility settings" aria-hidden="true" data-state="closed">
  <div class="accessibility-menu__panel">
    <header class="accessibility-menu__header">
      <h2 class="accessibility-menu__title">Accessibility & Theme</h2>
      <button type="button" class="accessibility-menu__close button button--ghost button--icon" id="accessibilityMenuClose" aria-label="Close accessibility menu">
        <span>${unescapeHTML(getIcon("close"))}</span>
      </button>
    </header>

    <div class="accessibility-menu__content">
      <!-- Theme Section -->
      <section class="accessibility-menu__section">
        <h3 class="accessibility-menu__section-title">Theme</h3>
        <div class="accessibility-menu__theme-grid">
          ${themes.map((theme) => renderTemplate`<button type="button" class="accessibility-menu__theme-button"${addAttribute(theme.id, "data-theme")}${addAttribute(`${theme.name} theme`, "aria-label")}${addAttribute(theme.name, "title")}>
              <span class="accessibility-menu__theme-preview"${addAttribute(`background-color: ${theme.bg}; color: ${theme.text}`, "style")}>
                <span class="accessibility-menu__theme-letter">Aa</span>
              </span>
              <span class="accessibility-menu__theme-name">${theme.name}</span>
            </button>`)}
        </div>
      </section>

      <!-- Font Family Section -->
      <section class="accessibility-menu__section">
        <h3 class="accessibility-menu__section-title">Font Family</h3>
        <div class="accessibility-menu__font-grid">
          ${fontFamilies.map((font) => renderTemplate`<button type="button" class="accessibility-menu__font-button button button--outline"${addAttribute(font.id, "data-font-family")}${addAttribute(`${font.name} font`, "aria-label")}>
              <span class="accessibility-menu__font-preview"${addAttribute(`font-family: ${font.family}`, "style")}>
                Aa
              </span>
              <span class="accessibility-menu__font-name">${font.name}</span>
            </button>`)}
        </div>
      </section>

      <!-- Font Weight and Style Section -->
      <section class="accessibility-menu__section">
        <h3 class="accessibility-menu__section-title">Font Weight & Style</h3>
        <div class="accessibility-menu__style-grid">
          ${fontStyles.map((style) => renderTemplate`<button type="button" class="accessibility-menu__font-style-button button button--outline"${addAttribute(style.id, "data-font-style")}${addAttribute(`${style.name}`, "aria-label")}>
              <span${addAttribute(`font-weight: ${style.weight}; font-style: ${style.style || "normal"}`, "style")}>Aa</span>
              <span class="accessibility-menu__style-name">${style.name}</span>
            </button>`)}
        </div>
      </section>

      <!-- Reset Section -->
      <section class="accessibility-menu__section accessibility-menu__section--actions">
        <button type="button" class="accessibility-menu__reset button button--outline button--full" id="accessibilityMenuReset">
          <span>${unescapeHTML(getIcon("reset"))}</span>
          <span>Reset to defaults</span>
        </button>
      </section>
    </div>

    <footer class="accessibility-menu__footer">
      <p class="accessibility-menu__footer-text">
        Your preferences are saved automatically.
      </p>
    </footer>
  </div>
</aside>`;
}, "/home/krafi/web/krafi-site/src/components/accessibility/AccessibilityMenu.astro", void 0);
const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630
};
function buildOpenGraphMeta(props) {
  const {
    title = SITE.name,
    description = "Exploring the frontiers of technology, development, and digital innovation.",
    url = "",
    image = SITE.defaultImage,
    type = "website",
    locale = SITE.locale,
    siteName = SITE.name
  } = props;
  const absUrl = url || "";
  const absImg = image.startsWith("http") ? image : `${SITE.url}${image}`;
  return {
    "og:type": type,
    "og:url": absUrl,
    "og:title": title,
    "og:description": description,
    "og:image": absImg,
    "og:image:width": String(OG_IMAGE_SIZE.width),
    "og:image:height": String(OG_IMAGE_SIZE.height),
    "og:locale": locale,
    "og:site_name": siteName
  };
}
const TWITTER_CARD_TYPES = {
  summary_large_image: "summary_large_image"
};
function buildTwitterCardMeta(props) {
  const {
    title = SITE.name,
    description = "Exploring the frontiers of technology, development, and digital innovation.",
    image = SITE.defaultImage,
    site = SITE.twitter,
    creator = SITE.twitter
  } = props;
  const absImg = image.startsWith("http") ? image : `${SITE.url}${image}`;
  return {
    "twitter:card": TWITTER_CARD_TYPES.summary_large_image,
    "twitter:site": site,
    "twitter:creator": creator,
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": absImg
  };
}
const lightTheme = THEMES.find((t) => t.id === "light");
lightTheme?.metaColor || "#ffffff";
const FAVICON_CONFIG = [
  {
    rel: "icon",
    type: "image/svg+xml",
    href: SITE_CONFIG.favicon.path,
    sizes: "any"
  },
  {
    rel: "icon",
    type: "image/svg+xml",
    href: SITE_CONFIG.favicon.path,
    sizes: "192x192"
  },
  {
    rel: "apple-touch-icon",
    type: "image/png",
    href: SITE_CONFIG.favicon.appleTouchIcon
  }
];
const MANIFEST_LINK = {
  rel: "manifest",
  href: SITE_CONFIG.manifest
};
var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  const {
    title = SITE.name,
    description = "Exploring the frontiers of technology, development, and digital innovation.",
    canonicalUrl,
    image = SITE.defaultImage,
    ogType = "website",
    noIndex = false
  } = Astro2.props;
  const absUrl = canonicalUrl || Astro2.url.href;
  const ogMeta = buildOpenGraphMeta({ title, description, url: absUrl, image, type: ogType });
  const twitterMeta = buildTwitterCardMeta({ title, description, image });
  return renderTemplate(_a || (_a = __template(['<html lang="en" data-theme="light" data-astro-cid-37fxchfa>\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <meta name="theme-color" id="appThemeColor" content="#ffffff">\n\n    <!-- Critical: Ensure body has background-color before CSS loads - prevents FOUC -->\n    \n\n    <!-- SEO -->\n    <meta name="description"', ">\n    ", '\n    <link rel="canonical"', ">\n\n    <!-- Open Graph -->\n    ", "\n\n    <!-- Twitter -->\n    ", "\n\n    <!-- Favicons -->\n    ", "\n\n    <!-- PWA Manifest -->\n    <link", "", '>\n\n    <!-- Font performance -->\n    <link rel="dns-prefetch" href="//fonts.googleapis.com">\n    <link rel="dns-prefetch" href="//fonts.gstatic.com">\n    <link rel="preconnect" href="https://fonts.googleapis.com">\n    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n    <link rel="preload"', ' as="style">\n    <link rel="stylesheet"', ` media="print" onload="this.media='all'">
    `, '<noscript><link rel="stylesheet"', "></noscript>\n\n    <title>", "</title>\n\n    <!-- CRITICAL: Theme/font init - prevents FOUC -->\n    <script>(function(){", `
    {
        const meta = document.getElementById("appThemeColor");

        try {
            // Try cookie first (available immediately, no FOUC)
            let theme = "light";
            const cookieMatch = document.cookie.match(/theme=([^;]+)/);
            if (cookieMatch) {
                theme = cookieMatch[1];
            } else {
                // Fallback to localStorage
                theme = localStorage.getItem("theme") || "light";
            }

            document.documentElement.setAttribute("data-theme", theme);
            if (meta && themeColors[theme]) {
                meta.content = themeColors[theme];
            }

            // Sync localStorage with cookie for future visits
            localStorage.setItem("theme", theme);

            const ff = localStorage.getItem("fontFamily");
            const fs = localStorage.getItem("fontStyle");
            if (ff) document.documentElement.setAttribute("data-font-family", ff);
            if (fs) document.documentElement.setAttribute("data-font-style", fs);
        } catch (e) {
            // Fallback: use light theme if cookies/localStorage blocked
            document.documentElement.setAttribute("data-theme", "light");
            if (meta) meta.content = themeColors["light"] || "#ffffff";
        }

        document.documentElement.setAttribute('data-theme-loaded', 'true');
    }
    })();<\/script>
`, '</head>\n<body class="component" data-astro-cid-37fxchfa>\n    ', "\n    ", '\n    <main id="main-content" data-astro-cid-37fxchfa>', "</main>\n    ", "\n\n    ", "\n\n    <noscript>\n        <p data-astro-cid-37fxchfa>Please enable JavaScript to use this website.</p>\n    </noscript>\n</body></html>"])), addAttribute(description, "content"), noIndex && renderTemplate`<meta name="robots" content="noindex, nofollow">`, addAttribute(absUrl, "href"), Object.entries(ogMeta).map(([property, content]) => renderTemplate`<meta${addAttribute(property, "property")}${addAttribute(content, "content")}>`), Object.entries(twitterMeta).map(([name, content]) => renderTemplate`<meta${addAttribute(name, "name")}${addAttribute(content, "content")}>`), FAVICON_CONFIG.map((icon) => renderTemplate`<link${addAttribute(icon.rel, "rel")}${addAttribute(icon.type, "type")}${addAttribute(icon.href, "href")}${addAttribute(icon.sizes, "sizes")}>`), addAttribute(MANIFEST_LINK.rel, "rel"), addAttribute(MANIFEST_LINK.href, "href"), addAttribute(FONTS.primary, "href"), addAttribute(FONTS.primary, "href"), maybeRenderHead(), addAttribute(FONTS.primary, "href"), title, defineScriptVars({ themeColors: THEME_COLORS }), renderHead(), renderComponent($$result, "Header", $$Header, { "data-astro-cid-37fxchfa": true }), renderComponent($$result, "AccessibilityMenu", $$AccessibilityMenu, { "data-astro-cid-37fxchfa": true }), renderSlot($$result, $$slots["default"]), renderComponent($$result, "Footer", $$Footer, { "data-astro-cid-37fxchfa": true }), renderScript($$result, "/home/krafi/web/krafi-site/src/layouts/BaseLayout.astro?astro&type=script&index=0&lang.ts"));
}, "/home/krafi/web/krafi-site/src/layouts/BaseLayout.astro", void 0);
export {
  $$BaseLayout as $,
  SOCIAL_LINKS as S,
  getIcon as g
};
