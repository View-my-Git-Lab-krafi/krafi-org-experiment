# Performance Monitor Tool

This is a development/testing utility for tracking Core Web Vitals and performance metrics.

## Location

```
tools/performance/PerformanceMonitor.ts
```

## Purpose

Tracks and reports web vitals and performance metrics for development and testing purposes:
- **LCP** (Largest Contentful Paint)
- **FID** (First Input Delay)
- **CLS** (Cumulative Layout Shift)
- **FCP** (First Contentful Paint)
- **TTFB** (Time to First Byte)

## Usage

This is NOT included in the production build. To use it during development:

```typescript
// Import the module
import { PerformanceMonitor } from '../../tools/performance/PerformanceMonitor';

// Initialize monitoring
const monitor = new PerformanceMonitor();

// Get metrics
const metrics = monitor.getMetrics();
const webVitals = monitor.getWebVitals();
```

## Output

- Logs to console during development (localhost)
- Stores reports in localStorage under `performanceReports` key
- Can be extended to send data to analytics services

## Note

This tool is kept separate from the main application code (`src/scripts/`) because it is a testing/development utility, not part of the production website functionality.
