/**
 * Test Setup
 * Global test configuration and utilities
 */

import { JSDOM } from 'jsdom';
import { afterAll, afterEach, beforeAll, vi } from 'vitest';

// Setup JSDOM environment
const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
  url: 'http://localhost',
  pretendToBeVisual: true,
});

// Set up global objects with proper typing
const windowMock = dom.window as unknown as Window & typeof globalThis;
const documentMock = dom.window.document;

global.window = windowMock;
global.document = documentMock;
global.navigator = dom.window.navigator;
global.HTMLElement = windowMock.HTMLElement;
global.HTMLButtonElement = windowMock.HTMLButtonElement;
global.HTMLDivElement = windowMock.HTMLDivElement;
global.HTMLInputElement = windowMock.HTMLInputElement;
global.Element = windowMock.Element;
global.Node = windowMock.Node;
global.Event = windowMock.Event;
global.KeyboardEvent = windowMock.KeyboardEvent;
global.MouseEvent = windowMock.MouseEvent;
global.CustomEvent = windowMock.CustomEvent;
global.MutationObserver = windowMock.MutationObserver;

// Mock localStorage with complete Storage interface
const createMockStorage = (): Storage => {
  const store: Record<string, string> = {};
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => { store[key] = value; }),
    removeItem: vi.fn((key: string) => { delete store[key]; }),
    clear: vi.fn(() => { Object.keys(store).forEach(k => delete store[k]); }),
    get length() { return Object.keys(store).length; },
    key: vi.fn((index: number) => Object.keys(store)[index] ?? null),
  };
};

global.localStorage = createMockStorage();
global.sessionStorage = createMockStorage();

// Mock IntersectionObserver with complete interface
class MockIntersectionObserver {
  callback: IntersectionObserverCallback;
  options?: IntersectionObserverInit;
  root: Element | null = null;
  rootMargin: string = '';
  thresholds: number[] = [];

  constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
    this.callback = callback;
    this.options = options;
  }

  observe = vi.fn((_target: Element): void => {});
  disconnect = vi.fn((): void => {});
  unobserve = vi.fn((_target: Element): void => {});
  takeRecords = vi.fn((): IntersectionObserverEntry[] => []);
}

global.IntersectionObserver = MockIntersectionObserver as typeof IntersectionObserver;

// Mock ResizeObserver with complete interface
class MockResizeObserver {
  callback: ResizeObserverCallback;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
  }

  observe = vi.fn((_target: Element): void => {});
  disconnect = vi.fn((): void => {});
  unobserve = vi.fn((_target: Element): void => {});
}

global.ResizeObserver = MockResizeObserver as typeof ResizeObserver;

// Clean up after each test
afterEach(() => {
  vi.clearAllMocks();
  document.body.innerHTML = '';
});

// Suppress console errors during tests
const originalError = console.error;

beforeAll(() => {
  console.error = (...args: unknown[]) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Warning:') ||
        args[0].includes('React does not recognize'))
    ) {
      return;
    }
    originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});
