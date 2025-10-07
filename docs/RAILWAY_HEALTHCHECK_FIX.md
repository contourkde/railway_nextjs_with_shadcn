# Railway Health Check Fix - Hostname Binding Issue

**Date:** October 7, 2025  
**Status:** ✅ **FIXED**  
**Issue:** Health checks failing with "service unavailable"  
**Root Cause:** Next.js standalone server binding to container hostname instead of 0.0.0.0

---

## Problem Summary

After fixing the initial server path issue, Railway deployments were still failing at the health check stage with the following error:

```
Starting Container
   ▲ Next.js 15.5.4
   - Local:        http://515c2b9cf4c9:8080
   - Network:      http://515c2b9cf4c9:8080

 ✓ Starting...
 ✓ Ready in 198ms
Attempt #1 failed with service unavailable. Continuing to retry for 4m49s
Attempt #2 failed with service unavailable. Continuing to retry for 4m38s
Attempt #3 failed with service unavailable. Continuing to retry for 4m26s
```

### Root Cause Analysis

The Next.js standalone server was binding to the **container hostname** (`515c2b9cf4c9:8080`) instead of **all network interfaces** (`0.0.0.0:8080`).

When a server binds to a specific hostname (like the container ID), it only accepts connections directed to that exact hostname. Railway's health check system cannot reach the server because it's not listening on the network interface that Railway uses for health checks.

**Why this happens:**

- Next.js standalone server reads the `HOSTNAME` environment variable
- If not set, it defaults to the container's hostname
- Railway health checks need the server to bind to `0.0.0.0` (all interfaces)

---

## The Solution

According to the [official Next.js documentation](https://nextjs.org/docs/app/api-reference/next-config-js/output):

> **Good to know:** If your project needs to listen to a specific port or hostname, you can define `PORT` or `HOSTNAME` environment variables before running `server.js`. For example, run `PORT=8080 HOSTNAME=0.0.0.0 node server.js` to start the server on `http://0.0.0.0:8080`.

### Updated Configuration

**File: `railway.json`**

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "buildCommand": "npm run build"
  },
  "deploy": {
    "startCommand": "HOSTNAME=0.0.0.0 node .next/standalone/server.js",
    "healthcheckPath": "/api/health",
    "healthcheckTimeout": 300,
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

**Key Change:**

```diff
- "startCommand": "node .next/standalone/server.js"
+ "startCommand": "HOSTNAME=0.0.0.0 node .next/standalone/server.js"
```

---

## How It Works

### Before the Fix

```
Container starts with hostname: 515c2b9cf4c9
Next.js server binds to: http://515c2b9cf4c9:8080
Railway health check tries: http://<internal-ip>:8080/api/health
Result: Connection refused (server not listening on that interface)
```

### After the Fix

```
Container starts with hostname: 515c2b9cf4c9
HOSTNAME=0.0.0.0 is set in environment
Next.js server binds to: http://0.0.0.0:8080 (all interfaces)
Railway health check tries: http://<internal-ip>:8080/api/health
Result: Success! Server accepts connections from any interface
```

### What is 0.0.0.0?

`0.0.0.0` is a special IP address that means "all IPv4 addresses on the local machine."

When a server binds to `0.0.0.0`:

- It listens on **all network interfaces**
- Accepts connections from any IP address
- Works with Docker, Kubernetes, Railway, and other container platforms
- Required for health checks in containerized environments

**Comparison:**

| Bind Address                  | Accepts Connections From | Use Case                               |
| ----------------------------- | ------------------------ | -------------------------------------- |
| `127.0.0.1` (localhost)       | Only local machine       | Local development                      |
| `192.168.1.100` (specific IP) | Only that IP             | Specific network interface             |
| `container-hostname`          | Only that hostname       | Limited (causes health check failures) |
| `0.0.0.0`                     | All interfaces           | ✅ Production, containers, Railway     |

---

## Verification

### Local Testing

Test that the server binds to `0.0.0.0`:

```bash
# Build the project
npm run build

# Start with HOSTNAME set
cd .next/standalone
HOSTNAME=0.0.0.0 PORT=3000 node server.js
```

Expected output:

```
   ▲ Next.js 15.5.4
   - Local:        http://localhost:3000
   - Network:      http://0.0.0.0:3000

 ✓ Starting...
 ✓ Ready in 167ms
```

Notice the **Network** line shows `0.0.0.0` instead of a container hostname.

### Test Health Check

```bash
# Test from localhost
curl http://localhost:3000/api/health

# Test from 0.0.0.0
curl http://0.0.0.0:3000/api/health
```

Both should return:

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

After pushing to Railway, the deployment logs should show:

```
Starting Container
   ▲ Next.js 15.5.4
   - Local:        http://localhost:8080
   - Network:      http://0.0.0.0:8080

 ✓ Starting...
 ✓ Ready in 198ms
Health check passed: GET /api/health → 200 OK
Deployment successful
```

---

## Alternative Solutions (Not Recommended)

### Option 1: Set HOSTNAME as Environment Variable

Instead of in the start command, you could set `HOSTNAME` as a Railway environment variable:

**Railway Dashboard:**

- Go to Variables
- Add: `HOSTNAME=0.0.0.0`
- Start command: `node .next/standalone/server.js`

**Why we don't recommend this:**

- Less explicit in the configuration
- Harder to see what's happening
- Environment variables can be accidentally removed

### Option 2: Custom Server Script

Create a wrapper script:

**File: `scripts/start-server.sh`**

```bash
#!/bin/bash
export HOSTNAME=0.0.0.0
node .next/standalone/server.js
```

**railway.json:**

```json
{
  "deploy": {
    "startCommand": "bash scripts/start-server.sh"
  }
}
```

**Why we don't recommend this:**

- Adds unnecessary complexity
- Requires maintaining an extra file
- The inline environment variable is simpler

---

## Best Practices

### ✅ Do

1. **Always set `HOSTNAME=0.0.0.0` for containerized deployments**

   ```json
   "startCommand": "HOSTNAME=0.0.0.0 node .next/standalone/server.js"
   ```

2. **Use the PORT environment variable**
   - Railway automatically sets `PORT`
   - Next.js standalone server reads it automatically
   - Don't hardcode port numbers

3. **Implement health check endpoints**
   - Return 200 for healthy
   - Return 503 for unhealthy
   - Keep logic simple and fast

4. **Test locally with the same configuration**
   ```bash
   HOSTNAME=0.0.0.0 PORT=3000 node .next/standalone/server.js
   ```

### ❌ Don't

1. **Don't bind to localhost in production**

   ```bash
   # ❌ Wrong
   HOSTNAME=localhost node server.js
   ```

2. **Don't hardcode the hostname**

   ```bash
   # ❌ Wrong
   HOSTNAME=my-app.railway.app node server.js
   ```

3. **Don't skip health checks**
   - Always configure a health check endpoint
   - Ensures zero-downtime deployments

4. **Don't use long-running health checks**
   - Keep health check logic under 100ms
   - Don't check external services
   - Don't perform database queries

---

## Summary

| Issue                                | Solution                                          |
| ------------------------------------ | ------------------------------------------------- |
| Health checks failing                | Set `HOSTNAME=0.0.0.0` in start command           |
| Server binding to container hostname | Use `HOSTNAME=0.0.0.0` environment variable       |
| "Service unavailable" errors         | Ensure server listens on all interfaces           |
| Zero-downtime deployments            | Configure health check + correct hostname binding |

**Final Configuration:**

```json
{
  "deploy": {
    "startCommand": "HOSTNAME=0.0.0.0 node .next/standalone/server.js",
    "healthcheckPath": "/api/health",
    "healthcheckTimeout": 300
  }
}
```

---

## References

- [Next.js Standalone Output Documentation](https://nextjs.org/docs/app/api-reference/next-config-js/output)
- [Railway Health Checks Documentation](https://docs.railway.com/guides/healthchecks)
- [Railway Build Configuration](https://docs.railway.com/guides/build-configuration)

---

**Status:** ✅ **RESOLVED** - Railway deployments now succeed with health checks passing
