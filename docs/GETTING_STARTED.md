# Getting Started Checklist

Welcome to the Next.js Railway Template! Follow this checklist to get up and running quickly.

## Pre-Deployment Checklist

### Initial Setup

- [ ] **Clone or fork the repository**

  ```bash
  git clone https://github.com/your-username/nextjs-railway-template.git
  cd nextjs-railway-template
  ```

- [ ] **Install dependencies**

  ```bash
  npm install
  ```

- [ ] **Copy environment variables**

  ```bash
  cp .env.example .env
  ```

- [ ] **Start development server**

  ```bash
  npm run dev
  ```

- [ ] **Verify app runs** at http://localhost:3000

### Customization

- [ ] **Update package.json**
  - [ ] Change `name` to your project name
  - [ ] Update `description`
  - [ ] Update `author`
  - [ ] Update `repository` URL

- [ ] **Update README.md**
  - [ ] Change project name
  - [ ] Update description
  - [ ] Update GitHub repository URLs
  - [ ] Add your screenshots (optional)

- [ ] **Customize branding**
  - [ ] Update app name in `.env`
  - [ ] Update metadata in `src/app/layout.tsx`
  - [ ] Customize `src/features/home/components/Hero.tsx`
  - [ ] Update features in `src/features/home/components/Features.tsx`

- [ ] **Add your logo and favicon**
  - [ ] Add logo to `public/logo.png`
  - [ ] Add favicon to `public/favicon.ico`

### Code Quality

- [ ] **Run type check**

  ```bash
  npm run type-check
  ```

- [ ] **Run linting**

  ```bash
  npm run lint
  ```

- [ ] **Run tests**

  ```bash
  npm test
  ```

- [ ] **Check formatting**

  ```bash
  npm run format:check
  ```

- [ ] **Build for production**
  ```bash
  npm run build
  ```

## Deployment Checklist

### Railway Setup

- [ ] **Create Railway account** at https://railway.app

- [ ] **Install Railway CLI**

  ```bash
  npm install -g @railway/cli
  ```

- [ ] **Login to Railway**

  ```bash
  railway login --browserless
  ```

  Follow the instructions to authenticate via the provided URL

- [ ] **Initialize Railway project**

  ```bash
  railway init
  ```

- [ ] **Link to repository** (if using GitHub)
  ```bash
  railway link
  ```

### Environment Variables

- [ ] **Set environment variables in Railway**
  - [ ] `NEXT_PUBLIC_APP_NAME`
  - [ ] `NEXT_PUBLIC_APP_VERSION`
  - [ ] `NODE_ENV=production`
  - [ ] Any additional variables your app needs

- [ ] **Verify Railway auto-provides**
  - [ ] `PORT`
  - [ ] `RAILWAY_ENVIRONMENT`
  - [ ] `RAILWAY_PROJECT_ID`
  - [ ] `RAILWAY_SERVICE_ID`

### Deploy

- [ ] **Deploy to Railway**

  ```bash
  railway up
  ```

  Or push to GitHub (auto-deploys)

- [ ] **Verify deployment**
  - [ ] Check health endpoint: `https://your-app.railway.app/api/health`
  - [ ] Check system endpoint: `https://your-app.railway.app/api/system`
  - [ ] Test main page: `https://your-app.railway.app`

- [ ] **Check logs**
  ```bash
  railway logs
  ```

### Domain Setup (Optional)

- [ ] **Generate Railway domain** or add custom domain

- [ ] **For custom domain:**
  - [ ] Add CNAME record: `your-domain.com` → `your-app.railway.app`
  - [ ] Wait for DNS propagation
  - [ ] Verify SSL certificate is provisioned

## Documentation Checklist

### Update Documentation

- [ ] **Review and update README.md**
  - [ ] Project-specific information
  - [ ] Setup instructions
  - [ ] Environment variables
  - [ ] Deployment instructions

- [ ] **Update CHANGELOG.md**
  - [ ] Add your version
  - [ ] Document changes

- [ ] **Review docs/ directory**
  - [ ] Update ARCHITECTURE.md if you change structure
  - [ ] Update CONTRIBUTING.md with your guidelines
  - [ ] Update DEPLOYMENT.md with your process

## Testing Checklist

### Add Tests

- [ ] **Write tests for new features**

  ```bash
  # Create test file
  touch src/features/my-feature/__tests__/my-feature.service.test.ts
  ```

- [ ] **Run tests**

  ```bash
  npm test
  ```

- [ ] **Check coverage**

  ```bash
  npm run test:coverage
  ```

- [ ] **Ensure coverage meets threshold** (70%)

## Security Checklist

### Security Review

- [ ] **No secrets in code**
  - [ ] Check `.env` is in `.gitignore`
  - [ ] No API keys in code
  - [ ] No passwords in code

- [ ] **Environment variables secure**
  - [ ] All secrets in Railway variables
  - [ ] `.env.example` has no real values

- [ ] **Security headers configured**
  - [ ] Review `next.config.js` headers
  - [ ] Test with security scanner

- [ ] **Input validation**
  - [ ] All user input validated
  - [ ] Zod schemas for API inputs

## Customization Checklist

### Add Your Features

- [ ] **Create feature directory**

  ```bash
  mkdir -p src/features/my-feature/{components,__tests__}
  ```

- [ ] **Implement service**

  ```typescript
  // src/features/my-feature/my-feature.service.ts
  export class MyFeatureService {
    static async doSomething() {
      // Implementation
    }
  }
  ```

- [ ] **Create API route**

  ```bash
  mkdir -p src/app/api/my-feature
  touch src/app/api/my-feature/route.ts
  ```

- [ ] **Add tests**

  ```bash
  touch src/features/my-feature/__tests__/my-feature.service.test.ts
  ```

- [ ] **Update documentation**

## Monitoring Checklist

### Set Up Monitoring

- [ ] **Check Railway metrics**
  - [ ] CPU usage
  - [ ] Memory usage
  - [ ] Request count
  - [ ] Response times

- [ ] **Set up error tracking** (optional)
  - [ ] Sentry, LogRocket, or similar
  - [ ] Configure in Railway

- [ ] **Set up analytics** (optional)
  - [ ] Google Analytics, Plausible, or similar

## CI/CD Checklist

### GitHub Actions

- [ ] **Verify CI/CD pipeline**
  - [ ] Push to GitHub
  - [ ] Check Actions tab
  - [ ] Ensure all checks pass

- [ ] **Configure branch protection** (optional)
  - [ ] Require PR reviews
  - [ ] Require status checks
  - [ ] Require up-to-date branches

## 📦 Publishing Template Checklist

### Prepare for Publishing

- [ ] **Clean up repository**
  - [ ] Remove test data
  - [ ] Remove personal information
  - [ ] Update all documentation

- [ ] **Test deployment from scratch**
  - [ ] Clone fresh copy
  - [ ] Follow setup instructions
  - [ ] Deploy to Railway
  - [ ] Verify everything works

- [ ] **Create Railway template**
  - [ ] Go to Railway project settings
  - [ ] Click "Create Template"
  - [ ] Fill in template details
  - [ ] Submit for review

- [ ] **Update README with template ID**
  ```markdown
  [![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/your-template-id)
  ```

## Final Checks

### Before Going Live

- [ ] **All tests pass**
- [ ] **Build succeeds**
- [ ] **Health check works**
- [ ] **Documentation complete**
- [ ] **Environment variables set**
- [ ] **Domain configured** (if using custom domain)
- [ ] **Monitoring set up**
- [ ] **Error tracking configured** (if using)
- [ ] **Analytics configured** (if using)

### Post-Launch

- [ ] **Monitor logs** for errors
- [ ] **Check metrics** in Railway
- [ ] **Test all features** in production
- [ ] **Verify health checks** are passing
- [ ] **Check performance**
- [ ] **Gather feedback**

## Quick Start (TL;DR)

For experienced developers who want to get started immediately:

```bash
# 1. Clone and setup
git clone https://github.com/your-username/nextjs-railway-template.git
cd nextjs-railway-template
npm install
cp .env.example .env

# 2. Customize
# - Update package.json
# - Update README.md
# - Customize branding

# 3. Test locally
npm run dev
npm test
npm run build

# 4. Deploy to Railway
railway login --browserless
railway init
railway up

# 5. Verify
# Check https://your-app.railway.app/api/health
```

## Need Help?

- **Documentation**: Check `docs/` directory
- **Quick Reference**: See `QUICK_REFERENCE.md`
- **Setup Guide**: See `SETUP.md`
- **Issues**: Open GitHub issue
- **Railway**: https://discord.gg/railway

## You're Ready!

Once you've completed this checklist, you're ready to start building your application!

**Next Steps:**

1. Start adding your features in `src/features/`
2. Create API routes in `src/app/api/`
3. Write tests for your code
4. Deploy and iterate

For additional help, refer to the documentation in the `docs/` directory.
