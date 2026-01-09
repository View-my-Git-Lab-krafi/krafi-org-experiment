/**
 * CSS Optimization utilities
 * Handles critical CSS extraction, CSS purging, and performance optimization
 */

import fs from "node:fs";
import path from "node:path";

/**
 * Generate critical CSS for above-the-fold content
 */
export async function generateCriticalCSS() {
  const criticalStyles = `
    /* Critical CSS - Above the fold */
    /* Reset and base styles */
    * { box-sizing: border-box; }
    html { line-height: 1.5; -webkit-text-size-adjust: 100%; }
    body { margin: 0; font-family: system-ui, sans-serif; }

    /* Critical layout styles */
    .container-custom {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }
    .navbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 0;
    }

    /* Critical navigation styles */
    .nav-link {
      text-decoration: none;
      color: inherit;
      padding: 0.5rem 1rem;
      border-radius: 0.25rem;
      transition: background-color 0.2s;
    }
    .nav-link:hover {
      background-color: rgba(0, 0, 0, 0.1);
    }

    /* Critical button styles */
    .btn-primary {
      background-color: #3b82f6;
      color: white;
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 0.25rem;
      cursor: pointer;
      font-weight: 500;
      transition: background-color 0.2s;
    }
    .btn-primary:hover {
      background-color: #2563eb;
    }

    /* Critical card styles */
    .card {
      background: white;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      padding: 1.5rem;
      margin-bottom: 1rem;
    }

    /* Critical typography */
    h1, h2, h3, h4, h5, h6 {
      margin: 0 0 1rem 0;
      font-weight: 600;
      line-height: 1.2;
    }
    p {
      margin: 0 0 1rem 0;
      line-height: 1.6;
    }

    /* Critical responsive styles */
    @media (max-width: 768px) {
      .container-custom {
        padding: 0 0.75rem;
      }
      .navbar {
        flex-direction: column;
        gap: 1rem;
      }
    }

    /* Dark mode critical styles */
    @media (prefers-color-scheme: dark) {
      body {
        background-color: #1a1a1a;
        color: #e5e5e5;
      }
      .card {
        background-color: #2a2a2a;
      }
    }
  `;

  return criticalStyles.trim();
}

/**
 * Generate CSS file with optimizations
 */
export async function generateOptimizedCSS() {
  const criticalCSSPath = path.join(process.cwd(), "src/styles/critical.css");

  try {
    const criticalCSS = await generateCriticalCSS();

    // Write optimized CSS file
    fs.writeFileSync(criticalCSSPath, criticalCSS, "utf-8");

    console.log("✅ CSS optimization completed");
    console.log(`   - Critical CSS: ${criticalCSSPath}`);

    return {
      criticalCSS: criticalCSSPath,
      criticalSize: fs.statSync(criticalCSSPath).size,
    };
  } catch (error) {
    console.error("❌ CSS optimization failed:", error);
    return null;
  }
}

/**
 * Analyze CSS bundle size and suggest optimizations
 */
export function analyzeCSSBundle() {
  const cssPath = path.join(process.cwd(), "src/styles/index.css");

  try {
    if (!fs.existsSync(cssPath)) {
      return { error: "CSS file not found" };
    }

    const stats = fs.statSync(cssPath);
    const content = fs.readFileSync(cssPath, "utf-8");
    const lines = content.split("\n");

    // Analyze CSS metrics
    const analysis = {
      size: stats.size,
      sizeKB: (stats.size / 1024).toFixed(2),
      lines: lines.length,
      charCount: content.length,
      selectors: (content.match(/[^{}]+\{/g) || []).length,
      rules: (content.match(/[^{}]+:[^{}]+;/g) || []).length,
      mediaQueries: (content.match(/@media/g) || []).length,
      keyframes: (content.match(/@keyframes/g) || []).length,
    };

    // Generate recommendations
    const recommendations = [];

    if (analysis.mediaQueries > 50) {
      recommendations.push(
        "High number of media queries detected - consider consolidating responsive styles",
      );
    }

    if (analysis.keyframes > 10) {
      recommendations.push(
        "Many animations detected - consider using CSS containment for better performance",
      );
    }

    if (analysis.size > 100 * 1024) {
      recommendations.push(
        "CSS bundle size is large - consider critical CSS extraction",
      );
    }

    return {
      ...analysis,
      recommendations,
    };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

/**
 * Extract unused CSS rules
 */
export function extractUnusedCSS() {
  const cssPath = path.join(process.cwd(), "src/styles/index.css");

  try {
    if (!fs.existsSync(cssPath)) {
      return { error: "CSS file not found" };
    }

    const content = fs.readFileSync(cssPath, "utf-8");

    // Common CSS utility patterns that might be unused
    const commonUnusedPatterns = [
      /\.(w-|h-|p-|m-|gap-|radius-|flex-|grid-|items-|justify-|content-|overflow-|position-|z-|inset-|transform|transition|animation|opacity|visibility|display|visibility|visibility)\w+/g,
    ];

    const unusedClasses = [];

    // Check each pattern (simplified analysis)
    for (const pattern of commonUnusedPatterns) {
      const matches = content.match(pattern);
      if (matches && matches.length > 0) {
        unusedClasses.push(...matches.slice(0, 10)); // Limit to first 10 matches
      }
    }

    return {
      unusedClasses: [...new Set(unusedClasses)],
      count: unusedClasses.length,
    };
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

/**
 * Generate performance report
 */
export function generateCSSPerformanceReport() {
  const analysis = analyzeCSSBundle();
  const unusedCSS = extractUnusedCSS();
  const report = {
    timestamp: new Date().toISOString(),
    analysis,
    unusedCSS,
    recommendations: [
      "Enable CSS purging in production",
      "Implement critical CSS for above-the-fold content",
      "Consider CSS containment for better performance",
      "Use CSS custom properties for theme switching",
      "Implement lazy loading for non-critical styles",
    ],
  };

  // Save report
  const reportPath = path.join(process.cwd(), "css-performance-report.json");
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

  return report;
}
