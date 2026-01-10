var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a as createComponent, m as maybeRenderHead, al as unescapeHTML, b as renderTemplate } from "./astro/server_BvsHFOkY.mjs";
const html = () => '<hr>\n<h2 id="layout-layoutsblogpostlayoutastrotitle-free-ghost-cms-hosting-guide-static-site-setup-tutorialdate-2023-02-14author-rafiimagesrc-imagesblogweb5ghost_cms5ghost_cmswebpalt-a-picture-of-a-coderdescription-learn-how-to-set-up-ghost-cms-with-static-site-generation-for-free-hosting-complete-tutorial-covering-installation-configuration-and-deployment-perfect-for-bloggers-and-developers-wanting-a-professional-content-management-systempriority-10draft-falsecategory-webtags-ghost-cms-content-management-static-site-generation-web-development-free-hosting-blog-setup">layout: ’../../../layouts/BlogPostLayout.astro’\ntitle: ‘Free Ghost CMS Hosting Guide: Static Site Setup Tutorial’\ndate: ‘2023-02-14’\nauthor: ‘Rafi’\nimage:\nsrc: “/images/blog/web/5.Ghost_CMS/5.Ghost_CMS.webp”\nalt: ‘A picture of a coder’\ndescription: ‘Learn how to set up Ghost CMS with static site generation for free hosting. Complete tutorial covering installation, configuration, and deployment. Perfect for bloggers and developers wanting a professional content management system.’\npriority: 10\ndraft: false\ncategory: ‘Web’\ntags: [‘Ghost CMS’, ‘Content Management’, ‘Static Site Generation’, ‘Web Development’, ‘Free Hosting’, ‘Blog Setup’]</h2>';
const frontmatter = {};
const file = "/home/krafi/web/krafi-site/src/pages/blog/web/5.Ghost_CMS.md";
const url = "/blog/web/5.Ghost_CMS";
function rawContent() {
  return `   
   

---
layout: '../../../layouts/BlogPostLayout.astro'
title: 'Free Ghost CMS Hosting Guide: Static Site Setup Tutorial'
date: '2023-02-14'
author: 'Rafi'
image:
  src: "/images/blog/web/5.Ghost_CMS/5.Ghost_CMS.webp"
  alt: 'A picture of a coder'
description: 'Learn how to set up Ghost CMS with static site generation for free hosting. Complete tutorial covering installation, configuration, and deployment. Perfect for bloggers and developers wanting a professional content management system.'
priority: 10
draft: false
category: 'Web'
tags: ['Ghost CMS', 'Content Management', 'Static Site Generation', 'Web Development', 'Free Hosting', 'Blog Setup']
---`;
}
async function compiledContent() {
  return await html();
}
function getHeadings() {
  return [{ "depth": 2, "slug": "layout-layoutsblogpostlayoutastrotitle-free-ghost-cms-hosting-guide-static-site-setup-tutorialdate-2023-02-14author-rafiimagesrc-imagesblogweb5ghost_cms5ghost_cmswebpalt-a-picture-of-a-coderdescription-learn-how-to-set-up-ghost-cms-with-static-site-generation-for-free-hosting-complete-tutorial-covering-installation-configuration-and-deployment-perfect-for-bloggers-and-developers-wanting-a-professional-content-management-systempriority-10draft-falsecategory-webtags-ghost-cms-content-management-static-site-generation-web-development-free-hosting-blog-setup", "text": "layout: ’../../../layouts/BlogPostLayout.astro’\ntitle: ‘Free Ghost CMS Hosting Guide: Static Site Setup Tutorial’\ndate: ‘2023-02-14’\nauthor: ‘Rafi’\nimage:\nsrc: “/images/blog/web/5.Ghost_CMS/5.Ghost_CMS.webp”\nalt: ‘A picture of a coder’\ndescription: ‘Learn how to set up Ghost CMS with static site generation for free hosting. Complete tutorial covering installation, configuration, and deployment. Perfect for bloggers and developers wanting a professional content management system.’\npriority: 10\ndraft: false\ncategory: ‘Web’\ntags: [‘Ghost CMS’, ‘Content Management’, ‘Static Site Generation’, ‘Web Development’, ‘Free Hosting’, ‘Blog Setup’]" }];
}
const Content = createComponent((result, _props, slots) => {
  const { layout, ...content } = frontmatter;
  content.file = file;
  content.url = url;
  return renderTemplate`<meta charset="utf-8">${maybeRenderHead()}${unescapeHTML(html())}`;
});
const __vite_glob_0_28 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Content,
  compiledContent,
  default: Content,
  file,
  frontmatter,
  getHeadings,
  rawContent,
  url
}, Symbol.toStringTag, { value: "Module" }));
export {
  __vite_glob_0_28 as _
};
