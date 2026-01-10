var _a2;
globalThis.process ?? (globalThis.process = {});
(_a2 = globalThis.process).env ?? (_a2.env = {});
import { a as createComponent, m as maybeRenderHead, b as renderTemplate, c as createAstro, d as addAttribute } from "./astro/server_BvsHFOkY.mjs";
/* empty css                         */
const $$SubscriptionForm = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<form class="subscription-form" action="/subscribe" method="POST" data-astro-cid-6gliyrwy>
  <div class="subscription-form__input-wrapper" data-astro-cid-6gliyrwy>
    <label for="email" class="sr-only" data-astro-cid-6gliyrwy>Email address</label>
    <input type="email" id="email" name="email" class="subscription-form__input" placeholder="Enter your email..." required autocomplete="email" data-astro-cid-6gliyrwy>
    <button type="submit" class="subscription-form__button" data-astro-cid-6gliyrwy>
      <span data-astro-cid-6gliyrwy>Subscribe</span>
      <svg class="subscription-form__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-6gliyrwy>
        <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" data-astro-cid-6gliyrwy></path>
      </svg>
    </button>
  </div>
  <p class="subscription-form__note" data-astro-cid-6gliyrwy>No spam, unsubscribe at any time.</p>
</form>`;
}, "/home/krafi/web/krafi-site/src/components/SubscriptionForm.astro", void 0);
var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$MessageForm = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$MessageForm;
  const {
    title = "Send us a message",
    placeholderName = "Enter your name (optional)",
    placeholderEmail = "Enter your email (optional)",
    placeholderMessage = "Enter your message here...",
    submitButtonText = "Send Message"
  } = Astro2.props;
  return renderTemplate(_a || (_a = __template(["", '<div class="modal form-overlay" role="dialog">\n    <form class="form-container" novalidate>\n        <button class="form-close" data-action="close-form" aria-label="Close message form">&times;</button>\n\n        <h1>', `</h1>
        <p class="form-description">Send us a message and we'll get back to you as soon as possible.</p>

        <div class="form-group">
            <label>Your Name</label>
            <input type="text" name="name"`, ' autocomplete="name">\n            <p class="form-hint">Optional - helps us personalize our response</p>\n        </div>\n\n        <div class="form-group">\n            <label>Your Email</label>\n            <input type="email" name="email"', ` autocomplete="email" inputmode="email">
            <p class="form-hint">Optional - we'll only use this to reply to your message</p>
        </div>

        <div class="form-group">
            <label>Your Message</label>
            <textarea name="message"`, ' rows="6" maxlength="1000"></textarea>\n            <div class="form-meta">\n                <p>Please provide as much detail as possible</p>\n                <span>0/1000</span>\n            </div>\n        </div>\n\n        <div class="form-group">\n            <label class="checkbox-label">\n                <input type="checkbox" name="terms" required>\n                <span>I agree to the <a href="/privacy">privacy policy</a> and <a href="/terms">terms of service</a></span>\n            </label>\n        </div>\n\n        <button type="submit" class="btn btn--secondary">\n            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">\n                <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>\n            </svg>\n            ', `
        </button>

        <div class="form-success">
            <p>Thank you for your message! We'll get back to you soon.</p>
        </div>
    </form>
</div>

<script>
  document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.form-container');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const success = form.querySelector('.form-success');
        if (success) {
          success.classList.add('form-success--visible');
          form.reset();
        }
      });
    }
  });
<\/script>`])), maybeRenderHead(), title, addAttribute(placeholderName, "placeholder"), addAttribute(placeholderEmail, "placeholder"), addAttribute(placeholderMessage, "placeholder"), submitButtonText);
}, "/home/krafi/web/krafi-site/src/components/MessageForm.astro", void 0);
export {
  $$SubscriptionForm as $,
  $$MessageForm as a
};
