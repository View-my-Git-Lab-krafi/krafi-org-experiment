#!/usr/bin/env node

/**
 * Build Analyzer for Astro Project
 * Analyzes bundle sizes and provides optimization recommendations
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, '../dist');

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function analyzeBundle() {
  if (!fs.existsSync(distDir)) {
    console.log('❌ Dist directory not found. Run "npm run build" first.');
    return;
  }

  console.log('🔍 Analyzing Astro Build Bundle...\n');

  // Analyze JS files
  const jsFiles = [];
  const cssFiles = [];
  const assetFiles = [];

  function scanDirectory(dir) {
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
      const itemPath = path.join(dir, item);
      const stat = fs.statSync(itemPath);
      
      if (stat.isDirectory()) {
        scanDirectory(itemPath);
      } else {
        const ext = path.extname(item).toLowerCase();
        const size = stat.size;
        
        if (ext === '.js') {
          jsFiles.push({ name: item, size, path: itemPath });
        } else if (ext === '.css') {
          cssFiles.push({ name: item, size, path: itemPath });
        } else if (['.png', '.jpg', '.jpeg', '.svg', '.ico', '.webp'].includes(ext)) {
          assetFiles.push({ name: item, size, path: itemPath });
        }
      }
    });
  }

  scanDirectory(distDir);

  // Sort by size (largest first)
  jsFiles.sort((a, b) => b.size - a.size);
  cssFiles.sort((a, b) => b.size - a.size);
  assetFiles.sort((a, b) => b.size - a.size);

  console.log('📊 Bundle Analysis Results:');
  console.log('='.repeat(50));

  if (jsFiles.length > 0) {
    console.log('\n🟦 JavaScript Files:');
    let totalJsSize = 0;
    jsFiles.forEach(file => {
      totalJsSize += file.size;
      const relativePath = file.path.replace(distDir + '/', '');
      const sizeStr = formatBytes(file.size);
      const isLarge = file.size > 100 * 1024; // > 100KB
      console.log(`  ${isLarge ? '⚠️ ' : '✅'} ${relativePath} - ${sizeStr}`);
    });
    console.log(`  📈 Total JS Size: ${formatBytes(totalJsSize)}`);
  }

  if (cssFiles.length > 0) {
    console.log('\n🟩 CSS Files:');
    let totalCssSize = 0;
    cssFiles.forEach(file => {
      totalCssSize += file.size;
      const relativePath = file.path.replace(distDir + '/', '');
      const sizeStr = formatBytes(file.size);
      const isLarge = file.size > 50 * 1024; // > 50KB
      console.log(`  ${isLarge ? '⚠️ ' : '✅'} ${relativePath} - ${sizeStr}`);
    });
    console.log(`  📈 Total CSS Size: ${formatBytes(totalCssSize)}`);
  }

  if (assetFiles.length > 0) {
    console.log('\n🟨 Asset Files:');
    let totalAssetSize = 0;
    assetFiles.forEach(file => {
      totalAssetSize += file.size;
      const relativePath = file.path.replace(distDir + '/', '');
      const sizeStr = formatBytes(file.size);
      const isLarge = file.size > 200 * 1024; // > 200KB
      console.log(`  ${isLarge ? '⚠️ ' : '✅'} ${relativePath} - ${sizeStr}`);
    });
    console.log(`  📈 Total Asset Size: ${formatBytes(totalAssetSize)}`);
  }

  // Calculate total bundle size
  const totalSize = jsFiles.reduce((sum, file) => sum + file.size, 0) + 
                   cssFiles.reduce((sum, file) => sum + file.size, 0) +
                   assetFiles.reduce((sum, file) => sum + file.size, 0);

  console.log('\n📈 Performance Summary:');
  console.log('='.repeat(50));
  console.log(`💾 Total Bundle Size: ${formatBytes(totalSize)}`);
  
  // Performance recommendations
  console.log('\n🚀 Optimization Recommendations:');
  console.log('='.repeat(50));
  
  const recommendations = [];
  
  if (jsFiles.length > 0 && jsFiles[0].size > 200 * 1024) {
    recommendations.push('⚠️  Consider code splitting for large JavaScript bundles');
  }
  
  if (cssFiles.length > 0 && cssFiles[0].size > 100 * 1024) {
    recommendations.push('⚠️  Consider extracting critical CSS and lazy loading rest');
  }
  
  if (assetFiles.some(file => file.size > 500 * 1024)) {
    recommendations.push('⚠️  Optimize or compress large image files');
  }
  
  if (totalSize > 1024 * 1024) {
    recommendations.push('⚠️  Total bundle size exceeds 1MB - consider further optimization');
  }
  
  if (recommendations.length === 0) {
    console.log('✅ Bundle size is well optimized!');
  } else {
    recommendations.forEach(rec => console.log(rec));
  }
  
  console.log('\n✨ Build analysis complete!');
}

// Run the analyzer
analyzeBundle();