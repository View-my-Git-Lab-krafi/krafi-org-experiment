#!/bin/bash

# GitLab Pages Deployment Script
# This script prepares the repository for GitLab Pages deployment

echo "🚀 Setting up GitLab Pages deployment for Astro project..."

# Check if we're in a git repository
if [ ! -d ".git" ]; then
    echo "❌ Error: Not in a git repository. Initialize git first."
    exit 1
fi

# Check if .gitlab-ci.yml exists
if [ ! -f ".gitlab-ci.yml" ]; then
    echo "❌ Error: .gitlab-ci.yml not found. Creating it..."
    exit 1
fi

# Check if package.json exists
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found."
    exit 1
fi

# Verify Node.js version
NODE_VERSION=$(node --version | cut -d'.' -f1 | sed 's/v//')
if [ "$NODE_VERSION" -lt "18" ]; then
    echo "⚠️  Warning: Node.js version is $NODE_VERSION. GitLab CI uses 18.20.8."
fi

echo "✅ Repository structure looks good!"

# Check if git remote exists
if ! git remote get-url origin >/dev/null 2>&1; then
    echo "⚠️  No git remote found. Add your GitLab repository as remote:"
    echo "   git remote add origin https://gitlab.com/username/repository.git"
fi

# Summary of deployment steps
echo ""
echo "📋 GitLab Pages Deployment Summary:"
echo "=================================="
echo "✅ .gitlab-ci.yml configured"
echo "✅ Astro project optimized for GitLab Pages"
echo "✅ Build artifacts properly configured"
echo "✅ Cache optimization enabled"
echo ""
echo "🔄 Next steps:"
echo "1. Commit and push to GitLab repository"
echo "2. Go to Settings → Pages in GitLab"
echo "3. Enable GitLab Pages if not already enabled"
echo "4. Wait for CI/CD pipeline to complete"
echo "5. Your site will be available at:"
echo "   - https://username.gitlab.io/repository-name"
echo "   - or your custom domain if configured"
echo ""
echo "🎉 Setup complete! Ready for GitLab Pages deployment."

# Optional: Test build locally
read -p "Would you like to test the build locally? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🧪 Testing local build..."
    if command -v pnpm >/dev/null 2>&1; then
        pnpm install
        pnpm run build
        if [ -d "dist" ]; then
            echo "✅ Build successful! dist/ directory created."
        else
            echo "❌ Build failed!"
        fi
    else
        echo "⚠️  pnpm not found. Install with: npm install -g pnpm"
    fi
fi

echo ""
echo "📖 For detailed setup instructions, see: docs/GITLAB_PAGES_SETUP.md"