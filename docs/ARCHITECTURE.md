# Architecture Documentation

## Overview

This template follows **Screaming Architecture** principles, where the project structure clearly communicates the business intent of the application rather than being organized by technical layers.

## Core Principles

### 1. Screaming Architecture

The architecture "screams" what the application does, not what frameworks it uses:

```
src/
├── features/           # "This app has health checks and a home page"
│   ├── health/
│   └── home/
├── core/              # "These are the core business rules"
└── infrastructure/    # "These are external integrations"
```

### 2. Separation of Concerns

- **Features**: Business logic organized by domain
- **Core**: Shared business logic and types
- **Infrastructure**: External system integrations (Railway, databases, etc.)
- **App**: Next.js-specific routing and presentation

### 3. Dependency Rule

Dependencies flow inward:

- Infrastructure → Core
- Features → Core
- App → Features → Core

Core business logic never depends on infrastructure or frameworks.

## Directory Structure

### `/src/features`

Each feature is a self-contained module representing a business capability:

```
features/
├── health/
│   ├── health.service.ts      # Business logic
│   └── __tests__/             # Feature tests
└── home/
    ├── components/            # UI components
    │   ├── Hero.tsx
    │   ├── Features.tsx
    │   └── QuickStart.tsx
    └── __tests__/
```

**Guidelines:**

- Each feature should be independently deployable (in theory)
- Features communicate through well-defined interfaces
- Avoid direct dependencies between features
- Use core types for shared contracts

### `/src/core`

Shared business logic and types:

```
core/
├── config/
│   └── app.config.ts         # Configuration with validation
├── types/
│   └── api.types.ts          # Shared type definitions
└── utils/                    # Shared utilities
```

**Guidelines:**

- No framework dependencies
- Pure business logic
- Highly testable
- Reusable across features

### `/src/infrastructure`

External system integrations:

```
infrastructure/
├── railway/
│   └── railway.service.ts    # Railway-specific utilities
├── database/                 # Database adapters (when needed)
└── cache/                    # Cache adapters (when needed)
```

**Guidelines:**

- Implement adapter pattern
- Hide implementation details
- Easy to swap implementations
- Configuration-driven

### `/src/app`

Next.js App Router structure:

```
app/
├── api/                      # API routes
│   ├── health/
│   └── system/
├── layout.tsx                # Root layout
├── page.tsx                  # Home page
└── globals.css               # Global styles
```

**Guidelines:**

- Thin layer - delegates to features
- Handles HTTP concerns only
- No business logic
- Framework-specific code only

## Design Patterns

### 1. Service Pattern

Services encapsulate business logic:

```typescript
export class HealthService {
  static async check(): Promise<HealthCheckResponse> {
    // Business logic here
  }
}
```

### 2. Configuration Pattern

Type-safe configuration with validation:

```typescript
const configSchema = z.object({
  app: z.object({
    name: z.string(),
    version: z.string(),
  }),
});

export function loadAppConfig(): AppConfig {
  return configSchema.parse(config);
}
```

### 3. Adapter Pattern

Infrastructure adapters hide implementation details:

```typescript
export function getRailwayEnvironment(): RailwayEnvironment {
  return {
    isRailway: !!process.env.RAILWAY_ENVIRONMENT,
    environment: process.env.RAILWAY_ENVIRONMENT,
  };
}
```

## Data Flow

### Request Flow

```
HTTP Request
    ↓
App Router (app/api/*)
    ↓
Feature Service (features/*/service.ts)
    ↓
Core Logic (core/*)
    ↓
Infrastructure (infrastructure/*)
    ↓
External Systems
```

### Response Flow

```
External Systems
    ↓
Infrastructure Adapter
    ↓
Core Types
    ↓
Feature Service
    ↓
App Router
    ↓
HTTP Response
```

## Type Safety

### Type Hierarchy

```
Core Types (core/types/*)
    ↑
Feature Types (features/*/types.ts)
    ↑
API Types (app/api/*)
```

### Validation Strategy

1. **Input Validation**: Use Zod schemas at boundaries
2. **Type Inference**: Leverage TypeScript's type inference
3. **Runtime Checks**: Validate external data
4. **Compile-time Safety**: Use strict TypeScript settings

## Testing Strategy

### Unit Tests

Test business logic in isolation:

```typescript
describe('HealthService', () => {
  it('should return healthy status', async () => {
    const result = await HealthService.check();
    expect(result.status).toBe('healthy');
  });
});
```

### Integration Tests

Test feature integration:

```typescript
describe('Health API', () => {
  it('should return 200 for healthy service', async () => {
    const response = await fetch('/api/health');
    expect(response.status).toBe(200);
  });
});
```

## Scalability Considerations

### Adding New Features

1. Create feature directory: `src/features/new-feature/`
2. Implement service: `new-feature.service.ts`
3. Add types if needed: `types.ts`
4. Create API route: `src/app/api/new-feature/route.ts`
5. Add tests: `__tests__/`

### Adding Infrastructure

1. Create adapter: `src/infrastructure/service-name/`
2. Define interface in core
3. Implement adapter
4. Configure in `core/config/`

### Performance Optimization

- Use Next.js caching strategies
- Implement service-level caching
- Optimize database queries
- Use CDN for static assets
- Monitor with Railway metrics

## Security Best Practices

1. **Environment Variables**: Never commit secrets
2. **Input Validation**: Validate all external input
3. **Security Headers**: Configured in `next.config.js`
4. **Type Safety**: Prevent runtime errors
5. **Error Handling**: Don't leak sensitive information

## Monitoring and Observability

### Health Checks

- `/api/health` - Basic health check
- `/api/system` - Detailed system info

### Logging Strategy

```typescript
// Structured logging
console.log({
  level: 'info',
  message: 'Request processed',
  metadata: { requestId, duration },
});
```

### Metrics

- Response times
- Error rates
- Resource usage
- Railway-provided metrics

## Migration Guide

### From Traditional Next.js

1. Move page logic to features
2. Extract business logic to services
3. Create core types
4. Implement infrastructure adapters
5. Update imports to use path aliases

### Adding Database

1. Create database adapter in `infrastructure/database/`
2. Define repository interfaces in core
3. Implement repositories
4. Use in feature services
5. Add connection pooling and error handling

## Best Practices

1. **Keep Features Independent**: Minimize coupling between features
2. **Use Path Aliases**: Import with `@/features/*`, `@/core/*`
3. **Type Everything**: Leverage TypeScript fully
4. **Test Business Logic**: Focus on core and features
5. **Document Decisions**: Update this file when architecture changes

## Resources

- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Screaming Architecture](https://blog.cleancoder.com/uncle-bob/2011/09/30/Screaming-Architecture.html)
- [Next.js Documentation](https://nextjs.org/docs)
- [Railway Documentation](https://docs.railway.app/)
