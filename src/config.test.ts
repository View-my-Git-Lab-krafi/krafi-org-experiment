// tests/config.test.ts
// Unit tests for SEO/social media configurations

import { describe, it, expect } from "vitest";
import {
  SITE,
  buildOpenGraphMeta,
  buildTwitterCardMeta,
  OG_IMAGE_SIZE,
  TWITTER_CARD_TYPES,
} from "../src/config";

describe("Site Config", () => {
  it("should have required fields", () => {
    expect(SITE.name).toBeTruthy();
    expect(SITE.url).toBeTruthy();
    expect(SITE.locale).toBeTruthy();
    expect(SITE.defaultImage).toBeTruthy();
    expect(SITE.twitter).toBeTruthy();
  });

  it("should have valid URL format", () => {
    expect(SITE.url).toMatch(/^https?:\/\//);
  });

  it("should have valid Twitter handle format", () => {
    expect(SITE.twitter).toMatch(/^@/);
  });
});

describe("Open Graph Meta", () => {
  it("should generate required OG tags", () => {
    const meta = buildOpenGraphMeta({
      title: "Test Page",
      description: "Test description",
      url: "https://example.com/page",
    });

    expect(meta["og:type"]).toBe("website");
    expect(meta["og:title"]).toBe("Test Page");
    expect(meta["og:description"]).toBe("Test description");
    expect(meta["og:url"]).toBe("https://example.com/page");
    expect(meta["og:site_name"]).toBe(SITE.name);
  });

  it("should use defaults when not provided", () => {
    const meta = buildOpenGraphMeta({});

    expect(meta["og:type"]).toBe("website");
    expect(meta["og:title"]).toBe(SITE.name);
    expect(meta["og:locale"]).toBe(SITE.locale);
  });

  it("should set correct image dimensions", () => {
    const meta = buildOpenGraphMeta({});

    expect(meta["og:image:width"]).toBe(OG_IMAGE_SIZE.width);
    expect(meta["og:image:height"]).toBe(OG_IMAGE_SIZE.height);
  });

  it("should resolve relative image URLs to absolute", () => {
    const meta = buildOpenGraphMeta({ image: "/social-share.png" });

    expect(meta["og:image"]).toBe(`${SITE.url}/social-share.png`);
  });

  it("should keep absolute image URLs as-is", () => {
    const meta = buildOpenGraphMeta({
      image: "https://cdn.example.com/image.png",
    });

    expect(meta["og:image"]).toBe("https://cdn.example.com/image.png");
  });

  it("should support article type", () => {
    const meta = buildOpenGraphMeta({ type: "article" });

    expect(meta["og:type"]).toBe("article");
  });
});

describe("Twitter Card Meta", () => {
  it("should generate required Twitter tags", () => {
    const meta = buildTwitterCardMeta({
      title: "Test Page",
      description: "Test description",
    });

    expect(meta["twitter:card"]).toBe(TWITTER_CARD_TYPES.summary_large_image);
    expect(meta["twitter:title"]).toBe("Test Page");
    expect(meta["twitter:description"]).toBe("Test description");
    expect(meta["twitter:site"]).toBe(SITE.twitter);
  });

  it("should resolve image URLs to absolute", () => {
    const meta = buildTwitterCardMeta({ image: "/image.png" });

    expect(meta["twitter:image"]).toBe(`${SITE.url}/image.png`);
  });
});

describe("Image Size Config", () => {
  it("should have valid OG image dimensions", () => {
    expect(OG_IMAGE_SIZE.width).toBe(1200);
    expect(OG_IMAGE_SIZE.height).toBe(630);
    expect(OG_IMAGE_SIZE.width / OG_IMAGE_SIZE.height).toBeCloseTo(1.905, 2);
  });
});
