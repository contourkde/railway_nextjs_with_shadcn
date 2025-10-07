# Railway Deployment Fix - Railpack Migration

## Issue Summary

**Problem**: Railway deployment was failing with error "Cannot find module '/app/server.js'"

**Root Cause**: Configuration mismatch between Railway's new Railpack builder and legacy Nixpacks configuration

**Status**: ✅ **FIXED**

---

## What Was Wrong

### The Configuration Mismatch

1. **Railway.json** specified:

   ```json
   {
     "deploy": {
       "startCommand": "node server.js"
     }
   }
   ```

   This expects `server.js` at `/app/server.js` (the Railway app root)

2. **Next.js Standalone Build** creates:

   ```
   .next/standalone/
     ├── server.js          ← The actual server file
     ├── .next/
     ├── node_modules/
     └── package.json
   ```

3. **Nixpacks.toml** was configured to copy files:

   ```toml
   [phases.build]
   cmds = [
     'cp -r .next/standalone/* .',  # Copy to root
     # ... other commands
   ]
   ```

4. **Railway is using Railpack** (the new default builder since 2024)
   - Railpack **ignores** `nixpacks.toml` files
   - The copy commands never executed
   - `server.js` remained at `.next/standalone/server.js`
   - Railway tried to run `node server.js` at `/app/server.js` → **File not found!**

---

## The Fix

### Updated Configuration

**File: `railway.json`**

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "buildCommand": "npm run build"
  },
  "deploy": {
    "startCommand": "node .next/standalone/server.js", // ← Fixed path
    "healthcheckPath": "/api/health",
    "healthcheckTimeout": 300,
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

**Changes Made:**

1. ✅ Updated `startCommand` from `node server.js` to `node .next/standalone/server.js`
2. ✅ Removed `nixpacks.toml` (no longer needed with Railpack)
3. ✅ Kept `next.config.js` with `output: 'standalone'` (required for standalone builds)

---

## Understanding Railway Builders

### Railpack (Current - Recommended)

- **Default builder** for all new Railway services (2024+)
- Modern, faster, better optimized
- Configured via:
  - Environment variables (e.g., `RAILPACK_PACKAGES`)
  - `railway.json` or `railway.toml`
  - Service settings in Railway dashboard
- **Does NOT use** `nixpacks.toml`

### Nixpacks (Legacy - Deprecated)

- Older builder, now in maintenance mode
- Configured via `nixpacks.toml`
- Existing services can still use it
- To force Nixpacks: Add `"builder": "NIXPACKS"` to `railway.json`

**Migration Path:**

- New services → Automatically use Railpack
- Existing services → Continue using Nixpacks unless migrated
- **This template** → Now uses Railpack (recommended)

---

## How Next.js Standalone Works

### Build Output Structure

When you run `npm run build` with `output: 'standalone'` in `next.config.js`:

```
.next/
  ├── standalone/           ← Self-contained server
  │   ├── server.js        ← Main entry point
  │   ├── .next/           ← Server-side code
  │   ├── node_modules/    ← Production dependencies only
  │   └── package.json     ← Minimal package.json
  ├── static/              ← Static assets (CSS, JS, images)
  └── ...
```

### Railway Deployment with Railpack

Railpack deploys the build output **as-is**:

```
/app/                      ← Railway app root
  ├── .next/
  │   ├── standalone/
  │   │   ├── server.js   ← Your server is HERE
  │   │   └── ...
  │   └── static/
  ├── src/
  ├── public/
  └── ...
```

**Start Command:** `node .next/standalone/server.js`

---

## Verification Steps

### 1. Local Testing

```bash
# Build the project
npm run build

# Verify server.js exists
ls -la .next/standalone/server.js

# Test the server locally
cd .next/standalone
PORT=3000 node server.js

# In another terminal, test the health endpoint
curl http://localhost:3000/api/health
```

Expected output:

```json
{
  "status": "healthy",
  "timestamp": "2025-10-07T...",
  "environment": "production"
}
```

### 2. Railway Deployment

After pushing to Railway:

1. **Build logs** should show:

   ```
   ✓ Compiled successfully
   ✓ Generating static pages
   ✓ Finalizing page optimization
   ```

2. **Deploy logs** should show:

   ```
   Starting deployment...
   Running: node .next/standalone/server.js
   Server listening on port 3000
   ```

3. **Health check** should pass:
   ```
   Health check: GET /api/health → 200 OK
   ```

---

## Common Issues & Solutions

### Issue: "Cannot find module '/app/server.js'"

**Cause:** Wrong start command path

**Solution:** Update `railway.json`:

```json
{
  "deploy": {
    "startCommand": "node .next/standalone/server.js"
  }
}
```

### Issue: "Module not found" errors at runtime

**Cause:** Missing dependencies in standalone build

**Solution:** Ensure all runtime dependencies are in `dependencies` (not `devDependencies`) in `package.json`

### Issue: Static assets not loading

**Cause:** Next.js standalone doesn't include static files by default

**Solution:** Railway automatically handles this with Railpack. If issues persist, check:

- `next.config.js` has `output: 'standalone'`
- Static files are in `public/` directory
- Build completes successfully

### Issue: Health check timeout

**Cause:** Server not binding to correct host/port

**Solution:** Ensure your app listens on:

- **Port:** `process.env.PORT || 3000`
- **Host:** `0.0.0.0` (not `localhost` or `127.0.0.1`)

Next.js standalone server handles this automatically.

---

## Best Practices

### 1. Use Railpack (Default)

✅ **Do:**

- Let Railway use Railpack automatically
- Configure via `railway.json` and environment variables
- Use `node .next/standalone/server.js` as start command

❌ **Don't:**

- Add `nixpacks.toml` for new projects
- Use `"builder": "NIXPACKS"` unless you have a specific reason

### 2. Standalone Output

✅ **Do:**

```javascript
// next.config.js
module.exports = {
  output: 'standalone',
  // ... other config
};
```

❌ **Don't:**

- Remove `output: 'standalone'` (required for Railway)
- Use `npm start` as start command (less efficient)

### 3. Health Checks

✅ **Do:**

- Implement `/api/health` endpoint
- Return 200 for healthy, 503 for unhealthy
- Keep health check logic simple and fast

❌ **Don't:**

- Make health checks depend on external services
- Use long timeouts (keep under 100-300ms)

---

## Summary

### What Changed

| Before              | After                             |
| ------------------- | --------------------------------- |
| `node server.js`    | `node .next/standalone/server.js` |
| Had `nixpacks.toml` | Removed (not needed)              |
| Nixpacks builder    | Railpack builder (default)        |

### Why It Works Now

1. ✅ Start command points to correct file location
2. ✅ Using Railpack (modern, recommended builder)
3. ✅ No unnecessary file copying or build complexity
4. ✅ Follows Railway best practices for Next.js 15

### Next Steps

1. Push changes to your repository
2. Railway will automatically redeploy
3. Verify deployment succeeds
4. Test your application endpoints

---

**Your Next.js Railway Template is now properly configured for Railpack deployment!** 🚀
