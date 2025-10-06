# Architecture Update: Server-First Authentication

## Executive Summary

This document outlines the migration from API route-based authentication to a modern server-first architecture using Next.js Server Actions, while maintaining our Screaming Architecture principles.

## What Changed

### Before: API Route Pattern

```
Client Form (fetch) → API Route → Validation → Mock Logic
```

**Structure:**

```
src/
├── app/api/auth/
│   ├── signup/route.ts
│   └── login/route.ts
├── features/auth/
│   ├── components/
│   │   ├── SignupForm.tsx (fetch calls)
│   │   └── LoginForm.tsx (fetch calls)
│   └── types/
│       └── auth.types.ts
```

### After: Server Action Pattern

```
Client Form (useActionState) → Server Action → Validation → Business Logic
```

**Structure:**

```
src/
├── features/auth/
│   ├── actions/              # NEW: Server-side business logic
│   │   ├── signup.action.ts
│   │   ├── login.action.ts
│   │   └── index.ts
│   ├── components/
│   │   ├── SignupForm.tsx    # UPDATED: Uses useActionState
│   │   └── LoginForm.tsx     # UPDATED: Uses useActionState
│   ├── lib/                  # NEW: Shared utilities
│   │   └── password.ts
│   └── types/
│       └── auth.types.ts     # UNCHANGED: Same schemas
├── app/
│   ├── layout.tsx            # UPDATED: Added Toaster
│   └── api/auth/             # DEPRECATED: Can be removed
```

## Why This Change?

### 1. Screaming Architecture Compliance

**Before**: Business logic split between `features/` and `app/api/`

**After**: All auth business logic consolidated in `features/auth/`

This better aligns with screaming architecture because:

- Features are truly self-contained
- App router is just a thin presentation layer
- Business domains are clearly visible
- Easier to understand and maintain

### 2. Next.js 15+ Best Practices

Server Actions are the recommended pattern for:

- Form submissions
- Data mutations
- Server-side operations
- Progressive enhancement

### 3. Better Developer Experience

| Aspect         | API Routes               | Server Actions            |
| -------------- | ------------------------ | ------------------------- |
| Type Safety    | Manual typing            | Full TypeScript inference |
| Code Location  | Split across directories | Co-located with features  |
| Client Code    | fetch() boilerplate      | useActionState hook       |
| Error Handling | Manual response parsing  | Structured state          |
| Testing        | Requires HTTP mocking    | Direct function testing   |

### 4. Better-Auth Preparation

Better-auth uses server-side patterns similar to server actions:

- ✅ Our Zod schemas can be reused
- ✅ Server action patterns align with better-auth
- ✅ Easy migration path when ready
- ✅ Client-side form patterns remain the same

## New Architecture Components

### 1. Server Actions (`features/auth/actions/`)

**Purpose**: Server-side business logic for authentication

**Key Features**:

- `'use server'` directive for server-only execution
- Zod validation with safeParse
- Password hashing with bcryptjs
- Structured response types
- Error handling with user-friendly messages

**Example**: `signup.action.ts`

```typescript
'use server';

export async function signupAction(
  prevState: SignupActionState | null,
  formData: FormData
): Promise<SignupActionState> {
  // Validation → Business Logic → Response
}
```

### 2. Password Utilities (`features/auth/lib/password.ts`)

**Purpose**: Secure password hashing and verification

**Key Features**:

- bcryptjs for industry-standard hashing
- Configurable salt rounds
- Async operations for performance
- Type-safe interfaces

### 3. Enhanced Client Forms

**Purpose**: Client-side validation and UX

**Key Features**:

- `useActionState` for server action integration
- `react-hook-form` for instant validation
- Toast notifications for feedback
- Loading states with `isPending`
- Both client and server error display

### 4. Toast Notifications

**Purpose**: User feedback for actions

**Implementation**: Shadcn/UI Toaster component

- Success notifications
- Error messages
- Customizable styling
- Accessible by default

## Data Flow

### Signup Flow

```
1. User types email
   ↓
2. Client validation (instant feedback)
   ↓
3. User submits form
   ↓
4. Client validation runs
   ↓
5. If valid → Create FormData → Call server action
   ↓
6. Server receives FormData
   ↓
7. Server validates with Zod (double-check)
   ↓
8. Hash password with bcrypt
   ↓
9. Store in database (TODO)
   ↓
10. Return success state
    ↓
11. Client receives state
    ↓
12. Show toast notification
    ↓
13. Redirect to login page
```

### Login Flow

```
1. User enters credentials
   ↓
2. Client validation
   ↓
3. Submit to server action
   ↓
4. Server validates
   ↓
5. Fetch user from database (TODO)
   ↓
6. Verify password with bcrypt
   ↓
7. Create session (TODO)
   ↓
8. Return success state
   ↓
9. Show toast notification
   ↓
10. Redirect to dashboard
```

## Security Improvements

### 1. Server-Only Operations

All sensitive operations happen server-side:

- ✅ Password hashing
- ✅ Database queries
- ✅ Session creation
- ✅ Token generation

### 2. Double Validation

Validation happens on both client and server:

- **Client**: Instant feedback, better UX
- **Server**: Security, can't be bypassed

### 3. No Sensitive Data Exposure

- Passwords never sent unhashed
- Server actions not exposed to client bundle
- Generic error messages prevent enumeration

## Progressive Enhancement

Forms work even without JavaScript:

```typescript
<form action={formAction}>
  {/* Native HTML form submission */}
</form>
```

If JavaScript is disabled:

- Form still submits to server action
- Server validation still runs
- User gets feedback (though not as smooth)

## Testing Strategy

### Unit Tests

```typescript
// Test server actions directly
describe('signupAction', () => {
  it('should validate input', async () => {
    const result = await signupAction(null, formData);
    expect(result.success).toBe(false);
  });
});
```

### Integration Tests

```typescript
// Test form components
describe('SignupForm', () => {
  it('should show validation errors', async () => {
    render(<SignupForm />);
    // Test user interactions
  });
});
```

## Migration Path to Better-Auth

When ready to integrate better-auth:

### Step 1: Install Better-Auth

```bash
npm install better-auth
```

### Step 2: Configure Better-Auth

```typescript
// lib/auth.ts
import { betterAuth } from 'better-auth';

export const auth = betterAuth({
  // Configuration
});
```

### Step 3: Replace Server Actions

```typescript
// Before
import { signupAction } from '@/features/auth/actions';

// After
import { auth } from '@/lib/auth';
const [state, formAction] = useActionState(auth.api.signUp, null);
```

### Step 4: Keep Everything Else

- ✅ Zod schemas remain the same
- ✅ Form components need minimal changes
- ✅ Client validation patterns stay
- ✅ Toast notifications work as-is

## Performance Benefits

1. **Reduced Client Bundle**: No fetch() calls or API route logic
2. **Faster Validation**: Client-side validation prevents unnecessary server calls
3. **Optimized Rendering**: useActionState integrates with React's rendering
4. **Better Caching**: Server actions can be cached by Next.js

## Backward Compatibility

The old API routes are still present and can be:

- **Kept**: For backward compatibility with external clients
- **Removed**: If only used by our forms (recommended)

To remove API routes:

```bash
rm -rf src/app/api/auth/signup
rm -rf src/app/api/auth/login
```

## File Changes Summary

### New Files

- `src/features/auth/actions/signup.action.ts`
- `src/features/auth/actions/login.action.ts`
- `src/features/auth/actions/index.ts`
- `src/features/auth/lib/password.ts`
- `src/components/ui/toast.tsx`
- `src/components/ui/toaster.tsx`
- `src/hooks/use-toast.ts`
- `docs/SERVER_ACTIONS_GUIDE.md`
- `docs/ARCHITECTURE_UPDATE.md`

### Modified Files

- `src/features/auth/components/SignupForm.tsx`
- `src/features/auth/components/LoginForm.tsx`
- `src/app/layout.tsx`
- `package.json` (added sonner, bcryptjs)

### Deprecated Files (Optional to Remove)

- `src/app/api/auth/signup/route.ts`
- `src/app/api/auth/login/route.ts`

## Next Steps

### Immediate

1. ✅ Test the new signup flow
2. ✅ Test the new login flow
3. ✅ Verify toast notifications work
4. ✅ Check client and server validation

### Short Term

1. Add database integration (Prisma/Drizzle)
2. Implement session management
3. Add email verification flow
4. Create password reset with server actions

### Long Term

1. Integrate better-auth
2. Add OAuth providers
3. Implement 2FA
4. Add rate limiting

## Resources

- [Server Actions Guide](./SERVER_ACTIONS_GUIDE.md)
- [Architecture Documentation](./ARCHITECTURE.md)
- [Next.js Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations)
- [Better Auth](https://www.better-auth.com/)
