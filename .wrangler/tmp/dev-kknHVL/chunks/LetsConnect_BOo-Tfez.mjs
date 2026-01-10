var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate, al as unescapeHTML } from "./astro/server_BvsHFOkY.mjs";
/* empty css                         */
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$LetsConnect = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$LetsConnect;
  const socialLinks = [
    {
      name: "Email",
      url: "mailto:email@krafi.info",
      description: "email@krafi.info",
      icon: "email",
      color: "primary"
    },
    {
      name: "GitLab",
      url: "https://gitlab.com/krafi/krafi-org",
      description: "krafi-org",
      icon: "gitlab",
      color: "primary",
      external: true
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/kazi-ar-rafi",
      description: "Professional Network",
      icon: "linkedin",
      color: "primary",
      external: true
    },
    {
      name: "Telegram",
      url: "https://t.me/Kazi_ar_rafi",
      description: "@Kazi_ar_rafi",
      icon: "telegram",
      color: "secondary",
      external: true
    },
    {
      name: "YouTube",
      url: "https://youtube.com/@tech-info-with-krafi",
      description: "@tech-info-with-krafi",
      icon: "youtube",
      color: "secondary",
      external: true
    },
    {
      name: "Matrix",
      url: "https://matrix.to/#/@kazi-ar-rafi:matrix.org",
      description: "@kazi-ar-rafi:matrix.org",
      icon: "matrix",
      color: "secondary",
      external: true
    }
  ];
  const getIconSvg = (iconType, colorClass) => {
    const isFilledIcon = ["gitlab", "linkedin", "telegram", "youtube", "matrix"].includes(iconType);
    const icons = {
      email: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>`,
      gitlab: `<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>`,
      linkedin: `<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>`,
      telegram: `<path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>`,
      youtube: `<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>`,
      matrix: `<path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.568 8.16c-.169 1.858-.846 3.384-2.03 4.569-1.185 1.185-2.711 1.861-4.569 2.03-1.858-.169-3.384-.845-4.569-2.03-1.185-1.185-1.861-2.711-2.03-4.569.169-1.858.845-3.384 2.03-4.569 1.185-1.185 2.711-1.861 4.569-2.03 1.858.169 3.384.845 4.569 2.03 1.185 1.185 1.861 2.711 2.03 4.569z"/>`
    };
    const path = icons[iconType] || icons.email;
    return `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="20"
    height="20"
    class="connect-icon ${isFilledIcon ? "icon-filled" : "icon-outlined"}"
    aria-hidden="true"
  >${path}</svg>`;
  };
  const {
    title = "Let's Connect",
    description = "I'm always excited to connect with fellow developers, students, and anyone passionate about technology. Whether you have a project idea, want to collaborate, or just want to chat about tech—reach out!",
    showTitle = true,
    columns = "lg:grid-cols-3"
  } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section class="lets-connect-section" data-astro-cid-wducwac2>
  <div class="container-section" data-astro-cid-wducwac2>
    ${showTitle && renderTemplate`<h2 class="section-title" data-astro-cid-wducwac2>${title}</h2>`}

    <div class="connect-container" data-astro-cid-wducwac2>
      ${description && renderTemplate`<p class="section-description" data-astro-cid-wducwac2>
          ${description}
        </p>`}

      <div${addAttribute(`connect-grid ${columns}`, "class")} data-astro-cid-wducwac2>
        ${socialLinks.map((link) => renderTemplate`<a${addAttribute(link.url, "href")}${addAttribute(link.external ? "_blank" : void 0, "target")}${addAttribute(link.external ? "noopener noreferrer" : void 0, "rel")} class="connect-card"${addAttribute(`Contact via ${link.name}`, "aria-label")} data-astro-cid-wducwac2>
            <div class="connect-card-content" data-astro-cid-wducwac2>
              <div class="connect-info" data-astro-cid-wducwac2>
                <h3 class="connect-name" data-astro-cid-wducwac2>${link.name}</h3>
                <p class="connect-description" data-astro-cid-wducwac2>${link.description}</p>
              </div>
              <div class="connect-icon-wrapper" data-astro-cid-wducwac2>${unescapeHTML(getIconSvg(link.icon, link.color))}</div>
            </div>
          </a>`)}
      </div>
    </div>
  </div>
</section>`;
}, "/home/krafi/web/krafi-site/src/components/LetsConnect.astro", void 0);
export {
  $$LetsConnect as $
};
