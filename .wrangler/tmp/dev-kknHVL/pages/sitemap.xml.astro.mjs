var _a;
globalThis.process ?? (globalThis.process = {});
(_a = globalThis.process).env ?? (_a.env = {});
import { _ as __vite_glob_0_0 } from "../chunks/10.Tuna-Asyncio_Fine_Tuning_Llama_C7mrJ0m6.mjs";
import { _ as __vite_glob_0_1 } from "../chunks/13.AI_Chatbot_Development_BIDCLYNA.mjs";
import { _ as __vite_glob_0_2 } from "../chunks/18.ML_FastAPI_BksOieCb.mjs";
import { _ as __vite_glob_0_3 } from "../chunks/11.Screenshot2Translate_DHRG2L3L.mjs";
import { _ as __vite_glob_0_4 } from "../chunks/3.Linux_Desktop_Notifications_on_Telegram_DAeW0-Kx.mjs";
import { _ as __vite_glob_0_5 } from "../chunks/4.Unsplash_Auto_Wallpaper_Changer_Linux_DfIYGbcV.mjs";
import { _ as __vite_glob_0_6 } from "../chunks/9.Web_base_Whisper_Df4KneVi.mjs";
import { _ as __vite_glob_0_7 } from "../chunks/28.Blockchain_Ethereum_DYZBUtON.mjs";
import { _ as __vite_glob_0_8 } from "../chunks/14.Web_Scraping_Guide_CM_RNSaX.mjs";
import { _ as __vite_glob_0_9 } from "../chunks/15.Database_Design_Principles_dpj0Ya_1.mjs";
import { _ as __vite_glob_0_10 } from "../chunks/20.REST_API_Design_D-eahI40.mjs";
import { _ as __vite_glob_0_11 } from "../chunks/27.GraphQL_API_Design_BZ29MqMb.mjs";
import { _ as __vite_glob_0_12 } from "../chunks/17.Docker_Beginners_D_YulUfw.mjs";
import { _ as __vite_glob_0_13 } from "../chunks/23.Microservices_Architecture_DHAx4sDA.mjs";
import { _ as __vite_glob_0_14 } from "../chunks/24.Serverless_AWS_Lambda_kJGveA0e.mjs";
import { _ as __vite_glob_0_15 } from "../chunks/29.Kubernetes_Orchestration_fbv755Z4.mjs";
import { _ as __vite_glob_0_16 } from "../chunks/30.CICD_Pipelines_Base1ntq.mjs";
import { _ as __vite_glob_0_17 } from "../chunks/enhanced_example_CfEsuHcb.mjs";
import { _ as __vite_glob_0_18 } from "../chunks/1.Type_Tiles_2Q0PFyIB.mjs";
import { _ as __vite_glob_0_19 } from "../chunks/12.inviOSU_Rhythm_Based_Game_CelcX289.mjs";
import { _ as __vite_glob_0_20 } from "../chunks/21.Git_Advanced_Ddvcn3ub.mjs";
import { _ as __vite_glob_0_21 } from "../chunks/26.TypeScript_Advanced_Types_Dwnkmn1S.mjs";
import { _ as __vite_glob_0_22 } from "../chunks/7.Git-Backed-Diary_BZpAOYph.mjs";
import { _ as __vite_glob_0_23 } from "../chunks/16.React_Performance_BoHYJz1j.mjs";
import { _ as __vite_glob_0_24 } from "../chunks/19.CSS_Grid_Flexbox_DVDjKyQ4.mjs";
import { _ as __vite_glob_0_25 } from "../chunks/2.Prayer_tracker_DlN7CyXI.mjs";
import { _ as __vite_glob_0_26 } from "../chunks/22.PWA_Development_ZoFTOj5A.mjs";
import { _ as __vite_glob_0_27 } from "../chunks/25.WebSockets_Realtime_eyoHmDFJ.mjs";
import { _ as __vite_glob_0_28 } from "../chunks/5.Ghost_CMS_Cm287iCw.mjs";
import { _ as __vite_glob_0_29 } from "../chunks/8.Real-Time_Chat_With_Nodejs_like_HackChat_CfuAScLY.mjs";
import { renderers } from "../renderers.mjs";
const SITE_CONFIG = {
  baseUrl: "https://krafi.info",
  defaultChangefreq: "weekly",
  defaultPriority: "0.7"
};
const GET = async ({ site }) => {
  try {
    const baseUrl = site?.toString() || SITE_CONFIG.baseUrl;
    const postImports = /* @__PURE__ */ Object.assign({ "./blog/ai_ml/10.Tuna-Asyncio_Fine_Tuning_Llama.md": __vite_glob_0_0, "./blog/ai_ml/13.AI_Chatbot_Development.md": __vite_glob_0_1, "./blog/ai_ml/18.ML_FastAPI.md": __vite_glob_0_2, "./blog/automation/11.Screenshot2Translate.md": __vite_glob_0_3, "./blog/automation/3.Linux_Desktop_Notifications_on_Telegram.md": __vite_glob_0_4, "./blog/automation/4.Unsplash_Auto_Wallpaper_Changer_Linux.md": __vite_glob_0_5, "./blog/automation/9.Web_base_Whisper.md": __vite_glob_0_6, "./blog/blockchain/28.Blockchain_Ethereum.md": __vite_glob_0_7, "./blog/blockchain/data_apis/14.Web_Scraping_Guide.md": __vite_glob_0_8, "./blog/blockchain/data_apis/15.Database_Design_Principles.md": __vite_glob_0_9, "./blog/blockchain/data_apis/20.REST_API_Design.md": __vite_glob_0_10, "./blog/blockchain/data_apis/27.GraphQL_API_Design.md": __vite_glob_0_11, "./blog/devops/17.Docker_Beginners.md": __vite_glob_0_12, "./blog/devops/23.Microservices_Architecture.md": __vite_glob_0_13, "./blog/devops/24.Serverless_AWS_Lambda.md": __vite_glob_0_14, "./blog/devops/29.Kubernetes_Orchestration.md": __vite_glob_0_15, "./blog/devops/30.CICD_Pipelines.md": __vite_glob_0_16, "./blog/enhanced_example.md": __vite_glob_0_17, "./blog/gaming/1.Type_Tiles.md": __vite_glob_0_18, "./blog/gaming/12.inviOSU_Rhythm_Based_Game.md": __vite_glob_0_19, "./blog/system_admin/21.Git_Advanced.md": __vite_glob_0_20, "./blog/system_admin/26.TypeScript_Advanced_Types.md": __vite_glob_0_21, "./blog/system_admin/7.Git-Backed-Diary.md": __vite_glob_0_22, "./blog/web/16.React_Performance.md": __vite_glob_0_23, "./blog/web/19.CSS_Grid_Flexbox.md": __vite_glob_0_24, "./blog/web/2.Prayer_tracker.md": __vite_glob_0_25, "./blog/web/22.PWA_Development.md": __vite_glob_0_26, "./blog/web/25.WebSockets_Realtime.md": __vite_glob_0_27, "./blog/web/5.Ghost_CMS.md": __vite_glob_0_28, "./blog/web/8.Real-Time_Chat_With_Nodejs_like_HackChat.md": __vite_glob_0_29 });
    const extractSuperCategoryFromPath = (filepath) => {
      const parts = filepath.split("/");
      if (parts.length >= 4 && parts[0] === ".." && parts[1] === "pages" && parts[2] === "blog") {
        return parts[3] || "";
      }
      if (parts.length >= 3 && parts[0] === "." && parts[1] === "blog") {
        if (parts.length >= 4) {
          return parts[2];
        }
      }
      return "";
    };
    const posts = Object.entries(postImports).map(([path, post]) => {
      const fileName = path.split("/").pop()?.replace(".md", "") || "";
      const postData = post;
      const cleanSlug = fileName.replace(/^\d+\./, "");
      const superCategory = extractSuperCategoryFromPath(path);
      const url = superCategory ? `/blog/${superCategory}/${cleanSlug}` : `/blog/${cleanSlug}`;
      return {
        frontmatter: postData.frontmatter || {},
        url
      };
    }).filter((post) => !post.frontmatter.draft);
    const categories = [
      ...new Set(
        posts.map((post) => post.frontmatter.category).filter(Boolean)
      )
    ];
    const tags = [
      ...new Set(
        posts.flatMap((post) => post.frontmatter.tags || []).filter(Boolean)
      )
    ];
    const authors = [
      ...new Set(posts.map((post) => post.frontmatter.author).filter(Boolean))
    ];
    const urls = [
      // Homepage
      {
        loc: `${baseUrl}/`,
        lastmod: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        changefreq: "weekly",
        priority: "1.0"
      },
      // Static pages
      {
        loc: `${baseUrl}/about`,
        lastmod: "2025-12-07",
        changefreq: "monthly",
        priority: "0.8"
      },
      {
        loc: `${baseUrl}/terms`,
        lastmod: "2025-12-07",
        changefreq: "yearly",
        priority: "0.3"
      },
      {
        loc: `${baseUrl}/subscribe`,
        lastmod: "2025-12-07",
        changefreq: "monthly",
        priority: "0.6"
      },
      // Blog index
      {
        loc: `${baseUrl}/blog`,
        lastmod: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        changefreq: "daily",
        priority: "0.9"
      },
      // Individual blog posts
      ...posts.map((post) => ({
        loc: `${baseUrl}${post.url}`,
        lastmod: post.frontmatter.date || "2025-12-07",
        changefreq: "yearly",
        priority: "0.7"
      })),
      // Search functionality
      {
        loc: `${baseUrl}/search`,
        lastmod: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        changefreq: "weekly",
        priority: "0.6"
      },
      // Dynamic routes - main index pages
      {
        loc: `${baseUrl}/author`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5"
      },
      {
        loc: `${baseUrl}/category`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5"
      },
      {
        loc: `${baseUrl}/category_and_tag`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5"
      },
      {
        loc: `${baseUrl}/tag`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5"
      },
      // Blog pagination routes
      {
        loc: `${baseUrl}/blog/0`,
        lastmod: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        changefreq: "daily",
        priority: "0.8"
      },
      {
        loc: `${baseUrl}/blog/page/[page]`,
        lastmod: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        changefreq: "daily",
        priority: "0.7"
      },
      // Individual category pages
      ...categories.map((category) => ({
        loc: `${baseUrl}/category/${category?.toLowerCase().replace(/\s+/g, "-") || "unknown"}`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.6"
      })),
      // Individual tag pages
      ...tags.map((tag) => ({
        loc: `${baseUrl}/tag/${tag?.toLowerCase().replace(/\s+/g, "-") || "unknown"}`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5"
      })),
      // Individual author pages
      ...authors.map((author) => ({
        loc: `${baseUrl}/author/${author?.toLowerCase().replace(/\s+/g, "-") || "unknown"}`,
        lastmod: "2025-12-07",
        changefreq: "weekly",
        priority: "0.5"
      })),
      // RSS feed
      {
        loc: `${baseUrl}/rss.xml`,
        lastmod: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        changefreq: "daily",
        priority: "0.6"
      }
    ];
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 
                           http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${urls.map(
      (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
    ).join("\n")}
</urlset>`;
    return new Response(sitemap, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
        // Cache for 1 hour
        "Last-Modified": (/* @__PURE__ */ new Date()).toUTCString()
      }
    });
  } catch (error) {
    console.error("Sitemap generation error:", error);
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://krafi.info/</loc>
    <lastmod>${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
    return new Response(fallbackSitemap, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8"
      }
    });
  }
};
const _page = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: "Module" }));
const page = () => _page;
export {
  page,
  renderers
};
