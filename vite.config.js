import { defineConfig } from 'vite';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [],
  
  // Build optimizations
  build: {
    target: 'es2020',
    minify: 'esbuild',
    cssMinify: 'lightningcss',
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          'astro-vendor': ['astro'],
          'styles-vendor': ['sass', 'autoprefixer', 'postcss'],
          
          // Feature chunks
          'theme-system': ['src/scripts/modules/ThemeManager.ts'],
          'accessibility': ['src/scripts/modules/AccessibilityManager.ts'],
          'navigation': ['src/scripts/modules/MobileNavigation.ts'],
          'scroll-utils': ['src/scripts/modules/ScrollUtilities.ts'],
          'code-blocks': ['src/scripts/modules/CodeBlockCopy.ts'],
          'forms': ['src/scripts/modules/FormHandler.ts'],
          'performance': ['src/scripts/modules/PerformanceMonitor.ts'],
          
          // CSS chunks
          'core-styles': ['src/styles/main.scss'],
          'themes': ['src/styles/themes'],
          'components': ['src/styles/blocks']
        },
        
        // Asset naming with content hash
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/\.(css|scss)$/i.test(assetInfo.name)) {
            return `assets/[name]-[hash].${ext}`;
          }
          return `assets/[name]-[hash].${ext}`;
        },
        
        // Chunk file naming
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js'
      }
    },
    
    // Optimize dependencies
    sourcemap: false,
    
    // Enable CSS code splitting
    cssCodeSplit: true,
    
    // Report compressed size
    reportCompressedSize: true,
    
    // Chunk size warnings
    chunkSizeWarningLimit: 500
  },
  
  // Development optimizations
  server: {
    fs: {
      allow: ['..']
    }
  },
  
  // Resolve optimizations
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      '@styles': resolve(__dirname, './src/styles'),
      '@scripts': resolve(__dirname, './src/scripts'),
      '@components': resolve(__dirname, './src/components')
    }
  },
  
  // CSS optimizations
  css: {
    // Enable CSS devSourcemap in development
    devSourcemap: true,
    
    // PostCSS configuration
    postcss: {
      plugins: [
        require('autoprefixer'),
        require('postcss-nesting')
      ]
    },
    
    // Preprocessor options
    preprocessorOptions: {
      scss: {
        additionalData: `@import "src/styles/abstracts/variables.scss";`
      }
    }
  },
  
  // Optimize dependencies
  optimizeDeps: {
    include: [
      'astro',
      '@astrojs/mdx',
      'lightningcss'
    ],
    exclude: [
      // Exclude large dependencies that don't need optimization
    ]
  },
  
  // Define global constants
  define: {
    __DEV__: JSON.stringify(process.env.NODE_ENV === 'development'),
    __PROD__: JSON.stringify(process.env.NODE_ENV === 'production')
  },
  
  // Worker configuration
  worker: {
    format: 'es'
  },
  
  // Legacy browser support
  esbuild: {
    target: 'es2020',
    supported: {
      'bigint': true,
      'object-rest-spread': true
    }
  },
  
  // Preview server configuration
  preview: {
    port: 4173,
    strictPort: true
  }
});