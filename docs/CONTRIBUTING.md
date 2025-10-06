# Contributing Guide

Thank you for considering contributing to the Next.js Railway Template! This guide will help you get started.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Assume good intentions

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Git
- A code editor (VS Code recommended)

### Setup Development Environment

```bash
# Fork and clone the repository
git clone https://github.com/your-username/nextjs-railway-template.git
cd nextjs-railway-template

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

### Development Workflow

1. Create a new branch for your feature/fix
2. Make your changes following our coding standards
3. Write or update tests
4. Run tests and linting
5. Commit with a descriptive message
6. Push and create a pull request

## Coding Standards

### TypeScript

- Use strict TypeScript configuration
- Provide explicit types for function parameters and return values
- Avoid `any` type - use `unknown` if type is truly unknown
- Use type inference where appropriate

```typescript
// Good
function processData(data: UserData): ProcessedResult {
  return { ...data, processed: true };
}

// Avoid
function processData(data: any): any {
  return { ...data, processed: true };
}
```

### Code Organization

Follow Screaming Architecture principles:

```
src/
├── features/          # Business features
│   └── feature-name/
│       ├── feature.service.ts
│       ├── types.ts
│       ├── components/
│       └── __tests__/
├── core/             # Shared business logic
└── infrastructure/   # External integrations
```

### Naming Conventions

- **Files**: `kebab-case.ts` or `PascalCase.tsx` for components
- **Components**: `PascalCase`
- **Functions**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Types/Interfaces**: `PascalCase`

```typescript
// Components
export function UserProfile() {}

// Services
export class AuthService {}

// Functions
export function validateEmail(email: string) {}

// Constants
export const MAX_RETRY_ATTEMPTS = 3;

// Types
export interface UserData {}
```

### Code Style

We use ESLint and Prettier for code formatting:

```bash
# Format code
npm run format

# Check formatting
npm run format:check

# Lint code
npm run lint
```

### Git Commit Messages

Follow conventional commits:

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**

```
feat(health): add database health check

Add database connection check to health endpoint
to monitor database availability

Closes #123
```

```
fix(config): handle missing environment variables

Provide default values for optional config to prevent
crashes when environment variables are not set
```

## Testing

### Writing Tests

- Write tests for all business logic
- Test edge cases and error conditions
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)

```typescript
describe('HealthService', () => {
  describe('check', () => {
    it('should return healthy status when all checks pass', async () => {
      // Arrange
      const expectedStatus = 'healthy';

      // Act
      const result = await HealthService.check();

      // Assert
      expect(result.status).toBe(expectedStatus);
      expect(result.checks).toBeDefined();
    });

    it('should return unhealthy status when checks fail', async () => {
      // Test implementation
    });
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Coverage

- Aim for >80% coverage for business logic
- 100% coverage is not always necessary
- Focus on critical paths and edge cases

## Pull Request Process

### Before Submitting

1. **Update documentation** if you changed functionality
2. **Add tests** for new features
3. **Run all checks**:
   ```bash
   npm run type-check
   npm run lint
   npm run format:check
   npm test
   ```
4. **Update CHANGELOG.md** if applicable

### PR Description Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

How has this been tested?

## Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] Tests added/updated
- [ ] All tests pass
- [ ] No new warnings
```

### Review Process

1. Automated checks must pass
2. At least one maintainer approval required
3. Address review feedback
4. Squash commits if requested
5. Maintainer will merge when ready

## Feature Development

### Adding a New Feature

1. **Create feature directory**:

   ```
   src/features/my-feature/
   ├── my-feature.service.ts
   ├── types.ts
   ├── components/
   └── __tests__/
   ```

2. **Implement service**:

   ```typescript
   export class MyFeatureService {
     static async doSomething(): Promise<Result> {
       // Implementation
     }
   }
   ```

3. **Add API route**:

   ```typescript
   // src/app/api/my-feature/route.ts
   import { MyFeatureService } from '@/features/my-feature/my-feature.service';

   export async function GET() {
     const result = await MyFeatureService.doSomething();
     return NextResponse.json(result);
   }
   ```

4. **Write tests**:

   ```typescript
   describe('MyFeatureService', () => {
     it('should do something', async () => {
       // Test implementation
     });
   });
   ```

5. **Update documentation**:
   - Add feature to README.md
   - Document API endpoints
   - Update ARCHITECTURE.md if needed

## Documentation

### Code Comments

- Use JSDoc for public APIs
- Explain "why", not "what"
- Keep comments up to date

```typescript
/**
 * Validates user email address
 *
 * @param email - Email address to validate
 * @returns True if email is valid
 * @throws {ValidationError} If email format is invalid
 */
export function validateEmail(email: string): boolean {
  // Implementation
}
```

### Documentation Files

- **README.md**: Overview and quick start
- **ARCHITECTURE.md**: Architecture decisions
- **CONTRIBUTING.md**: This file
- **DEPLOYMENT.md**: Deployment instructions
- **RAILWAY.md**: Railway-specific documentation

## Getting Help

- **Questions**: Open a discussion on GitHub
- **Bugs**: Open an issue with reproduction steps
- **Features**: Open an issue to discuss before implementing
- **Security**: Email security@example.com (do not open public issue)

## Recognition

Contributors will be:

- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in documentation

Thank you for contributing!
