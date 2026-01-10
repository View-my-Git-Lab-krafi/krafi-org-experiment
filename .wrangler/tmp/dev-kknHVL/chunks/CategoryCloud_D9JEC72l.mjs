var _a2;
globalThis.process ?? (globalThis.process = {});
(_a2 = globalThis.process).env ?? (_a2.env = {});
import { c as createAstro, a as createComponent, b as renderTemplate, d as addAttribute, m as maybeRenderHead } from "./astro/server_BvsHFOkY.mjs";
var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$CategoryCloud = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$CategoryCloud;
  const {
    showCount = false,
    variant = "modern",
    columns = 3,
    enableSearch = true,
    searchPlaceholder = "Search categories...",
    showClearButton = true
  } = Astro2.props;
  const categories = [
    { name: "Linux", count: 15, slug: "linux", description: "Linux system administration and tutorials" },
    { name: "Python", count: 12, slug: "python", description: "Python programming tutorials and best practices" },
    { name: "Open Source", count: 8, slug: "open-source", description: "Open source software projects and contributions" },
    { name: "Programming", count: 20, slug: "programming", description: "Programming languages and development practices" },
    { name: "Tutorials", count: 10, slug: "tutorials", description: "Step-by-step tutorials and guides" },
    { name: "Tools", count: 6, slug: "tools", description: "Development tools and utilities" },
    { name: "Tips", count: 5, slug: "tips", description: "Quick tips and tricks" },
    { name: "DevOps", count: 14, slug: "devops", description: "DevOps practices and automation" },
    { name: "Web Development", count: 18, slug: "web-development", description: "Frontend and backend web development" },
    { name: "Machine Learning", count: 9, slug: "machine-learning", description: "AI and machine learning topics" }
  ];
  const categoryUrls = categories.map((category) => ({
    ...category,
    url: "/category/" + category.slug + "/"
  }));
  const columnClasses = {
    1: "grid--1",
    2: "grid grid--auto-fit",
    3: "grid grid--auto-fit",
    4: "grid grid--auto-fit"
  };
  const columnClass = columnClasses[columns];
  const variants = {
    default: "category-card",
    modern: "category-card category-card--modern",
    compact: "category-card category-card--compact"
  };
  const variantClass = variants[variant];
  return renderTemplate(_a || (_a = __template(["", '<div class="category-cloud">\n    <h2 class="category-cloud__title">Categories</h2>\n\n    ', "\n\n    <div", ">\n        ", `
    </div>

    <div id="no-results" class="category-cloud__no-results hidden">
        <p>No categories found</p>
        <button id="clear-search-btn">Clear Search</button>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('category-search');
    const clearButton = document.getElementById('clear-search-btn');
    const suggestions = document.querySelectorAll('.suggestion');
    const items = document.querySelectorAll('.category-card');
    const noResults = document.getElementById('no-results');

    function performSearch(term) {
        term = term.toLowerCase().trim();
        let visible = 0;

        items.forEach(item => {
            const name = item.dataset.category || '';
            if (!term || name.includes(term)) {
                item.style.display = '';
                visible++;
            } else {
                item.style.display = 'none';
            }
        });

        noResults.classList.toggle('hidden', visible > 0);
    }

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            performSearch(this.value);
        });
    }

    suggestions.forEach(btn => {
        btn.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = this.dataset.query;
                performSearch(this.dataset.query);
            }
        });
    });

    if (clearButton) {
        clearButton.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = '';
                performSearch('');
            }
        });
    }
});
<\/script>`])), maybeRenderHead(), enableSearch && renderTemplate`<div class="category-cloud__search">
            <input type="search" id="category-search"${addAttribute(searchPlaceholder, "placeholder")} class="category-cloud__input">
            <div class="category-cloud__suggestions">
                <button class="suggestion" data-query="linux">Linux</button>
                <button class="suggestion" data-query="python">Python</button>
                <button class="suggestion" data-query="programming">Programming</button>
                <button class="suggestion" data-query="devops">DevOps</button>
            </div>
        </div>`, addAttribute(`category-cloud__grid ${columnClass}`, "class"), categoryUrls.map((category) => renderTemplate`<a${addAttribute(category.url, "href")}${addAttribute(`${variantClass}`, "class")}${addAttribute(category.name.toLowerCase(), "data-category")}>
                <div class="category-card__content">
                    <h3 class="category-card__name">${category.name}</h3>
                    ${category.description && renderTemplate`<p class="category-card__description">${category.description}</p>`}
                    ${showCount && renderTemplate`<span class="category-card__count">${category.count} articles</span>`}
                </div>
                <div class="category-card__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 5l7 7-7 7"></path>
                    </svg>
                </div>
            </a>`));
}, "/home/krafi/web/krafi-site/src/components/CategoryCloud.astro", void 0);
export {
  $$CategoryCloud as $
};
