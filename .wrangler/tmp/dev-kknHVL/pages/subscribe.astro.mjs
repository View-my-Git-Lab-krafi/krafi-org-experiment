var _a2;
globalThis.process ?? (globalThis.process = {});
(_a2 = globalThis.process).env ?? (_a2.env = {});
import { a as createComponent, r as renderComponent, b as renderTemplate, m as maybeRenderHead } from "../chunks/astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "../chunks/MainLayout_DeCIDJv1.mjs";
import { a as $$MessageForm, $ as $$SubscriptionForm } from "../chunks/MessageForm_bbq3zg95.mjs";
import { renderers } from "../renderers.mjs";
var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Subscribe = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Subscribe", "description": "Subscribe" }, { "default": ($$result2) => renderTemplate(_a || (_a = __template(["\n        ", '<button id="toggle-susbutton-1">Subscribe</button>\n        <button id="toggle-message-button-1">Message</button>\n\n        ', "\n        ", '\n        <script src="/js/subscription.js"><\/script>\n        <script>\n\n          <\/script>\n        \n'])), maybeRenderHead(), renderComponent($$result2, "SubscriptionForm", $$SubscriptionForm, {}), renderComponent($$result2, "MessageForm", $$MessageForm, {})) })}`;
}, "/home/krafi/web/krafi-site/src/pages/subscribe.astro", void 0);
const $$file = "/home/krafi/web/krafi-site/src/pages/subscribe.astro";
const $$url = "/subscribe";
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: $$Subscribe,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
