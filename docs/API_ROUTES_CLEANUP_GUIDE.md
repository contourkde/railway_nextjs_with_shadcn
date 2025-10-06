# API Routes Cleanup Guide

## 🎯 Executive Summary

**Question**: Do we still need the `/api/auth/*` routes after migrating to server actions?

**Answer**: **NO** - The auth API routes are now **deprecated** and should be removed. However, keep the health and system API routes.

## 📊 Current Status

### ✅ Migrated to Server Actions (Can be removed)

- `/api/auth/signup` → `src/features/auth/actions/signup.action.ts` ✅
- `/api/auth/login` → `src/features/auth/actions/login.action.ts` ✅

### ⚠️ Still Using API Routes (Need migration)

- `/api/auth/forgot-password` → Used by `ForgotPasswordForm.tsx`
- `/api/auth/reset-password` → Used by `ResetPasswordForm.tsx`
- `/api/auth/validate-email` → Used by `ValidateEmailForm.tsx`

### ✅ Keep These (Not auth-related)

- `/api/health` → Used by Railway for health checks
- `/api/system` → Used for system monitoring

## 🔍 Why Remove Auth API Routes?

### 1. **Redundancy**

Server actions provide the same functionality with better:

- Type safety
- Performance
- Developer experience
- Security

### 2. **Maintenance Burden**

Keeping both patterns means:

- Duplicate code
- Confusion for developers
- More surface area for bugs
- Inconsistent patterns

### 3. **Modern Best Practices**

Next.js 13+ recommends server actions for:

- Form submissions
- Data mutations
- Server-side operations

## 📋 Cleanup Plan

### Phase 1: Complete Migration ✅ DONE

- [x] Migrate signup to server actions
- [x] Migrate login to server actions

### Phase 2: Migrate Remaining Forms (RECOMMENDED)

- [ ] Create `forgot-password.action.ts`
- [ ] Create `reset-password.action.ts`
- [ ] Create `validate-email.action.ts`
- [ ] Update corresponding form components
- [ ] Test all flows

### Phase 3: Remove Deprecated API Routes

- [ ] Delete `/api/auth/signup/route.ts`
- [ ] Delete `/api/auth/login/route.ts`
- [ ] Delete `/api/auth/forgot-password/route.ts`
- [ ] Delete `/api/auth/reset-password/route.ts`
- [ ] Delete `/api/auth/validate-email/route.ts`
- [ ] Delete `/api/auth/` directory (if empty)

### Phase 4: Keep Essential API Routes

- [x] Keep `/api/health/route.ts` - Railway health checks
- [x] Keep `/api/system/route.ts` - System monitoring

## 🗂️ File Structure After Cleanup

### Before (Mixed Pattern)

```
src/app/api/
├── auth/                    # ❌ DEPRECATED
│   ├── signup/route.ts      # ❌ Remove (migrated)
│   ├── login/route.ts       # ❌ Remove (migrated)
│   ├── forgot-password/route.ts  # ⚠️ Migrate then remove
│   ├── reset-password/route.ts   # ⚠️ Migrate then remove
│   └── validate-email/route.ts   # ⚠️ Migrate then remove
├── health/route.ts          # ✅ KEEP
└── system/route.ts          # ✅ KEEP

src/features/auth/
├── actions/                 # ✅ NEW PATTERN
│   ├── signup.action.ts     # ✅ Active
│   ├── login.action.ts      # ✅ Active
│   └── index.ts
└── components/
    ├── SignupForm.tsx       # ✅ Uses server actions
    ├── LoginForm.tsx        # ✅ Uses server actions
    ├── ForgotPasswordForm.tsx    # ⚠️ Still uses API route
    ├── ResetPasswordForm.tsx     # ⚠️ Still uses API route
    └── ValidateEmailForm.tsx     # ⚠️ Still uses API route
```

### After (Clean Pattern)

```
src/app/api/
├── health/route.ts          # ✅ KEEP - Railway health checks
└── system/route.ts          # ✅ KEEP - System monitoring

src/features/auth/
├── actions/                 # ✅ ALL AUTH LOGIC HERE
│   ├── signup.action.ts
│   ├── login.action.ts
│   ├── forgot-password.action.ts     # ✅ NEW
│   ├── reset-password.action.ts      # ✅ NEW
│   ├── validate-email.action.ts      # ✅ NEW
│   └── index.ts
└── components/
    ├── SignupForm.tsx       # ✅ Uses server actions
    ├── LoginForm.tsx        # ✅ Uses server actions
    ├── ForgotPasswordForm.tsx    # ✅ Uses server actions
    ├── ResetPasswordForm.tsx     # ✅ Uses server actions
    └── ValidateEmailForm.tsx     # ✅ Uses server actions
```

## 🔧 Migration Steps for Remaining Forms

### Step 1: Create Server Action

**Example: `forgot-password.action.ts`**

```typescript
'use server';

import { forgotPasswordSchema } from '../types/auth.types';

export type ForgotPasswordActionState = {
  success: boolean;
  message: string;
  errors?: { email?: string[] };
};

export async function forgotPasswordAction(
  _prevState: ForgotPasswordActionState | null,
  formData: FormData
): Promise<ForgotPasswordActionState> {
  const rawData = { email: formData.get('email') };
  const result = forgotPasswordSchema.safeParse(rawData);

  if (!result.success) {
    return {
      success: false,
      message: 'Validation failed',
      errors: result.error.flatten().fieldErrors,
    };
  }

  // TODO: Send password reset email
  return {
    success: true,
    message: 'Password reset email sent!',
  };
}
```

### Step 2: Update Form Component

**Before:**

```typescript
const response = await fetch('/api/auth/forgot-password', {
  method: 'POST',
  body: JSON.stringify(data),
});
```

**After:**

```typescript
import { useFormState } from 'react-dom';
import { useTransition } from 'react';
import { forgotPasswordAction } from '../actions';

const [isPending, startTransition] = useTransition();
const [state, formAction] = useFormState(forgotPasswordAction, null);

const onSubmit = (data) => {
  const formData = new FormData();
  formData.append('email', data.email);
  startTransition(() => formAction(formData));
};
```

### Step 3: Remove API Route

```bash
rm -rf src/app/api/auth/forgot-password
```

## 🚨 Important Considerations

### When to Keep API Routes

Keep API routes if:

1. **External clients** need to access them (mobile apps, third-party integrations)
2. **Webhooks** from external services
3. **Public APIs** that need to be documented
4. **Health checks** and monitoring endpoints

### When to Remove API Routes

Remove API routes if:

1. Only used by your own Next.js forms
2. Replaced by server actions
3. No external dependencies
4. Internal-only functionality

## 📝 Backward Compatibility

If you need to maintain backward compatibility:

### Option 1: Keep Both (Not Recommended)

- Maintain both API routes and server actions
- More maintenance burden
- Confusing for developers

### Option 2: API Route Wrapper (Temporary)

```typescript
// app/api/auth/signup/route.ts
import { signupAction } from '@/features/auth/actions';

export async function POST(request: Request) {
  const formData = await request.formData();
  const result = await signupAction(null, formData);

  return Response.json(result, {
    status: result.success ? 200 : 400,
  });
}
```

This allows external clients to still use the API while internally using server actions.

### Option 3: Clean Break (Recommended)

- Remove all auth API routes
- Update all forms to use server actions
- Document the change
- Communicate to team

## ✅ Recommended Action Plan

### Immediate (This Session)

1. ✅ Complete theme installation
2. ✅ Document API routes situation
3. ⚠️ Decide: Migrate remaining forms now or later?

### Short Term (Next Sprint)

1. Migrate `ForgotPasswordForm` to server actions
2. Migrate `ResetPasswordForm` to server actions
3. Migrate `ValidateEmailForm` to server actions
4. Test all auth flows

### Cleanup (After Migration)

1. Remove all `/api/auth/*` routes
2. Update documentation
3. Verify no external dependencies
4. Deploy and monitor

## 🎓 Key Takeaways

1. **API routes for auth are deprecated** after server actions migration
2. **Keep health and system API routes** - they serve different purposes
3. **Server actions are the modern pattern** for form submissions
4. **Complete the migration** for consistency
5. **Clean up deprecated code** to reduce maintenance burden

## 📚 Related Documentation

- [Server Actions Guide](./SERVER_ACTIONS_GUIDE.md)
- [Migration Checklist](./MIGRATION_CHECKLIST.md)
- [Architecture Update](./ARCHITECTURE_UPDATE.md)

---

**Status**: 2/5 auth forms migrated, 3 remaining

**Recommendation**: Complete migration of remaining forms, then remove all auth API routes

**Timeline**: 2-4 hours for remaining migrations + testing
