# Migration Checklist: API Routes → Server Actions

## Overview

This checklist helps you migrate existing API route-based features to the modern server actions pattern.

## Pre-Migration

### Understanding

- [ ] Read [Server Actions Guide](./SERVER_ACTIONS_GUIDE.md)
- [ ] Review [Architecture Update](./ARCHITECTURE_UPDATE.md)
- [ ] Study existing implementations:
  - [ ] `src/features/auth/actions/signup.action.ts`
  - [ ] `src/features/auth/components/SignupForm.tsx`

### Environment Setup

- [ ] Ensure dependencies are installed:
  ```bash
  npm install sonner bcryptjs
  npm install --save-dev @types/bcryptjs
  ```
- [ ] Verify Toaster is in root layout (`src/app/layout.tsx`)
- [ ] Confirm build passes: `npm run build`

## Migration Steps

### Step 1: Analyze Current Implementation

- [ ] Identify the API route to migrate (e.g., `/api/auth/signup`)
- [ ] Locate the client component making fetch calls
- [ ] Find the Zod schema (if exists)
- [ ] Document the current flow

**Example Analysis:**

```
Current Flow:
1. Client: SignupForm.tsx → fetch('/api/auth/signup')
2. Server: app/api/auth/signup/route.ts → validation → logic
3. Response: JSON with success/error

Zod Schema: features/auth/types/auth.types.ts (signupSchema)
```

### Step 2: Create Server Action

- [ ] Create action file: `src/features/[domain]/actions/[action-name].action.ts`
- [ ] Add `'use server'` directive at the top
- [ ] Define action state type
- [ ] Implement action function:
  - [ ] Extract FormData
  - [ ] Validate with Zod schema
  - [ ] Implement business logic
  - [ ] Return structured response
- [ ] Export action and types

**Template:**

```typescript
'use server';

import { mySchema } from '../types';

export type MyActionState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function myAction(
  _prevState: MyActionState | null,
  formData: FormData
): Promise<MyActionState> {
  // Implementation
}
```

### Step 3: Update Client Component

- [ ] Import required hooks:
  ```typescript
  import { useEffect, useTransition } from 'react';
  import { useFormState } from 'react-dom';
  import { useRouter } from 'next/navigation';
  import { useToast } from '@/hooks/use-toast';
  ```
- [ ] Replace fetch logic with useFormState
- [ ] Add useTransition for pending state
- [ ] Update submit handler to use FormData
- [ ] Add success handler with toast and redirect
- [ ] Update error display for both client and server errors
- [ ] Update loading states to use isPending

**Before:**

```typescript
const [isLoading, setIsLoading] = useState(false);

const onSubmit = async (data) => {
  setIsLoading(true);
  const response = await fetch('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  // ...
};
```

**After:**

```typescript
const [isPending, startTransition] = useTransition();
const [state, formAction] = useFormState(signupAction, null);

const onSubmit = async (data) => {
  const formData = new FormData();
  formData.append('field', data.field);
  startTransition(() => formAction(formData));
};
```

### Step 4: Add Utilities (If Needed)

- [ ] Create utility functions in `src/features/[domain]/lib/`
- [ ] For auth: password hashing utilities
- [ ] For other features: domain-specific helpers
- [ ] Export utilities from lib directory

**Example:**

```typescript
// src/features/auth/lib/password.ts
import bcrypt from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}
```

### Step 5: Update Exports

- [ ] Create/update `src/features/[domain]/actions/index.ts`
- [ ] Export all actions and types
- [ ] Ensure clean import paths

**Example:**

```typescript
// src/features/auth/actions/index.ts
export { signupAction, type SignupActionState } from './signup.action';
export { loginAction, type LoginActionState } from './login.action';
```

### Step 6: Testing

#### Build & Type Check

- [ ] Run `npm run build` - should pass
- [ ] Run `npm run lint` - should pass
- [ ] Check for TypeScript errors

#### Manual Testing

- [ ] Test client-side validation (instant feedback)
- [ ] Test server-side validation (submit invalid data)
- [ ] Test success flow:
  - [ ] Toast notification appears
  - [ ] Redirect works correctly
  - [ ] Data is processed correctly
- [ ] Test error flow:
  - [ ] Server errors display correctly
  - [ ] Form remains usable after error
- [ ] Test loading states:
  - [ ] Button shows loading text
  - [ ] Inputs are disabled during submission
  - [ ] Form cannot be double-submitted

#### Edge Cases

- [ ] Test with JavaScript disabled (progressive enhancement)
- [ ] Test with slow network (loading states)
- [ ] Test with validation errors
- [ ] Test with server errors

### Step 7: Cleanup

- [ ] Remove old API route file (or mark as deprecated)
- [ ] Remove unused fetch logic from components
- [ ] Remove unused state management code
- [ ] Update any documentation referencing old API routes
- [ ] Update tests to use server actions

### Step 8: Documentation

- [ ] Document the new server action
- [ ] Update feature README if exists
- [ ] Add JSDoc comments to action function
- [ ] Document any new utilities created

## Post-Migration

### Code Review Checklist

- [ ] Server action has `'use server'` directive
- [ ] Validation happens on both client and server
- [ ] Same Zod schema used for consistency
- [ ] Structured response with clear messages
- [ ] Error handling is comprehensive
- [ ] Loading states are implemented
- [ ] Toast notifications work correctly
- [ ] Redirects work as expected
- [ ] No sensitive data in client bundles
- [ ] No console.log statements (or properly disabled)
- [ ] TypeScript types are correct
- [ ] ESLint passes without warnings

### Performance Checklist

- [ ] Client bundle size reduced (no fetch logic)
- [ ] Client-side validation prevents unnecessary server calls
- [ ] Server action is optimized
- [ ] No unnecessary re-renders

### Security Checklist

- [ ] Server-side validation with Zod
- [ ] Sensitive operations (hashing, DB) server-side only
- [ ] Generic error messages (no enumeration)
- [ ] Input sanitization where needed
- [ ] No hardcoded secrets

## Common Migration Patterns

### Pattern 1: Simple Form Submission

**Before:**

```typescript
const response = await fetch('/api/endpoint', {
  method: 'POST',
  body: JSON.stringify(data),
});
```

**After:**

```typescript
const [state, formAction] = useFormState(myAction, null);
const formData = new FormData();
formData.append('field', data.field);
formAction(formData);
```

### Pattern 2: Authentication Flow

**Before:**

```typescript
const response = await fetch('/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email, password }),
});
if (response.ok) {
  router.push('/dashboard');
}
```

**After:**

```typescript
const [state, formAction] = useFormState(loginAction, null);

useEffect(() => {
  if (state?.success) {
    toast({ title: 'Success!', description: state.message });
    setTimeout(() => router.push('/dashboard'), 1500);
  }
}, [state?.success]);
```

### Pattern 3: File Upload

**Before:**

```typescript
const formData = new FormData();
formData.append('file', file);
await fetch('/api/upload', {
  method: 'POST',
  body: formData,
});
```

**After:**

```typescript
const [state, formAction] = useFormState(uploadAction, null);
const formData = new FormData();
formData.append('file', file);
formAction(formData);
```

## Troubleshooting

### Issue: Build fails with module not found

**Solution:** Ensure all imports are correct and files are in the right location

### Issue: useActionState not found

**Solution:** Use `useFormState` from `react-dom` (React 18 compatible)

### Issue: Form doesn't submit

**Solution:** Check FormData creation and ensure field names match

### Issue: Toast doesn't appear

**Solution:** Verify Toaster is in root layout

### Issue: Validation errors don't show

**Solution:** Check both client and server error display logic

### Issue: Redirect doesn't work

**Solution:** Ensure useEffect dependencies are correct

## Resources

- [Server Actions Guide](./SERVER_ACTIONS_GUIDE.md)
- [Server Actions Quick Start](./SERVER_ACTIONS_QUICK_START.md)
- [Architecture Update](./ARCHITECTURE_UPDATE.md)
- [Implementation Summary](./IMPLEMENTATION_SUMMARY_SERVER_ACTIONS.md)

## Example Migrations

### Completed Examples

1. **Signup Flow**: `src/features/auth/actions/signup.action.ts`
2. **Login Flow**: `src/features/auth/actions/login.action.ts`

Study these for reference when migrating your own features.

## Timeline Estimate

- **Simple form**: 1-2 hours
- **Authentication flow**: 2-4 hours
- **Complex feature**: 4-8 hours

Add time for testing and documentation.

## Success Criteria

- [ ] Build passes without errors
- [ ] All tests pass
- [ ] Manual testing complete
- [ ] Code review approved
- [ ] Documentation updated
- [ ] Team trained on new pattern

---

**Remember:** Take it one feature at a time. Don't try to migrate everything at once!
