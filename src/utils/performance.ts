/**
 * Performance optimization utilities
 * Provides debouncing, throttling, and other performance enhancement tools
 */

// Type definitions
type DebouncedFunction<T extends unknown[]> = (...args: T) => void;
type ThrottledFunction<T extends unknown[]> = (...args: T) => void;

/**
 * Debounce function - delays execution until after wait period has elapsed
 */
export function debounce<T extends unknown[]>(
  func: (...args: T) => void,
  wait: number,
  immediate = false,
): DebouncedFunction<T> {
  let timeout: NodeJS.Timeout | null = null;

  return function debounced(...args: T) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };

    const callNow = immediate && !timeout;

    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);

    if (callNow) func(...args);
  };
}

/**
 * Throttle function - ensures function is called at most once per specified time period
 */
export function throttle<T extends unknown[]>(
  func: (...args: T) => void,
  limit: number,
): ThrottledFunction<T> {
  let inThrottle: boolean;

  return function throttled(this: unknown, ...args: T) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Request animation frame wrapper for smooth animations
 */
export function rafThrottle<T extends unknown[]>(
  func: (...args: T) => void,
): (...args: T) => void {
  let scheduled = false;
  let lastArgs: T | null = null;

  return function throttled(...args: T) {
    lastArgs = args;

    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        if (lastArgs) {
          func(...lastArgs);
          lastArgs = null;
        }
      });
    }
  };
}

/**
 * Intersection Observer for efficient scroll-based animations
 */
export class ScrollObserver {
  private observer: IntersectionObserver | null = null;
  private callbacks = new Map<
    Element,
    (entry: IntersectionObserverEntry) => void
  >();

  constructor(
    private options: IntersectionObserverInit = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    },
  ) {}

  observe(
    element: Element,
    callback: (entry: IntersectionObserverEntry) => void,
  ): void {
    this.callbacks.set(element, callback);

    if (!this.observer) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const callback = this.callbacks.get(entry.target);
          if (callback) {
            callback(entry);
          }
        });
      }, this.options);
    }

    this.observer.observe(element);
  }

  unobserve(element: Element): void {
    this.callbacks.delete(element);
    if (this.observer) {
      this.observer.unobserve(element);
    }
  }

  disconnect(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    this.callbacks.clear();
  }
}

/**
 * Lazy loading utility for images and other resources
 */
export class LazyLoader {
  private images = new Map<HTMLImageElement, string>();
  private loaded = new Set<HTMLImageElement>();

  constructor(private rootMargin = "50px") {}

  observe(image: HTMLImageElement, src: string): void {
    this.images.set(image, src);
    image.src = ""; // Clear src initially

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            const actualSrc = this.images.get(img);

            if (actualSrc && !this.loaded.has(img)) {
              img.src = actualSrc;
              this.loaded.add(img);

              img.onload = () => {
                img.classList.add("loaded");
              };

              img.onerror = () => {
                img.classList.add("error");
                console.warn("Failed to load image:", actualSrc);
              };
            }

            observer.unobserve(img);
          }
        });
      },
      { rootMargin: this.rootMargin },
    );

    observer.observe(image);
  }

  disconnect(): void {
    this.images.clear();
    this.loaded.clear();
  }
}

/**
 * Performance monitoring utilities
 */
export class PerformanceMonitor {
  private metrics = new Map<string, number>();

  startTimer(label: string): void {
    this.metrics.set(label, performance.now());
  }

  endTimer(label: string): number {
    const start = this.metrics.get(label);
    if (start === undefined) {
      console.warn(`Timer "${label}" was not started`);
      return 0;
    }

    const duration = performance.now() - start;
    this.metrics.delete(label);
    return duration;
  }

  measureFunction<T>(label: string, fn: () => T): T {
    this.startTimer(label);
    try {
      const result = fn();
      const duration = this.endTimer(label);
      console.log(`⏱️ ${label}: ${duration.toFixed(2)}ms`);
      return result;
    } catch (error) {
      const duration = this.endTimer(label);
      console.error(
        `❌ ${label} failed after ${duration.toFixed(2)}ms:`,
        error,
      );
      throw error;
    }
  }

  async measureAsyncFunction<T>(
    label: string,
    fn: () => Promise<T>,
  ): Promise<T> {
    this.startTimer(label);
    try {
      const result = await fn();
      const duration = this.endTimer(label);
      console.log(`⏱️ ${label}: ${duration.toFixed(2)}ms`);
      return result;
    } catch (error) {
      const duration = this.endTimer(label);
      console.error(
        `❌ ${label} failed after ${duration.toFixed(2)}ms:`,
        error,
      );
      throw error;
    }
  }

  getMetrics(): Record<string, number> {
    const result: Record<string, number> = {};
    this.metrics.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  }
}

/**
 * Resource preloader for critical assets
 */
export class ResourcePreloader {
  private preloaded = new Set<string>();

  preloadImage(src: string): Promise<HTMLImageElement> {
    if (this.preloaded.has(src)) {
      return Promise.resolve(new Image());
    }

    return new Promise((resolve, reject) => {
      const img = new Image();

      img.onload = () => {
        this.preloaded.add(src);
        resolve(img);
      };

      img.onerror = () => {
        reject(new Error(`Failed to preload image: ${src}`));
      };

      img.src = src;
    });
  }

  preloadCSS(href: string): Promise<void> {
    if (this.preloaded.has(href)) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "style";
      link.href = href;

      link.onload = () => {
        this.preloaded.add(href);
        resolve();
      };

      link.onerror = () => {
        reject(new Error(`Failed to preload CSS: ${href}`));
      };

      document.head.appendChild(link);
    });
  }

  isPreloaded(resource: string): boolean {
    return this.preloaded.has(resource);
  }

  getPreloadedCount(): number {
    return this.preloaded.size;
  }
}

/**
 * Event delegation utility for better performance
 */
export class EventDelegator {
  private listeners = new Map<string, Map<Element, EventListener>>();

  delegate(
    container: Element,
    selector: string,
    eventType: string,
    handler: EventListener,
  ): void {
    const eventListeners =
      this.listeners.get(eventType) || new Map<Element, EventListener>();

    const wrappedHandler = (event: Event) => {
      const target = event.target as Element;
      if (target && target.matches(selector)) {
        handler.call(target, event);
      }
    };

    container.addEventListener(eventType, wrappedHandler);
    eventListeners.set(container, wrappedHandler);
    this.listeners.set(eventType, eventListeners);
  }

  destroy(): void {
    this.listeners.forEach((eventListeners, eventType) => {
      eventListeners.forEach((listener, container) => {
        container.removeEventListener(eventType, listener);
      });
    });
    this.listeners.clear();
  }
}

/**
 * Memory leak prevention utilities
 */
export class MemoryManager {
  private intervals = new Set<NodeJS.Timeout>();
  private timeouts = new Set<NodeJS.Timeout>();
  private observers = new Set<
    IntersectionObserver | ResizeObserver | MutationObserver
  >();
  private eventListeners = new Set<{
    element: EventTarget;
    event: string;
    listener: EventListener;
  }>();

  setInterval(callback: () => void, delay: number): NodeJS.Timeout {
    const id = setInterval(callback, delay);
    this.intervals.add(id);
    return id;
  }

  setTimeout(callback: () => void, delay: number): NodeJS.Timeout {
    const id = setTimeout(callback, delay);
    this.timeouts.add(id);
    return id;
  }

  observe(
    observer: IntersectionObserver | ResizeObserver | MutationObserver,
  ): void {
    this.observers.add(observer);
  }

  addEventListener(
    element: EventTarget,
    event: string,
    listener: EventListener,
    options?: boolean | AddEventListenerOptions,
  ): void {
    element.addEventListener(event, listener, options);
    this.eventListeners.add({ element, event, listener });
  }

  cleanup(): void {
    // Clear intervals
    this.intervals.forEach((id) => clearInterval(id));
    this.intervals.clear();

    // Clear timeouts
    this.timeouts.forEach((id) => clearTimeout(id));
    this.timeouts.clear();

    // Disconnect observers
    this.observers.forEach((observer) => {
      if ("disconnect" in observer) {
        observer.disconnect();
      }
    });
    this.observers.clear();

    // Remove event listeners
    this.eventListeners.forEach(({ element, event, listener }) => {
      element.removeEventListener(event, listener);
    });
    this.eventListeners.clear();
  }
}

// Global instances for common use cases
export const performanceMonitor = new PerformanceMonitor();
export const resourcePreloader = new ResourcePreloader();
export const memoryManager = new MemoryManager();
