var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { c as createAstro, a as createComponent, m as maybeRenderHead, d as addAttribute, r as renderComponent, ao as renderScript, b as renderTemplate } from "./astro/server_BvsHFOkY.mjs";
import { $ as $$Image } from "./_astro_assets_CdTG9GC_.mjs";
import { s as slugify, a as formatDate } from "./BlogPostLayout_DOsN5Gsf.mjs";
import { getSuperCategoryFromUrl, SUPER_CATEGORIES } from "./contentOrganization_C39Pssbv.mjs";
const authors = { "rafi": { "name": "Rafi", "fullName": "Kazi Ar Rafi", "bio": "Full-stack developer, open-source enthusiast, and technology blogger. Passionate about creating efficient solutions and sharing knowledge with the developer community.", "title": "Full-Stack Developer & Open-Source Contributor", "location": "Moscow, Russia", "website": "https://krafi.info", "email": "krafi@outlook.com", "avatar": "/images/authors/rafi/Rafi_profile2.webp", "social": { "github": "https://gitlab.com/krafi", "website": "https://krafi.info" }, "skills": ["Python", "JavaScript", "Node.js", "Astro", "Linux", "AI/ML", "Automation", "Open Source", "Full-Stack Development", "Bash"], "interests": ["Web Development", "Open Source Software", "Linux Administration", "Automation", "AI/ML", "Accessibility"], "currentProject": "Building modern web applications and automation tools" }, "guest": { "name": "Guest Author", "fullName": "Guest Contributor", "bio": "Guest contributor sharing insights and expertise with the community.", "title": "Technical Writer", "avatar": "/images/authors/rafi/Rafi_profile1.webp", "skills": ["Technical Writing", "Documentation"], "interests": ["Knowledge Sharing", "Technology Education"] }, "contributor": { "name": "Contributor", "fullName": "Community Contributor", "bio": "Active community member contributing to open source projects and sharing knowledge.", "title": "Open Source Contributor", "avatar": "/images/author/contributor.webp", "skills": ["Open Source", "Community Building", "Code Review"], "interests": ["Open Source", "Community", "Collaboration"] } };
const authorsData = {
  authors
};
const $$Astro = createAstro("https://cube-css-demo.example.com");
const $$PostCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PostCard;
  const {
    frontmatter,
    title,
    description,
    url,
    date,
    category,
    tags,
    author,
    image,
    readingTime,
    views = 0,
    likes,
    difficulty,
    prerequisites,
    priority = 5,
    tagType = "h3",
    class: className = "",
    context = "home",
    showExcerpt = true,
    showTags = true,
    showStats = true,
    compactMode = false,
    tagCounts = {}
  } = Astro2.props;
  const postData = frontmatter || {
    title: title || "",
    description: description || "",
    date: date || "",
    category: category || "",
    tags: tags || [],
    author: author || "",
    image: image || { src: "/images/headshots.webp", alt: "Default post image" },
    priority: priority || 5
  };
  const { title: postTitle, date: postDate, author: postAuthor, image: postImage, description: postDescription, category: postCategory, tags: postTags, priority: postPriority = 5 } = postData;
  const getContextConfig = (ctx) => {
    const configs = {
      home: { defaultTagType: "h3", showStats: true, showTags: true, compactMode: false },
      search: { defaultTagType: "h2", showStats: true, showTags: true, compactMode: false },
      blog: { defaultTagType: "h2", showStats: true, showTags: true, compactMode: false },
      category: { defaultTagType: "h3", showStats: true, showTags: true, compactMode: true },
      tag: { defaultTagType: "h3", showStats: true, showTags: true, compactMode: true }
    };
    return configs[ctx] || configs.home;
  };
  const contextConfig = getContextConfig(context);
  const finalTagType = tagType || contextConfig.defaultTagType;
  const finalShowStats = showStats !== void 0 ? showStats : contextConfig.showStats;
  const finalShowTags = showTags !== void 0 ? showTags : contextConfig.showTags;
  const finalCompactMode = compactMode !== void 0 ? Boolean(compactMode) : contextConfig.compactMode;
  const safeTitle = String(postTitle || "Untitled Post");
  const safeDescription = String(postDescription || "No description available");
  const safeCategory = String(postCategory || "General");
  const safeAuthor = String(postAuthor || "Unknown");
  const safeTags = Array.isArray(postTags) ? postTags : [];
  const safeImage = typeof postImage === "string" ? { src: postImage, alt: safeTitle } : postImage || { src: "/images/headshots.webp", alt: "Default post image" };
  const hasValidImage = safeImage && safeImage.src && safeImage.src.trim() !== "";
  const isLocalImage = hasValidImage && (safeImage.src.startsWith("/images/") || safeImage.src.startsWith("./images/") || safeImage.src.startsWith("../images/") || safeImage.src.includes("/images/blog/"));
  const Tag = finalTagType;
  const categoryUrl = "/category/" + slugify(safeCategory || "general") + "/";
  const postSuperCategoryId = getSuperCategoryFromUrl(url || "");
  const postSuperCategory = SUPER_CATEGORIES.find((cat) => cat.id === postSuperCategoryId);
  const superCategoryName = postSuperCategory?.name || "";
  postSuperCategory?.color || "#6B7280";
  const superCategoryUrl = postSuperCategoryId ? "/super-category/" + postSuperCategoryId + "/" : "";
  const catHash = safeCategory.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const hue1 = (catHash * 47 + 180) % 360;
  const hue2 = (hue1 + 47) % 360;
  const authorUrl = "/author/" + slugify(safeAuthor || "unknown") + "/";
  const tagUrls = safeTags.filter((tag) => tag && typeof tag === "string" && tag.trim().length > 0).map((tag) => ({
    tag,
    url: "/tag/" + slugify(tag) + "/"
  }));
  const getStarRating = (priority2) => {
    return Math.max(0.25, (21 - priority2) * 0.25);
  };
  const generateDetailedStarRating = (rating) => {
    return Array.from({ length: 5 }, (_, index) => {
      const starValue = index + 1;
      const prevStarValue = index;
      if (rating <= prevStarValue) return 0;
      if (rating >= starValue) return 1;
      return rating - prevStarValue;
    });
  };
  const starRating = getStarRating(postPriority);
  const starFills = generateDetailedStarRating(starRating);
  const getContentDensity = (title2, description2, tags2, hasStats) => {
    const titleLength = title2?.length || 0;
    const descriptionLength = description2?.length || 0;
    const tagCount = tags2?.length || 0;
    const hasDescription = descriptionLength > 50;
    const hasMultipleTags = tagCount > 2;
    let densityScore = 0;
    if (titleLength > 50) densityScore += 1;
    if (hasDescription) densityScore += 2;
    if (hasMultipleTags) densityScore += 1;
    if (hasStats) densityScore += 1;
    if (densityScore <= 1) return "compact";
    if (densityScore >= 4) return "spacious";
    return "normal";
  };
  const contentDensity = getContentDensity(safeTitle, safeDescription, safeTags, views > 0);
  const estimatedHeight = 300;
  return renderTemplate`${maybeRenderHead()}<article${addAttribute(`blk-card ${finalCompactMode ? "blk-card-compact" : ""} ${className}`, "class")} role="article"${addAttribute(`post-title-${slugify(safeTitle || "untitled")}`, "aria-labelledby")}${addAttribute(`post-meta-${slugify(safeTitle || "untitled")} post-description-${slugify(safeTitle || "untitled")}`, "aria-describedby")} tabindex="0"${addAttribute(contentDensity, "data-density")}${addAttribute(estimatedHeight, "data-height")}${addAttribute(finalCompactMode ? "compact" : "standard", "data-content-type")}${addAttribute(`--hue-1: ${hue1}; --hue-2: ${hue2};`, "style")}>

  <!-- Optimized Blog Post Image with 16:9 Aspect Ratio -->
  ${hasValidImage && renderTemplate`<div class="blk-card__media">
      <a${addAttribute(url, "href")} class="blk-card__image-link">
        ${isLocalImage ? (
    // Local images in public/ directory - use responsive img with srcset/sizes
    // Note: Astro's <Image> component requires images in src/assets/ for optimization
    // For public/ images, we manually specify responsive behavior
    renderTemplate`<img${addAttribute(safeImage.src, "src")}${addAttribute(safeImage.alt, "alt")}${addAttribute(`
              ${safeImage.src}?w=320 320w,
              ${safeImage.src}?w=400 400w,
              ${safeImage.src}?w=600 600w,
              ${safeImage.src}?w=800 800w,
              ${safeImage.src}?w=1200 1200w
            `, "srcset")} sizes="(max-width: 640px) 320px, (max-width: 768px) 400px, (max-width: 1024px) 600px, 800px"${addAttribute(600, "width")}${addAttribute(338, "height")} loading="lazy" decoding="async" class="blk-card__img" onerror="this.onerror=null;this.src='/images/404/404.webp'">`
  ) : (
    // External images - use Astro's optimized Image component
    renderTemplate`${renderComponent($$result, "Image", $$Image, { "src": safeImage.src, "alt": safeImage.alt, "widths": [320, 400, 600, 800, 1200], "sizes": "(max-width: 640px) 320px, (max-width: 768px) 400px, (max-width: 1024px) 600px, 800px", "format": "webp", "quality": 85, "loading": "lazy", "decoding": "async", "width": 600, "height": 338, "class": "blk-card__img", "onerror": "this.onerror=null;this.src='/images/404/404.webp'" })}`
  )}
      </a>
    </div>`}

  ${!hasValidImage && renderTemplate`<div class="blk-card__no-image"></div>`}

  <!-- Enhanced Category Badge with Animated Gradient (Top Left) -->
  <a${addAttribute(categoryUrl, "href")} class="blk-badge blk-badge--left"${addAttribute(`View articles in ${safeCategory} category`, "aria-label")}>
    <span class="blk-badge__dot"></span>
    <span>${safeCategory}</span>
  </a>

  <!-- Super Category Badge with Same Animation (Top Right) -->
  ${postSuperCategory && superCategoryUrl && renderTemplate`<a${addAttribute(superCategoryUrl, "href")} class="blk-badge blk-badge--right"${addAttribute(`View articles in ${superCategoryName} technology stack`, "aria-label")}>
      <span>${postSuperCategory.icon}</span>
      <span class="blk-card__super-name">${superCategoryName}</span>
    </a>`}

  <!-- Enhanced Content Section -->
  <div class="blk-card__body">
    <!-- Title Section -->
    <div class="blk-card__header">
      ${renderComponent($$result, "Tag", Tag, { "id": `post-title-${slugify(safeTitle || "untitled")}`, "class": "blk-card__title" }, { "default": ($$result2) => renderTemplate`
        <a${addAttribute(url, "href")} class="blk-card__title-link">
          ${safeTitle}
        </a>
      ` })}

      <!-- Meta Information -->
      <div class="blk-card__meta">
        <div class="blk-card__author">
          <img${addAttribute(authorsData.authors[safeAuthor?.toLowerCase()]?.avatar || "/images/authors/rafi/Rafi_profile1.webp", "src")}${addAttribute(`${safeAuthor}'s profile picture`, "alt")} class="blk-card__avatar" width="32" height="32" loading="lazy">
          <div>
            <a${addAttribute(authorUrl, "href")} class="blk-card__author-name">${safeAuthor}</a>
            <div class="u-text-sm u-text-muted">${formatDate(postDate || (/* @__PURE__ */ new Date()).toISOString())}</div>
          </div>
        </div>

        <!-- Star Rating -->
        ${starRating > 0 && renderTemplate`<div class="blk-card__rating-wrapper"${addAttribute(`${starRating} out of 5 stars`, "aria-label")}>
            <span class="visually-hidden">Rating: </span>
            <div class="blk-card__stars">
              ${starFills.map((fill, index) => renderTemplate`<span${addAttribute(index, "key")} class="blk-card__star">
                  <span class="blk-card__star-base">★</span>
                  <span class="blk-card__star-fill"${addAttribute(`--fill-pct: ${fill * 100}%`, "style")}>
                    <span class="blk-card__star-filled">★</span>
                  </span>
                </span>`)}
            </div>
          </div>`}
      </div>
    </div>

    <!-- Smart Description Section -->
    ${showExcerpt && safeDescription && renderTemplate`<div class="blk-card__description-section"${addAttribute(safeDescription, "data-description")}>
        <p${addAttribute(`post-description-${slugify(safeTitle || "untitled")}`, "id")} class="blk-card__desc"${addAttribute(safeDescription, "data-full-text")}>
          ${safeDescription}
        </p>
        <div class="blk-card__description-overlay">
          <button class="blk-card__show-more" aria-label="Show more">Show more</button>
        </div>
      </div>`}

    <!-- Smart Tags Section -->
    ${safeTags && safeTags.length > 0 && finalShowTags && renderTemplate`<div class="blk-card__tags-section"${addAttribute(safeTags.length, "data-tag-count")}>
        <div class="blk-card__tags" role="list" aria-label="Article tags">
          <div class="blk-card__tags-container" data-max-tags="12">
            ${tagUrls.slice(0, 12).map((tagData, i) => {
    const hue = i * 137.5 % 360;
    const count = tagCounts[tagData.tag.toLowerCase()] || 0;
    return renderTemplate`<a${addAttribute(tagData.url, "href")} class="blk-tag"${addAttribute(`--tag-hue: ${hue};`, "style")} role="listitem"${addAttribute(`View articles tagged with ${tagData.tag}`, "aria-label")}>
                  <span class="blk-tag__dot"></span>
                  <span class="blk-tag-name">#${tagData.tag}</span>
                  ${count > 0 && renderTemplate`<span class="blk-tag-count"${addAttribute(count, "data-count")}>${count}</span>`}
                </a>`;
  })}
            ${tagUrls.length > 12 && renderTemplate`<button class="blk-card__show-more-tags"${addAttribute(tagUrls.length - 12, "data-hidden-count")}>
                <span class="blk-card__show-more-text">+${tagUrls.length - 12}</span>
              </button>`}
          </div>
          <!-- Show more/less tags button -->
          ${safeTags.length > 6 && renderTemplate`<button class="blk-card__tags-show-more" aria-label="Show all tags">
              Show more
            </button>`}
        </div>
      </div>`}

    <!-- Smart Stats Section -->
    ${views > 0 && finalShowStats && renderTemplate`<div class="blk-card__stats-section">
        <div class="blk-card__stats">
          <span class="blk-card__stats-icon">📊</span>
          <span class="blk-card__stats-value">${views.toLocaleString()}</span>
          <span class="blk-card__stats-label">quizzes</span>
        </div>
      </div>`}

    <!-- CTA Button -->
    <a${addAttribute(url || "#", "href")} class="blk-btn">
      Read More
    </a>
  </div>
</article>

${renderScript($$result, "/home/krafi/web/krafi-site/src/components/PostCard.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/krafi/web/krafi-site/src/components/PostCard.astro", void 0);
export {
  $$PostCard as $
};
