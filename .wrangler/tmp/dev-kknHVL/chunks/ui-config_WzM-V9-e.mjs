var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, b as renderTemplate, r as renderComponent, ao as renderScript } from "./astro/server_BvsHFOkY.mjs";
import { $ as $$MainLayout } from "./MainLayout_DeCIDJv1.mjs";
/* empty css                        */
import { $ as $$PostCard } from "./PostCard_BKKsuOAP.mjs";
const $$Astro$1 = createAstro("https://cube-css-demo.example.com");
const $$SearchFilters = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$SearchFilters;
  const {
    searchConfig,
    superCategories,
    allCategories,
    allTags,
    allAuthors,
    allYears,
    categoryCounts,
    tagCounts,
    authorCounts,
    yearCounts,
    totalPosts,
    filtersInitiallyCollapsed = false,
    initialChevronRotation = "rotate(180deg)"
  } = Astro2.props;
  return renderTemplate`<!-- Search Filters Section -->${maybeRenderHead()}<section class="search-filters-section search-filters-responsive" aria-label="Search filters" data-astro-cid-osdq2gd6>
  <!-- Search Filter Toggle -->
  <div class="filter-section margin-block-3 md:margin-block-6 filter-section-responsive" data-astro-cid-osdq2gd6>
    <button id="toggle-search-filters" class="filter-toggle-btn filter-toggle-btn-responsive" type="button"${addAttribute(!filtersInitiallyCollapsed, "aria-expanded")} aria-controls="search-filters-content" data-astro-cid-osdq2gd6>
      <span class="filter-toggle-text text-sm md:text-lg filter-toggle-text-responsive" data-astro-cid-osdq2gd6>🔍 Search Filters</span>
      <svg class="filter-toggle-icon width-4 height-4 md:width-6 md:height-6 filter-toggle-icon-responsive" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"${addAttribute(`transform: ${initialChevronRotation}`, "style")} data-astro-cid-osdq2gd6>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" data-astro-cid-osdq2gd6></path>
      </svg>
    </button>
  </div>

  <!-- Search Filters Content (Collapsible) -->
  <div id="search-filters-content"${addAttribute(`search-filters-content search-filters-content-responsive ${filtersInitiallyCollapsed ? "hidden" : ""}`, "class")} data-astro-cid-osdq2gd6>

    <!-- Filter Type -->
    <div class="filter-section filter-section-responsive" data-astro-cid-osdq2gd6>
      <h3 class="filter-section-title text-sm md:text-xl font-semibold text-foreground margin-block-2 md:margin-block-4 filter-section-title-responsive" data-astro-cid-osdq2gd6>${searchConfig.filterType.title}</h3>
      <div class="filter-buttons-group flex flex-wrap gap-2 md:gap-3 filter-buttons-group-responsive" data-astro-cid-osdq2gd6>
        ${searchConfig.filterType.buttons.map((button) => renderTemplate`<button${addAttribute(`filter-type-btn filter-type-btn-responsive padding-inline-2 md:padding-inline-4 padding-block-1 md:padding-block-2 text-sm md:text-base ${button.default ? "active" : ""}`, "class")}${addAttribute(button.id, "data-filter")}${addAttribute(button.title, "title")} type="button" data-astro-cid-osdq2gd6>
            ${button.label}
          </button>`)}
      </div>
    </div>

    <!-- Super-Category Filter -->
    <div class="filter-section" data-astro-cid-osdq2gd6>
      <h3 class="filter-section-title" data-astro-cid-osdq2gd6>${searchConfig.superCategoryFilter.title}</h3>
      <div class="filter-buttons-group" data-astro-cid-osdq2gd6>
        <button class="super-category-filter-btn super-cat-soft active" data-super-category="all"${addAttribute(`All super categories (${totalPosts} posts)`, "title")} data-astro-cid-osdq2gd6>
          🌐 All (${totalPosts})
        </button>
        ${superCategories.map((category, index) => {
    const hues = [210, 280, 340, 30, 120, 180, 260, 300];
    const hue = hues[index % hues.length];
    return renderTemplate`<button${addAttribute(`super-category-filter-btn super-cat-soft ${category.isEmpty ? "disabled" : ""}`, "class")}${addAttribute(category.id, "data-super-category")}${addAttribute(category.isEmpty ? `${category.description} (No posts available)` : `${category.description} (${category.count} posts)`, "title")}${addAttribute(`--super-cat-hue: ${hue};`, "style")}${addAttribute(category.isEmpty, "disabled")} type="button" data-astro-cid-osdq2gd6>
                ${category.icon} ${category.name} (${category.count})
              </button>`;
  })}
      </div>
    </div>

    <!-- Category Filter -->
    <div class="filter-section" data-astro-cid-osdq2gd6>
      <h3 class="filter-section-title" data-astro-cid-osdq2gd6>${searchConfig.categoryFilter.title}</h3>
      <div class="filter-buttons-group" data-astro-cid-osdq2gd6>
        <button class="category-filter-btn cat-soft active" data-category="all"${addAttribute(`All categories (${totalPosts} posts)`, "title")} data-astro-cid-osdq2gd6>
          All (${totalPosts})
        </button>
        ${allCategories.map((category, i) => {
    const hue = searchConfig.colorScheme.category.hues[i % searchConfig.colorScheme.category.hues.length];
    const categoryId = category.toLowerCase().replace(/\s+/g, "-");
    const count = categoryCounts[category] || 0;
    const isEmpty = count === 0;
    return renderTemplate`<button${addAttribute(`category-filter-btn cat-soft ${isEmpty ? "disabled" : ""}`, "class")}${addAttribute(categoryId, "data-category")}${addAttribute(isEmpty ? `${category} (No posts available)` : `${category} (${count} posts)`, "title")}${addAttribute(`--cat-hue: ${hue};`, "style")}${addAttribute(isEmpty, "disabled")} type="button" data-astro-cid-osdq2gd6>
                ${category} (${count})
              </button>`;
  })}
      </div>
    </div>

    <!-- Tag Filter -->
    <div class="filter-section filter-section-responsive" data-astro-cid-osdq2gd6>
      <h3 class="filter-section-title text-sm md:text-xl font-semibold text-foreground margin-block-2 md:margin-block-4 filter-section-title-responsive" data-astro-cid-osdq2gd6>${searchConfig.tagsFilter.title}</h3>
      <div class="filter-buttons-group flex flex-wrap gap-2 md:gap-3 filter-buttons-group-responsive" data-astro-cid-osdq2gd6>
        <button class="tag-filter-btn tag-soft active" data-tag="all"${addAttribute(`All tags (${totalPosts} posts)`, "title")} data-astro-cid-osdq2gd6>
          All Tags (${totalPosts})
        </button>
        ${allTags.slice(0, searchConfig.tagsFilter.maxVisible).map((tag, i) => {
    const hue = searchConfig.colorScheme.tags.hues[i % searchConfig.colorScheme.tags.hues.length];
    const tagId = tag.toLowerCase().replace(/\s+/g, "-");
    const count = tagCounts[tag] || 0;
    const isEmpty = count === 0;
    return renderTemplate`<button${addAttribute(`tag-filter-btn tag-soft ${isEmpty ? "disabled" : ""}`, "class")}${addAttribute(tagId, "data-tag")}${addAttribute(isEmpty ? `${tag} (No posts available)` : `${tag} (${count} posts)`, "title")}${addAttribute(`--tag-hue: ${hue}; animation-delay: ${i * 25}ms;`, "style")}${addAttribute(isEmpty, "disabled")} type="button" data-astro-cid-osdq2gd6>
                ${tag} (${count})
              </button>`;
  })}
      </div>
    </div>

    <!-- Author Filter -->
    <div class="filter-section" data-astro-cid-osdq2gd6>
      <h3 class="filter-section-title" data-astro-cid-osdq2gd6>${searchConfig.authorFilter.title}</h3>
      <div class="filter-buttons-group" data-astro-cid-osdq2gd6>
        <button class="author-filter-btn author-soft active" data-author="all"${addAttribute(`All authors (${totalPosts} posts)`, "title")} data-astro-cid-osdq2gd6>
          All Authors (${totalPosts})
        </button>
        ${allAuthors.map((author, i) => {
    const hue = searchConfig.colorScheme.author.hues[i % searchConfig.colorScheme.author.hues.length];
    const authorSlug = author.toLowerCase().replace(/\s+/g, "-");
    const count = authorCounts[author] || 0;
    const isEmpty = count === 0;
    return renderTemplate`<button${addAttribute(`author-filter-btn author-soft ${isEmpty ? "disabled" : ""}`, "class")}${addAttribute(authorSlug, "data-author")}${addAttribute(isEmpty ? `${author} (No posts available)` : `${author} (${count} posts)`, "title")}${addAttribute(`--author-hue: ${hue}; animation-delay: ${i * 35}ms;`, "style")}${addAttribute(isEmpty, "disabled")} type="button" data-astro-cid-osdq2gd6>
                ${searchConfig.authorFilter.avatarEnabled && renderTemplate`<div class="author-avatar" data-astro-cid-osdq2gd6>
                    <img src="/images/authors/rafi/Rafi_profile2.webp"${addAttribute(`${author}'s avatar`, "alt")} width="16" height="16" loading="lazy" onerror="this.src='/images/headshots-320w.webp'; this.onerror=null;" data-astro-cid-osdq2gd6>
                  </div>`}
                <span class="author-name" data-astro-cid-osdq2gd6>${author} (${count})</span>
              </button>`;
  })}
      </div>
    </div>

    <!-- Year Filter -->
    <div class="filter-section" data-astro-cid-osdq2gd6>
      <h3 class="filter-section-title" data-astro-cid-osdq2gd6>${searchConfig.yearFilter.title}</h3>
      <div class="filter-buttons-group" data-astro-cid-osdq2gd6>
        <button class="year-filter-btn year-soft active" data-year="all"${addAttribute(`All years (${totalPosts} posts)`, "title")} data-astro-cid-osdq2gd6>
          All Years (${totalPosts})
        </button>
        ${allYears.filter((year) => year !== void 0).map((year, i) => {
    const hue = searchConfig.colorScheme.year.hues[i % searchConfig.colorScheme.year.hues.length];
    const count = yearCounts[year?.toString() || ""] || 0;
    const isEmpty = count === 0;
    return renderTemplate`<button${addAttribute(`year-filter-btn year-soft ${isEmpty ? "disabled" : ""}`, "class")}${addAttribute(year?.toString() || "", "data-year")}${addAttribute(isEmpty ? `${year} (No posts available)` : `${year} (${count} posts)`, "title")}${addAttribute(`--year-hue: ${hue}; animation-delay: ${i * 40}ms;`, "style")}${addAttribute(isEmpty, "disabled")} type="button" data-astro-cid-osdq2gd6>
                ${year} (${count})
              </button>`;
  })}
      </div>
    </div>

    <!-- Search Mode & Sort -->
    <div class="filter-section" data-astro-cid-osdq2gd6>
      <!-- Search Mode Checkboxes -->
      <div class="search-mode-section" data-astro-cid-osdq2gd6>
        <h3 class="filter-section-title" data-astro-cid-osdq2gd6>Search Mode:</h3>
        <div class="search-mode-options" data-astro-cid-osdq2gd6>
          <label class="search-mode-label" data-astro-cid-osdq2gd6>
            <input type="checkbox" id="description-match" class="search-mode-checkbox" checked data-astro-cid-osdq2gd6>
            <span class="search-mode-text" data-astro-cid-osdq2gd6>Match any part of description</span>
          </label>
          <label class="search-mode-label" data-astro-cid-osdq2gd6>
            <input type="checkbox" id="content-match" class="search-mode-checkbox" checked data-astro-cid-osdq2gd6>
            <span class="search-mode-text" data-astro-cid-osdq2gd6>Search within content</span>
          </label>
        </div>
      </div>

      <!-- Sort Options -->
      <div class="sort-section" data-astro-cid-osdq2gd6>
        <h3 class="filter-section-title" data-astro-cid-osdq2gd6>Sort by:</h3>
        <select id="search-sort" class="search-sort-select" title="Choose how to sort the results" data-astro-cid-osdq2gd6>
          ${searchConfig.sortOptions.map((option) => renderTemplate`<option${addAttribute(option.value, "value")}${addAttribute(option.default, "selected")} data-astro-cid-osdq2gd6>${option.label}</option>`)}
        </select>
      </div>

      <!-- Reset All Filters Button -->
      <div class="reset-filters-section" data-astro-cid-osdq2gd6>
        <button id="reset-all-filters" class="reset-all-filters-btn" type="button" title="Reset all search filters" data-astro-cid-osdq2gd6>
          <svg class="reset-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-osdq2gd6>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" data-astro-cid-osdq2gd6></path>
          </svg>
          Reset All Filters
        </button>
      </div>
    </div>
  </div>
</section>`;
}, "/home/krafi/web/krafi-site/src/components/SearchFilters.astro", void 0);
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$SearchPage = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$SearchPage;
  const {
    pageType,
    pageTitle,
    pageDescription,
    bodyClass,
    searchConfig,
    superCategories,
    allCategories,
    allTags,
    allAuthors,
    allYears,
    categoryCounts,
    tagCounts,
    authorCounts,
    yearCounts,
    totalPosts,
    searchData,
    sortedPosts,
    filtersInitiallyCollapsed = false
  } = Astro2.props;
  const initialFiltersCollapsed = pageType === "blog" || filtersInitiallyCollapsed;
  const initialChevronRotation = initialFiltersCollapsed ? "rotate(0deg)" : "rotate(180deg)";
  return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": pageTitle, "description": pageDescription, "lang": "en", "robots": "index, follow", "bodyClass": bodyClass, "data-astro-cid-pkqpxzae": true }, { "default": ($$result2) => renderTemplate`
  ${maybeRenderHead()}<section class="container--1400 search-page" aria-label="Search Content" data-astro-cid-pkqpxzae>
    <!-- SEO-Optimized Header -->
    <header class="search-header center" data-astro-cid-pkqpxzae>
      <h1 class="hero__title margin-block-3" data-astro-cid-pkqpxzae>${pageTitle}</h1>
      <p class="hero__subtitle margin-block-6" data-astro-cid-pkqpxzae>${pageDescription}</p>
      <div class="search-divider" style="width: 4rem; height: 0.25rem; background: linear-gradient(to right, var(--theme-color-primary), var(--theme-color-secondary)); border-radius: var(--radius-full);" data-astro-cid-pkqpxzae></div>
    </header>

    <!-- Advanced Search Interface -->
    <div class="search-interface pad-6 bg-surface-muted border radius-lg" data-astro-cid-pkqpxzae>
      <!-- Main Search Bar -->
      <div class="search-bar" data-astro-cid-pkqpxzae>
        <div class="relative margin-inline-auto" style="max-width: 56rem;" data-astro-cid-pkqpxzae>
          <input type="text" placeholder="Search for articles, tutorials, guides, and insights across all topics... Try keywords like 'linux', 'programming', 'web development', or any topic you're interested in" aria-label="Search content" id="advanced-search-input" class="form-input w-full pad-4 font-size-lg radius-lg" data-astro-cid-pkqpxzae>
          <div class="absolute search-icon" style="inset-inline-end: var(--space-4); inset-block-start: 50%; transform: translateY(-50%);" data-astro-cid-pkqpxzae>
            <svg class="icon icon--xl" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-pkqpxzae>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" data-astro-cid-pkqpxzae></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- SEO-Optimized Search Filters -->
      ${renderComponent($$result2, "SearchFilters", $$SearchFilters, { "searchConfig": searchConfig, "superCategories": superCategories, "allCategories": allCategories, "allTags": allTags, "allAuthors": allAuthors, "allYears": allYears, "categoryCounts": categoryCounts, "tagCounts": tagCounts, "authorCounts": authorCounts, "yearCounts": yearCounts, "totalPosts": totalPosts, "filtersInitiallyCollapsed": initialFiltersCollapsed, "initialChevronRotation": initialChevronRotation, "data-astro-cid-pkqpxzae": true })}
    </div>

    <!-- Search Results -->
    <div class="search-results" role="region" aria-label="Search results" data-astro-cid-pkqpxzae>
      <!-- Results Header -->
      <div class="results-header-container" data-astro-cid-pkqpxzae>
        <div class="results-header flex flex-col items-start gap-4 md:flex-row md:justify-between md:items-center" data-astro-cid-pkqpxzae>
        <div class="results-count" aria-live="polite" aria-atomic="true" data-astro-cid-pkqpxzae>
          <span id="search-results-count" class="text-lg font-semibold color-text-primary" data-astro-cid-pkqpxzae>
            Showing all ${sortedPosts.length} posts
          </span>
        </div>
        <div class="search-controls flex items-center gap-3" data-astro-cid-pkqpxzae>
          <nav class="cmp-controls" aria-label="View Options" data-astro-cid-pkqpxzae>
            <button class="blk-view-btn active" data-view="grid" aria-pressed="true" data-astro-cid-pkqpxzae>
              <svg viewBox="0 0 24 24" data-astro-cid-pkqpxzae><path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z" data-astro-cid-pkqpxzae></path></svg>
              Grid
            </button>
            <button class="blk-view-btn" data-view="list" aria-pressed="false" data-astro-cid-pkqpxzae>
              <svg viewBox="0 0 24 24" data-astro-cid-pkqpxzae><path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z" data-astro-cid-pkqpxzae></path></svg>
              List
            </button>
            <button class="blk-view-btn" data-view="gridcompact" aria-pressed="false" data-astro-cid-pkqpxzae>
              <svg viewBox="0 0 24 24" data-astro-cid-pkqpxzae><path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z" data-astro-cid-pkqpxzae></path></svg>
              Compact
            </button>
            <button class="blk-view-btn" data-view="magazine" aria-pressed="false" data-astro-cid-pkqpxzae>
              <svg viewBox="0 0 24 24" data-astro-cid-pkqpxzae><path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z" data-astro-cid-pkqpxzae></path></svg>
              Magazine
            </button>
          </nav>
          <button id="clear-search" class="clear-btn" type="button" data-astro-cid-pkqpxzae>
            <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-pkqpxzae>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" data-astro-cid-pkqpxzae></path>
            </svg>
            <span class="clear-btn__text" data-astro-cid-pkqpxzae>Clear</span>
          </button>
        </div>
        </div>
      </div>
      </div>

      <!-- Results Container with Keyboard Navigation -->
      <div id="search-results-container" class="cmp-grid cmp-grid--grid" role="list" aria-label="Search results list" data-astro-cid-pkqpxzae>
        ${sortedPosts.map((post, index) => renderTemplate`<article class="search-result-item-container"${addAttribute(post.url, "data-url")}${addAttribute(index, "data-index")} role="listitem" tabindex="-1" data-astro-cid-pkqpxzae>
              ${renderComponent($$result2, "PostCard", $$PostCard, { "frontmatter": post.frontmatter, "url": post.url, "tagType": "h2", "class": "search-result-item", "context": "search", "showStats": true, "showTags": true, "showExcerpt": true, "compactMode": false, "tagCounts": tagCounts, "data-category": post.frontmatter.category?.toLowerCase().replace(/\s+/g, "-"), "data-date": post.frontmatter.date, "data-content-type": post.frontmatter.contentType || "post", "data-astro-cid-pkqpxzae": true })}
            </article>`)}
      </div>

      <!-- Pagination Controls -->
      <div class="pagination-container margin-inline-auto pad-inline-6" data-astro-cid-pkqpxzae>
        <div id="search-pagination" class="search-pagination hidden" aria-label="Search results pagination" data-astro-cid-pkqpxzae>
      <!-- Top Controls Row -->
      <div class="pagination-top-controls" data-astro-cid-pkqpxzae>
        <div class="pagination-controls-group" data-astro-cid-pkqpxzae>
          <!-- Results per page selector -->
          <div class="control-group" data-astro-cid-pkqpxzae>
            <label for="results-per-page" class="control-label" data-astro-cid-pkqpxzae>Show:</label>
            <select id="results-per-page" class="control-select" title="Results per page" data-astro-cid-pkqpxzae>
              <option value="12" data-astro-cid-pkqpxzae>12 per page</option>
              <option value="24" data-astro-cid-pkqpxzae>24 per page</option>
              <option value="36" data-astro-cid-pkqpxzae>36 per page</option>
              <option value="48" data-astro-cid-pkqpxzae>48 per page</option>
            </select>
          </div>

          <!-- Quick jump to page -->
          <div class="control-group" data-astro-cid-pkqpxzae>
            <label for="quick-jump" class="control-label" data-astro-cid-pkqpxzae>Go to page:</label>
            <div class="jump-controls" data-astro-cid-pkqpxzae>
              <input type="number" id="quick-jump" class="jump-input" min="1" placeholder="1" title="Enter page number" data-astro-cid-pkqpxzae>
              <button id="jump-btn" class="jump-btn" type="button" title="Jump to page" data-astro-cid-pkqpxzae>
                Go
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Navigation Row -->
      <div class="pagination-bottom-nav" data-astro-cid-pkqpxzae>
        <!-- Page numbers with expandable ellipsis -->
        <div class="page-numbers-container" data-astro-cid-pkqpxzae>
          <div id="page-numbers" class="page-numbers" data-astro-cid-pkqpxzae></div>
        </div>

        <!-- Navigation controls -->
        <div class="nav-controls" data-astro-cid-pkqpxzae>
          <button id="prev-page-btn" class="nav-btn prev-btn" type="button" title="Previous page" data-astro-cid-pkqpxzae>
            <svg class="nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-pkqpxzae>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" data-astro-cid-pkqpxzae></path>
            </svg>
            <span class="nav-text" data-astro-cid-pkqpxzae>Previous</span>
          </button>

          <div class="page-info" data-astro-cid-pkqpxzae>
            <div id="page-info" class="page-counter" data-astro-cid-pkqpxzae>
              Page 1 of 1
            </div>
            <div id="total-info" class="results-info" data-astro-cid-pkqpxzae>
              Showing 1-12 of 12 results
            </div>
          </div>

          <button id="next-page-btn" class="nav-btn next-btn" type="button" title="Next page" data-astro-cid-pkqpxzae>
            <span class="nav-text" data-astro-cid-pkqpxzae>Next</span>
            <svg class="nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-pkqpxzae>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" data-astro-cid-pkqpxzae></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
      </div>

      <!-- Enhanced No Results Message -->
      <div class="no-results-container margin-inline-auto pad-inline-6" data-astro-cid-pkqpxzae>
        <div id="no-search-results" class="hidden center pad-16" data-astro-cid-pkqpxzae>
        <div class="max-w-md" data-astro-cid-pkqpxzae>
          <div class="color-text-tertiary margin-block-6" data-astro-cid-pkqpxzae>
            <svg class="icon icon--2xl margin-block-6" style="width: 5rem; height: 5rem; margin-inline: auto;" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-pkqpxzae>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" data-astro-cid-pkqpxzae></path>
            </svg>
          </div>
          <h3 class="text-xl font-bold color-text-primary margin-block-4" data-astro-cid-pkqpxzae>No results found</h3>
          <p class="color-text-secondary margin-block-8 text-lg" data-astro-cid-pkqpxzae>Try different keywords or adjust your filters.</p>
          <div class="search-suggestions pad-6 bg-surface-muted radius-2xl border" data-astro-cid-pkqpxzae>
            <p class="text-sm font-semibold color-text-primary margin-block-4" data-astro-cid-pkqpxzae>Search suggestions:</p>
            <ul class="text-sm color-text-secondary stack gap-3 text-start" data-astro-cid-pkqpxzae>
              <li class="flex items-center gap-3" data-astro-cid-pkqpxzae>
                <span class="w-2 h-2 bg-primary radius-full flex-shrink-0" data-astro-cid-pkqpxzae></span>
                Use different keywords
              </li>
              <li class="flex items-center gap-3" data-astro-cid-pkqpxzae>
                <span class="w-2 h-2 bg-secondary radius-full flex-shrink-0" data-astro-cid-pkqpxzae></span>
                Try broader terms
              </li>
              <li class="flex items-center gap-3" data-astro-cid-pkqpxzae>
                <span class="w-2 h-2 bg-accent radius-full flex-shrink-0" data-astro-cid-pkqpxzae></span>
                Check your spelling
              </li>
              <li class="flex items-center gap-3" data-astro-cid-pkqpxzae>
                <span class="w-2 h-2 opacity-60 bg-primary radius-full flex-shrink-0" data-astro-cid-pkqpxzae></span>
                Remove some filters
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

  </section>

  
  <div id="search-data"${addAttribute(JSON.stringify(searchData), "data-posts")} style="display: none;" data-astro-cid-pkqpxzae></div>

  

  ${renderScript($$result2, "/home/krafi/web/krafi-site/src/components/SearchPage.astro?astro&type=script&index=0&lang.ts")}
` })}`;
}, "/home/krafi/web/krafi-site/src/components/SearchPage.astro", void 0);
const uiConfig = {
  search: {
    filterOrder: [
      "filterType",
      "superCategory",
      "category",
      "tags",
      "author",
      "year",
      "searchMode",
      "sort"
    ],
    superCategoryFilter: {
      title: "Super Category:",
      buttonStyle: "super-cat-soft",
      hoverEffect: "translate",
      animationDelay: 50
    },
    categoryFilter: {
      title: "Category:",
      buttonStyle: "cat-soft",
      iconEnabled: true,
      hoverEffect: "translate",
      animationDelay: 30
    },
    tagsFilter: {
      title: "Tags:",
      buttonStyle: "tag-soft",
      maxVisible: 20,
      hoverEffect: "scale",
      animationDelay: 25
    },
    authorFilter: {
      title: "Author:",
      buttonStyle: "author-soft",
      avatarEnabled: true,
      hoverEffect: "translate",
      animationDelay: 35
    },
    yearFilter: {
      title: "Year:",
      buttonStyle: "year-soft",
      hoverEffect: "translate",
      animationDelay: 40
    },
    filterType: {
      title: "Filter Type:",
      buttons: [
        {
          id: "all",
          label: "All Posts",
          title: "Show all posts",
          default: true,
          color: "primary"
        },
        {
          id: "recent",
          label: "Recent",
          title: "Sort by newest first",
          color: "surface"
        },
        {
          id: "high-rating",
          label: "High Rating",
          title: "Show posts with highest star ratings first",
          color: "surface"
        }
      ]
    },
    sortOptions: [
      {
        value: "relevance",
        label: "Relevance (Best match first)",
        default: true
      },
      {
        value: "date-desc",
        label: "Newest First"
      },
      {
        value: "date-asc",
        label: "Oldest First"
      },
      {
        value: "title",
        label: "Title A-Z"
      },
      {
        value: "title-desc",
        label: "Title Z-A"
      },
      {
        value: "priority-desc",
        label: "Author Favorite (Highest rated first)"
      },
      {
        value: "priority-asc",
        label: "Author Favorite (Lowest rated first)"
      }
    ],
    animations: {
      staggerDelay: 30,
      maxAnimationDelay: 300,
      hoverScale: 1.02,
      transitionDuration: 300
    },
    colorScheme: {
      superCategory: {
        hues: [190, 230, 270, 310, 350, 30, 70, 110, 150, 210, 250, 290],
        saturation: 65,
        lightness: 60,
        opacity: 0.15
      },
      category: {
        hues: [180, 220, 260, 300, 340, 20, 60, 100, 140, 200, 240, 280],
        saturation: 65,
        lightness: 60,
        opacity: 0.15
      },
      tags: {
        hues: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330],
        saturation: 70,
        lightness: 65,
        opacity: 0.15
      },
      author: {
        hues: [45, 90, 135, 180, 225, 270, 315, 15, 75, 165, 255, 345],
        saturation: 65,
        lightness: 60,
        opacity: 0.12
      },
      year: {
        hues: [30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 15],
        saturation: 70,
        lightness: 65,
        opacity: 0.12
      },
      popular: {
        hues: [30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 15],
        saturation: 70,
        lightness: 65,
        opacity: 0.15
      }
    }
  }
};
export {
  $$SearchPage as $,
  uiConfig as u
};
