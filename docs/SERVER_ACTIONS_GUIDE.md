# Server Actions Architecture Guide

## Overview

This project uses **Next.js Server Actions** for server-side business logic, following modern Next.js 15+ best practices while maintaining our Screaming Architecture principles.

## Why Server Actions?

### Benefits Over API Routes

1. **Type Safety**: Direct function calls with full TypeScript support
2. **Simplified Code**: No need for separate API routes and fetch calls
3. **Progressive Enhancement**: Forms work without JavaScript
4. **Better Performance**: Reduced client-side JavaScript bundle
5. **Security**: Server-only code with no client exposure
6. **Better-Auth Ready**: Aligns perfectly with better-auth patterns

### Architecture Alignment

Server actions maintain our screaming architecture by keeping business logic in `features/` rather than scattering it across API routes.

```
src/features/auth/
├── actions/           # Server-side business logic
├── components/        # Client-side UI
├── lib/              # Shared utilities
└── types/            # Validation schemas
```

## Implementation Pattern

### 1. Shared Validation Schema

**Location**: `src/features/auth/types/auth.types.ts`

```typescript
import { z } from 'zod';

export const signupSchema = z
  .object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type SignupFormData = z.infer<typeof signupSchema>;
```

**Key Points**:

- Single source of truth for validation
- Used by both client and server
- TypeScript types inferred from schema
- Clear, user-friendly error messages

### 2. Server Action

**Location**: `src/features/auth/actions/signup.action.ts`

```typescript
'use server';

import { signupSchema } from '../types/auth.types';
import { hashPassword } from '../lib/password';

export type SignupActionState = {
  success: boolean;
  message: string;
  errors?: {
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
};

export async function signupAction(
  prevState: SignupActionState | null,
  formData: FormData
): Promise<SignupActionState> {
  try {
    // Extract and validate
    const rawFormData = {
      email: formData.get('email'),
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword'),
    };

    const validationResult = signupSchema.safeParse(rawFormData);

    if (!validationResult.success) {
      return {
        success: false,
        message: 'Validation failed',
        errors: validationResult.error.flatten().fieldErrors,
      };
    }

    // Business logic
    const { email, password } = validationResult.data;
    const hashedPassword = await hashPassword(password);

    // TODO: Database operations
    // await db.user.create({ ... });

    return {
      success: true,
      message: 'Account created successfully!',
    };
  } catch (error) {
    return {
      success: false,
      message: 'An unexpected error occurred',
    };
  }
}
```

**Key Points**:

- `'use server'` directive at the top
- Accepts `FormData` from client
- Validates with Zod schema
- Returns structured response
- All sensitive operations server-side only

### 3. Client Form Component

**Location**: `src/features/auth/components/SignupForm.tsx`

```typescript
'use client';

import { useActionState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { signupSchema, type SignupFormData } from '../types/auth.types';
import { signupAction } from '../actions';

export function SignupForm() {
  const router = useRouter();
  const { toast } = useToast();

  // Server action integration
  const [state, formAction, isPending] = useActionState(signupAction, null);

  // Client-side validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  // Handle success
  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      setTimeout(() => router.push('/login'), 1500);
    }
  }, [state?.success, state?.message, router, toast]);

  // Submit handler
  const onSubmit = async (data: SignupFormData) => {
    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('password', data.password);
    formData.append('confirmPassword', data.confirmPassword);
    formAction(formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields with both client and server error handling */}
    </form>
  );
}
```

**Key Points**:

- `'use client'` directive for client components
- `useActionState` connects to server action
- `react-hook-form` provides instant client validation
- Toast notifications for user feedback
- Handles both client and server errors

### 4. Toast Provider Setup

**Location**: `src/app/layout.tsx`

```typescript
import { Toaster } from '@/components/ui/toaster';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
```

## User Flow

1. **User types** → Instant client-side validation feedback
2. **User submits** → Client validation runs first
3. **Validation fails** → Prevent submission, show errors
4. **Validation passes** → Submit to server action
5. **Server validates** → Double-check with same schema
6. **Server processes** → Hash password, database operations
7. **Success** → Toast notification → Redirect
8. **Failure** → Display server error inline

## Security Best Practices

### Password Hashing

**Location**: `src/features/auth/lib/password.ts`

```typescript
import bcrypt from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
```

### Never Expose Sensitive Data

- ✅ Password hashing happens server-side only
- ✅ Database operations in server actions only
- ✅ Validation on both client and server
- ✅ Generic error messages to prevent enumeration
- ✅ No sensitive data in client bundles

## Testing Strategy

### Unit Tests for Server Actions

```typescript
import { signupAction } from '../signup.action';

describe('signupAction', () => {
  it('should validate email format', async () => {
    const formData = new FormData();
    formData.append('email', 'invalid-email');
    formData.append('password', 'password123');
    formData.append('confirmPassword', 'password123');

    const result = await signupAction(null, formData);

    expect(result.success).toBe(false);
    expect(result.errors?.email).toBeDefined();
  });

  it('should hash password before storage', async () => {
    // Test password hashing logic
  });
});
```

### Integration Tests for Forms

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { SignupForm } from '../SignupForm';

describe('SignupForm', () => {
  it('should show client-side validation errors', async () => {
    render(<SignupForm />);

    const emailInput = screen.getByLabelText(/email/i);
    fireEvent.change(emailInput, { target: { value: 'invalid' } });
    fireEvent.blur(emailInput);

    expect(await screen.findByText(/invalid email/i)).toBeInTheDocument();
  });
});
```

## Migration from API Routes

### Before (API Routes)

```typescript
// Client
const response = await fetch('/api/auth/signup', {
  method: 'POST',
  body: JSON.stringify(data),
});

// Server (API Route)
export async function POST(request: Request) {
  const body = await request.json();
  // ... validation and logic
}
```

### After (Server Actions)

```typescript
// Client
const [state, formAction] = useActionState(signupAction, null);
formAction(formData);

// Server (Server Action)
export async function signupAction(prevState, formData) {
  // ... validation and logic
}
```

## Better-Auth Integration Path

When you're ready to integrate better-auth:

1. **Keep the schemas**: Your Zod schemas can be reused
2. **Replace server actions**: Swap custom actions with better-auth's built-in ones
3. **Update forms**: Minimal changes to form components
4. **Add session management**: Better-auth handles this automatically
5. **Keep the patterns**: Client validation + server actions pattern remains

Example with better-auth:

```typescript
import { auth } from '@/lib/auth'; // better-auth instance

// Replace custom action with better-auth
const [state, formAction] = useActionState(auth.api.signUp, null);
```

## Best Practices

1. **Always validate on both client and server**
2. **Use the same Zod schema for consistency**
3. **Keep server actions in features/ directory**
4. **Return structured responses with clear messages**
5. **Handle errors gracefully with user-friendly messages**
6. **Use toast notifications for feedback**
7. **Implement loading states with isPending**
8. **Test both client and server logic**

## Resources

- [Next.js Server Actions Documentation](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [React useActionState Hook](https://react.dev/reference/react/useActionState)
- [Better Auth Documentation](https://www.better-auth.com/)
- [Zod Validation](https://zod.dev/)
