var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../chunks/MainLayout_DeCIDJv1.mjs";
import { a as $$MessageForm, $ as $$SubscriptionForm } from "../chunks/MessageForm_bbq3zg95.mjs";
import { $ as $$LetsConnect } from "../chunks/LetsConnect_BOo-Tfez.mjs";
/* empty css                                   */
import { renderers } from "../renderers.mjs";
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$Contact = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Contact;
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Contact", "description": "Get in touch with me. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.", "data-astro-cid-uw5kdbxl": true }, { "default": ($$result2) => renderTemplate`
  
  ${maybeRenderHead()}<section class="wrapper wrapper--padding" data-astro-cid-uw5kdbxl>
    <div class="container container--narrow center" data-astro-cid-uw5kdbxl>
      <h1 class="heading heading--xl margin-block-6" data-astro-cid-uw5kdbxl>
        <span class="heading-gradient" data-astro-cid-uw5kdbxl>Let's Connect</span>
      </h1>
      <p class="text text--lg text--secondary margin-block-8" data-astro-cid-uw5kdbxl>
        I'd love to hear from you. Whether you have a question, want to collaborate,
        or just want to say hello, feel free to reach out.
      </p>
    </div>
  </section>

  
  <section class="wrapper wrapper--padding" data-astro-cid-uw5kdbxl>
    <div class="grid grid--2-cols gap-12 max-w-6xl margin-inline-auto" data-astro-cid-uw5kdbxl>
      <!-- Contact Information -->
      <div class="stack gap-8" data-astro-cid-uw5kdbxl>
        <div class="surface surface--elevated radius-xl padding-8" data-astro-cid-uw5kdbxl>
          <h2 class="heading heading--lg margin-block-6 text--primary" data-astro-cid-uw5kdbxl>Get in Touch</h2>

          <div class="stack gap-6" data-astro-cid-uw5kdbxl>
            <!-- Email -->
            <div class="flex items-start gap-4" data-astro-cid-uw5kdbxl>
              <div class="icon-box icon-box--primary icon-box--small flex-shrink-0" data-astro-cid-uw5kdbxl>
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-uw5kdbxl>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" data-astro-cid-uw5kdbxl></path>
                </svg>
              </div>
              <div data-astro-cid-uw5kdbxl>
                <h3 class="text text--base font-semibold text--primary margin-block-1" data-astro-cid-uw5kdbxl>Email</h3>
                <p class="text text--secondary" data-astro-cid-uw5kdbxl>hello@krafi.info</p>
                <p class="text text--sm text--muted margin-block-1" data-astro-cid-uw5kdbxl>Best for detailed inquiries</p>
              </div>
            </div>

            <!-- Location -->
            <div class="flex items-start gap-4" data-astro-cid-uw5kdbxl>
              <div class="icon-box icon-box--secondary icon-box--small flex-shrink-0" data-astro-cid-uw5kdbxl>
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-uw5kdbxl>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" data-astro-cid-uw5kdbxl></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" data-astro-cid-uw5kdbxl></path>
                </svg>
              </div>
              <div data-astro-cid-uw5kdbxl>
                <h3 class="text text--base font-semibold text--primary" data-astro-cid-uw5kdbxl>Location</h3>
                <p class="text text--secondary" data-astro-cid-uw5kdbxl>Moscow, Russia</p>
                <p class="text text--sm text--muted margin-block-1" data-astro-cid-uw5kdbxl>Available for remote collaboration</p>
              </div>
            </div>

            <!-- Response Time -->
            <div class="flex items-start gap-4" data-astro-cid-uw5kdbxl>
              <div class="icon-box icon-box--primary icon-box--small flex-shrink-0" data-astro-cid-uw5kdbxl>
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-uw5kdbxl>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" data-astro-cid-uw5kdbxl></path>
                </svg>
              </div>
              <div data-astro-cid-uw5kdbxl>
                <h3 class="text text--base font-semibold text--primary" data-astro-cid-uw5kdbxl>Response Time</h3>
                <p class="text text--secondary" data-astro-cid-uw5kdbxl>Usually within 24 hours</p>
                <p class="text text--sm text--muted margin-block-1" data-astro-cid-uw5kdbxl>I'll get back to you as soon as possible</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Let's Connect Component -->
        ${renderComponent($$result2, "LetsConnect", $$LetsConnect, { "title": "Connect with Me", "description": "I'm always excited to connect with fellow developers, students, and anyone passionate about technology. Whether you have a project idea, want to collaborate, or just want to chat about tech—reach out!", "showTitle": false, "columns": "lg:grid-cols-2", "data-astro-cid-uw5kdbxl": true })}
      </div>

      <!-- Contact Form -->
      <div class="surface surface--elevated radius-xl padding-8" data-astro-cid-uw5kdbxl>
        <h2 class="heading heading--lg margin-block-6 text--primary" data-astro-cid-uw5kdbxl>Send a Message</h2>
        ${renderComponent($$result2, "MessageForm", $$MessageForm, { "data-astro-cid-uw5kdbxl": true })}
      </div>
    </div>
  </section>

  
  <section class="wrapper wrapper--divider" data-astro-cid-uw5kdbxl>
    <div class="container-content max-w-4xl margin-inline-auto" data-astro-cid-uw5kdbxl>
      <h2 class="heading heading--lg center margin-block-8 text--primary" data-astro-cid-uw5kdbxl>Why Work With Me?</h2>

      <div class="grid grid--3-cols gap-6" data-astro-cid-uw5kdbxl>
        <!-- Articles Published -->
        <div class="surface surface--elevated radius-xl padding-6 text-center" data-astro-cid-uw5kdbxl>
          <div class="icon-box icon-box--primary icon-box--xl margin-inline-auto margin-block-4" data-astro-cid-uw5kdbxl>
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-uw5kdbxl>
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" data-astro-cid-uw5kdbxl></path>
            </svg>
          </div>
          <h3 class="heading heading--base font-semibold text--primary margin-block-2" data-astro-cid-uw5kdbxl>30+ Articles</h3>
          <p class="text text--sm text--secondary mb-4" data-astro-cid-uw5kdbxl>Published tutorials and guides covering AI/ML, DevOps, Linux, and web development.</p>
          <a href="/author/rafi" class="link link--primary text--sm font-medium" data-astro-cid-uw5kdbxl>View my work →</a>
        </div>

        <!-- Tech Expertise -->
        <div class="surface surface--elevated radius-xl padding-6 text-center" data-astro-cid-uw5kdbxl>
          <div class="icon-box icon-box--secondary icon-box--xl margin-inline-auto margin-block-4" data-astro-cid-uw5kdbxl>
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-uw5kdbxl>
              <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm8 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V8zm0 4a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1v-2z" clip-rule="evenodd" data-astro-cid-uw5kdbxl></path>
            </svg>
          </div>
          <h3 class="heading heading--base font-semibold text--primary" data-astro-cid-uw5kdbxl>Full-Stack Developer</h3>
          <p class="text text--sm text--secondary mb-4" data-astro-cid-uw5kdbxl>Experienced in Python, TypeScript, Node.js, Astro, and modern DevOps practices.</p>
          <a href="/resources" class="link link--primary text--sm font-medium" data-astro-cid-uw5kdbxl>See my skills →</a>
        </div>

        <!-- Open Source -->
        <div class="surface surface--elevated radius-xl padding-6 text-center" data-astro-cid-uw5kdbxl>
          <div class="icon-box icon-box--primary icon-box--xl margin-inline-auto margin-block-4" data-astro-cid-uw5kdbxl>
            <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-uw5kdbxl>
              <path fill-rule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clip-rule="evenodd" data-astro-cid-uw5kdbxl></path>
            </svg>
          </div>
          <h3 class="heading heading--base font-semibold text--primary" data-astro-cid-uw5kdbxl>Open Source Advocate</h3>
          <p class="text text--sm text--secondary mb-4" data-astro-cid-uw5kdbxl>Passionate about FOSS, contributing to projects, and building collaborative solutions.</p>
          <a href="https://gitlab.com/krafi/krafi-org" class="link link--primary text--sm font-medium" target="_blank" rel="noopener noreferrer" data-astro-cid-uw5kdbxl>View projects →</a>
        </div>
      </div>

      <div class="center margin-block-8" data-astro-cid-uw5kdbxl>
        <p class="text text--secondary margin-block-4" data-astro-cid-uw5kdbxl>
          I'm always interested in new collaborations, project ideas, or just having a tech conversation!
        </p>
        <a href="/author/rafi" class="button button--secondary button--lg flex--inline items-center gap-4" data-astro-cid-uw5kdbxl>
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" data-astro-cid-uw5kdbxl>
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" data-astro-cid-uw5kdbxl></path>
          </svg>
          Learn More About My Work
        </a>
      </div>
    </div>
  </section>

  
  <section class="wrapper wrapper--divider" data-astro-cid-uw5kdbxl>
    <div class="container container--narrow margin-inline-auto" data-astro-cid-uw5kdbxl>
      <h2 class="heading heading--lg margin-block-4 text--primary center" data-astro-cid-uw5kdbxl>Stay Updated</h2>
      <p class="text text--secondary margin-block-8 center" data-astro-cid-uw5kdbxl>
        Subscribe to my newsletter for the latest blog posts, tutorials, and tech insights.
      </p>
      ${renderComponent($$result2, "SubscriptionForm", $$SubscriptionForm, { "data-astro-cid-uw5kdbxl": true })}
    </div>
  </section>
` })}`;
}, "/home/krafi/web/krafi-site/src/pages/contact.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/contact.astro";
const $$url = "/contact";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$Contact,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
