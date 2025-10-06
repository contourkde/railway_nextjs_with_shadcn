# Setup Guide

This guide will help you set up and customize the Next.js Railway Template for your project.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 9.0.0 or higher
- **Git**: For version control
- **Railway Account**: For deployment (optional but recommended)

## Initial Setup

### 1. Clone or Use Template

**Option A: Use as GitHub Template**

1. Click "Use this template" on GitHub
2. Create a new repository from the template
3. Clone your new repository

**Option B: Clone Directly**

```bash
git clone https://github.com/your-username/nextjs-railway-template.git
cd nextjs-railway-template
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies and set up Husky git hooks.

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and customize the values:

```env
NEXT_PUBLIC_APP_NAME=Your App Name
NEXT_PUBLIC_APP_VERSION=1.0.0
NODE_ENV=development
```

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## Customization

### Update Project Information

1. **package.json**

   ```json
   {
     "name": "your-project-name",
     "description": "Your project description",
     "author": "Your Name",
     "repository": {
       "url": "https://github.com/yourusername/your-repo"
     }
   }
   ```

2. **README.md**
   - Update project name and description
   - Update GitHub repository URLs
   - Update Railway template ID (after publishing)
   - Add your own screenshots and examples

3. **Environment Variables**
   - Update `.env.example` with your variables
   - Update `src/core/config/app.config.ts` for new config

### Customize Branding

1. **App Metadata** (`src/app/layout.tsx`)

   ```typescript
   export const metadata: Metadata = {
     title: 'Your App Name',
     description: 'Your app description',
     // ... other metadata
   };
   ```

2. **Home Page** (`src/features/home/components/`)
   - Update `Hero.tsx` with your branding
   - Customize `Features.tsx` with your features
   - Modify `QuickStart.tsx` with your setup instructions

3. **Styling** (`src/app/globals.css`, `tailwind.config.ts`)
   - Update color scheme
   - Customize fonts
   - Adjust spacing and sizing

### Add Your Logo and Favicon

1. Add logo to `public/logo.png`
2. Add favicon to `public/favicon.ico`
3. Update `src/app/layout.tsx` to reference your favicon

## Adding Features

### Create a New Feature

1. **Create feature directory**

   ```bash
   mkdir -p src/features/my-feature
   mkdir -p src/features/my-feature/components
   mkdir -p src/features/my-feature/__tests__
   ```

2. **Create service** (`src/features/my-feature/my-feature.service.ts`)

   ```typescript
   export class MyFeatureService {
     static async doSomething(): Promise<Result> {
       // Business logic here
     }
   }
   ```

3. **Create types** (`src/features/my-feature/types.ts`)

   ```typescript
   export interface MyFeatureData {
     // Type definitions
   }
   ```

4. **Create API route** (`src/app/api/my-feature/route.ts`)

   ```typescript
   import { NextResponse } from 'next/server';
   import { MyFeatureService } from '@/features/my-feature/my-feature.service';

   export async function GET() {
     const result = await MyFeatureService.doSomething();
     return NextResponse.json({ success: true, data: result });
   }
   ```

5. **Add tests** (`src/features/my-feature/__tests__/my-feature.service.test.ts`)

   ```typescript
   import { MyFeatureService } from '../my-feature.service';

   describe('MyFeatureService', () => {
     it('should do something', async () => {
       const result = await MyFeatureService.doSomething();
       expect(result).toBeDefined();
     });
   });
   ```

## Database Integration

### PostgreSQL on Railway

1. **Add PostgreSQL to Railway**

   ```bash
   railway add postgresql
   ```

2. **Create database adapter** (`src/infrastructure/database/postgres.ts`)

   ```typescript
   import { Pool } from 'pg';

   const pool = new Pool({
     connectionString: process.env.DATABASE_URL,
     ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
   });

   export default pool;
   ```

3. **Update package.json**

   ```bash
   npm install pg
   npm install -D @types/pg
   ```

4. **Create repository** (`src/features/my-feature/my-feature.repository.ts`)

   ```typescript
   import pool from '@/infrastructure/database/postgres';

   export class MyFeatureRepository {
     static async findAll() {
       const result = await pool.query('SELECT * FROM my_table');
       return result.rows;
     }
   }
   ```

5. **Update health check** (`src/features/health/health.service.ts`)
   ```typescript
   const checks = {
     application: true,
     database: await checkDatabase(),
   };
   ```

## Authentication

### Example: NextAuth.js

1. **Install NextAuth**

   ```bash
   npm install next-auth
   ```

2. **Create auth configuration** (`src/infrastructure/auth/auth.config.ts`)

   ```typescript
   import { NextAuthOptions } from 'next-auth';

   export const authOptions: NextAuthOptions = {
     // Configuration
   };
   ```

3. **Create API route** (`src/app/api/auth/[...nextauth]/route.ts`)

   ```typescript
   import NextAuth from 'next-auth';
   import { authOptions } from '@/infrastructure/auth/auth.config';

   const handler = NextAuth(authOptions);
   export { handler as GET, handler as POST };
   ```

## Testing

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Add New Tests

Create test files in `__tests__` directories:

```typescript
// src/features/my-feature/__tests__/my-feature.service.test.ts
import { MyFeatureService } from '../my-feature.service';

describe('MyFeatureService', () => {
  describe('doSomething', () => {
    it('should return expected result', async () => {
      const result = await MyFeatureService.doSomething();
      expect(result).toBeDefined();
    });
  });
});
```

## Deployment

### Railway Deployment

1. **Create Railway Project**

   ```bash
   railway login --browserless
   railway init
   railway link
   ```

2. **Set Environment Variables**
   - Go to Railway dashboard
   - Add environment variables from `.env.example`

3. **Deploy**

   ```bash
   railway up
   ```

   Or push to GitHub (auto-deploys):

   ```bash
   git push origin main
   ```

4. **Verify Deployment**
   - Check health endpoint: `https://your-app.railway.app/api/health`
   - View logs: `railway logs`

### Custom Domain

1. Go to Railway project settings
2. Click "Generate Domain" or add custom domain
3. For custom domain:
   - Add CNAME record: `your-domain.com` → `your-app.railway.app`
   - Wait for DNS propagation
   - SSL certificate auto-provisioned

## Publishing as Railway Template

### Preparation

1. **Clean up repository**
   - Remove sensitive data
   - Update all documentation
   - Test deployment thoroughly

2. **Update README**
   - Add clear description
   - Include screenshots
   - Document all environment variables
   - Add troubleshooting section

3. **Test template deployment**
   - Deploy from scratch
   - Verify all features work
   - Check health endpoints

### Publishing Process

1. **Deploy to Railway**
   - Ensure project is deployed and working

2. **Create Template**
   - Go to Railway project settings
   - Click "Create Template"
   - Fill in template details:
     - Name
     - Description
     - Category
     - README
     - Environment variables
     - Services

3. **Submit for Review**
   - Railway team reviews template
   - Address any feedback
   - Template published to marketplace

4. **Update README**
   - Add Railway template ID to deploy button
   - Update template URL

## Maintenance

### Update Dependencies

```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Or use npm-check-updates
npx npm-check-updates -u
npm install
```

### Run Quality Checks

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Formatting
npm run format:check

# All checks
npm run type-check && npm run lint && npm test
```

### Monitor Application

- Check Railway metrics dashboard
- Review application logs
- Monitor error rates
- Track performance metrics

## Troubleshooting

### Build Failures

**Issue**: Build fails with TypeScript errors

```bash
# Solution: Run type check locally
npm run type-check
# Fix reported errors
```

**Issue**: Build fails with dependency errors

```bash
# Solution: Clean install
rm -rf node_modules package-lock.json
npm install
```

### Runtime Errors

**Issue**: Health check fails

```bash
# Solution: Check health endpoint locally
curl http://localhost:3000/api/health
# Review logs for errors
```

**Issue**: Environment variables not working

```bash
# Solution: Verify variables are set
railway variables
# Check variable names match code
```

### Development Issues

**Issue**: Hot reload not working

```bash
# Solution: Restart dev server
# Press Ctrl+C
npm run dev
```

**Issue**: ESLint errors

```bash
# Solution: Auto-fix
npm run lint -- --fix
```

## Next Steps

1. **Customize the template** for your use case
2. **Add your features** following the architecture
3. **Write tests** for your code
4. **Deploy to Railway** and test
5. **Monitor and iterate** based on feedback

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Railway Documentation](https://docs.railway.app)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Support

- **Documentation**: See `docs/` directory
- **Issues**: Open GitHub issue
- **Discussions**: GitHub Discussions
- **Railway**: https://discord.gg/railway

---

For additional help, refer to the documentation in the `docs/` directory.
