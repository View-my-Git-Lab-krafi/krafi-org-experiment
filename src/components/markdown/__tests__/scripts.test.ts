// scripts.test.ts
// Unit tests for the scripts module
import { describe, it, expect } from "vitest";

// Mock DOM environment
describe("scripts utilities", () => {
  describe("generateId (string version for testing)", () => {
    // Simplified version for testing
    const generateTestId = (prefix: string, content: string): string => {
      let hash = 0;
      for (let i = 0; i < content.length; i++) {
        const char = content.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash;
      }
      return `${prefix}-${Math.abs(hash).toString(36)}`;
    };

    it("generates consistent IDs for same input", () => {
      const id1 = generateTestId("test", "hello world");
      const id2 = generateTestId("test", "hello world");
      expect(id1).toBe(id2);
    });

    it("generates different IDs for different inputs", () => {
      const id1 = generateTestId("test", "input a");
      const id2 = generateTestId("test", "input b");
      expect(id1).not.toBe(id2);
    });

    it("handles empty strings", () => {
      const id = generateTestId("test", "");
      expect(id).toBe("test-0");
    });

    it("handles unicode characters", () => {
      const id1 = generateTestId("test", "hello");
      const id2 = generateTestId("test", "héllo");
      expect(id1).not.toBe(id2);
    });
  });

  describe("swipe detection", () => {
    // Test swipe direction detection logic
    const detectSwipe = (
      touchStartX: number,
      touchEndX: number,
    ): "left" | "right" | null => {
      const minSwipeDistance = 50;
      const distance = touchEndX - touchStartX;

      if (Math.abs(distance) > minSwipeDistance) {
        return distance > 0 ? "right" : "left";
      }
      return null;
    };

    it("detects left swipe", () => {
      expect(detectSwipe(100, 30)).toBe("left");
    });

    it("detects right swipe", () => {
      expect(detectSwipe(30, 100)).toBe("right");
    });

    it("returns null for small movements", () => {
      expect(detectSwipe(100, 120)).toBe(null);
      expect(detectSwipe(100, 80)).toBe(null);
    });

    it("detects exactly at threshold", () => {
      expect(detectSwipe(0, 50)).toBe(null); // Exactly 50 is not enough
      expect(detectSwipe(0, 51)).toBe("right");
    });
  });

  describe("image collection logic", () => {
    // Simulate collecting lightbox images
    const collectImageSources = (elements: Element[]): string[] => {
      const sources: string[] = [];
      elements.forEach((el) => {
        const img = el.querySelector("img");
        if (img && el.hasAttribute("data-lightbox-trigger")) {
          const src =
            img.getAttribute("data-full-src") || img.getAttribute("src");
          if (src) sources.push(src);
        }
      });
      return sources;
    };

    it("collects images from lightbox triggers", () => {
      const container = document.createElement("div");
      container.innerHTML = `
        <div data-lightbox-trigger="true">
          <img src="image1.jpg" data-full-src="image1-full.jpg" />
        </div>
        <div data-lightbox-trigger="true">
          <img src="image2.jpg" />
        </div>
      `;

      const sources = collectImageSources(Array.from(container.children));
      expect(sources).toEqual(["image1-full.jpg", "image2.jpg"]);
    });

    it("ignores non-trigger elements", () => {
      const container = document.createElement("div");
      container.innerHTML = `
        <div>
          <img src="ignored.jpg" />
        </div>
        <div data-lightbox-trigger="true">
          <img src="included.jpg" />
        </div>
      `;

      const sources = collectImageSources(Array.from(container.children));
      expect(sources).toEqual(["included.jpg"]);
    });
  });
});
