// Native platform replacements for deprecated dependencies
// This replaces functionality from deprecated packages with native browser/Node.js methods

// Replace abab package (base64 encode/decode) with native atob/btoa
export function atob(base64String: string): string {
  if (typeof window !== "undefined") {
    // Browser environment - use native atob
    return window.atob(base64String);
  } else {
    // Node.js environment - use Buffer
    return Buffer.from(base64String, "base64").toString("binary");
  }
}

export function btoa(binaryString: string): string {
  if (typeof window !== "undefined") {
    // Browser environment - use native btoa
    return window.btoa(binaryString);
  } else {
    // Node.js environment - use Buffer
    return Buffer.from(binaryString, "binary").toString("base64");
  }
}

// Replace domexception with native DOMException
export function createDOMException(
  message: string,
  name = "DOMException",
): Error | DOMException {
  if (typeof window !== "undefined" && window.DOMException) {
    return new window.DOMException(message, name);
  } else {
    // Fallback for environments without DOMException
    return new Error(`${name}: ${message}`);
  }
}

// Lightweight LRU cache replacement for inflight
// This is a simplified version to avoid the deprecated inflight package
export class LRUCache<T = unknown> {
  private cache: Map<string, T>;
  private maxSize: number;

  constructor(maxSize = 100) {
    this.maxSize = maxSize;
    this.cache = new Map<string, T>();
  }

  get(key: string): T | null {
    if (this.cache.has(key)) {
      // Move to end (most recently used)
      const value = this.cache.get(key);
      this.cache.delete(key);
      if (value) {
        this.cache.set(key, value);
      }
      return value || null;
    }
    return null;
  }

  set(key: string, value: T): void {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      // Remove least recently used (first item)
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        this.cache.delete(firstKey);
      }
    }
    this.cache.set(key, value);
  }

  has(key: string): boolean {
    return this.cache.has(key);
  }

  delete(key: string): boolean {
    return this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  get size(): number {
    return this.cache.size;
  }
}

// Native file operations replacement for deprecated packages
export function rimraf(path: string): Promise<void> {
  if (typeof window === "undefined") {
    // Node.js environment - use built-in fs/promises
    const fs = require("fs/promises");
    return fs.rm(path, { recursive: true, force: true });
  } else {
    // Browser environment - use fetch API for file operations
    throw new Error("rimraf is not available in browser environment");
  }
}

export function glob(
  pattern: string,
  options: Record<string, unknown> = {},
): Promise<string[]> {
  if (typeof window === "undefined") {
    // Node.js environment - use built-in glob
    const { glob } = require("glob");
    return glob(pattern, options);
  } else {
    // Browser environment - return empty array for now
    return Promise.resolve([]);
  }
}
