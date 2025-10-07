#!/bin/bash

# Railway Configuration Verification Script
# Verifies that the project is correctly configured for Railway deployment

set -e

echo "========================================="
echo "Railway Configuration Verification"
echo "========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

ERRORS=0
WARNINGS=0

# Function to print status
print_status() {
    local status=$1
    local message=$2
    
    if [ "$status" = "OK" ]; then
        echo -e "${GREEN}✓${NC} $message"
    elif [ "$status" = "WARN" ]; then
        echo -e "${YELLOW}⚠${NC} $message"
        ((WARNINGS++))
    elif [ "$status" = "ERROR" ]; then
        echo -e "${RED}✗${NC} $message"
        ((ERRORS++))
    else
        echo -e "${BLUE}ℹ${NC} $message"
    fi
}

# Check 1: railway.json exists
echo "1. Checking railway.json..."
if [ -f "railway.json" ]; then
    print_status "OK" "railway.json exists"
    
    # Check start command
    START_CMD=$(grep -o '"startCommand"[[:space:]]*:[[:space:]]*"[^"]*"' railway.json | cut -d'"' -f4)
    if [ "$START_CMD" = "node .next/standalone/server.js" ]; then
        print_status "OK" "Start command is correct: $START_CMD"
    elif [ "$START_CMD" = "node server.js" ]; then
        print_status "ERROR" "Start command is WRONG: $START_CMD"
        echo "   Expected: node .next/standalone/server.js"
        echo "   Fix: Update railway.json with correct start command"
    else
        print_status "WARN" "Unexpected start command: $START_CMD"
    fi
    
    # Check health check path
    HEALTH_PATH=$(grep -o '"healthcheckPath"[[:space:]]*:[[:space:]]*"[^"]*"' railway.json | cut -d'"' -f4)
    if [ "$HEALTH_PATH" = "/api/health" ]; then
        print_status "OK" "Health check path is correct: $HEALTH_PATH"
    else
        print_status "WARN" "Health check path: $HEALTH_PATH (expected /api/health)"
    fi
else
    print_status "ERROR" "railway.json not found"
fi
echo ""

# Check 2: next.config.js has standalone output
echo "2. Checking next.config.js..."
if [ -f "next.config.js" ]; then
    print_status "OK" "next.config.js exists"
    
    if grep -q "output:[[:space:]]*['\"]standalone['\"]" next.config.js; then
        print_status "OK" "Standalone output is enabled"
    else
        print_status "ERROR" "Standalone output is NOT enabled"
        echo "   Add to next.config.js: output: 'standalone'"
    fi
else
    print_status "ERROR" "next.config.js not found"
fi
echo ""

# Check 3: nixpacks.toml should NOT exist (deprecated)
echo "3. Checking for deprecated files..."
if [ -f "nixpacks.toml" ]; then
    print_status "WARN" "nixpacks.toml exists (deprecated with Railpack)"
    echo "   Railpack (Railway's default builder) ignores nixpacks.toml"
    echo "   Consider removing it: rm nixpacks.toml"
else
    print_status "OK" "No deprecated nixpacks.toml file"
fi
echo ""

# Check 4: Health check endpoint exists
echo "4. Checking health check endpoint..."
if [ -f "src/app/api/health/route.ts" ] || [ -f "src/app/api/health/route.js" ]; then
    print_status "OK" "Health check endpoint exists"
else
    print_status "ERROR" "Health check endpoint not found"
    echo "   Expected: src/app/api/health/route.ts"
fi
echo ""

# Check 5: Build test
echo "5. Testing build configuration..."
if [ -d ".next" ]; then
    print_status "INFO" "Previous build found, checking standalone output..."
    
    if [ -f ".next/standalone/server.js" ]; then
        print_status "OK" "Standalone server.js exists"
    else
        print_status "WARN" "Standalone server.js not found (run 'npm run build')"
    fi
else
    print_status "INFO" "No build found (run 'npm run build' to test)"
fi
echo ""

# Check 6: Package.json scripts
echo "6. Checking package.json scripts..."
if [ -f "package.json" ]; then
    if grep -q '"build"[[:space:]]*:[[:space:]]*"next build"' package.json; then
        print_status "OK" "Build script is correct"
    else
        print_status "WARN" "Build script may be incorrect"
    fi
    
    if grep -q '"start"[[:space:]]*:[[:space:]]*"next start"' package.json; then
        print_status "OK" "Start script exists (for local development)"
    fi
else
    print_status "ERROR" "package.json not found"
fi
echo ""

# Summary
echo "========================================="
echo "Summary"
echo "========================================="
echo ""

if [ $ERRORS -eq 0 ] && [ $WARNINGS -eq 0 ]; then
    echo -e "${GREEN}✓ All checks passed!${NC}"
    echo ""
    echo "Your project is correctly configured for Railway deployment."
    echo ""
    echo "Next steps:"
    echo "  1. Run 'npm run build' to test the build"
    echo "  2. Push to your repository"
    echo "  3. Railway will automatically deploy"
    echo ""
elif [ $ERRORS -eq 0 ]; then
    echo -e "${YELLOW}⚠ $WARNINGS warning(s) found${NC}"
    echo ""
    echo "Your project should deploy, but review the warnings above."
    echo ""
else
    echo -e "${RED}✗ $ERRORS error(s) and $WARNINGS warning(s) found${NC}"
    echo ""
    echo "Please fix the errors above before deploying to Railway."
    echo ""
    exit 1
fi

# Optional: Offer to run build test
echo "Would you like to run a build test? (y/n)"
read -r response
if [ "$response" = "y" ] || [ "$response" = "Y" ]; then
    echo ""
    echo "Running build test..."
    npm run build
    
    if [ -f ".next/standalone/server.js" ]; then
        echo ""
        echo -e "${GREEN}✓ Build successful!${NC}"
        echo ""
        echo "Standalone server created at: .next/standalone/server.js"
        echo ""
        echo "To test locally:"
        echo "  cd .next/standalone"
        echo "  PORT=3000 node server.js"
        echo ""
    else
        echo ""
        echo -e "${RED}✗ Build failed or standalone output not created${NC}"
        echo ""
        exit 1
    fi
fi

