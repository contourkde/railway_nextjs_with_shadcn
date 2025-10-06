# Environment Variables Guide

This document provides a comprehensive guide to all environment variables used in the Next.js Railway Template.

## Table of Contents

- [Required Variables](#required-variables)
- [Optional Variables](#optional-variables)
- [Railway-Provided Variables](#railway-provided-variables)
- [Setting Variables in Railway](#setting-variables-in-railway)
- [Local Development](#local-development)
- [Production Considerations](#production-considerations)

## Required Variables

These variables must be set for the application to function correctly in production.

### `NODE_ENV`

- **Description**: Specifies the environment mode
- **Required**: Yes (for production)
- **Default**: `development`
- **Allowed Values**: `development`, `production`, `test`
- **Example**: `production`
- **Railway Setup**: Set to `production` in Railway dashboard

```bash
NODE_ENV=production
```

**Why it's important**: Controls Next.js optimizations, error handling, and logging behavior.

## Optional Variables

These variables can be customized to personalize your application.

### `NEXT_PUBLIC_APP_NAME`

- **Description**: The name of your application (visible to users)
- **Required**: No
- **Default**: `Next.js Railway Template`
- **Example**: `My Awesome App`
- **Railway Setup**: Set in Railway dashboard under Variables

```bash
NEXT_PUBLIC_APP_NAME=My Awesome App
```

**Usage**: Displayed in the browser title, meta tags, and throughout the UI.

### `NEXT_PUBLIC_APP_VERSION`

- **Description**: The version of your application
- **Required**: No
- **Default**: `1.0.0`
- **Example**: `2.1.0`
- **Railway Setup**: Set in Railway dashboard under Variables

```bash
NEXT_PUBLIC_APP_VERSION=2.1.0
```

**Usage**: Displayed in the system info endpoint and can be used for version tracking.

### `PORT`

- **Description**: The port on which the application listens
- **Required**: No (Railway sets this automatically)
- **Default**: `3000`
- **Example**: `8080`
- **Railway Setup**: Automatically set by Railway (do not override)

```bash
PORT=3000
```

**Note**: Railway automatically sets this variable. You typically don't need to set it manually.

## Railway-Provided Variables

These variables are automatically provided by Railway and should not be manually set.

### `RAILWAY_ENVIRONMENT`

- **Description**: The Railway environment name
- **Provided by**: Railway
- **Example**: `production`, `staging`, `development`
- **Usage**: Used to identify which Railway environment the app is running in

```bash
RAILWAY_ENVIRONMENT=production
```

### `RAILWAY_PROJECT_ID`

- **Description**: Unique identifier for your Railway project
- **Provided by**: Railway
- **Example**: `20a962d0-2119-442a-b21c-c98bc7e51b4e`
- **Usage**: Used for Railway API calls and project identification

```bash
RAILWAY_PROJECT_ID=20a962d0-2119-442a-b21c-c98bc7e51b4e
```

### `RAILWAY_SERVICE_ID`

- **Description**: Unique identifier for your Railway service
- **Provided by**: Railway
- **Example**: `be961dfd-8d1c-481e-9106-ca87bac0143e`
- **Usage**: Used for service-specific operations and logging

```bash
RAILWAY_SERVICE_ID=be961dfd-8d1c-481e-9106-ca87bac0143e
```

### `RAILWAY_DEPLOYMENT_ID`

- **Description**: Unique identifier for the current deployment
- **Provided by**: Railway
- **Example**: `dbe2fa5e-c10e-40ac-b7f7-ffdddf636d58`
- **Usage**: Used for deployment tracking and logging

### `RAILWAY_GIT_COMMIT_SHA`

- **Description**: Git commit SHA of the deployed code
- **Provided by**: Railway
- **Example**: `c506dd5a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q`
- **Usage**: Used for version tracking and debugging

### `RAILWAY_GIT_BRANCH`

- **Description**: Git branch name of the deployed code
- **Provided by**: Railway
- **Example**: `main`, `master`, `develop`
- **Usage**: Used for environment-specific configurations

## Setting Variables in Railway

### Via Railway Dashboard

1. **Navigate to your project** in the Railway dashboard
2. **Click on your service** (e.g., "your-project-name")
3. **Go to the "Variables" tab**
4. **Click "+ New Variable"**
5. **Enter the variable name and value**
6. **Click "Add"**

### Via Railway CLI

```bash
# Set a single variable
railway variables set NEXT_PUBLIC_APP_NAME="My Awesome App"

# Set multiple variables
railway variables set NODE_ENV=production NEXT_PUBLIC_APP_VERSION=2.0.0

# List all variables
railway variables

# Delete a variable
railway variables delete VARIABLE_NAME
```

### Via Shared Variables

For variables used across multiple services:

1. **Go to project settings** in Railway dashboard
2. **Click "Shared Variables"**
3. **Add variables** that should be available to all services
4. **Reference them** in your service configuration

## Local Development

### Setup `.env` File

1. **Copy the example file**:

   ```bash
   cp .env.example .env
   ```

2. **Edit `.env`** with your local values:

   ```bash
   # Application
   NEXT_PUBLIC_APP_NAME=My Local App
   NEXT_PUBLIC_APP_VERSION=1.0.0-dev
   NODE_ENV=development

   # Server
   PORT=3000
   ```

3. **Never commit `.env`** to version control (it's in `.gitignore`)

### Loading Environment Variables

Next.js automatically loads variables from `.env` files in this order:

1. `.env.local` (loaded in all environments except test, highest priority)
2. `.env.development`, `.env.production`, `.env.test` (environment-specific)
3. `.env` (all environments, lowest priority)

### Public vs Private Variables

- **Public variables** (prefixed with `NEXT_PUBLIC_`):
  - Exposed to the browser
  - Can be used in client-side code
  - Example: `NEXT_PUBLIC_APP_NAME`

- **Private variables** (no prefix):
  - Only available on the server
  - Never exposed to the browser
  - Example: `DATABASE_URL`, `API_SECRET`

## Production Considerations

### Security Best Practices

1. **Never commit secrets** to version control
2. **Use Railway's secret variables** for sensitive data
3. **Rotate secrets regularly**
4. **Use different values** for development and production
5. **Validate all environment variables** at startup (using Zod schemas)

### Required Production Variables

Minimum variables needed for production deployment:

```bash
# Required
NODE_ENV=production

# Recommended
NEXT_PUBLIC_APP_NAME=Your App Name
NEXT_PUBLIC_APP_VERSION=1.0.0
```

### Adding Database Variables (Example)

If you add a database to your project:

```bash
# PostgreSQL (example)
DATABASE_URL=postgresql://user:password@host:port/database

# MongoDB (example)
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/database

# Redis (example)
REDIS_URL=redis://user:password@host:port
```

**Note**: Railway can automatically inject database URLs when you add a database service.

### Adding Authentication Variables (Example)

If you add authentication:

```bash
# NextAuth.js (example)
NEXTAUTH_URL=https://your-app.railway.app
NEXTAUTH_SECRET=your-secret-key-here

# OAuth providers (example)
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

## Validation

The template uses Zod to validate environment variables at startup. See `src/core/config/app.config.ts` for the validation schema.

### Adding New Variables

1. **Update the Zod schema** in `src/core/config/app.config.ts`:

   ```typescript
   const appConfigSchema = z.object({
     app: z.object({
       name: z.string().default('Next.js Railway Template'),
       version: z.string().default('1.0.0'),
       env: z.enum(['development', 'production', 'test']).default('production'),
       // Add your new variable here
       newVariable: z.string().optional(),
     }),
     // ...
   });
   ```

2. **Update the TypeScript type**:

   ```typescript
   export type AppConfig = z.infer<typeof appConfigSchema>;
   ```

3. **Load the variable** in `loadAppConfig()`:

   ```typescript
   export function loadAppConfig(): AppConfig {
     const config = {
       app: {
         // ...
         newVariable: process.env.NEW_VARIABLE,
       },
     };
     return appConfigSchema.parse(config);
   }
   ```

4. **Update `.env.example`** with the new variable
5. **Document it** in this file

## Troubleshooting

### Variable Not Loading

**Problem**: Environment variable is not being read

**Solutions**:

1. Check variable name spelling (case-sensitive)
2. Restart the development server after changing `.env`
3. Verify the variable is in the correct `.env` file
4. For public variables, ensure `NEXT_PUBLIC_` prefix
5. Check Railway dashboard to confirm variable is set

### Variable Not Available in Browser

**Problem**: Variable is `undefined` in client-side code

**Solutions**:

1. Add `NEXT_PUBLIC_` prefix to the variable name
2. Rebuild the application (`npm run build`)
3. Restart the server

### Validation Errors

**Problem**: Application fails to start with validation error

**Solutions**:

1. Check the error message for the specific variable
2. Verify the variable value matches the expected type
3. Check the Zod schema in `app.config.ts`
4. Ensure required variables are set

## Examples

### Complete Production Setup

```bash
# Application
NODE_ENV=production
NEXT_PUBLIC_APP_NAME=My Production App
NEXT_PUBLIC_APP_VERSION=1.0.0

# Railway automatically provides:
# PORT=8080
# RAILWAY_ENVIRONMENT=production
# RAILWAY_PROJECT_ID=...
# RAILWAY_SERVICE_ID=...
```

### Complete Development Setup

```bash
# .env.local
NODE_ENV=development
NEXT_PUBLIC_APP_NAME=My Dev App
NEXT_PUBLIC_APP_VERSION=1.0.0-dev
PORT=3000
```

## Reference

- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [Railway Environment Variables](https://docs.railway.app/develop/variables)
- [Zod Documentation](https://zod.dev/)

---

**Need help?** Check the [Railway Discord](https://discord.gg/railway) or open an issue on GitHub.
