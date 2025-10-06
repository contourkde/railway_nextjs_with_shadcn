# Directory Structure

Complete directory structure of the Next.js Railway Template.

```
nextjs-railway-template/
│
├── .augment/                           # Augment AI Configuration
│   ├── workspace-rules.md              # AI assistant guidelines for this project
│   └── project-guidelines.md           # Development patterns and examples
│
├── .github/                            # GitHub Configuration
│   ├── workflows/
│   │   └── ci.yml                      # CI/CD pipeline (lint, test, build)
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md               # Bug report template
│   │   └── feature_request.md          # Feature request template
│   ├── pull_request_template.md        # Pull request template
│   └── dependabot.yml                  # Automated dependency updates
│
├── .husky/                             # Git Hooks
│   └── pre-commit                      # Pre-commit checks (lint-staged)
│
├── .vscode/                            # VS Code Configuration
│   ├── settings.json                   # Editor settings (format on save, etc.)
│   └── extensions.json                 # Recommended extensions
│
├── docs/                               # Documentation
│   ├── ARCHITECTURE.md                 # Architecture patterns and principles
│   ├── CONTRIBUTING.md                 # Contribution guidelines
│   ├── DEPLOYMENT.md                   # Deployment instructions
│   └── RAILWAY.md                      # Railway-specific best practices
│
├── public/                             # Static Assets
│   └── (add your static files here)   # Images, fonts, etc.
│
├── src/                                # Source Code
│   │
│   ├── app/                            # Next.js App Router
│   │   ├── api/                        # API Routes
│   │   │   ├── health/
│   │   │   │   └── route.ts            # Health check endpoint (GET /api/health)
│   │   │   └── system/
│   │   │       └── route.ts            # System info endpoint (GET /api/system)
│   │   ├── layout.tsx                  # Root layout with metadata
│   │   ├── page.tsx                    # Home page
│   │   └── globals.css                 # Global styles (Tailwind directives)
│   │
│   ├── core/                           # Core Business Logic
│   │   ├── config/                     # Configuration Management
│   │   │   ├── app.config.ts           # Type-safe app configuration with Zod
│   │   │   └── __tests__/
│   │   │       └── app.config.test.ts  # Configuration tests
│   │   └── types/                      # Shared Type Definitions
│   │       └── api.types.ts            # Standard API response types
│   │
│   ├── features/                       # Business Features (Screaming Architecture)
│   │   ├── health/                     # Health Check Feature
│   │   │   ├── health.service.ts       # Health check business logic
│   │   │   └── __tests__/
│   │   │       └── health.service.test.ts  # Health service tests
│   │   └── home/                       # Home Page Feature
│   │       └── components/             # Home page components
│   │           ├── Hero.tsx            # Hero section
│   │           ├── Features.tsx        # Features showcase
│   │           └── QuickStart.tsx      # Quick start guide
│   │
│   └── infrastructure/                 # External Integrations
│       └── railway/                    # Railway-Specific Utilities
│           └── railway.service.ts      # Railway environment detection
│
├── .env.example                        # Environment Variables Template
├── .eslintrc.json                      # ESLint Configuration
├── .gitignore                          # Git Ignore Rules
├── .prettierrc                         # Prettier Configuration
├── .prettierignore                     # Prettier Ignore Rules
│
├── CHANGELOG.md                        # Version History
├── DIRECTORY_STRUCTURE.md              # This file
├── IMPLEMENTATION_SUMMARY.md           # Implementation summary
├── LICENSE                             # MIT License
├── PROJECT_SUMMARY.md                  # Project overview
├── QUICK_REFERENCE.md                  # Quick reference guide
├── README.md                           # Main documentation
├── SETUP.md                            # Setup guide
│
├── jest.config.js                      # Jest Configuration
├── jest.setup.js                       # Jest Setup File
├── next.config.js                      # Next.js Configuration
├── nixpacks.toml                       # Nixpacks Build Configuration
├── package.json                        # Dependencies and Scripts
├── postcss.config.js                   # PostCSS Configuration
├── railway.json                        # Railway Deployment Configuration
├── tailwind.config.ts                  # Tailwind CSS Configuration
└── tsconfig.json                       # TypeScript Configuration
```

## Directory Purposes

### Root Level

| Directory/File | Purpose                                              |
| -------------- | ---------------------------------------------------- |
| `.augment/`    | Augment AI configuration and guidelines              |
| `.github/`     | GitHub-specific configuration (workflows, templates) |
| `.husky/`      | Git hooks for code quality                           |
| `.vscode/`     | VS Code editor configuration                         |
| `docs/`        | Comprehensive project documentation                  |
| `public/`      | Static assets served directly                        |
| `src/`         | All source code                                      |

### Source Code (`src/`)

| Directory         | Purpose                                    | Example                                   |
| ----------------- | ------------------------------------------ | ----------------------------------------- |
| `app/`            | Next.js App Router (routes, layouts)       | `app/page.tsx`, `app/api/health/route.ts` |
| `core/`           | Shared business logic and types            | `core/config/`, `core/types/`             |
| `features/`       | Business features (Screaming Architecture) | `features/health/`, `features/home/`      |
| `infrastructure/` | External system integrations               | `infrastructure/railway/`                 |

### Feature Structure

Each feature follows this pattern:

```
features/
└── feature-name/
    ├── feature-name.service.ts     # Business logic
    ├── types.ts                    # Feature-specific types (optional)
    ├── components/                 # UI components (optional)
    │   ├── Component1.tsx
    │   └── Component2.tsx
    └── __tests__/                  # Tests
        ├── feature-name.service.test.ts
        └── components/
            └── Component1.test.tsx
```

## File Naming Conventions

### TypeScript/JavaScript Files

- **Services**: `kebab-case.service.ts` (e.g., `health.service.ts`)
- **Components**: `PascalCase.tsx` (e.g., `Hero.tsx`)
- **Types**: `kebab-case.types.ts` (e.g., `api.types.ts`)
- **Config**: `kebab-case.config.ts` (e.g., `app.config.ts`)
- **Tests**: `*.test.ts` or `*.test.tsx`
- **API Routes**: `route.ts` (Next.js convention)

### Configuration Files

- **JavaScript**: `kebab-case.js` (e.g., `next.config.js`)
- **TypeScript**: `kebab-case.ts` (e.g., `tailwind.config.ts`)
- **JSON**: `kebab-case.json` or `.filename` (e.g., `.eslintrc.json`)
- **Markdown**: `UPPERCASE.md` or `kebab-case.md`

## Import Path Aliases

The project uses TypeScript path aliases for clean imports:

```typescript
// Instead of: import { config } from '../../../core/config/app.config'
import { config } from '@/core/config/app.config';

// Available aliases:
import { ... } from '@/features/...';
import { ... } from '@/core/...';
import { ... } from '@/infrastructure/...';
```

## Adding New Files

### New Feature

```bash
# Create feature structure
mkdir -p src/features/my-feature/{components,__tests__}

# Create files
touch src/features/my-feature/my-feature.service.ts
touch src/features/my-feature/types.ts
touch src/features/my-feature/__tests__/my-feature.service.test.ts
```

### New API Route

```bash
# Create API route
mkdir -p src/app/api/my-endpoint
touch src/app/api/my-endpoint/route.ts
```

### New Component

```bash
# Create component
touch src/features/my-feature/components/MyComponent.tsx
touch src/features/my-feature/components/__tests__/MyComponent.test.tsx
```

## File Size Guidelines

- **Services**: Keep under 200 lines, split if larger
- **Components**: Keep under 150 lines, split into smaller components
- **Config**: Keep focused, one config per file
- **Tests**: One test file per source file

## Documentation Files

| File                        | Purpose                          |
| --------------------------- | -------------------------------- |
| `README.md`                 | Main documentation, quick start  |
| `SETUP.md`                  | Detailed setup instructions      |
| `QUICK_REFERENCE.md`        | Quick reference for common tasks |
| `PROJECT_SUMMARY.md`        | Comprehensive project overview   |
| `IMPLEMENTATION_SUMMARY.md` | Implementation details           |
| `DIRECTORY_STRUCTURE.md`    | This file                        |
| `CHANGELOG.md`              | Version history                  |
| `docs/ARCHITECTURE.md`      | Architecture patterns            |
| `docs/CONTRIBUTING.md`      | Contribution guidelines          |
| `docs/DEPLOYMENT.md`        | Deployment instructions          |
| `docs/RAILWAY.md`           | Railway best practices           |

## Hidden Files/Directories

These are hidden by default (start with `.`):

- `.augment/` - Augment AI configuration
- `.github/` - GitHub configuration
- `.husky/` - Git hooks
- `.vscode/` - VS Code settings
- `.env` - Environment variables (not committed)
- `.env.example` - Environment variables template (committed)
- `.eslintrc.json` - ESLint configuration
- `.gitignore` - Git ignore rules
- `.prettierrc` - Prettier configuration
- `.prettierignore` - Prettier ignore rules

## Generated Directories (Not Committed)

These are generated and excluded from Git:

- `node_modules/` - Dependencies
- `.next/` - Next.js build output
- `out/` - Next.js export output
- `coverage/` - Test coverage reports
- `dist/` - Distribution builds

## Key Files Explained

### Configuration

- **`package.json`**: Dependencies, scripts, project metadata
- **`tsconfig.json`**: TypeScript compiler configuration
- **`next.config.js`**: Next.js framework configuration
- **`railway.json`**: Railway deployment configuration
- **`nixpacks.toml`**: Nixpacks build configuration

### Code Quality

- **`.eslintrc.json`**: Linting rules
- **`.prettierrc`**: Code formatting rules
- **`jest.config.js`**: Testing configuration

### Styling

- **`tailwind.config.ts`**: Tailwind CSS configuration
- **`postcss.config.js`**: PostCSS configuration
- **`src/app/globals.css`**: Global styles

### Git

- **`.gitignore`**: Files to exclude from Git
- **`.husky/pre-commit`**: Pre-commit hooks

## Navigation Tips

1. **Start with README.md** for overview
2. **Check SETUP.md** for setup instructions
3. **Use QUICK_REFERENCE.md** for common tasks
4. **Read docs/ARCHITECTURE.md** to understand structure
5. **Explore src/features/** to see examples
6. **Check .augment/** for AI development guidelines

---

**Tip**: Use your IDE's file explorer or `tree` command to visualize this structure!
