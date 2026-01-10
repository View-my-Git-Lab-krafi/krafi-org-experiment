var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { a as createComponent, r as renderComponent, b as renderTemplate, al as unescapeHTML } from "./astro/server_BvsHFOkY.mjs";
import { $ as $$BlogPostLayout } from "./BlogPostLayout_DOsN5Gsf.mjs";
const html = () => `<h1 id="web-scraping-with-python-a-complete-guide">Web Scraping with Python: A Complete Guide</h1>
<p>Web scraping is a powerful technique for extracting data from websites. This guide will teach you how to scrape data responsibly and effectively using Python.</p>
<h2 id="why-web-scraping-matters">Why Web Scraping Matters</h2>
<p>In today’s data-driven world, web scraping allows you to:</p>
<ul>
<li>Gather competitive intelligence</li>
<li>Monitor price changes</li>
<li>Collect research data</li>
<li>Build datasets for machine learning</li>
</ul>
<h2 id="tools-of-the-trade">Tools of the Trade</h2>
<h3 id="beautiful-soup">Beautiful Soup</h3>
<p>Perfect for static websites and simple parsing:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="python"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">from</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> bs4 </span><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> BeautifulSoup</span></span>
<span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> requests</span></span>
<span class="line"></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">response </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> requests.get(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'https://example.com'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">soup </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> BeautifulSoup(response.content, </span><span style="color:#032F62;--shiki-dark:#9ECBFF">'html.parser'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span></code></pre>
<h3 id="selenium">Selenium</h3>
<p>Essential for dynamic content and JavaScript-heavy sites:</p>
<pre class="astro-code astro-code-themes github-light github-dark" style="background-color:#fff;--shiki-dark-bg:#24292e;color:#24292e;--shiki-dark:#e1e4e8; overflow-x: auto;" tabindex="0" data-language="python"><code><span class="line"><span style="color:#D73A49;--shiki-dark:#F97583">from</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> selenium </span><span style="color:#D73A49;--shiki-dark:#F97583">import</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> webdriver</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">driver </span><span style="color:#D73A49;--shiki-dark:#F97583">=</span><span style="color:#24292E;--shiki-dark:#E1E4E8"> webdriver.Chrome()</span></span>
<span class="line"><span style="color:#24292E;--shiki-dark:#E1E4E8">driver.get(</span><span style="color:#032F62;--shiki-dark:#9ECBFF">'https://example.com'</span><span style="color:#24292E;--shiki-dark:#E1E4E8">)</span></span></code></pre>
<h3 id="scrapy">Scrapy</h3>
<p>The professional framework for large-scale scraping projects.</p>
<h2 id="ethical-considerations">Ethical Considerations</h2>
<p>Always respect robots.txt files, implement rate limiting, and follow website terms of service. Responsible scraping protects both you and the websites you’re analyzing.</p>
<h2 id="common-challenges">Common Challenges</h2>
<ul>
<li>JavaScript-heavy sites requiring headless browsers</li>
<li>Anti-bot measures and CAPTCHA systems</li>
<li>Rate limiting and IP blocking</li>
<li>Handling dynamic content loading</li>
</ul>
<p>With the right approach and tools, web scraping becomes an invaluable skill for data collection and analysis.</p>`;
const frontmatter = { "author": "Rafi", "category": "Python", "date": "2024-01-20", "description": "Master web scraping with Python using Beautiful Soup, Selenium, and Scrapy. Learn ethical scraping practices, handling dynamic content, and data extraction techniques.", "priority": 10, "draft": false, "image": { "alt": "Blog post hero image", "src": "/images/blog/data_apis/14.Web_Scraping_Guide/14.Web_Scraping_Guide.webp" }, "layout": "../../../../layouts/BlogPostLayout.astro", "tags": ["Python", "Web Scraping", "BeautifulSoup", "Selenium"], "title": "Web Scraping with Python: A Complete Guide" };
const file = "/home/krafi/web/krafi-site/src/pages/blog/blockchain/data_apis/14.Web_Scraping_Guide.md";
const url = "/blog/blockchain/data_apis/14.Web_Scraping_Guide";
function rawContent() {
  return "   \n            \n                \n                  \n                                                                                                                                                                                    \n            \n            \n      \n                               \n                                                                                  \n                                                \n     \n            \n                  \n                   \n              \n                                                   \n   \n\n# Web Scraping with Python: A Complete Guide\n\nWeb scraping is a powerful technique for extracting data from websites. This guide will teach you how to scrape data responsibly and effectively using Python.\n\n## Why Web Scraping Matters\n\nIn today's data-driven world, web scraping allows you to:\n- Gather competitive intelligence\n- Monitor price changes\n- Collect research data\n- Build datasets for machine learning\n\n## Tools of the Trade\n\n### Beautiful Soup\nPerfect for static websites and simple parsing:\n```python\nfrom bs4 import BeautifulSoup\nimport requests\n\nresponse = requests.get('https://example.com')\nsoup = BeautifulSoup(response.content, 'html.parser')\n```\n\n### Selenium\nEssential for dynamic content and JavaScript-heavy sites:\n```python\nfrom selenium import webdriver\ndriver = webdriver.Chrome()\ndriver.get('https://example.com')\n```\n\n### Scrapy\nThe professional framework for large-scale scraping projects.\n\n## Ethical Considerations\n\nAlways respect robots.txt files, implement rate limiting, and follow website terms of service. Responsible scraping protects both you and the websites you're analyzing.\n\n## Common Challenges\n\n- JavaScript-heavy sites requiring headless browsers\n- Anti-bot measures and CAPTCHA systems\n- Rate limiting and IP blocking\n- Handling dynamic content loading\n\nWith the right approach and tools, web scraping becomes an invaluable skill for data collection and analysis.\n";
}
async function compiledContent() {
  return await html();
}
function getHeadings() {
  return [{ "depth": 1, "slug": "web-scraping-with-python-a-complete-guide", "text": "Web Scraping with Python: A Complete Guide" }, { "depth": 2, "slug": "why-web-scraping-matters", "text": "Why Web Scraping Matters" }, { "depth": 2, "slug": "tools-of-the-trade", "text": "Tools of the Trade" }, { "depth": 3, "slug": "beautiful-soup", "text": "Beautiful Soup" }, { "depth": 3, "slug": "selenium", "text": "Selenium" }, { "depth": 3, "slug": "scrapy", "text": "Scrapy" }, { "depth": 2, "slug": "ethical-considerations", "text": "Ethical Considerations" }, { "depth": 2, "slug": "common-challenges", "text": "Common Challenges" }];
}
const Content = createComponent((result, _props, slots) => {
  const { layout, ...content } = frontmatter;
  content.file = file;
  content.url = url;
  return renderTemplate`${renderComponent(result, "Layout", $$BlogPostLayout, {
    file,
    url,
    content,
    frontmatter: content,
    headings: getHeadings(),
    rawContent,
    compiledContent,
    "server:root": true
  }, {
    "default": () => renderTemplate`${unescapeHTML(html())}`
  })}`;
});
const __vite_glob_0_8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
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
  __vite_glob_0_8 as _
};
