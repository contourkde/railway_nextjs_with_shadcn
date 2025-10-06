# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-10-01

### Added

- Initial release of Next.js Railway Template
- Screaming Architecture implementation with feature-based structure
- TypeScript configuration with strict mode
- Railway deployment optimization with Nixpacks
- Health check endpoints (`/api/health`, `/api/system`)
- Comprehensive documentation (README, ARCHITECTURE, CONTRIBUTING, DEPLOYMENT, RAILWAY)
- GitHub Actions CI/CD workflow
- ESLint and Prettier configuration
- Husky pre-commit hooks
- Tailwind CSS integration
- Environment variable validation with Zod
- Security headers configuration
- Error handling patterns
- Testing setup with Jest
- Augment workspace rules and project guidelines
- MIT License

### Features

- **Core Application**
  - Next.js 14 with App Router
  - React 18
  - TypeScript 5.5
  - Tailwind CSS 3.4

- **Railway Integration**
  - `railway.json` configuration
  - `nixpacks.toml` optimization
  - Health check endpoint
  - Automatic environment variable handling
  - Restart policy configuration

- **Architecture**
  - Feature-based directory structure
  - Service pattern for business logic
  - Configuration management with validation
  - Infrastructure adapters
  - Type-safe API responses

- **Developer Experience**
  - ESLint with TypeScript support
  - Prettier code formatting
  - Husky Git hooks
  - Lint-staged for pre-commit checks
  - Path aliases for imports
  - Comprehensive documentation

- **Testing**
  - Jest configuration
  - Testing utilities setup
  - Example tests for health service
  - Coverage reporting

- **Documentation**
  - README with quick start guide
  - Architecture documentation
  - Contributing guidelines
  - Deployment guide
  - Railway best practices
  - Augment AI guidelines

### Configuration

- Node.js 18+ required
- npm 9+ required
- Strict TypeScript configuration
- Security headers enabled
- Standalone output for Railway

## [2.0.0] - 2025-01-10

### Major Version Upgrade

This release upgrades the entire stack to the latest versions, including Next.js 15, React 19, Tailwind CSS 4, and other major dependencies.

### Breaking Changes

- **Next.js**: Upgraded from 14.2.33 to 15.5.4
  - Removed deprecated `swcMinify` option (now enabled by default)
  - Changed default caching behavior for `fetch()` requests

- **React**: Upgraded from 18.3.1 to 19.2.0
  - Migrated from `useFormState` (react-dom) to `useActionState` (react)
  - Removed `useTransition` wrapper for server actions

- **Tailwind CSS**: Upgraded from 3.4.18 to 4.1.14
  - Migrated to CSS-based configuration using `@theme` directive
  - Updated PostCSS plugin to `@tailwindcss/postcss`
  - Simplified `tailwind.config.ts` (configuration now in CSS)

- **Zod**: Upgraded from 3.25.76 to 4.1.11
  - Updated error property from `errors` to `issues`

- **ESLint**: Upgraded from 8.57.1 to 9.37.0
  - Stricter unused variables rule (requires `_` prefix for type-only variables)

### Added

- **Theme System**
  - Installed `next-themes` package for theme management
  - Created `ThemeProvider` component for light/dark mode support
  - Created `ThemeToggle` component with sun/moon icons
  - Added sticky header with navigation and theme toggle
  - Enhanced Hero component with improved amber gradient visibility

- **Documentation**
  - `docs/PACKAGE_UPDATE_STRATEGY.md` - Comprehensive package update analysis
  - `docs/PACKAGE_UPDATE_SUMMARY.md` - Quick reference guide
  - `docs/FUTURE_REACT_19_MIGRATION.md` - React 19 migration guide
  - `docs/BREAKING_CHANGES_COMPARISON.md` - Visual comparison of breaking changes
  - `docs/THEME_SETUP_COMPLETE.md` - Theme setup guide
  - `docs/MIGRATION_TO_V15_COMPLETE.md` - Complete migration guide
  - `docs/REACT_19_MIGRATION_COMPLETE.md` - React 19 migration completion guide
  - `docs/REACT_19_BEFORE_AFTER.md` - Side-by-side code comparison
  - `scripts/safe-update.sh` - Automated safe update script with rollback

### Changed

- **Configuration Files**
  - Updated `next.config.js` - Removed deprecated `swcMinify` option
  - Updated `postcss.config.js` - Changed to `@tailwindcss/postcss` plugin
  - Updated `tailwind.config.ts` - Simplified for Tailwind v4 (config now in CSS)
  - Updated `src/app/globals.css` - Added `@theme` directive and color tokens
  - Updated `src/app/layout.tsx` - Added ThemeProvider wrapper
  - Updated `src/app/page.tsx` - Added header and enhanced sections

- **React 19 Migration** (5 components)
  - `src/features/auth/components/SignupForm.tsx`
  - `src/features/auth/components/LoginForm.tsx`
  - `src/features/auth/components/ForgotPasswordForm.tsx`
  - `src/features/auth/components/ResetPasswordForm.tsx`
  - `src/features/auth/components/ValidateEmailForm.tsx`
  - Changed from `useFormState` (react-dom) to `useActionState` (react)
  - Removed `useTransition` hook usage
  - Removed `startTransition` wrapper around form actions
  - Updated to use built-in `isPending` from `useActionState`

- **Bug Fixes**
  - Fixed Zod error handling in `src/core/config/app.config.ts`
  - Fixed ESLint unused vars in `src/hooks/use-toast.ts`
  - Fixed theme not displaying (added theme provider and toggle)

- **License**
  - Updated from custom BSL 1.1 to MIT License with Attribution
  - Updated copyright year to 2025
  - Updated copyright holder to "ContourKDE and Next.js Railway Template Contributors"
  - Simplified license terms for better clarity and open-source compatibility
  - Added clear attribution requirements for public projects
  - Removed confusing commercial use restrictions

### Performance

- **Bundle Size Improvements**
  - Auth pages reduced by ~0.11 kB total
  - Removed 20 lines of code across auth components
  - More efficient React 19 `useActionState` implementation

### Dependencies

- **Major Updates**
  - `next`: 14.2.33 → 15.5.4
  - `react`: 18.3.1 → 19.2.0
  - `react-dom`: 18.3.1 → 19.2.0
  - `tailwindcss`: 3.4.18 → 4.1.14
  - `zod`: 3.25.76 → 4.1.11
  - `eslint`: 8.57.1 → 9.37.0
  - `typescript`: 5.5.0 → 5.9.3
  - `@types/node`: 20.19.19 → 24.7.0

- **New Dependencies**
  - `@tailwindcss/postcss`: 4.1.14
  - `next-themes`: Latest

- **Minor Updates**
  - `eslint-config-prettier`: 9.1.2 → 10.1.8
  - `lint-staged`: 15.5.2 → 16.2.3
  - `@typescript-eslint/eslint-plugin`: 7.18.0 → 8.45.0
  - `@typescript-eslint/parser`: 7.18.0 → 8.45.0

### Migration Guide

For detailed migration instructions, see:

- `docs/MIGRATION_TO_V15_COMPLETE.md` - Complete Next.js 15 migration guide
- `docs/REACT_19_MIGRATION_COMPLETE.md` - React 19 migration guide
- `docs/REACT_19_BEFORE_AFTER.md` - Code comparison examples

### Testing

- ✅ All builds passing
- ✅ No TypeScript errors
- ✅ No ESLint warnings
- ✅ No React deprecation warnings
- ✅ All auth flows working correctly
- ✅ Theme toggle working in light/dark modes
- ✅ Amber theme colors displaying correctly

### Bug Fixes (Railway Deployment)

- **Railway Deployment - server.js Not Found (CRITICAL FIX)**
  - **Issue**: `Error: Cannot find module '/app/server.js'` causing deployment failures
  - **Root Cause**: Railway's Nixpacks does NOT automatically copy Next.js standalone build to app root
  - **Solution**: Updated `nixpacks.toml` to explicitly copy `.next/standalone/*` to `/app/` during build phase
  - **Changes**:
    - Updated `nixpacks.toml` build phase to copy standalone files to root
    - Added commands to preserve static files and public folder
    - Added debug output to verify server.js exists after build
    - Fixed `railway.json` start command to use `node server.js`
    - Updated `scripts/start-with-logging.js` to check multiple server paths
  - **Documentation**:
    - Added `docs/RAILWAY_DEPLOYMENT_FIX.md` - Initial troubleshooting guide
    - Added `docs/RAILWAY_DEPLOYMENT_FIX_V2.md` - Complete fix with step-by-step explanation

### Known Issues

None. All migration and deployment issues have been resolved.

---

## [Unreleased]

### Planned

- Database integration examples
- Authentication examples with better-auth
- API rate limiting
- Monitoring and observability setup
- Performance optimization guides
- More comprehensive test coverage
- Storybook integration
- E2E testing setup
- ESLint 9 flat config migration (optional)

---

## Release Notes

### Version 1.0.0

This is the initial production-ready release of the Next.js Railway Template. It provides a solid foundation for building and deploying Next.js applications on Railway with best practices and modern architecture patterns.

**Key Highlights:**

1. **Production Ready**: Includes security headers, error handling, health checks, and monitoring
2. **Railway Optimized**: Pre-configured for seamless Railway deployment with Nixpacks
3. **Screaming Architecture**: Clear, maintainable structure that communicates business intent
4. **Type Safe**: Strict TypeScript configuration with comprehensive type coverage
5. **Developer Friendly**: ESLint, Prettier, Husky, and comprehensive documentation
6. **Well Documented**: Extensive documentation covering architecture, deployment, and best practices

**Getting Started:**

Deploy to Railway with one click or clone the repository and start building your application following the Screaming Architecture pattern.

**Feedback Welcome:**

This is the first release, and we welcome feedback, bug reports, and feature requests. Please open an issue on GitHub or contribute to the project.

---

For more information, see the [README](./README.md) and [documentation](./docs/).
