var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$Link } from "../chunks/Link_D_gcf50t.mjs";
import { $ as $$MainLayout } from "../chunks/MainLayout_DeCIDJv1.mjs";
import { $ as $$SubscriptionForm, a as $$MessageForm } from "../chunks/MessageForm_bbq3zg95.mjs";
import { $ as $$LetsConnect } from "../chunks/LetsConnect_BOo-Tfez.mjs";
/* empty css                                 */
import { renderers } from "../renderers.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$About = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$About;
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "About Rafi", "description": "Learn about Rafi, an IT student and open source enthusiast passionate about Linux and FOSS development", "data-astro-cid-kh7btl4r": true }, { "default": ($$result2) => renderTemplate`
  
  ${maybeRenderHead()}<section class="wrapper" data-astro-cid-kh7btl4r>
    <div class="grid grid--2-cols items-center gap-8" data-astro-cid-kh7btl4r>
      <!-- Profile Image -->
      <div class="flex justify-end" data-astro-cid-kh7btl4r>
        <div class="profile-image-wrapper" data-astro-cid-kh7btl4r>
          <div class="profile-image-container" data-astro-cid-kh7btl4r>
            <img src="/images/default-avatar.svg" alt="Rafi - IT Student and Open Source Enthusiast" class="profile-image" data-astro-cid-kh7btl4r>
          </div>
          <!-- Decorative elements -->
          <div class="decoration decoration--1" data-astro-cid-kh7btl4r></div>
          <div class="decoration decoration--2" data-astro-cid-kh7btl4r></div>
        </div>
      </div>

      <!-- Content -->
      <div class="stack gap-6" data-astro-cid-kh7btl4r>
        <div data-astro-cid-kh7btl4r>
          <h1 class="heading heading--xl margin-block-4 text--primary" data-astro-cid-kh7btl4r>
            Hi, I'm <span class="heading-gradient" data-astro-cid-kh7btl4r>Rafi</span> 👋
          </h1>
          <h2 class="heading heading--lg text--secondary margin-block-6" data-astro-cid-kh7btl4r>
            IT Student • Open Source Enthusiast • Linux Advocate
          </h2>
        </div>

        <div class="prose text--primary max-width-none" data-astro-cid-kh7btl4r>
          <p class="text text--lg leading-relaxed margin-block-6" data-astro-cid-kh7btl4r>
            I'm an IT student from Moscow, Russia, with a deep passion for technology and open-source software. My journey began with exploring Linux systems, and I've since expanded into full-stack development, AI/ML, and DevOps.
          </p>

          <p class="text text--lg leading-relaxed margin-block-6" data-astro-cid-kh7btl4r>
            When I'm not studying or coding, you'll find me contributing to open-source projects, writing technical articles, or helping others learn about Linux and modern development practices.
          </p>

          <p class="text text--lg leading-relaxed margin-block-6" data-astro-cid-kh7btl4r>
            I believe in the power of community and collaborative learning. Through my blog, I share insights on topics ranging from machine learning to system administration, always with a focus on practical, hands-on knowledge.
          </p>
        </div>

        <div class="margin-block-8" data-astro-cid-kh7btl4r>
          ${renderComponent($$result2, "Link", $$Link, { "href": "/blog", "variant": "primary", "size": "lg", "data-astro-cid-kh7btl4r": true }, { "default": ($$result3) => renderTemplate`
            Read My Blog
            
          `, "icon": ($$result3) => renderTemplate`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-kh7btl4r>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" data-astro-cid-kh7btl4r></path>
            </svg>` })}
        </div>
      </div>
    </div>
  </section>

  
  <section class="wrapper wrapper--alt" data-astro-cid-kh7btl4r>
    <div class="container container--narrow margin-inline-auto" data-astro-cid-kh7btl4r>
      <h2 class="heading heading--xl center margin-block-8 text--primary" data-astro-cid-kh7btl4r>What I Do</h2>

      <div class="grid grid--3-cols gap-6" data-astro-cid-kh7btl4r>
        <!-- AI & Machine Learning -->
        <div class="feature-card surface surface--elevated radius-xl padding-6" data-astro-cid-kh7btl4r>
          <div class="feature-icon icon-box icon-box--primary icon-box--xl margin-block-4" data-astro-cid-kh7btl4r>
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-kh7btl4r>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" data-astro-cid-kh7btl4r></path>
            </svg>
          </div>
          <h3 class="heading heading--base font-semibold text--primary margin-block-2" data-astro-cid-kh7btl4r>AI & Machine Learning</h3>
          <p class="text text--secondary" data-astro-cid-kh7btl4r>Building intelligent systems with Python, TensorFlow, and PyTorch. From fine-tuning LLMs to creating chatbots.</p>
        </div>

        <!-- Web Development -->
        <div class="feature-card surface surface--elevated radius-xl padding-6" data-astro-cid-kh7btl4r>
          <div class="feature-icon icon-box icon-box--secondary icon-box--xl margin-block-4" data-astro-cid-kh7btl4r>
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-kh7btl4r>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" data-astro-cid-kh7btl4r></path>
            </svg>
          </div>
          <h3 class="heading heading--base font-semibold text--primary margin-block-2" data-astro-cid-kh7btl4r>Web Development</h3>
          <p class="text text--secondary" data-astro-cid-kh7btl4r>Modern web apps with Astro, React, TypeScript. Fast, accessible, and SEO-friendly.</p>
        </div>

        <!-- Linux & DevOps -->
        <div class="feature-card surface surface--elevated radius-xl padding-6" data-astro-cid-kh7btl4r>
          <div class="feature-icon icon-box icon-box--primary icon-box--xl margin-block-4" data-astro-cid-kh7btl4r>
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-kh7btl4r>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" data-astro-cid-kh7btl4r></path>
            </svg>
          </div>
          <h3 class="heading heading--base font-semibold text--primary margin-block-2" data-astro-cid-kh7btl4r>Linux & DevOps</h3>
          <p class="text text--secondary" data-astro-cid-kh7btl4r>System administration, Docker, Kubernetes, and CI/CD pipelines. Automating everything.</p>
        </div>
      </div>
    </div>
  </section>

  
  <section class="wrapper" data-astro-cid-kh7btl4r>
    <div class="container container--narrow margin-inline-auto center" data-astro-cid-kh7btl4r>
      <h2 class="heading heading--xl margin-block-8 text--primary" data-astro-cid-kh7btl4r>Open Source</h2>
      <p class="text text--lg text--secondary margin-block-8 max-w-2xl margin-inline-auto" data-astro-cid-kh7btl4r>
        I'm passionate about contributing to open-source projects. I believe software should be free and accessible to everyone.
      </p>
      <a href="https://gitlab.com/krafi/krafi-org" class="button button--primary button--lg" target="_blank" rel="noopener noreferrer" data-astro-cid-kh7btl4r>
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" data-astro-cid-kh7btl4r>
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" data-astro-cid-kh7btl4r></path>
        </svg>
        View My Projects
      </a>
    </div>
  </section>

  
  <section class="wrapper wrapper--alt" data-astro-cid-kh7btl4r>
    ${renderComponent($$result2, "LetsConnect", $$LetsConnect, { "title": "Let's Connect", "description": "I'm always excited to connect with fellow developers, students, and anyone passionate about technology.", "showTitle": true, "columns": "lg:grid-cols-3", "data-astro-cid-kh7btl4r": true })}
  </section>

  
  <section class="wrapper" data-astro-cid-kh7btl4r>
    <div class="container container--narrow margin-inline-auto center" data-astro-cid-kh7btl4r>
      <h2 class="heading heading--xl margin-block-4 text--primary" data-astro-cid-kh7btl4r>Stay Updated</h2>
      <p class="text text--secondary margin-block-8" data-astro-cid-kh7btl4r>
        Subscribe to my newsletter for the latest blog posts, tutorials, and tech insights.
      </p>
      ${renderComponent($$result2, "SubscriptionForm", $$SubscriptionForm, { "data-astro-cid-kh7btl4r": true })}
    </div>
  </section>

  
  <section class="wrapper wrapper--alt" data-astro-cid-kh7btl4r>
    <div class="container container--narrow margin-inline-auto" data-astro-cid-kh7btl4r>
      <h2 class="heading heading--xl margin-block-8 text--primary center" data-astro-cid-kh7btl4r>Get In Touch</h2>
      <div class="grid grid--2-cols gap-12" data-astro-cid-kh7btl4r>
        <div class="stack gap-6" data-astro-cid-kh7btl4r>
          <p class="text text--lg text--secondary" data-astro-cid-kh7btl4r>
            Have a question or want to collaborate? I'd love to hear from you. Fill out the form or reach out via email.
          </p>
          <div class="contact-info stack gap-4" data-astro-cid-kh7btl4r>
            <div class="flex items-center gap-4" data-astro-cid-kh7btl4r>
              <div class="icon-box icon-box--primary icon-box--small" data-astro-cid-kh7btl4r>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-kh7btl4r>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" data-astro-cid-kh7btl4r></path>
                </svg>
              </div>
              <span class="text text--secondary" data-astro-cid-kh7btl4r>hello@krafi.info</span>
            </div>
          </div>
        </div>
        ${renderComponent($$result2, "MessageForm", $$MessageForm, { "data-astro-cid-kh7btl4r": true })}
      </div>
    </div>
  </section>
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/about.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/about.astro";
const $$url = "/about";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$About,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
