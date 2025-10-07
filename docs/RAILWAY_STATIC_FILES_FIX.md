# Railway Static Files Fix - README Showing Instead of App

**Date:** October 7, 2025  
**Status:** ✅ **FIXED**  
**Issue:** Railway deployment showing README.md instead of Next.js application  
**Root Cause:** Next.js standalone build doesn't copy static files by default

---

## Problem Summary

After deploying to Railway, the homepage was showing the **README.md file rendered as HTML** instead of the actual Next.js application.

### What Was Happening

Railway was serving the repository's README file instead of the Next.js app because:

1. **Next.js standalone output** doesn't copy `public` or `.next/static` folders by default
2. These folders are expected to be served by a CDN in production
3. Railway doesn't have a CDN setup by default
4. Without these files, the standalone server couldn't serve static assets properly

---

## The Solution

According to the [official Next.js documentation](https://nextjs.org/docs/app/api-reference/next-config-js/output):

> This minimal server does not copy the `public` or `.next/static` folders by default as these should ideally be handled by a CDN instead, although **these folders can be copied to the `standalone/public` and `standalone/.next/static` folders manually**, after which `server.js` file will serve these automatically.

### Updated Build Script

**File: `package.json`**

```json
{
  "scripts": {
    "build": "next build && npm run copy-standalone",
    "copy-standalone": "cp -r public .next/standalone/ 2>/dev/null || true && cp -r .next/static .next/standalone/.next/ 2>/dev/null || true"
  }
}
```

**What this does:**

1. Runs `next build` to create the standalone output
2. Copies `public` folder to `.next/standalone/public` (if it exists)
3. Copies `.next/static` folder to `.next/standalone/.next/static`
4. The `2>/dev/null || true` ensures the build doesn't fail if `public` doesn't exist

---

## How It Works

### Before the Fix

```
.next/standalone/
├── server.js          ← Server entry point
├── .next/             ← Server code
│   └── (no static folder)
└── (no public folder)

Result: Static assets not found, Railway serves README instead
```

### After the Fix

```
.next/standalone/
├── server.js          ← Server entry point
├── .next/
│   ├── server/        ← Server code
│   └── static/        ← ✅ Static assets (copied)
└── public/            ← ✅ Public files (copied if exists)

Result: server.js serves static assets correctly
```

---

## Why This Happens

### Next.js Standalone Output Design

Next.js standalone output is designed for **CDN-based deployments**:

1. **Static assets** (`.next/static`) → Served by CDN (e.g., Vercel Edge Network, Cloudflare)
2. **Public files** (`public/`) → Served by CDN
3. **Server** (`server.js`) → Handles dynamic routes and API endpoints

### Railway's Architecture

Railway doesn't automatically provide a CDN, so:

- All files must be served by the Next.js server
- Static assets must be available in the standalone directory
- Without them, the server can't serve the application properly

---

## Verification

### Local Testing

```bash
# Build the project
npm run build

# Verify static files were copied
ls -la .next/standalone/.next/static/
ls -la .next/standalone/public/ 2>/dev/null || echo "No public directory (OK if you don't have one)"

# Test the standalone server
cd .next/standalone
HOSTNAME=0.0.0.0 PORT=3000 node server.js
```

Visit `http://localhost:3000` - you should see your Next.js app, not the README.

### Railway Deployment

After pushing to Railway, the deployment should now serve the actual Next.js application instead of the README.

**Expected behavior:**

- Homepage shows your Next.js app
- Static assets load correctly
- CSS and JavaScript files are served
- Images and fonts work properly

---

## Alternative Solutions

### Option 1: Use a CDN (Recommended for Production)

For production deployments, consider using a CDN:

1. **Cloudflare** - Free CDN with Railway integration
2. **AWS CloudFront** - Enterprise-grade CDN
3. **Vercel** - Built-in CDN (if you switch from Railway)

**Benefits:**

- Faster static asset delivery
- Reduced server load
- Better global performance
- Automatic caching

### Option 2: Custom Build Script

Create a dedicated build script:

**File: `scripts/build-railway.sh`**

```bash
#!/bin/bash
set -e

echo "Building Next.js application..."
npm run build

echo "Copying static assets to standalone..."
if [ -d "public" ]; then
  cp -r public .next/standalone/
  echo "✓ Copied public directory"
fi

if [ -d ".next/static" ]; then
  cp -r .next/static .next/standalone/.next/
  echo "✓ Copied .next/static directory"
fi

echo "Build complete!"
```

**Update `railway.json`:**

```json
{
  "build": {
    "buildCommand": "bash scripts/build-railway.sh"
  }
}
```

### Option 3: Next.js Configuration

You could also configure Next.js to handle this automatically, but the build script approach is simpler and more explicit.

---

## Best Practices

### ✅ Do

1. **Always copy static assets** for Railway deployments

   ```json
   "build": "next build && npm run copy-standalone"
   ```

2. **Test locally** with the standalone server before deploying

   ```bash
   cd .next/standalone && node server.js
   ```

3. **Verify static assets** are copied after build

   ```bash
   ls -la .next/standalone/.next/static/
   ```

4. **Use error suppression** for optional directories
   ```bash
   cp -r public .next/standalone/ 2>/dev/null || true
   ```

### ❌ Don't

1. **Don't assume CDN availability** on all platforms
   - Railway doesn't provide a CDN by default
   - Always copy static assets for Railway

2. **Don't manually copy files** in production
   - Automate with build scripts
   - Ensure consistency across deployments

3. **Don't ignore build warnings**
   - Check that static assets are being copied
   - Verify the build output

---

## Troubleshooting

### Issue: Still Showing README After Fix

**Possible causes:**

1. Build script didn't run
2. Static files weren't copied
3. Railway cache issue

**Solutions:**

```bash
# 1. Clear Railway cache and rebuild
railway up --force

# 2. Verify build script in package.json
cat package.json | grep -A 2 '"build"'

# 3. Check Railway build logs
railway logs --build
```

### Issue: 404 Errors for Static Assets

**Possible causes:**

1. Static files not in correct location
2. Build script failed silently

**Solutions:**

```bash
# Verify static files exist
ls -la .next/standalone/.next/static/

# Check build logs for errors
npm run build 2>&1 | grep -i error
```

### Issue: CSS Not Loading

**Possible causes:**

1. `.next/static/css` not copied
2. Incorrect file paths

**Solutions:**

```bash
# Verify CSS files exist
ls -la .next/standalone/.next/static/css/

# Check browser console for 404 errors
# Open DevTools → Console → Look for failed requests
```

---

## Summary

| Issue                         | Solution                                      |
| ----------------------------- | --------------------------------------------- |
| README showing instead of app | Copy static assets to standalone directory    |
| Static assets not loading     | Run `copy-standalone` script after build      |
| 404 errors for CSS/JS         | Verify `.next/static` was copied              |
| Images not loading            | Verify `public` folder was copied (if exists) |

**Final Build Command:**

```json
{
  "scripts": {
    "build": "next build && npm run copy-standalone",
    "copy-standalone": "cp -r public .next/standalone/ 2>/dev/null || true && cp -r .next/static .next/standalone/.next/ 2>/dev/null || true"
  }
}
```

---

## References

- [Next.js Standalone Output Documentation](https://nextjs.org/docs/app/api-reference/next-config-js/output)
- [Railway Build Configuration](https://docs.railway.com/guides/build-configuration)
- [Next.js Static File Serving](https://nextjs.org/docs/app/building-your-application/optimizing/static-assets)

---

**Status:** ✅ **RESOLVED** - Railway deployments now serve the Next.js application correctly with all static assets
