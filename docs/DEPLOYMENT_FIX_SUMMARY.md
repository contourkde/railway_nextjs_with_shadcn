# Railway Deployment Fix - October 2025

## Issue

Railway deployment was failing with the error:

```
Error: Cannot find module '/app/server.js'
```

The build completed successfully, but the deployment step failed because Railway couldn't find the server file.

## Root Cause

**Configuration mismatch between Railway's Railpack builder and the project configuration:**

1. **Railway.json** specified: `"startCommand": "node server.js"`
   - This expects the server file at `/app/server.js` (Railway app root)

2. **Next.js standalone build** creates the server at: `.next/standalone/server.js`

3. **Nixpacks.toml** was configured to copy files from `.next/standalone/*` to the root directory

4. **Railway is using Railpack** (the new default builder since 2024)
   - Railpack **ignores** `nixpacks.toml` files
   - The file copy commands never executed
   - Server remained at `.next/standalone/server.js`
   - Railway tried to run `node server.js` → **File not found!**

## Solution

### Changes Made

1. **Updated `railway.json`** - Fixed the start command path and added HOSTNAME binding:

   ```diff
   {
     "deploy": {
   -   "startCommand": "node server.js",
   +   "startCommand": "HOSTNAME=0.0.0.0 node .next/standalone/server.js",
       "healthcheckPath": "/api/health",
       "healthcheckTimeout": 300,
       "restartPolicyType": "ON_FAILURE",
       "restartPolicyMaxRetries": 10
     }
   }
   ```

   **Two critical fixes:**
   - ✅ Updated path from `server.js` to `.next/standalone/server.js`
   - ✅ Added `HOSTNAME=0.0.0.0` to ensure server binds to all network interfaces (required for Railway health checks)

2. **Removed `nixpacks.toml`** - No longer needed with Railpack
   - Railpack is the modern, recommended builder
   - Nixpacks is deprecated and in maintenance mode
   - The nixpacks.toml file was being ignored anyway

3. **Updated documentation** - Corrected deployment guides to reflect Railpack usage

### Why This Works

**Server Path Fix:**

- **Railpack** (Railway's default builder) deploys the build output as-is
- The Next.js standalone build creates a self-contained server at `.next/standalone/server.js`
- The start command now points to the correct location
- No file copying or complex build steps needed

**HOSTNAME Binding Fix:**

- Next.js standalone server reads the `HOSTNAME` environment variable
- Without it, the server binds to the container hostname (e.g., `515c2b9cf4c9:8080`)
- Setting `HOSTNAME=0.0.0.0` makes the server listen on **all network interfaces**
- This allows Railway's health check system to reach the server
- Required for containerized deployments (Docker, Kubernetes, Railway, etc.)

## Verification

### Local Testing

```bash
# Build the project
npm run build

# Verify server.js exists
ls -la .next/standalone/server.js

# Test the server with HOSTNAME set
cd .next/standalone
HOSTNAME=0.0.0.0 PORT=3000 node server.js

# Test health endpoint (in another terminal)
curl http://localhost:3000/api/health
```

Expected response:

```json
{
  "status": "healthy",
  "version": "1.0.0",
  "environment": "production",
  "uptime": 123,
  "timestamp": "2025-10-07T...",
  "checks": {
    "application": true
  }
}
```

### Railway Deployment

After pushing to Railway:

1. **Build logs** should show successful compilation
2. **Deploy logs** should show:
   ```
   Running: node .next/standalone/server.js
   Server listening on port 3000
   ```
3. **Health check** should pass with 200 OK

## Key Learnings

### Railway Builders

| Builder      | Status               | Configuration                         |
| ------------ | -------------------- | ------------------------------------- |
| **Railpack** | ✅ Current (Default) | `railway.json`, environment variables |
| **Nixpacks** | ⚠️ Deprecated        | `nixpacks.toml` (legacy)              |

**For new projects:** Use Railpack (automatic, no configuration needed)

### Next.js Standalone Output

When `output: 'standalone'` is set in `next.config.js`:

```
.next/standalone/
  ├── server.js          ← Entry point
  ├── .next/             ← Server code
  ├── node_modules/      ← Production deps only
  └── package.json       ← Minimal package.json
```

**Start command:** `node .next/standalone/server.js`

### Best Practices

✅ **Do:**

- Use Railpack (Railway's default)
- Point start command to `.next/standalone/server.js`
- Keep `output: 'standalone'` in `next.config.js`
- Implement health check endpoints

❌ **Don't:**

- Add `nixpacks.toml` for new projects
- Use `npm start` (less efficient than direct node)
- Manually copy standalone files
- Hardcode `localhost` (use `0.0.0.0`)

## Files Changed

- ✅ `railway.json` - Updated start command
- ✅ `nixpacks.toml` - Removed (no longer needed)
- ✅ `docs/DEPLOYMENT.md` - Updated documentation
- ✅ `docs/RAILWAY_DEPLOYMENT_FIX_RAILPACK.md` - Added detailed fix guide

## Next Steps

1. **Push changes** to your repository
2. **Railway will auto-deploy** with the new configuration
3. **Verify deployment** succeeds
4. **Test your application** endpoints

## Additional Resources

- [Railway Build Configuration Docs](https://docs.railway.com/guides/build-configuration)
- [Railpack Documentation](https://railpack.com)
- [Next.js Standalone Output](https://nextjs.org/docs/app/api-reference/next-config-js/output)
- [Project Deployment Guide](docs/DEPLOYMENT.md)
- [Detailed Fix Documentation](docs/RAILWAY_DEPLOYMENT_FIX_RAILPACK.md)

---

**Status:** ✅ **FIXED** - Ready for Railway deployment

**Date:** October 7, 2025

**Template Version:** 2.0.0 (Next.js 15.5.4)
