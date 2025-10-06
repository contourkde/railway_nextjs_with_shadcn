# Railway Best Practices

This document outlines Railway-specific best practices and optimizations for this template.

## Railway Platform Overview

Railway is a modern deployment platform that provides:

- Automatic deployments from Git
- Built-in databases and services
- Zero-config deployments
- Automatic SSL certificates
- Environment management
- Metrics and logging

## Template Configuration

### railway.json

The template uses `railway.json` for Railway-specific configuration:

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "npm run build"
  },
  "deploy": {
    "startCommand": "npm start",
    "healthcheckPath": "/api/health",
    "healthcheckTimeout": 100,
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

### Why Nixpacks?

We use Nixpacks (Railway's default builder) instead of Docker because:

1. **Faster Builds**: Optimized for common frameworks like Next.js
2. **Automatic Detection**: Detects and configures build settings automatically
3. **Caching**: Better layer caching for faster rebuilds
4. **Maintenance**: No Dockerfile to maintain
5. **Railway Integration**: Native integration with Railway features

### nixpacks.toml

Optional Nixpacks configuration for fine-tuning:

```toml
[phases.setup]
nixPkgs = ['nodejs-18_x']

[phases.install]
cmds = ['npm ci']

[phases.build]
cmds = ['npm run build']

[start]
cmd = 'npm start'
```

## Environment Variables

### Railway-Provided Variables

Railway automatically provides these variables:

```env
PORT=3000                          # Application port
RAILWAY_ENVIRONMENT=production     # Current environment
RAILWAY_PROJECT_ID=abc123          # Project identifier
RAILWAY_SERVICE_ID=def456          # Service identifier
RAILWAY_GIT_COMMIT_SHA=abc123      # Current commit SHA
RAILWAY_GIT_BRANCH=main            # Current branch
```

### Custom Variables

Add these in Railway dashboard:

```env
NEXT_PUBLIC_APP_NAME=Your App Name
NEXT_PUBLIC_APP_VERSION=1.0.0
NODE_ENV=production
```

### Variable Precedence

1. Service variables (highest priority)
2. Environment variables
3. Project variables
4. Default values in code

## Health Checks

### Implementation

Railway uses the health check endpoint to monitor service health:

```typescript
// src/app/api/health/route.ts
export async function GET() {
  const healthCheck = await HealthService.check();
  const statusCode = healthCheck.status === 'healthy' ? 200 : 503;
  return NextResponse.json(healthCheck, { status: statusCode });
}
```

### Configuration

```json
{
  "deploy": {
    "healthcheckPath": "/api/health",
    "healthcheckTimeout": 100
  }
}
```

### Best Practices

- Return 200 for healthy, 503 for unhealthy
- Keep checks lightweight (< 100ms)
- Check critical dependencies (database, cache)
- Include version and uptime information
- Don't expose sensitive information

## Restart Policies

### Configuration

```json
{
  "deploy": {
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

### Policy Types

- `ON_FAILURE`: Restart only on crashes (recommended)
- `ALWAYS`: Always restart (use for workers)
- `NEVER`: Never restart automatically

### Retry Strategy

- Max retries: 10
- Exponential backoff
- Circuit breaker after max retries

## Database Integration

### Adding PostgreSQL

```bash
railway add postgresql
```

Railway provides `DATABASE_URL` automatically:

```typescript
// src/infrastructure/database/postgres.ts
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

export default pool;
```

### Connection Pooling

```typescript
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20, // Maximum connections
  idleTimeoutMillis: 30000, // Close idle connections
  connectionTimeoutMillis: 2000,
});
```

### Migrations

Run migrations on deployment:

```json
{
  "build": {
    "buildCommand": "npm run build && npm run migrate"
  }
}
```

## Redis Integration

### Adding Redis

```bash
railway add redis
```

Use `REDIS_URL`:

```typescript
import { createClient } from 'redis';

const client = createClient({
  url: process.env.REDIS_URL,
});

await client.connect();
```

## Monitoring and Logging

### Structured Logging

```typescript
export function log(level: string, message: string, metadata?: object) {
  const logEntry = {
    level,
    message,
    timestamp: new Date().toISOString(),
    environment: process.env.RAILWAY_ENVIRONMENT,
    service: process.env.RAILWAY_SERVICE_ID,
    ...metadata,
  };

  console.log(JSON.stringify(logEntry));
}
```

### Viewing Logs

```bash
# Railway CLI
railway logs

# Follow logs
railway logs --follow

# Filter by service
railway logs --service web
```

### Metrics

Railway provides built-in metrics:

- CPU usage
- Memory usage
- Network traffic
- Request count
- Response times

Access in Railway dashboard under "Metrics" tab.

## Performance Optimization

### Build Optimization

```json
{
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "npm run build"
  }
}
```

### Caching Strategy

Railway caches:

- Node modules
- Build artifacts
- Nixpacks layers

Optimize by:

- Using `npm ci` instead of `npm install`
- Minimizing dependencies
- Using Next.js caching features

### Resource Limits

Configure in Railway dashboard:

- Memory: 512MB - 32GB
- CPU: Shared - Dedicated
- Disk: Ephemeral (use databases for persistence)

## Networking

### Custom Domains

1. Add domain in Railway dashboard
2. Create CNAME record:
   ```
   CNAME your-domain.com -> your-app.railway.app
   ```
3. SSL certificate auto-provisioned

### Internal Networking

Services can communicate using private networking:

```typescript
// Use service name as hostname
const apiUrl = process.env.API_SERVICE_URL || 'http://api:3000';
```

### CORS Configuration

```typescript
// next.config.js
async headers() {
  return [
    {
      source: '/api/:path*',
      headers: [
        { key: 'Access-Control-Allow-Origin', value: '*' },
        { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE' },
      ],
    },
  ];
}
```

## Security

### Environment Isolation

- Use separate Railway projects for dev/staging/prod
- Different environment variables per environment
- Separate databases per environment

### Secrets Management

```bash
# Add secret via CLI
railway variables set SECRET_KEY=value

# Or use Railway dashboard
```

### Network Security

- Railway provides DDoS protection
- Automatic SSL/TLS
- Private networking between services
- IP allowlisting (Enterprise plan)

## Cost Optimization

### Resource Right-Sizing

- Start with smaller instances
- Monitor usage metrics
- Scale up as needed
- Use sleep mode for dev environments

### Database Optimization

- Use connection pooling
- Implement query caching
- Index frequently queried fields
- Archive old data

### Build Optimization

- Minimize build time
- Use caching effectively
- Optimize dependencies

## Deployment Strategies

### Continuous Deployment

Railway auto-deploys on:

- Push to main branch
- Pull request merges
- Manual triggers

### Preview Deployments

- Automatic PR previews
- Isolated environments
- Separate databases
- Temporary URLs

### Rollback

```bash
# View deployments
railway status

# Rollback to previous
railway rollback
```

## Template Publishing

### Preparation

1. **Clean Repository**
   - Remove sensitive data
   - Update documentation
   - Test deployment

2. **Create railway.json**
   - Configure build settings
   - Set health check path
   - Define restart policy

3. **Add Deploy Button**
   ```markdown
   [![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/your-template-id)
   ```

### Publishing Process

1. Deploy template to Railway
2. Go to project settings
3. Click "Create Template"
4. Fill in template details:
   - Name
   - Description
   - Category
   - README
   - Environment variables
5. Submit for review

### Template Best Practices

- Clear README with setup instructions
- Document all environment variables
- Include example values
- Provide troubleshooting guide
- Add screenshots/demo
- Keep dependencies minimal
- Test deployment process

### Kickback Program

Railway offers 50% kickback for published templates:

- Earn credits or cash
- Track usage in dashboard
- Promote your template

## Troubleshooting

### Common Issues

**Build Failures**

```bash
# Check build logs
railway logs --deployment

# Common fixes:
# - Update Node version in nixpacks.toml
# - Check package.json scripts
# - Verify dependencies
```

**Health Check Failures**

```bash
# Test locally
curl http://localhost:3000/api/health

# Check timeout settings
# Verify endpoint returns 200
```

**Database Connection Issues**

```bash
# Verify DATABASE_URL is set
railway variables

# Check connection pooling
# Review SSL settings
```

### Getting Help

- Railway Documentation: https://docs.railway.app
- Railway Discord: https://discord.gg/railway
- Railway Status: https://status.railway.app
- GitHub Issues: Report template issues

## Advanced Features

### Cron Jobs

```typescript
// Use Railway's cron service
// Or implement in-app scheduling
import cron from 'node-cron';

cron.schedule('0 0 * * *', async () => {
  // Daily task
});
```

### Webhooks

```typescript
// src/app/api/webhooks/railway/route.ts
export async function POST(request: Request) {
  const payload = await request.json();

  // Handle Railway webhook
  // (deployment events, etc.)

  return NextResponse.json({ received: true });
}
```

### Multi-Service Architecture

```
Project
├── Web Service (Next.js)
├── API Service (Node.js)
├── Worker Service (Background jobs)
├── PostgreSQL
└── Redis
```

## Resources

- [Railway Documentation](https://docs.railway.app)
- [Nixpacks Documentation](https://nixpacks.com)
- [Railway Templates](https://railway.app/templates)
- [Railway Blog](https://blog.railway.app)
- [Railway Discord Community](https://discord.gg/railway)

---

**Pro Tips:**

- Use Railway CLI for faster development
- Enable preview deployments for PRs
- Monitor metrics regularly
- Keep dependencies updated
- Document environment variables
- Test health checks thoroughly
