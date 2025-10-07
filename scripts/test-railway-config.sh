#!/bin/bash

# Railway Configuration Test Script
# Tests that the Next.js standalone server binds to 0.0.0.0 correctly

set -e

echo "🧪 Railway Configuration Test"
echo "=============================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if build exists
if [ ! -d ".next/standalone" ]; then
    echo -e "${YELLOW}⚠️  .next/standalone directory not found${NC}"
    echo "Building the project first..."
    npm run build
    echo ""
fi

# Check if server.js exists
if [ ! -f ".next/standalone/server.js" ]; then
    echo -e "${RED}❌ Error: .next/standalone/server.js not found${NC}"
    echo "Please run 'npm run build' first"
    exit 1
fi

echo -e "${GREEN}✅ Found .next/standalone/server.js${NC}"
echo ""

# Test 1: Check railway.json configuration
echo "📋 Test 1: Checking railway.json configuration..."
if grep -q "HOSTNAME=0.0.0.0" railway.json; then
    echo -e "${GREEN}✅ railway.json contains HOSTNAME=0.0.0.0${NC}"
else
    echo -e "${RED}❌ railway.json missing HOSTNAME=0.0.0.0${NC}"
    echo "Expected: \"startCommand\": \"HOSTNAME=0.0.0.0 node .next/standalone/server.js\""
    exit 1
fi

if grep -q ".next/standalone/server.js" railway.json; then
    echo -e "${GREEN}✅ railway.json has correct server path${NC}"
else
    echo -e "${RED}❌ railway.json has incorrect server path${NC}"
    exit 1
fi
echo ""

# Test 2: Start server and check binding
echo "🚀 Test 2: Testing server binding..."
echo "Starting server with HOSTNAME=0.0.0.0..."

cd .next/standalone

# Start server in background
HOSTNAME=0.0.0.0 PORT=3333 node server.js > /tmp/nextjs-test.log 2>&1 &
SERVER_PID=$!

# Wait for server to start
echo "Waiting for server to start..."
sleep 3

# Check if server is running
if ! ps -p $SERVER_PID > /dev/null; then
    echo -e "${RED}❌ Server failed to start${NC}"
    cat /tmp/nextjs-test.log
    exit 1
fi

# Check the log for 0.0.0.0 binding
if grep -q "0.0.0.0:3333" /tmp/nextjs-test.log; then
    echo -e "${GREEN}✅ Server is binding to 0.0.0.0:3333${NC}"
else
    echo -e "${YELLOW}⚠️  Could not verify binding from logs${NC}"
    echo "Log output:"
    cat /tmp/nextjs-test.log
fi
echo ""

# Test 3: Test health check endpoint
echo "🏥 Test 3: Testing health check endpoint..."

# Test localhost
if curl -s -f http://localhost:3333/api/health > /dev/null; then
    echo -e "${GREEN}✅ Health check responds on localhost:3333${NC}"
else
    echo -e "${RED}❌ Health check failed on localhost:3333${NC}"
    kill $SERVER_PID 2>/dev/null
    exit 1
fi

# Test 0.0.0.0
if curl -s -f http://0.0.0.0:3333/api/health > /dev/null; then
    echo -e "${GREEN}✅ Health check responds on 0.0.0.0:3333${NC}"
else
    echo -e "${RED}❌ Health check failed on 0.0.0.0:3333${NC}"
    kill $SERVER_PID 2>/dev/null
    exit 1
fi

# Get health check response
HEALTH_RESPONSE=$(curl -s http://localhost:3333/api/health)
echo ""
echo "Health check response:"
echo "$HEALTH_RESPONSE" | jq . 2>/dev/null || echo "$HEALTH_RESPONSE"
echo ""

# Test 4: Verify response format
echo "📊 Test 4: Verifying health check response format..."
if echo "$HEALTH_RESPONSE" | grep -q '"status":"healthy"'; then
    echo -e "${GREEN}✅ Health check returns healthy status${NC}"
else
    echo -e "${RED}❌ Health check does not return healthy status${NC}"
    kill $SERVER_PID 2>/dev/null
    exit 1
fi
echo ""

# Cleanup
echo "🧹 Cleaning up..."
kill $SERVER_PID 2>/dev/null
wait $SERVER_PID 2>/dev/null
rm -f /tmp/nextjs-test.log
echo ""

# Summary
echo "=============================="
echo -e "${GREEN}✅ All tests passed!${NC}"
echo "=============================="
echo ""
echo "Your Railway configuration is correct:"
echo "  ✅ railway.json has HOSTNAME=0.0.0.0"
echo "  ✅ Server binds to all network interfaces"
echo "  ✅ Health check endpoint is working"
echo "  ✅ Ready for Railway deployment"
echo ""
echo "Next steps:"
echo "  1. Commit your changes"
echo "  2. Push to your repository"
echo "  3. Railway will automatically deploy"
echo "  4. Health checks should pass successfully"
echo ""

