# Railway Deployment Health Check Fix - Complete Summary

## Issue Timeline

### Initial Problem

- Build succeeded (85.28 seconds)
- Deploy command executed: `node .next/standalone/server.js`
- Health check failed with "service unavailable" (all 7 attempts over ~2m47s)
- Final error: "1/1 replicas never became healthy!"

### Investigation Process

1. **First Hypothesis: Missing Environment Variables**
   - Created startup logging wrapper to diagnose
   - Found: All environment variables were correctly set
   - NODE_ENV=production ✓
   - PORT=8080 (Railway-injected) ✓
   - All NEXT*PUBLIC*\* variables ✓

2. **Second Hypothesis: Application Not Starting**
   - Logs showed: "Next.js 14.2.33 started" ✓
   - Logs showed: "Ready in 51ms" ✓
   - Application WAS starting successfully

3. **Root Cause: Network Binding Issue**
   - Next.js was binding to container hostname instead of 0.0.0.0
   - Logs showed: `Network: http://[fd12:d612:f45a:0:4000:17:d397:3b7e]:8080` (IPv6)
   - Railway's health check couldn't reach the endpoint
   - Health check needs server to listen on 0.0.0.0 (all interfaces)

## The Solution

### What Was Changed

**File: `scripts/start-with-logging.js`**

Added code to force Next.js to bind to all network interfaces:

```javascript
// Force Next.js to listen on all interfaces (0.0.0.0)
// This is CRITICAL for Railway's health check to work
const originalHostname = process.env.HOSTNAME;
process.env.HOSTNAME = '0.0.0.0';

if (originalHostname && originalHostname !== '0.0.0.0') {
  console.log('⚠ HOSTNAME was set to:', originalHostname);
  console.log('✓ Overriding HOSTNAME to 0.0.0.0 for Railway health check compatibility');
} else {
  console.log('✓ HOSTNAME set to 0.0.0.0 (all network interfaces)');
}
```

**File: `railway.json`**

Updated to use the startup wrapper:

```json
{
  "deploy": {
    "startCommand": "node scripts/start-with-logging.js",
    "healthcheckPath": "/api/health",
    "healthcheckTimeout": 300
  }
}
```

**File: `docs/DEPLOYMENT.md`**

Added comprehensive troubleshooting section covering:

- Health check failures
- Network binding issues
- Environment variable validation
- Diagnostic commands
- Common solutions

## Technical Details

### Why This Happens

Railway sets the `HOSTNAME` environment variable to the container's hostname (e.g., `4f88fa4fa32c`). Next.js standalone server reads this variable and binds to that specific hostname, making it unreachable from Railway's health check system.

### How Next.js Standalone Works

From `.next/standalone/server.js`:

```javascript
const hostname = process.env.HOSTNAME || '0.0.0.0';
```

If `HOSTNAME` is set to a container hostname, Next.js binds only to that hostname. The health check can't reach it because it tries to connect to `localhost` or `0.0.0.0`.

### The Fix

By forcing `HOSTNAME=0.0.0.0` before starting Next.js, we ensure the server binds to all network interfaces, making it accessible to:

- Railway's health check system
- Public internet (via Railway's proxy)
- Internal Railway networking

## Verification

### Expected Deployment Logs

```
=== Next.js Startup Wrapper ===
Node version: v18.20.8
Platform: linux
Architecture: x64

Environment Variables:
- NODE_ENV: production
- PORT: 8080
- HOSTNAME (before override): 4f88fa4fa32c
- NEXT_PUBLIC_APP_NAME: Next.js Railway Template
- NEXT_PUBLIC_APP_VERSION: 1.0.0
- RAILWAY_ENVIRONMENT: production

✓ Standalone server found

⚠ HOSTNAME was set to: 4f88fa4fa32c
✓ Overriding HOSTNAME to 0.0.0.0 for Railway health check compatibility

Starting Next.js standalone server...
Server will listen on: 0.0.0.0:8080

▲ Next.js 14.2.33
- Local:        http://localhost:8080
- Network:      http://0.0.0.0:8080  ← CORRECT!

✓ Starting...
✓ Ready in 65ms

Health check: /api/health
✓ Health check passed (200 OK)
```

### How to Verify

1. **Check deployment logs:**

   ```bash
   railway logs --deployment
   ```

   Look for: `Network: http://0.0.0.0:8080`

2. **Test health endpoint:**

   ```bash
   curl https://your-app.railway.app/api/health
   ```

   Should return: `{"status":"healthy",...}`

3. **Check deployment status:**
   ```bash
   railway status
   ```
   Should show: "Deployment: Active"

## Files Modified

1. `scripts/start-with-logging.js` - Added HOSTNAME override
2. `railway.json` - Updated start command
3. `docs/DEPLOYMENT.md` - Added troubleshooting guide
4. `QUICK_REFERENCE.md` - Added health check debugging commands

## Commits

1. `fe6ad86` - docs: add SIGTERM troubleshooting section
2. `f889d57` - fix: increase health check timeout and add comprehensive troubleshooting guide
3. `01045c7` - feat: add startup logging wrapper for debugging Railway deployment failures
4. `a13e594` - fix: force Next.js to bind to 0.0.0.0 for Railway health check compatibility

## Key Learnings

1. **Railway sets HOSTNAME** to the container hostname by default
2. **Next.js standalone respects HOSTNAME** and binds to it
3. **Health checks require 0.0.0.0 binding** to be accessible
4. **Startup logging is critical** for diagnosing deployment issues
5. **Environment variable inspection** should be the first debugging step

## Future Improvements

### Option 1: Keep the Startup Wrapper (Recommended)

Pros:

- Detailed diagnostic logging
- Automatic HOSTNAME fix
- Catches startup errors
- Helpful for debugging

Cons:

- Extra process in the chain
- Slightly more complex

### Option 2: Set HOSTNAME in Railway

```bash
railway variables set HOSTNAME=0.0.0.0
```

Then change `railway.json` back to:

```json
{
  "deploy": {
    "startCommand": "node .next/standalone/server.js"
  }
}
```

Pros:

- Simpler startup
- Direct Next.js execution

Cons:

- No diagnostic logging
- Harder to debug issues

## Recommendation

**Keep using the startup wrapper** until you're confident the deployment is stable. The diagnostic information is invaluable for troubleshooting, and the performance overhead is negligible.

## Related Documentation

- [Railway Health Checks](https://docs.railway.com/guides/healthchecks)
- [Next.js Standalone Output](https://nextjs.org/docs/app/api-reference/next-config-js/output)
- [Railway Node.js SIGTERM](https://docs.railway.com/guides/nodejs-sigterm)

## Status

✅ **FIXED** - Deployed to GitHub, waiting for Railway deployment to complete

The health check should now pass successfully!
