import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import compress from "@playform/compress";
import purgecss from "astro-purgecss";
import cloudflare from "@astrojs/cloudflare";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { remarkAutoFigure } from "./src/components/markdown/remark-auto-figure.mjs";

export default defineConfig({
  srcDir: "./src",
  outDir: "./dist",
  site: "https://cube-css-demo.example.com",

  // Fully static build - no SSR functions needed
  output: "static",
  adapter: cloudflare({
    // Ensure all routes are prerendered as static
    imageService: "compile",
    // Use static routes strategy to avoid long path exclusions
    routesStrategy: "static",
  }),

  // Build optimizations
  build: {
    format: "directory",
    inlineStylesheets: "auto",
    assets: "assets",
    // Explicitly prerender all pages
    prerender: true,
  },

  // Vite optimizations
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern-compiler",
          additionalData: `@use "src/styles/abstracts/variables" as *;`,
          includePaths: ["node_modules", "src/styles", "src"],
        },
      },
      cssMinify: "lightningcss",
    },
    build: {
      target: "es2020",
      minify: "esbuild",
      cssMinify: true,
    },
  },

  // Server optimizations
  server: {
    port: 3000,
    open: true,
  },

  // Compression and optimization
  compressHTML: false,

  // Integrations
  integrations: [
    mdx({
      remarkPlugins: [remarkMath, remarkAutoFigure],
      rehypePlugins: [rehypeKatex],
      // Enable auto-imports for common components
      syntaxHighlight: false,
    }),
    purgecss({
      safelist: {
        standard: [
          /^data-/,
          /^aria-/,
          /^html/,
          /^body/,
          /theme/,
          /button--/,
          /alert--/,
          /tag--/,
          /active/,
          /open/,
          /loading/,
          /disabled/,
          /pressed/,
          /scroll-indicator$/,
          /hero-/,
          /feature-card/,
          /surface/,
          /sidebar/,
          /accessibility/,
          /blk-/,
          /cmp-/,
          /u-/,
          /astro-code/,
          /shiki-/,
          /code-block/,
          /co-prose/,
          /code-copy/,
          /code__/,
          /line$/,
        ],
        deep: [
          /accessibility/,
          /header/,
          /footer/,
          /mobile/,
          /tooltip/,
          /modal/,
          /hero/,
          /feature-card/,
          /blk-card/,
          /cmp-grid/,
          /code-block/,
          /co-prose/,
          /code-copy/,
          /pre\[/,
        ],
      },
    }),
    // compress({
    //   CSS: true,
    //   HTML: false,
    //   JavaScript: true,
    //   Image: false,
    //   SVG: false,
    // }),
  ],

  // Markdown configuration - github-light for light themes, github-dark for dark themes
  markdown: {
    syntaxHighlight: "shiki",
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});
