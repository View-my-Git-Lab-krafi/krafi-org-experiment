/**
 * Vitest Configuration
 * Test setup and configuration for krafi-site
 */

import { defineConfig } from 'vitest/config';
import path from 'path';
import { resolve } from 'path';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.{test,spec}.{ts,js}'],
    exclude: ['node_modules', 'dist', '.git'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'dist/',
        '**/*.d.ts',
        '**/*.test.ts',
        '**/*.spec.ts',
        'src/tests/setup.ts',
      ],
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
        '@scripts': resolve(__dirname, './src/scripts'),
        '@components': resolve(__dirname, './src/components'),
        '@styles': resolve(__dirname, './src/styles'),
      },
    },
    setupFiles: ['src/tests/setup.ts'],
  },
});
