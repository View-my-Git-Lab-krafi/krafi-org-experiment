import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import compress from '@playform/compress';
import purgecss from 'astro-purgecss';

export default defineConfig({
    srcDir: './src',
    outDir: './dist',
    site: 'https://cube-css-demo.example.com',
    
    // Build optimizations
    build: {
        format: 'file',
        inlineStylesheets: 'auto',
        assets: 'assets'
    },
    
    // Vite optimizations
    vite: {
        css: {
            preprocessorOptions: {
                scss: {
                    api: 'modern-compiler',
                    additionalData: `@use "src/styles/abstracts/variables" as *;`,
                    includePaths: ['node_modules', 'src/styles', 'src']
                }
            },
            cssMinify: 'lightningcss'
        },
        build: {
            target: 'es2020',
            minify: 'esbuild',
            cssMinify: true
        }
    },
    
    // Server optimizations
    server: {
        port: 3000,
        open: true
    },
    
    // Compression and optimization
    compressHTML: true,
    
    // Integrations
    integrations: [
        mdx(),
        purgecss({
            safelist: {
                standard: [
                    /^data-/,
                    /^aria-/,
                    /^html/,
                    /^body/,
                    /theme/,
                    /button--/,
                    /alert--/,
                    /tag--/,
                    /active/,
                    /open/,
                    /loading/,
                    /disabled/,
                    /pressed/
                ],
                deep: [
                    /accessibility/,
                    /header/,
                    /footer/,
                    /mobile/,
                    /tooltip/,
                    /modal/
                ]
            }
        }),
        compress({
            CSS: true,
            HTML: true,
            JavaScript: true,
            Image: false,
            SVG: false
        })
    ],
    
    // Markdown configuration
    markdown: {
        syntaxHighlight: 'shiki',
        shikiConfig: {
            themes: {
                light: 'github-light',
                dark: 'github-dark'
            }
        }
    }
});
