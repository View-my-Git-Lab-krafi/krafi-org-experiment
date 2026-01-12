/**
 * DOM Utilities Module
 *
 * Helper functions for common DOM manipulation tasks including state management,
 * parent element lookup, performance optimization, and utility functions.
 *
 * @author Krafi Development Team
 * @version 1.0.0
 * @created 2025-12-28
 * @lastModified 2025-12-28
 * @copyright © 2025 Krafi. All rights reserved.
 *
 * @example
 * ```typescript
 * import { setState, getState, findParent, debounce, throttle } from '../utils/dom.ts';
 *
 * // Set state on element
 * setState(element, 'open');
 *
 * // Find parent element
 * const parent = findParent(childElement, '.parent-class');
 *
 * // Debounce a function
 * const debouncedSearch = debounce(searchFunction, 300);
 * ```
 */

/**
 * Sets the data-state attribute on an element following CUBE CSS conventions.
 * Setting state to null or empty string removes the attribute entirely.
 *
 * @param {HTMLElement | null} element - The element to set state on
 * @param {string | null} state - The state value to set, or null to remove
 * @returns {void}
 *
 * @example
 * ```typescript
 * // Set state to 'open'
 * setState(document.getElementById('menu'), 'open');
 *
 * // Remove state attribute
 * setState(document.getElementById('menu'), null);
 * ```
 */
export function setState(
  element: HTMLElement | null,
  state: string | null,
): void {
  if (element) {
    if (state === null || state === "") {
      delete element.dataset.state;
    } else {
      element.dataset.state = state;
    }
  }
}

/**
 * Gets the data-state attribute value from an element.
 * Returns undefined if the element is null or has no state.
 *
 * @param {HTMLElement | null} element - The element to get state from
 * @returns {string | undefined} The current state value, or undefined if not set
 *
 * @example
 * ```typescript
 * const state = getState(document.getElementById('menu'));
 * if (state === 'open') {
 *   // Menu is open
 * }
 * ```
 */
export function getState(element: HTMLElement | null): string | undefined {
  return element ? element.dataset.state : undefined;
}

/**
 * Finds the closest parent element matching the given selector.
 * Traverses up the DOM tree until a matching element is found or
 * the root is reached.
 *
 * @param {Element} element - The starting element to search from
 * @param {string} selector - The CSS selector to match
 * @returns {Element | null} The matching parent element, or null if not found
 *
 * @example
 * ```typescript
 * // Find the closest article ancestor
 * const paragraph = document.querySelector('p');
 * const article = findParent(paragraph, 'article');
 * ```
 */
export function findParent(element: Element, selector: string): Element | null {
  let parent: Element | null = element;
  while (parent) {
    if (parent.matches(selector)) {
      return parent;
    }
    parent = parent.parentElement as Element | null;
  }
  return null;
}

/**
 * Creates a debounced version of a function that delays invoking
 * the function until after the specified wait period has elapsed
 * since the last time the debounced function was invoked.
 *
 * @param {T} func - The function to debounce
 * @param {number} wait - The number of milliseconds to delay
 * @returns {(...args: Parameters<T>) => void} The debounced function
 *
 * @example
 * ```typescript
 * // Debounce search input
 * const handleSearch = debounce((query: string) => {
 *   console.log('Searching for:', query);
 * }, 300);
 *
 * // Use with event listener
 * searchInput.addEventListener('input', (e) => {
 *   handleSearch(e.target.value);
 * });
 * ```
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number,
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function executedFunction(...args: Parameters<T>) {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      func(...args);
    }, wait);
  };
}

/**
 * Creates a throttled version of a function that only invokes the function
 * at most once per animation frame. This is useful for scroll and resize
 * handlers where you want to limit execution rate.
 *
 * @param {T} func - The function to throttle
 * @returns {(...args: Parameters<T>) => void} The throttled function
 *
 * @example
 * ```typescript
 * // Throttle scroll handler
 * const handleScroll = throttle(() => {
 *   console.log('Scroll position:', window.scrollY);
 * });
 *
 * window.addEventListener('scroll', handleScroll);
 * ```
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
): (...args: Parameters<T>) => void {
  let ticking = false;

  return function executedFunction(...args: Parameters<T>) {
    if (!ticking) {
      requestAnimationFrame(() => {
        func(...args);
        ticking = false;
      });
      ticking = true;
    }
  };
}

/**
 * Checks if an element is currently visible within the viewport.
 * This is useful for lazy loading and intersection observation patterns.
 *
 * Uses caching to avoid repeated getBoundingClientRect() calls
 * within a short time window, reducing forced reflows.
 *
 * @param {HTMLElement} element - The element to check
 * @param {boolean} [useCache=true] - Whether to use caching
 * @returns {boolean} True if the element is completely within the viewport
 *
 * @example
 * ```typescript
 * const card = document.getElementById('feature-card');
 * if (isInViewport(card)) {
 *   card.classList.add('is-visible');
 * }
 * ```
 */

// Cache for viewport checks to avoid repeated reflows
const viewportCache = new WeakMap<
  HTMLElement,
  { rect: DOMRect; timestamp: number }
>();
const VIEWPORT_CACHE_TTL = 100; // ms - short TTL since scroll position changes rapidly

/**
 * Check if a rect is within viewport (helper for cached version)
 */
function isRectInViewport(rect: DOMRect): boolean {
  const viewportHeight =
    window.innerHeight || document.documentElement.clientHeight;
  const viewportWidth =
    window.innerWidth || document.documentElement.clientWidth;
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= viewportHeight &&
    rect.right <= viewportWidth
  );
}

export function isInViewport(element: HTMLElement, useCache = true): boolean {
  if (useCache) {
    const cached = viewportCache.get(element);
    if (cached && performance.now() - cached.timestamp < VIEWPORT_CACHE_TTL) {
      return isRectInViewport(cached.rect);
    }
  }

  const rect = element.getBoundingClientRect();

  if (useCache) {
    viewportCache.set(element, { rect, timestamp: performance.now() });
  }

  return isRectInViewport(rect);
}

/**
 * Generates a unique ID with an optional prefix.
 * Useful for dynamically creating IDs for form elements.
 *
 * @param {string} [prefix='id'] - The prefix for the generated ID
 * @returns {string} A unique ID string
 *
 * @example
 * ```typescript
 * // Generate unique ID
 * const inputId = generateId('input');
 * // Result: 'input-abc123def'
 * ```
 */
export function generateId(prefix: string = "id"): string {
  return `${prefix}-${Math.random().toString(36).substring(2, 9)}`;
}
