# Quick Reference Guide

A quick reference for common tasks and commands in the Next.js Railway Template.

## Quick Start

```bash
# Clone and setup
git clone https://github.com/your-username/nextjs-railway-template.git
cd nextjs-railway-template
npm install
cp .env.example .env

# Start development
npm run dev
```

## Project Structure

```text
src/
├── app/              # Next.js App Router (routes, layouts)
├── features/         # Business features (what the app does)
├── core/            # Shared business logic and types
└── infrastructure/  # External integrations (Railway, DB, etc.)
```

## Common Commands

### Development

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Build for production
npm start            # Start production server
```

### Code Quality

```bash
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run format:check # Check formatting
npm run type-check   # TypeScript type checking
```

### Testing

```bash
npm test             # Run all tests
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

### Railway

```bash
railway login --browserless  # Login to Railway (browserless mode)
railway init                 # Initialize project
railway link                 # Link to existing project
railway up                   # Deploy
railway logs                 # View logs
railway variables            # List environment variables
railway variables set KEY=value  # Set a variable
```

### Environment Variables

```bash
# Copy example file
cp .env.example .env

# Required for production
NODE_ENV=production

# Optional customization
NEXT_PUBLIC_APP_NAME=Your App Name
NEXT_PUBLIC_APP_VERSION=1.0.0

# Railway CLI
railway variables set NEXT_PUBLIC_APP_NAME="My App"
railway variables            # List all variables
```

**See [docs/ENVIRONMENT_VARIABLES.md](./docs/ENVIRONMENT_VARIABLES.md) for complete documentation.**

## Adding Features

### 1. Create Feature Structure

```bash
mkdir -p src/features/my-feature/{components,__tests__}
```

### 2. Create Service

```typescript
// src/features/my-feature/my-feature.service.ts
export class MyFeatureService {
  static async doSomething(): Promise<Result> {
    // Business logic
  }
}
```

### 3. Create API Route

```typescript
// src/app/api/my-feature/route.ts
import { NextResponse } from 'next/server';
import { MyFeatureService } from '@/features/my-feature/my-feature.service';

export async function GET() {
  const result = await MyFeatureService.doSomething();
  return NextResponse.json({ success: true, data: result });
}
```

### 4. Add Tests

```typescript
// src/features/my-feature/__tests__/my-feature.service.test.ts
describe('MyFeatureService', () => {
  it('should do something', async () => {
    const result = await MyFeatureService.doSomething();
    expect(result).toBeDefined();
  });
});
```

## Configuration

### Environment Variables

```env
# .env
NEXT_PUBLIC_APP_NAME=Your App Name
NEXT_PUBLIC_APP_VERSION=1.0.0
NODE_ENV=development
```

### Add New Config

```typescript
// src/core/config/app.config.ts
const appConfigSchema = z.object({
  // Add new config here
  myFeature: z.object({
    enabled: z.boolean().default(true),
  }),
});
```

## 🗄 Database Integration

### PostgreSQL

```bash
# Add to Railway
railway add postgresql

# Install dependencies
npm install pg
npm install -D @types/pg
```

```typescript
// src/infrastructure/database/postgres.ts
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export default pool;
```

## 🔐 Authentication

### NextAuth Example

```bash
npm install next-auth
```

```typescript
// src/app/api/auth/[...nextauth]/route.ts
import NextAuth from 'next-auth';

const handler = NextAuth({
  // Configuration
});

export { handler as GET, handler as POST };
```

## Styling

### Tailwind Classes

```typescript
// Component with Tailwind
export function Button({ label }: { label: string }) {
  return (
    <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
      {label}
    </button>
  );
}
```

### Global Styles

```css
/* src/app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom styles */
.my-custom-class {
  /* ... */
}
```

## Testing Patterns

### Unit Test

```typescript
describe('ServiceName', () => {
  describe('methodName', () => {
    it('should do something when condition', async () => {
      // Arrange
      const input = { value: 'test' };

      // Act
      const result = await Service.method(input);

      // Assert
      expect(result).toEqual(expected);
    });
  });
});
```

### API Test

```typescript
describe('API Endpoint', () => {
  it('should return 200 for valid request', async () => {
    const response = await fetch('/api/endpoint');
    expect(response.status).toBe(200);
  });
});
```

## 📦 Dependencies

### Add Dependency

```bash
npm install package-name
npm install -D @types/package-name  # If TypeScript types needed
```

### Update Dependencies

```bash
npm outdated              # Check for updates
npm update                # Update all
npm update package-name   # Update specific package
```

## Deployment

### Railway

```bash
# First time
railway login --browserless
railway init
railway up

# Subsequent deployments
git push origin main  # Auto-deploys
# or
railway up
```

### Environment Variables

```bash
# Set variable
railway variables set KEY=value

# List variables
railway variables

# Delete variable
railway variables delete KEY
```

## Debugging

### Check Health

```bash
# Local
curl http://localhost:3000/api/health

# Production
curl https://your-app.railway.app/api/health
```

### View Logs

```bash
# Railway
railway logs
railway logs --follow

# Local
# Check terminal where dev server is running
```

### Common Issues

**Build fails**

```bash
npm run type-check  # Check TypeScript errors
npm run lint        # Check linting errors
```

**Tests fail**

```bash
npm test -- --verbose  # See detailed output
```

**Environment variables not working**

```bash
railway variables  # Check Railway variables
cat .env          # Check local .env
```

**SIGTERM errors on Railway**

```bash
# Problem: npm intercepts SIGTERM signals
# Solution: Use direct Node execution (already configured in railway.json)
# Command: node .next/standalone/server.js
```

**Health check failures**

```bash
# Problem: "service unavailable" or "replicas never became healthy"
# Check deployment logs
railway logs --deployment

# Verify NODE_ENV is set
railway variables set NODE_ENV=production

# Test health endpoint locally
PORT=3000 NODE_ENV=production node .next/standalone/server.js
curl http://localhost:3000/api/health
```

## File Templates

### Service

```typescript
export class FeatureService {
  static async method(input: InputType): Promise<OutputType> {
    // Implementation
  }
}
```

### API Route

```typescript
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ success: true });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ success: true, data: body });
}
```

### Component

```typescript
interface ComponentProps {
  title: string;
}

export function Component({ title }: ComponentProps) {
  return <div>{title}</div>;
}
```

### Type Definition

```typescript
export interface DataType {
  id: string;
  name: string;
  createdAt: Date;
}

export type Status = 'active' | 'inactive';
```

## 🔗 Important URLs

### Local Development

- App: http://localhost:3000
- Health: http://localhost:3000/api/health
- System: http://localhost:3000/api/system

### Documentation

- README: [README.md](./README.md)
- Architecture: [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)
- Contributing: [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md)
- Deployment: [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)
- Railway: [docs/RAILWAY.md](./docs/RAILWAY.md)
- Setup: [SETUP.md](./SETUP.md)

### External Resources

- Next.js: https://nextjs.org/docs
- Railway: https://docs.railway.app
- TypeScript: https://www.typescriptlang.org/docs
- Tailwind: https://tailwindcss.com/docs

## 💡 Tips

1. **Use path aliases**: Import with `@/features/*`, `@/core/*`
2. **Follow Screaming Architecture**: Features first, not layers
3. **Type everything**: Avoid `any`, use strict TypeScript
4. **Test business logic**: Focus on services and core
5. **Keep features independent**: Minimize coupling
6. **Document as you go**: Update docs with changes
7. **Use Railway CLI**: Faster than web dashboard
8. **Check health endpoint**: First step in debugging

## Checklist for New Features

- [ ] Create feature directory structure
- [ ] Implement service with business logic
- [ ] Add type definitions
- [ ] Create API route
- [ ] Write unit tests
- [ ] Update documentation
- [ ] Test locally
- [ ] Deploy and verify

## Getting Help

- **Documentation**: Check `docs/` directory
- **Issues**: Open GitHub issue
- **Railway**: https://discord.gg/railway
- **Next.js**: https://nextjs.org/docs

---

**Quick Tip**: Bookmark this file for easy reference! 📌
