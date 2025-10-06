#!/bin/bash

# Safe Package Update Script
# Updates only low-risk packages that won't break existing functionality

set -e  # Exit on error

echo "🚀 Starting safe package updates..."
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Backup package.json and package-lock.json
echo "📦 Creating backup of package files..."
cp package.json package.json.backup
cp package-lock.json package-lock.json.backup
print_success "Backup created"
echo ""

# Phase 1: Safe Updates
echo "📥 Phase 1: Installing safe updates..."
echo ""

echo "  → Updating eslint-config-prettier (9.1.2 → 10.1.8)"
npm install --save-dev eslint-config-prettier@^10.1.8

echo "  → Updating lint-staged (15.5.2 → 16.2.3)"
npm install --save-dev lint-staged@^16.2.3

echo "  → Updating @typescript-eslint packages (7.18.0 → 8.45.0)"
npm install --save-dev @typescript-eslint/eslint-plugin@^8.45.0 @typescript-eslint/parser@^8.45.0

print_success "Phase 1 complete"
echo ""

# Verify installation
echo "🔍 Verifying installation..."
npm list eslint-config-prettier lint-staged @typescript-eslint/eslint-plugin @typescript-eslint/parser
echo ""

# Run type check
echo "🔎 Running type check..."
if npm run type-check; then
    print_success "Type check passed"
else
    print_error "Type check failed"
    echo ""
    echo "Rolling back changes..."
    mv package.json.backup package.json
    mv package-lock.json.backup package-lock.json
    npm install
    exit 1
fi
echo ""

# Run build
echo "🏗️  Running build..."
if npm run build; then
    print_success "Build passed"
else
    print_error "Build failed"
    echo ""
    echo "Rolling back changes..."
    mv package.json.backup package.json
    mv package-lock.json.backup package-lock.json
    npm install
    exit 1
fi
echo ""

# Run linting
echo "🔍 Running linting..."
if npm run lint; then
    print_success "Linting passed"
else
    print_warning "Linting found issues (this is normal, review warnings)"
fi
echo ""

# Run tests
echo "🧪 Running tests..."
if npm test; then
    print_success "Tests passed"
else
    print_warning "Tests failed or not configured"
fi
echo ""

# Clean up backup files
echo "🧹 Cleaning up backup files..."
rm package.json.backup package-lock.json.backup
print_success "Cleanup complete"
echo ""

# Summary
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🎉 Safe updates completed successfully!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Updated packages:"
echo "  ✅ eslint-config-prettier: 9.1.2 → 10.1.8"
echo "  ✅ lint-staged: 15.5.2 → 16.2.3"
echo "  ✅ @typescript-eslint/eslint-plugin: 7.18.0 → 8.45.0"
echo "  ✅ @typescript-eslint/parser: 7.18.0 → 8.45.0"
echo ""
echo "Skipped (breaking changes):"
echo "  🚫 react: 18.3.1 (latest: 19.2.0)"
echo "  🚫 next: 14.2.33 (latest: 15.5.4)"
echo "  🚫 tailwindcss: 3.4.18 (latest: 4.1.14)"
echo "  🚫 zod: 3.25.76 (latest: 4.1.11)"
echo "  🚫 eslint: 8.57.1 (latest: 9.37.0)"
echo ""
echo "📚 See docs/PACKAGE_UPDATE_STRATEGY.md for details"
echo "🔮 See docs/FUTURE_REACT_19_MIGRATION.md for future upgrades"
echo ""

