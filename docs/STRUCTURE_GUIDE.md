# Project Structure Guide

## Screaming Architecture + Next.js App Router

This project combines **Screaming Architecture** (business-focused organization) with **Next.js App Router** (file-based routing).

## The Two-Layer Approach

### Layer 1: Routing (`src/app/`)

**Purpose:** Next.js routing - thin wrappers only

```
src/app/
├── login/
│   └── page.tsx              ← Imports LoginForm from features/auth
├── signup/
│   └── page.tsx              ← Imports SignupForm from features/auth
├── dashboard/
│   └── page.tsx              ← Imports Dashboard from features/dashboard
├── api/
│   └── auth/
│       ├── login/route.ts    ← Imports auth service from features/auth
│       └── signup/route.ts   ← Imports auth service from features/auth
└── page.tsx                  ← Imports Hero, Features from features/home
```

**Rules:**

- ✅ Import components from `features/`
- ✅ Handle routing and HTTP concerns
- ❌ No business logic
- ❌ No complex components
- ❌ No state management

### Layer 2: Features (`src/features/`)

**Purpose:** Business capabilities - where the real code lives

```
src/features/
├── auth/                     ← Authentication feature
│   ├── components/
│   │   ├── LoginForm.tsx     ← Full component with logic
│   │   ├── SignupForm.tsx
│   │   └── ...
│   ├── services/
│   │   └── auth.service.ts   ← Business logic
│   ├── types/
│   │   └── auth.types.ts     ← Zod schemas, TypeScript types
│   └── __tests__/
│       └── auth.test.ts
├── dashboard/                ← Dashboard feature
│   ├── components/
│   │   ├── DashboardLayout.tsx
│   │   └── DashboardOverview.tsx
│   └── __tests__/
└── home/                     ← Home page feature
    ├── components/
    │   ├── Hero.tsx
    │   ├── Features.tsx
    │   └── QuickStart.tsx
    └── __tests__/
```

**Rules:**

- ✅ All business logic here
- ✅ Self-contained features
- ✅ Can be tested independently
- ✅ Reusable components
- ❌ No direct feature-to-feature dependencies

## Example: Login Flow

### ❌ WRONG (Business logic in app/)

```typescript
// src/app/login/page.tsx - DON'T DO THIS
'use client';
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const handleSubmit = async () => {
    // Business logic here - WRONG!
  };
  return <form>...</form>;
}
```

### ✅ CORRECT (Thin wrapper in app/, logic in features/)

```typescript
// src/app/login/page.tsx - Thin wrapper
import { LoginForm } from '@/features/auth/components/LoginForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoginForm />
    </div>
  );
}

// src/features/auth/components/LoginForm.tsx - Real component
'use client';
export function LoginForm() {
  const [email, setEmail] = useState('');
  const handleSubmit = async () => {
    // Business logic here - CORRECT!
  };
  return <form>...</form>;
}
```

## Complete Structure

```
src/
├── app/                          # Next.js routing (THIN LAYER)
│   ├── login/page.tsx            # Renders LoginForm
│   ├── signup/page.tsx           # Renders SignupForm
│   ├── dashboard/page.tsx        # Renders Dashboard
│   ├── api/auth/*/route.ts       # API endpoints
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
│
├── features/                     # Business capabilities (THICK LAYER)
│   ├── auth/                     # Authentication feature
│   │   ├── components/           # Auth UI components
│   │   ├── services/             # Auth business logic
│   │   ├── types/                # Auth types & schemas
│   │   └── __tests__/            # Auth tests
│   ├── dashboard/                # Dashboard feature
│   │   ├── components/
│   │   └── __tests__/
│   └── home/                     # Home page feature
│       ├── components/
│       └── __tests__/
│
├── core/                         # Shared business logic
│   ├── config/                   # App configuration
│   ├── types/                    # Shared types
│   └── utils/                    # Shared utilities
│
├── infrastructure/               # External integrations
│   ├── railway/                  # Railway-specific code
│   ├── database/                 # Database adapters
│   └── cache/                    # Cache adapters
│
├── components/                   # Shared UI components
│   └── ui/                       # shadcn/ui components
│
├── lib/                          # Framework utilities
│   └── utils.ts                  # Helper functions
│
└── hooks/                        # Shared React hooks
    └── use-mobile.tsx
```

## Why This Structure?

### 1. **Screaming Architecture**

When you look at `src/features/`, you immediately know what the app does:

- Authentication
- Dashboard
- Home page

### 2. **Next.js Compatibility**

`src/app/` follows Next.js conventions for routing, but stays thin.

### 3. **Testability**

Features are self-contained and can be tested independently.

### 4. **Maintainability**

Business logic is organized by capability, not by technical layer.

### 5. **Scalability**

New features are added as new directories in `features/`, not scattered across the codebase.

## Adding a New Feature

### Step 1: Create feature directory

```bash
mkdir -p src/features/my-feature/{components,services,types,__tests__}
```

### Step 2: Create components and logic

```typescript
// src/features/my-feature/components/MyComponent.tsx
export function MyComponent() {
  // Component logic here
}

// src/features/my-feature/services/my-feature.service.ts
export class MyFeatureService {
  static async doSomething() {
    // Business logic here
  }
}

// src/features/my-feature/types/my-feature.types.ts
export const mySchema = z.object({
  // Zod schema here
});
```

### Step 3: Create page route (if needed)

```typescript
// src/app/my-feature/page.tsx
import { MyComponent } from '@/features/my-feature/components/MyComponent';

export default function MyFeaturePage() {
  return <MyComponent />;
}
```

### Step 4: Create API route (if needed)

```typescript
// src/app/api/my-feature/route.ts
import { MyFeatureService } from '@/features/my-feature/services/my-feature.service';

export async function GET() {
  const result = await MyFeatureService.doSomething();
  return Response.json(result);
}
```

## Key Takeaways

1. **`src/app/`** = Routing layer (thin wrappers)
2. **`src/features/`** = Business logic (where the code lives)
3. **`src/core/`** = Shared business logic
4. **`src/infrastructure/`** = External integrations
5. **`src/components/ui/`** = Shared UI components (shadcn/ui)

This structure gives you the best of both worlds:

- Next.js App Router for routing
- Screaming Architecture for business logic organization
