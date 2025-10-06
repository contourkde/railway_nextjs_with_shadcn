# Server Actions Quick Start Guide

## 🚀 Quick Reference

### Creating a New Server Action

**1. Define Zod Schema** (`features/[domain]/types/`)

```typescript
import { z } from 'zod';

export const mySchema = z.object({
  field: z.string().min(1, 'Field is required'),
});

export type MyFormData = z.infer<typeof mySchema>;
```

**2. Create Server Action** (`features/[domain]/actions/`)

```typescript
'use server';

import { mySchema } from '../types';

export type MyActionState = {
  success: boolean;
  message: string;
  errors?: { field?: string[] };
};

export async function myAction(
  _prevState: MyActionState | null,
  formData: FormData
): Promise<MyActionState> {
  // 1. Extract data
  const rawData = {
    field: formData.get('field'),
  };

  // 2. Validate
  const result = mySchema.safeParse(rawData);
  if (!result.success) {
    return {
      success: false,
      message: 'Validation failed',
      errors: result.error.flatten().fieldErrors,
    };
  }

  // 3. Business logic
  try {
    // Your logic here
    return {
      success: true,
      message: 'Success!',
    };
  } catch (error) {
    return {
      success: false,
      message: 'An error occurred',
    };
  }
}
```

**3. Create Client Form** (`features/[domain]/components/`)

```typescript
'use client';

import { useEffect, useTransition } from 'react';
import { useFormState } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { mySchema, type MyFormData } from '../types';
import { myAction } from '../actions';

export function MyForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [state, formAction] = useFormState(myAction, null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MyFormData>({
    resolver: zodResolver(mySchema),
  });

  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      router.push('/next-page');
    }
  }, [state?.success, state?.message, router, toast]);

  const onSubmit = async (data: MyFormData) => {
    const formData = new FormData();
    formData.append('field', data.field);

    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {state && !state.success && (
        <div className="error">{state.message}</div>
      )}

      <input {...register('field')} disabled={isPending} />
      {errors.field && <span>{errors.field.message}</span>}
      {state?.errors?.field && <span>{state.errors.field[0]}</span>}

      <button type="submit" disabled={isPending}>
        {isPending ? 'Loading...' : 'Submit'}
      </button>
    </form>
  );
}
```

## 📋 Common Patterns

### Password Hashing

```typescript
import { hashPassword, verifyPassword } from '@/features/auth/lib/password';

// Hash password
const hashedPassword = await hashPassword(password);

// Verify password
const isValid = await verifyPassword(password, hashedPassword);
```

### Toast Notifications

```typescript
import { useToast } from '@/hooks/use-toast';

const { toast } = useToast();

// Success toast
toast({
  title: 'Success!',
  description: 'Operation completed successfully',
});

// Error toast
toast({
  title: 'Error',
  description: 'Something went wrong',
  variant: 'destructive',
});
```

### Navigation After Success

```typescript
import { useRouter } from 'next/navigation';

const router = useRouter();

useEffect(() => {
  if (state?.success) {
    toast({ title: 'Success!', description: state.message });
    setTimeout(() => router.push('/next-page'), 1500);
  }
}, [state?.success]);
```

### Loading States

```typescript
const [isPending, startTransition] = useTransition();

// In form
<button disabled={isPending}>
  {isPending ? 'Loading...' : 'Submit'}
</button>

// In inputs
<input {...register('field')} disabled={isPending} />
```

### Error Display (Client + Server)

```typescript
{/* Client-side validation error */}
{errors.field && (
  <p className="text-sm text-destructive">{errors.field.message}</p>
)}

{/* Server-side validation error */}
{state?.errors?.field && (
  <p className="text-sm text-destructive">{state.errors.field[0]}</p>
)}

{/* Server-side general error */}
{state && !state.success && (
  <div className="error">{state.message}</div>
)}
```

## 🎯 Best Practices

### ✅ DO

- Use `'use server'` directive at the top of server actions
- Validate on both client and server
- Use the same Zod schema for consistency
- Return structured responses with clear messages
- Handle errors gracefully
- Use toast notifications for feedback
- Implement loading states
- Keep server actions in `features/` directory
- Use `_prevState` prefix for unused parameters

### ❌ DON'T

- Don't skip server-side validation
- Don't expose sensitive data in responses
- Don't use `console.log` without eslint-disable
- Don't put business logic in components
- Don't forget to handle errors
- Don't skip loading states
- Don't hardcode sensitive values

## 🔐 Security Checklist

- [ ] Server-side validation with Zod
- [ ] Password hashing with bcrypt
- [ ] No sensitive data in client bundles
- [ ] Generic error messages (prevent enumeration)
- [ ] Rate limiting (TODO: implement)
- [ ] CSRF protection (built-in with Next.js)
- [ ] Input sanitization
- [ ] Secure session management (TODO: implement)

## 📁 File Structure Template

```
src/features/[domain]/
├── actions/
│   ├── [action-name].action.ts
│   └── index.ts
├── components/
│   └── [ComponentName].tsx
├── lib/
│   └── [utility].ts
└── types/
    └── [domain].types.ts
```

## 🧪 Testing Template

```typescript
import { myAction } from '../my.action';

describe('myAction', () => {
  it('should validate input', async () => {
    const formData = new FormData();
    formData.append('field', '');

    const result = await myAction(null, formData);

    expect(result.success).toBe(false);
    expect(result.errors?.field).toBeDefined();
  });

  it('should succeed with valid input', async () => {
    const formData = new FormData();
    formData.append('field', 'valid value');

    const result = await myAction(null, formData);

    expect(result.success).toBe(true);
  });
});
```

## 🚨 Common Issues & Solutions

### Issue: `useActionState is not exported from 'react'`

**Solution**: Use `useFormState` from `react-dom` (React 18 compatible)

```typescript
import { useFormState } from 'react-dom';
const [state, formAction] = useFormState(myAction, null);
```

### Issue: No pending state with useFormState

**Solution**: Use `useTransition` hook

```typescript
import { useTransition } from 'react';
const [isPending, startTransition] = useTransition();

startTransition(() => {
  formAction(formData);
});
```

### Issue: Form doesn't submit

**Solution**: Ensure you're creating FormData correctly

```typescript
const formData = new FormData();
formData.append('field', data.field);
formAction(formData);
```

### Issue: Toast doesn't show

**Solution**: Ensure Toaster is in root layout

```typescript
// app/layout.tsx
import { Toaster } from '@/components/ui/toaster';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
```

## 📚 Related Documentation

- [Server Actions Guide](./SERVER_ACTIONS_GUIDE.md) - Comprehensive guide
- [Architecture Update](./ARCHITECTURE_UPDATE.md) - Architecture changes
- [Implementation Summary](./IMPLEMENTATION_SUMMARY_SERVER_ACTIONS.md) - Complete summary

## 🎓 Example: Complete Auth Flow

See the implemented examples:

- `src/features/auth/actions/signup.action.ts`
- `src/features/auth/actions/login.action.ts`
- `src/features/auth/components/SignupForm.tsx`
- `src/features/auth/components/LoginForm.tsx`

These provide production-ready patterns you can follow for your own features.
