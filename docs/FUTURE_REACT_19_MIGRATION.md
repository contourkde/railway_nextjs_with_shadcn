# React 19 & Next.js 15 Migration Guide (Future)

## 📅 When to Migrate

**Wait until**:

- ✅ Better-auth officially supports React 19
- ✅ React 19 has been stable for 6+ months
- ✅ Major libraries in your stack support React 19
- ✅ Next.js 15 has been adopted by major production apps

**Current status** (as of Jan 2025):

- ❌ React 19 released Dec 2024 (too new)
- ❌ Next.js 15 requires React 19
- ❌ Ecosystem still catching up
- ❌ Better-auth primarily targets React 18

**Recommended timeline**: **Q3 2025 or later**

---

## 🔍 Breaking Changes Overview

### React 19 Breaking Changes

#### 1. `useFormState` Location Change

**React 18 (Current)**:

```typescript
import { useFormState } from 'react-dom';
```

**React 19 (Future)**:

```typescript
import { useFormState } from 'react';
```

**Impact**: All 5 auth form components need import updates.

---

#### 2. `useFormState` Renamed to `useActionState`

**React 18 (Current)**:

```typescript
const [state, formAction] = useFormState(signupAction, null);
```

**React 19 (Future)**:

```typescript
const [state, formAction, isPending] = useActionState(signupAction, null);
```

**Changes**:

- ✅ Renamed from `useFormState` to `useActionState`
- ✅ Returns `isPending` as third element (no need for `useTransition`)
- ✅ Imported from `react` instead of `react-dom`

---

#### 3. Server Actions Improvements

**React 19 adds**:

- ✅ Built-in `isPending` state
- ✅ Better error boundaries
- ✅ Improved hydration
- ✅ `useOptimistic` hook improvements

---

### Next.js 15 Breaking Changes

#### 1. Caching Behavior

**Next.js 14 (Current)**:

- `fetch()` cached by default
- Route handlers cached by default

**Next.js 15 (Future)**:

- `fetch()` NOT cached by default
- Route handlers NOT cached by default
- Must explicitly opt-in to caching

**Impact**: Minimal (you use server actions, not route handlers for auth)

---

#### 2. Server Actions

**Next.js 15 improvements**:

- ✅ Better error handling
- ✅ Improved streaming
- ✅ Better TypeScript inference

**Impact**: Positive - your server actions will work better!

---

## 📝 Migration Checklist

### Pre-Migration

- [ ] Verify better-auth supports React 19
- [ ] Check all dependencies for React 19 compatibility
- [ ] Review React 19 changelog
- [ ] Review Next.js 15 changelog
- [ ] Create a migration branch
- [ ] Ensure all tests pass on current version

---

### Step 1: Update Dependencies

```bash
# Update React and React DOM
npm install react@^19.0.0 react-dom@^19.0.0

# Update Next.js
npm install next@^15.0.0

# Update type definitions
npm install --save-dev \
  @types/react@^19.0.0 \
  @types/react-dom@^19.0.0 \
  eslint-config-next@^15.0.0

# Update testing library (if needed)
npm install --save-dev @testing-library/react@^16.0.0
```

---

### Step 2: Update Auth Form Components

**Files to update** (5 total):

1. `src/features/auth/components/SignupForm.tsx`
2. `src/features/auth/components/LoginForm.tsx`
3. `src/features/auth/components/ForgotPasswordForm.tsx`
4. `src/features/auth/components/ResetPasswordForm.tsx`
5. `src/features/auth/components/ValidateEmailForm.tsx`

**Changes needed**:

```typescript
// BEFORE (React 18)
'use client';

import { useEffect, useTransition } from 'react';
import { useFormState } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';

export function SignupForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  // useFormState for server action integration
  const [state, formAction] = useFormState(signupAction, null);

  // React Hook Form for client-side validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  // Handle successful signup
  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      router.push('/login');
    }
  }, [state, router, toast]);

  const onSubmit = (data: SignupFormData) => {
    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('password', data.password);
    formData.append('confirmPassword', data.confirmPassword);

    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields */}
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Creating account...' : 'Sign Up'}
      </Button>
    </form>
  );
}
```

```typescript
// AFTER (React 19)
'use client';

import { useEffect } from 'react';
import { useActionState } from 'react'; // Changed import!
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';

export function SignupForm() {
  const router = useRouter();
  const { toast } = useToast();

  // useActionState for server action integration (React 19)
  const [state, formAction, isPending] = useActionState(signupAction, null);
  // Note: isPending is now returned directly, no need for useTransition!

  // React Hook Form for client-side validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  // Handle successful signup
  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      router.push('/login');
    }
  }, [state, router, toast]);

  const onSubmit = (data: SignupFormData) => {
    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('password', data.password);
    formData.append('confirmPassword', data.confirmPassword);

    // No need for startTransition, just call formAction
    formAction(formData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields */}
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Creating account...' : 'Sign Up'}
      </Button>
    </form>
  );
}
```

**Summary of changes**:

1. ✅ Import `useActionState` from `react` (not `react-dom`)
2. ✅ Remove `useTransition` import and usage
3. ✅ Destructure `isPending` from `useActionState` (3rd element)
4. ✅ Remove `startTransition` wrapper
5. ✅ Call `formAction` directly in `onSubmit`

---

### Step 3: Update Server Actions (Optional)

**Server actions don't need changes**, but you can improve them:

```typescript
// BEFORE (React 18 - still works in React 19)
export async function signupAction(
  _prevState: SignupActionState | null,
  formData: FormData
): Promise<SignupActionState> {
  // ... implementation
}

// AFTER (React 19 - improved error handling)
export async function signupAction(
  _prevState: SignupActionState | null,
  formData: FormData
): Promise<SignupActionState> {
  try {
    // ... implementation
  } catch (error) {
    // React 19 has better error boundary support
    throw error; // Will be caught by error boundary
  }
}
```

---

### Step 4: Test Everything

```bash
# Run type check
npm run type-check

# Run build
npm run build

# Run tests
npm test

# Run linting
npm run lint

# Test in development
npm run dev
```

**Manual testing**:

- [ ] Test signup flow
- [ ] Test login flow
- [ ] Test forgot password flow
- [ ] Test reset password flow
- [ ] Test email verification flow
- [ ] Test form validation (client-side)
- [ ] Test form validation (server-side)
- [ ] Test loading states
- [ ] Test error states
- [ ] Test success states
- [ ] Test toast notifications
- [ ] Test redirects

---

### Step 5: Update Documentation

- [ ] Update `docs/SERVER_ACTIONS_GUIDE.md` with React 19 patterns
- [ ] Update `docs/SERVER_ACTIONS_QUICK_START.md` with new imports
- [ ] Update `README.md` to mention React 19
- [ ] Update `package.json` version to 3.0.0 (major version bump)

---

## 🎯 Benefits of React 19 Migration

### Developer Experience

- ✅ Simpler API (`useActionState` vs `useFormState` + `useTransition`)
- ✅ Built-in `isPending` state
- ✅ Better TypeScript inference
- ✅ Improved error handling

### Performance

- ✅ Better hydration
- ✅ Improved streaming
- ✅ Faster server actions

### Features

- ✅ `useOptimistic` improvements
- ✅ Better error boundaries
- ✅ Improved Suspense

---

## ⚠️ Potential Issues

### 1. Third-Party Libraries

**Check compatibility**:

- `react-hook-form` - Should work (uses React 18 APIs)
- `@hookform/resolvers` - Should work
- `sonner` - Check for React 19 support
- `@radix-ui/*` - Check for React 19 support

**If incompatible**: Wait for library updates before migrating.

---

### 2. Better-Auth Integration

**When you add better-auth**:

- Check if better-auth supports React 19
- Review better-auth migration guide
- Test all auth flows after integration

---

## 📚 Resources

- [React 19 Upgrade Guide](https://react.dev/blog/2024/12/05/react-19)
- [Next.js 15 Upgrade Guide](https://nextjs.org/docs/app/building-your-application/upgrading/version-15)
- [useActionState Documentation](https://react.dev/reference/react/useActionState)
- [Server Actions in React 19](https://react.dev/reference/rsc/server-actions)

---

## 🎉 Summary

**React 19 migration is straightforward** for your project:

1. ✅ Update dependencies
2. ✅ Change 5 form components (import + API changes)
3. ✅ Test thoroughly
4. ✅ Update documentation

**Estimated time**: 2-4 hours

**But wait until**: Q3 2025 or when better-auth supports React 19.

**Your current setup is production-ready** - no rush to migrate! 🚀
