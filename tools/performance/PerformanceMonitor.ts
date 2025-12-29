/**
 * Performance Monitor Component
 * Tracks and reports web vitals and performance metrics
 */

interface PerformanceMetrics {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta?: number;
}

interface WebVitals {
  fcp?: number; // First Contentful Paint
  lcp?: number; // Largest Contentful Paint
  fid?: number; // First Input Delay
  cls?: number; // Cumulative Layout Shift
  ttfb?: number; // Time to First Byte
}

export class PerformanceMonitor {
  private metrics: Map<string, PerformanceMetrics> = new Map();
  private webVitals: WebVitals = {};
  private startTime = performance.now();

  constructor() {
    this.initializeMonitoring();
  }

  private initializeMonitoring() {
    // Monitor Core Web Vitals
    this.measureLCP();
    this.measureFID();
    this.measureCLS();
    this.measureFCP();
    this.measureTTFB();

    // Monitor resource loading
    this.monitorResourceLoading();
    
    // Report metrics periodically
    this.scheduleReporting();
  }

  private measureLCP() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1] as any;
        
        if (lastEntry) {
          this.webVitals.lcp = lastEntry.startTime;
          this.updateMetric('LCP', lastEntry.startTime, this.getLCPRating(lastEntry.startTime));
        }
      });
      
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    }
  }

  private measureFID() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach((entry: any) => {
          this.webVitals.fid = entry.processingStart - entry.startTime;
          this.updateMetric('FID', entry.processingStart - entry.startTime, this.getFIDRating(entry.processingStart - entry.startTime));
        });
      });
      
      observer.observe({ entryTypes: ['first-input'] });
    }
  }

  private measureCLS() {
    if ('PerformanceObserver' in window) {
      let clsValue = 0;
      
      const observer = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
            this.webVitals.cls = clsValue;
            this.updateMetric('CLS', clsValue, this.getCLSRating(clsValue));
          }
        });
      });
      
      observer.observe({ entryTypes: ['layout-shift'] });
    }
  }

  private measureFCP() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach((entry: any) => {
          if (entry.name === 'first-contentful-paint') {
            this.webVitals.fcp = entry.startTime;
            this.updateMetric('FCP', entry.startTime, this.getFCPRating(entry.startTime));
          }
        });
      });
      
      observer.observe({ entryTypes: ['paint'] });
    }
  }

  private measureTTFB() {
    // TTFB is measured from navigation timing
    window.addEventListener('load', () => {
      setTimeout(() => {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        if (navigation) {
          const ttfb = navigation.responseStart - navigation.requestStart;
          this.webVitals.ttfb = ttfb;
          this.updateMetric('TTFB', ttfb, this.getTTFBRating(ttfb));
        }
      }, 0);
    });
  }

  private monitorResourceLoading() {
    // Monitor script and stylesheet loading
    const scripts = document.querySelectorAll('script[src]');
    const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');

    [...scripts, ...stylesheets].forEach((element: any) => {
      const startTime = performance.now();
      
      element.addEventListener('load', () => {
        const loadTime = performance.now() - startTime;
        const resourceName = element.src || element.href;
        this.updateMetric(`Resource: ${resourceName.split('/').pop()}`, loadTime, this.getResourceRating(loadTime));
      });

      element.addEventListener('error', () => {
        console.warn(`Failed to load resource: ${element.src || element.href}`);
      });
    });
  }

  private updateMetric(name: string, value: number, rating: 'good' | 'needs-improvement' | 'poor') {
    this.metrics.set(name, { name, value, rating });
  }

  private getLCPRating(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 2500) return 'good';
    if (value <= 4000) return 'needs-improvement';
    return 'poor';
  }

  private getFIDRating(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 100) return 'good';
    if (value <= 300) return 'needs-improvement';
    return 'poor';
  }

  private getCLSRating(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 0.1) return 'good';
    if (value <= 0.25) return 'needs-improvement';
    return 'poor';
  }

  private getFCPRating(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 1800) return 'good';
    if (value <= 3000) return 'needs-improvement';
    return 'poor';
  }

  private getTTFBRating(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 800) return 'good';
    if (value <= 1800) return 'needs-improvement';
    return 'poor';
  }

  private getResourceRating(value: number): 'good' | 'needs-improvement' | 'poor' {
    if (value <= 1000) return 'good';
    if (value <= 3000) return 'needs-improvement';
    return 'poor';
  }

  private scheduleReporting() {
    // Report metrics after page load
    window.addEventListener('load', () => {
      setTimeout(() => {
        this.reportMetrics();
      }, 2000);
    });

    // Report metrics periodically
    setInterval(() => {
      this.reportMetrics();
    }, 30000); // Every 30 seconds
  }

  private reportMetrics() {
    const report = {
      timestamp: new Date().toISOString(),
      url: window.location.href,
      userAgent: navigator.userAgent,
      webVitals: this.webVitals,
      metrics: Array.from(this.metrics.values()),
      loadTime: performance.now() - this.startTime
    };

    // Log to console in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      console.log('📊 Performance Report:', report);
    }

    // Send to analytics service (if configured)
    this.sendToAnalytics(report);
  }

  private sendToAnalytics(report: any) {
    // Placeholder for analytics service integration
    // Example: Google Analytics, custom analytics service, etc.
    
    // For now, we'll just store in localStorage for debugging
    try {
      const existingReports = JSON.parse(localStorage.getItem('performanceReports') || '[]');
      existingReports.push(report);
      
      // Keep only last 10 reports
      if (existingReports.length > 10) {
        existingReports.splice(0, existingReports.length - 10);
      }
      
      localStorage.setItem('performanceReports', JSON.stringify(existingReports));
    } catch (error) {
      console.warn('Could not store performance report:', error);
    }
  }

  public getMetrics(): PerformanceMetrics[] {
    return Array.from(this.metrics.values());
  }

  public getWebVitals(): WebVitals {
    return { ...this.webVitals };
  }
}

// Initialize performance monitoring
export function initializePerformanceMonitoring() {
  if (typeof window !== 'undefined') {
    return new PerformanceMonitor();
  }
  return null;
}

export type { PerformanceMetrics, WebVitals };