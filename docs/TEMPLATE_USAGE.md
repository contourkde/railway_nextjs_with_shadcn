# Using This Template

This Railway Marketplace Template is designed as a starting point for Next.js projects.

## Template Purpose

This template provides a production-ready Next.js application with:

- **Railway optimization** - Pre-configured for seamless Railway deployment
- **Screaming Architecture** - Feature-based structure that communicates business intent
- **TypeScript** - Full type safety throughout the application
- **Testing setup** - Jest and React Testing Library configured
- **Code quality tools** - ESLint, Prettier, Husky pre-commit hooks
- **Comprehensive documentation** - Multiple documentation files
- **Health checks** - Built-in health and system info endpoints
- **Environment validation** - Zod schemas for runtime type checking

## Quick Start

### Deploy Directly from Railway

1. Click the "Deploy on Railway" button in the README
2. Configure your template:
   - Set `NEXT_PUBLIC_APP_NAME` to your app name
   - Set `NEXT_PUBLIC_APP_VERSION` to your version
3. Railway will automatically build and deploy your app
4. Clone the deployed repository and start building your features

### Use as GitHub Template

1. Click "Use this template" on GitHub
2. Create your repository from the template
3. Clone your new repository:
   ```bash
   git clone https://github.com/your-username/your-project-name.git
   cd your-project-name
   ```
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start development:
   ```bash
   npm run dev
   ```

## Customization Checklist

After deploying or cloning this template, customize it for your project:

### 1. Update Project Information

- [ ] **package.json**:
  - Change `name` to your project name
  - Update `description`
  - Update `author`
  - Update `repository` URL
  - Update `bugs` URL
  - Update `homepage` URL

- [ ] **README.md**:
  - Update project name and description
  - Update repository URLs
  - Add your project-specific features
  - Add screenshots (optional)

- [ ] **Environment Variables**:
  - Set `NEXT_PUBLIC_APP_NAME` to your app name
  - Set `NEXT_PUBLIC_APP_VERSION` to your version
  - Add any additional environment variables your app needs

### 2. Customize Branding

- [ ] **Update app metadata** in `src/app/layout.tsx`:

  ```typescript
  export const metadata: Metadata = {
    title: 'Your App Name',
    description: 'Your app description',
  };
  ```

- [ ] **Update home page** in `src/features/home/components/`:
  - `Hero.tsx` - Update hero section with your branding
  - `Features.tsx` - Update features to match your app
  - `QuickStart.tsx` - Update quick start guide

- [ ] **Add your logo and favicon**:
  - Add logo to `public/logo.png`
  - Add favicon to `public/favicon.ico`

### 3. Remove Template Content

- [ ] **Delete or modify** template-specific files:
  - `TEMPLATE_USAGE.md` (this file)
  - `DEPLOYMENT_STATUS.md` (if not needed)
  - `GITHUB_SETUP.md` (if not needed)
  - Update `CHANGELOG.md` with your version history

- [ ] **Update documentation** to reflect your project:
  - `docs/ARCHITECTURE.md` - Update if you change the architecture
  - `docs/CONTRIBUTING.md` - Update with your contribution guidelines
  - `docs/DEPLOYMENT.md` - Update with your deployment process

### 4. Add Your Features

- [ ] **Create your first feature**:

  ```bash
  mkdir -p src/features/my-feature/{components,__tests__}
  ```

- [ ] **Implement your service**:

  ```typescript
  // src/features/my-feature/my-feature.service.ts
  export class MyFeatureService {
    static async doSomething(): Promise<Result> {
      // Your business logic
    }
  }
  ```

- [ ] **Create API routes**:

  ```bash
  mkdir -p src/app/api/my-feature
  touch src/app/api/my-feature/route.ts
  ```

- [ ] **Write tests**:
  ```bash
  touch src/features/my-feature/__tests__/my-feature.service.test.ts
  ```

### 5. Configure for Your Needs

- [ ] **Add database** (if needed):
  - Add database service in Railway
  - Add database client (Prisma, Drizzle, etc.)
  - Update environment variables
  - Create database schema

- [ ] **Add authentication** (if needed):
  - Add NextAuth.js or your preferred auth solution
  - Configure providers
  - Add auth middleware
  - Update environment variables

- [ ] **Add additional services** (if needed):
  - Redis for caching
  - Email service
  - File storage
  - Analytics

## Security Considerations

When using this template:

1. **Never commit secrets** to version control
2. **Update dependencies** regularly:
   ```bash
   npm update
   npm audit fix
   ```
3. **Review security headers** in `next.config.js`
4. **Enable branch protection** on your repository
5. **Set up Dependabot** for automated dependency updates (already configured)

## Documentation

This template includes comprehensive documentation:

- **README.md** - Main documentation with quick start
- **SETUP.md** - Detailed setup instructions
- **QUICK_REFERENCE.md** - Quick reference for common tasks
- **docs/ARCHITECTURE.md** - Architecture patterns and principles
- **docs/CONTRIBUTING.md** - Contribution guidelines
- **docs/DEPLOYMENT.md** - Deployment guide
- **docs/RAILWAY.md** - Railway-specific best practices
- **docs/ENVIRONMENT_VARIABLES.md** - Environment variables guide

## Learning Resources

To get the most out of this template:

1. **Read the architecture documentation** to understand the Screaming Architecture pattern
2. **Review the example features** (health, home) to see the patterns in action
3. **Check the test examples** to understand the testing approach
4. **Explore the Railway documentation** for deployment best practices

## Contributing Back to the Template

If you find improvements that would benefit the template:

1. **Fork the original template repository**
2. **Create a feature branch**
3. **Make your improvements**
4. **Submit a pull request**

Please ensure:

- No personal information is included
- Changes are generic and useful for all users
- Documentation is updated
- Tests are included

## Support

- **Template Issues**: Report issues on the template repository
- **Railway Support**: https://discord.gg/railway
- **Next.js Documentation**: https://nextjs.org/docs
- **TypeScript Documentation**: https://www.typescriptlang.org/docs

## What's Included

### Core Features

- Next.js 14 with App Router
- TypeScript 5.5 with strict mode
- Tailwind CSS 3.4
- Screaming Architecture (feature-based structure)
- Health check endpoint (`/api/health`)
- System info endpoint (`/api/system`)

### Development Tools

- ESLint for code linting
- Prettier for code formatting
- Husky for git hooks
- lint-staged for pre-commit checks
- VS Code configuration

### Testing

- Jest testing framework
- React Testing Library
- Example tests for services and config
- Coverage reporting

### CI/CD

- GitHub Actions workflow
- Automated testing on push/PR
- Build verification
- Type checking
- Linting

### Railway Integration

- `railway.json` configuration
- Railpack builder (automatic)
- Health check configuration
- Restart policy
- Environment variable validation

## Next Steps

1. Customize the template using the checklist above
2. Add your features in `src/features/`
3. Write tests for your code
4. Deploy to Railway and verify everything works
5. Start building your application

## License

This template is MIT licensed. You can use it for any purpose, commercial or non-commercial.

When using this template, you are free to:

- Use it for commercial projects
- Modify it as needed
- Distribute your modified version
- Use it privately

You are not required to:

- Include the original license in your project
- Credit the template authors
- Share your modifications

Contributions back to the template are appreciated:

- Stars on the template repository
- Bug reports and feature requests
- Pull requests with improvements
