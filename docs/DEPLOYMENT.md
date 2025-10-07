# Deployment Guide

This guide covers deploying the Next.js Railway Template to various platforms, with a focus on Railway.

## Railway Deployment (Recommended)

### Quick Deploy

The fastest way to deploy is using the Railway template:

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/your-template-id)

### Manual Railway Deployment

1. **Create Railway Account**
   - Sign up at [railway.app](https://railway.app)
   - Connect your GitHub account

2. **Create New Project**

   ```bash
   # Install Railway CLI
   npm install -g @railway/cli

   # Login to Railway (use --browserless for headless environments)
   railway login --browserless

   # Initialize project
   railway init

   # Link to your repository
   railway link
   ```

3. **Configure Environment Variables**

   In Railway dashboard, go to your service → **Variables** tab and add:

   **Required Variables:**

   ```bash
   NODE_ENV=production
   ```

   **Recommended Variables (customize these):**

   ```bash
   NEXT_PUBLIC_APP_NAME=Your App Name
   NEXT_PUBLIC_APP_VERSION=1.0.0
   ```

   **Railway Automatically Provides:**
   - `PORT` - The port your application should listen on
   - `RAILWAY_ENVIRONMENT` - Environment name (e.g., production, staging)
   - `RAILWAY_PROJECT_ID` - Unique project identifier
   - `RAILWAY_SERVICE_ID` - Unique service identifier
   - `RAILWAY_DEPLOYMENT_ID` - Unique deployment identifier
   - `RAILWAY_GIT_COMMIT_SHA` - Git commit SHA of deployed code
   - `RAILWAY_GIT_BRANCH` - Git branch name

   **For a complete guide on environment variables**, see [docs/ENVIRONMENT_VARIABLES.md](./ENVIRONMENT_VARIABLES.md)

4. **Deploy**

   ```bash
   # Deploy current branch
   railway up

   # Or push to GitHub (auto-deploys)
   git push origin main
   ```

5. **Verify Deployment**
   - Check health endpoint: `https://your-app.railway.app/api/health`
   - View logs in Railway dashboard
   - Monitor metrics

### Railway Configuration

The template includes `railway.json` configured for optimal Railway deployment:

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

**Key Configuration Details:**

- **Builder**: Railway automatically uses **Railpack** (the modern, recommended builder)
  - Railpack analyzes your code and generates optimized container images
  - No need to specify `"builder": "NIXPACKS"` (deprecated)
  - Faster builds and better optimization than legacy builders

- **Build Command**: `npm run build`
  - Runs Next.js production build
  - Generates optimized static and server files
  - Creates standalone output for Railway

- **Start Command**: `HOSTNAME=0.0.0.0 node .next/standalone/server.js`
  - Uses Next.js standalone output (configured in `next.config.js`)
  - `HOSTNAME=0.0.0.0` ensures the server binds to all network interfaces (required for Railway health checks)
  - More efficient than `npm start`
  - Smaller deployment size

- **Health Check**: `/api/health`
  - Railway pings this endpoint to verify the service is running
  - Returns 200 for healthy, 503 for unhealthy
  - Configured timeout: 300 seconds

- **Restart Policy**: `ON_FAILURE` with 10 max retries
  - Automatically restarts the service if it crashes
  - Prevents infinite restart loops

### Custom Domain

1. Go to Railway project settings
2. Click "Generate Domain" or add custom domain
3. For custom domain:
   - Add CNAME record pointing to Railway
   - Wait for DNS propagation
   - SSL certificate is automatically provisioned

## Alternative Platforms

### Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

**Configuration:**

- Create `vercel.json` if needed
- Set environment variables in Vercel dashboard
- Remove `output: 'standalone'` from `next.config.js`

### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

Build and run:

```bash
# Build image
docker build -t nextjs-railway-template .

# Run container
docker run -p 3000:3000 nextjs-railway-template
```

### Kubernetes

Create `k8s/deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nextjs-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nextjs-app
  template:
    metadata:
      labels:
        app: nextjs-app
    spec:
      containers:
        - name: nextjs
          image: your-registry/nextjs-railway-template:latest
          ports:
            - containerPort: 3000
          env:
            - name: NODE_ENV
              value: 'production'
          livenessProbe:
            httpGet:
              path: /api/health
              port: 3000
            initialDelaySeconds: 30
            periodSeconds: 10
          readinessProbe:
            httpGet:
              path: /api/health
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: nextjs-service
spec:
  selector:
    app: nextjs-app
  ports:
    - port: 80
      targetPort: 3000
  type: LoadBalancer
```

Deploy:

```bash
kubectl apply -f k8s/deployment.yaml
```

## Environment-Specific Configuration

### Development

```env
NODE_ENV=development
NEXT_PUBLIC_APP_NAME=Next.js Railway Template (Dev)
```

### Staging

```env
NODE_ENV=production
NEXT_PUBLIC_APP_NAME=Next.js Railway Template (Staging)
RAILWAY_ENVIRONMENT=staging
```

### Production

```env
NODE_ENV=production
NEXT_PUBLIC_APP_NAME=Next.js Railway Template
RAILWAY_ENVIRONMENT=production
```

## Database Setup

### PostgreSQL on Railway

1. **Add PostgreSQL Service**

   ```bash
   railway add postgresql
   ```

2. **Get Connection String**
   - Railway automatically provides `DATABASE_URL`
   - Use in your application

3. **Run Migrations**
   ```bash
   railway run npm run migrate
   ```

### Redis on Railway

```bash
railway add redis
```

Railway provides `REDIS_URL` automatically.

## Monitoring and Logging

### Railway Logs

```bash
# View logs
railway logs

# Follow logs
railway logs --follow
```

### Custom Logging

Add structured logging:

```typescript
export function log(level: string, message: string, metadata?: object) {
  console.log(
    JSON.stringify({
      level,
      message,
      timestamp: new Date().toISOString(),
      ...metadata,
    })
  );
}
```

### Error Tracking

Integrate error tracking service:

```typescript
// Example with Sentry
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.RAILWAY_ENVIRONMENT,
});
```

## Performance Optimization

### Build Optimization

```bash
# Analyze bundle size
npm run build
```

### Caching Strategy

```typescript
// app/api/data/route.ts
export const revalidate = 3600; // Revalidate every hour

export async function GET() {
  // Cached response
}
```

### CDN Configuration

- Static assets automatically served from CDN
- Configure cache headers in `next.config.js`

## Security Checklist

- [ ] Environment variables configured
- [ ] Secrets not committed to repository
- [ ] HTTPS enabled (automatic on Railway)
- [ ] Security headers configured
- [ ] Rate limiting implemented (if needed)
- [ ] CORS configured properly
- [ ] Input validation in place
- [ ] Error messages don't leak sensitive info

## Rollback Strategy

### Railway Rollback

```bash
# View deployments
railway status

# Rollback to previous deployment
railway rollback
```

### Manual Rollback

```bash
# Revert to previous commit
git revert HEAD
git push origin main
```

## Scaling

### Horizontal Scaling

Railway automatically scales based on:

- CPU usage
- Memory usage
- Request volume

Configure in Railway dashboard.

### Vertical Scaling

Upgrade Railway plan for:

- More memory
- More CPU
- Higher limits

## Troubleshooting

### Build Failures

```bash
# Check build logs
railway logs --deployment

# Common issues:
# - Missing dependencies: npm install
# - Type errors: npm run type-check
# - Linting errors: npm run lint
```

### Runtime Errors

```bash
# Check application logs
railway logs --follow

# Common issues:
# - Missing environment variables
# - Database connection issues
# - Port conflicts
```

### SIGTERM Errors and Graceful Shutdown

If you see errors like `npm error signal SIGTERM` or your service crashes unexpectedly during shutdown:

**Problem**: When using `npm start` or `npm run start`, npm becomes the main process and intercepts SIGTERM signals. Your Next.js app never receives the shutdown signal and gets force-killed.

**Solution**: Use direct Node execution instead of npm.

This template is already configured correctly in `railway.json`:

```json
{
  "deploy": {
    "startCommand": "node .next/standalone/server.js"
  }
}
```

**If you need to manually set the start command:**

1. Go to your Railway service → **Settings** tab
2. Scroll to **Deploy** section
3. Set **Custom Start Command** to:
   ```bash
   node .next/standalone/server.js
   ```

**Why this works:**

- Direct Node execution: Your app receives SIGTERM directly
- Graceful shutdown: App can clean up resources before exiting
- No npm wrapper: No signal interception

**Verify it's working:**

```bash
# Check deployment logs
railway logs --deployment

# You should see:
# - "Next.js 14.x.x started"
# - No SIGTERM errors
# - Clean shutdown messages
```

**Related Railway Documentation:**

- [Node.js SIGTERM Handling](https://docs.railway.com/guides/nodejs-sigterm)

### Health Check Failures

If you see "service unavailable" errors or "1/1 replicas never became healthy":

**CRITICAL**: If the build succeeds but health checks fail immediately, the application is not starting at all.

**Problem**: The health check endpoint is not responding within the timeout period. This usually means:

- The application is not starting
- The application is not listening on the PORT variable
- The application is crashing during startup
- The health check timeout is too short

**Diagnosis Steps**:

1. **Check if the app is starting at all** (MOST IMPORTANT):

   ```bash
   # View FULL deployment logs (including application startup)
   railway logs --deployment

   # If logs are truncated, get more lines
   railway logs --deployment --lines 500

   # Watch logs in real-time during deployment
   railway logs --deployment --follow

   # Look for:
   # ✓ "Next.js 14.x.x started" - App started successfully
   # ✗ "Configuration validation failed" - Missing NODE_ENV
   # ✗ "Invalid application configuration" - Zod validation error
   # ✗ "Error: Cannot find module" - Missing dependency
   # ✗ No output after "Deploy command: node .next/standalone/server.js" - App crashed immediately
   ```

   **CRITICAL**: If you see NO output after the deploy command, the app is crashing silently.
   This is almost always due to missing NODE_ENV environment variable.

2. **Verify the PORT configuration**:

   ```bash
   # Check if PORT variable is set
   railway variables

   # The PORT variable should be automatically set by Railway
   # If you see it manually set, make sure it matches your app
   ```

3. **Test the health endpoint locally**:

   ```bash
   # Build standalone version
   npm run build

   # Start the standalone server
   PORT=3000 NODE_ENV=production node .next/standalone/server.js

   # In another terminal, test the health endpoint
   curl http://localhost:3000/api/health

   # Should return: {"status":"healthy",...}
   ```

4. **Check for startup errors**:

   ```bash
   # Look for configuration validation errors
   railway logs --deployment | grep -i "error\|failed\|validation"

   # Common errors:
   # - "Configuration validation failed"
   # - "Invalid application configuration"
   # - Module not found errors
   ```

**Common Solutions**:

1. **Ensure NODE_ENV is set** (FIX THIS FIRST - 90% of cases):

   ```bash
   # Check current variables
   railway variables

   # If NODE_ENV is missing, set it
   railway variables set NODE_ENV=production

   # Verify it's set
   railway variables | grep NODE_ENV

   # Trigger new deployment
   railway up
   ```

   **Why this matters**: Your `app.config.ts` uses Zod validation with:

   ```typescript
   env: z.enum(['development', 'production', 'test']).default('production');
   ```

   If `NODE_ENV` is undefined or invalid, Zod validation fails and the app crashes immediately
   with "Configuration validation failed" or "Invalid application configuration".

2. **Increase health check timeout** (if app takes longer to start):

   Update `railway.json`:

   ```json
   {
     "deploy": {
       "healthcheckTimeout": 300
     }
   }
   ```

   Or set via environment variable:

   ```bash
   railway variables set RAILWAY_HEALTHCHECK_TIMEOUT_SEC=300
   ```

3. **Verify standalone build includes API routes**:

   ```bash
   # After building, check if API routes exist
   ls -la .next/standalone/.next/server/app/api/health/

   # Should show route.js file
   ```

4. **Check for missing environment variables**:

   The app requires these variables to start:
   - `NODE_ENV=production` (required)
   - `NEXT_PUBLIC_APP_NAME` (optional, has default)
   - `NEXT_PUBLIC_APP_VERSION` (optional, has default)

5. **Use the startup logging wrapper** (for debugging):

   The template includes a startup wrapper that logs detailed information:

   ```bash
   # Temporarily update railway.json to use the logging wrapper
   # Change startCommand to: "node scripts/start-with-logging.js"

   # This will log:
   # - Node version and platform
   # - All environment variables
   # - Validation errors
   # - Startup errors with full stack traces

   # After identifying the issue, change back to:
   # "node .next/standalone/server.js"
   ```

   The logging wrapper will show you exactly why the app is failing to start.

6. **Simplify the health check** (temporary debugging):

   If the health check is too complex, create a simpler version:

   ```typescript
   // src/app/api/health/route.ts
   import { NextResponse } from 'next/server';

   export async function GET() {
     return NextResponse.json({ status: 'ok' }, { status: 200 });
   }
   ```

**Verify it's working**:

```bash
# After deployment, check the health endpoint
curl https://your-app.railway.app/api/health

# Should return 200 status code with JSON response
```

**Railway Health Check Requirements**:

- Endpoint must return HTTP 200 status code
- Response must be received within timeout period (default: 300s)
- App must listen on the PORT environment variable
- **App must bind to 0.0.0.0 (all network interfaces)**, not just localhost or container hostname
- Health check requests come from `healthcheck.railway.app` hostname

**Network Binding Issue**:

If the app starts successfully but health checks fail with "service unavailable", the issue is usually
that Next.js is not listening on the correct network interface.

The startup wrapper (`scripts/start-with-logging.js`) automatically forces `HOSTNAME=0.0.0.0` to ensure
the server is accessible to Railway's health check system. If you see this in the logs:

```bash
⚠ HOSTNAME was set to: 4f88fa4fa32c
✓ Overriding HOSTNAME to 0.0.0.0 for Railway health check compatibility
```

This means Railway was setting HOSTNAME to the container hostname, which would make the health check fail.
The wrapper fixes this automatically.

**Related Railway Documentation**:

- [Configure Healthchecks](https://docs.railway.com/guides/healthchecks)
- [Fixing Common Errors](https://docs.railway.com/guides/fixing-common-errors)
- Check health check timeout settings
- Review application startup time

## Backup and Recovery

### Database Backups

```bash
# Railway automatic backups enabled by default
# Manual backup:
railway run pg_dump > backup.sql
```

### Restore from Backup

```bash
railway run psql < backup.sql
```

## CI/CD Integration

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Railway

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Use Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm test
      - name: Deploy to Railway
        run: railway up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

## Support

- Railway Documentation: https://docs.railway.app
- Railway Discord: https://discord.gg/railway
- GitHub Issues: Report bugs and request features

---

**Next Steps:**

- Set up monitoring
- Configure custom domain
- Add database if needed
- Implement CI/CD pipeline
