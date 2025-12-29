#!/bin/bash
cd /workspace/krafi-site

echo "=========================================="
echo "Running Type Check..."
echo "=========================================="
pnpm run check

echo ""
echo "=========================================="
echo "Running Build..."
echo "=========================================="
pnpm run build:cloudflare

echo ""
echo "=========================================="
echo "All commands completed!"
echo "=========================================="
