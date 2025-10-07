# Next.js Railway Template

**Production-ready Next.js starter with Screaming Architecture, Server Actions, and zero-config Railway deployment.**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/nextjs-155-server-actions-with-shadcn?referralCode=fvqeo8&utm_medium=integration&utm_source=template&utm_campaign=generic)

![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.0-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue?style=flat-square&logo=typescript)
![Railway](https://img.shields.io/badge/Railway-Ready-success?style=flat-square&logo=railway)
![License](https://img.shields.io/badge/License-MIT%20with%20Attribution-green?style=flat-square)

> **🎉 October 2025 Update:** All Railway deployment issues resolved! Now fully compatible with Railway's Railpack builder. See [CHANGELOG.md](CHANGELOG.md) for details.

---

## 🎯 What Makes This Different?

**Most templates give you a framework. This gives you a foundation.**

This isn't another bloated starter with every possible feature. It's a **battle-tested architecture** that:

- ✅ **Screams what it does** - Business logic organized by domain, not technical layers
- ✅ **Uses modern patterns** - Server Actions instead of API routes
- ✅ **Deploys perfectly** - Railway-native with health checks and graceful shutdown
- ✅ **Validates everything** - Runtime type safety with Zod
- ✅ **Looks professional** - Amber Minimal theme with shadcn/ui
- ✅ **Ready for better-auth** - Architecture designed for easy migration

## 🚀 Quick Start

### One-Click Deploy

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/nextjs-155-server-actions-with-shadcn?referralCode=fvqeo8&utm_medium=integration&utm_source=template&utm_campaign=generic)

### Local Development

```bash
# Clone the repository
git clone https://github.com/contourkde/railway_nextjs_with_shadcn
cd nextjs_best_practices

# Install dependencies
npm install

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your app.

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth pages (signup, login, etc.)
│   ├── dashboard/                # Protected dashboard
│   ├── api/
│   │   ├── health/              # Railway health checks
│   │   └── system/              # System monitoring
│   └── layout.tsx               # Root layout with theme
│
├── features/                     # Business logic by domain
│   ├── auth/                    # Authentication feature
│   │   ├── actions/             # Server actions (NO API routes!)
│   │   │   ├── signup.action.ts
│   │   │   ├── login.action.ts
│   │   │   ├── forgot-password.action.ts
│   │   │   ├── reset-password.action.ts
│   │   │   └── validate-email.action.ts
│   │   ├── components/          # Auth UI components
│   │   ├── lib/                 # Auth utilities (password hashing)
│   │   └── types/               # Zod schemas & TypeScript types
│   │
│   ├── dashboard/               # Dashboard feature
│   ├── home/                    # Homepage feature
│   └── health/                  # Health check feature
│
├── components/
│   └── ui/                      # shadcn/ui components (Amber theme)
│
├── core/                        # Shared business rules
│   ├── config/                  # Environment validation
│   └── types/                   # Shared types
│
└── infrastructure/              # External services
    └── logging/                 # Logging utilities
```

## ✨ Key Features

### 🏗️ Screaming Architecture

Your folder structure tells you **what the app does**, not what framework it uses:

- `features/auth/` - "This app has authentication"
- `features/dashboard/` - "This app has a dashboard"
- `features/home/` - "This app has a homepage"

No more hunting through `components/`, `utils/`, or `lib/` folders.

### ⚡ Modern Server Actions

**Zero API routes for authentication.** Everything uses Next.js 15 server actions:

```typescript
// ❌ OLD WAY: API Routes
const response = await fetch('/api/auth/signup', {
  method: 'POST',
  body: JSON.stringify(data),
});

// ✅ NEW WAY: Server Actions
import { signupAction } from '@/features/auth/actions';

const [state, formAction] = useFormState(signupAction, null);
```

**Benefits:**

- Type-safe by default
- No network overhead
- Better performance
- Simpler code
- Progressive enhancement

### 🎨 Beautiful Amber Theme

Pre-configured with the **Amber Minimal** theme from [tweakcn](https://tweakcn.com):

- Warm amber/orange primary color
- Professional light & dark modes
- All shadcn/ui components themed
- Consistent design system

### 🔒 Complete Authentication

All auth flows included with server actions:

- ✅ **Signup** - Email/password registration
- ✅ **Login** - Secure authentication (demo: `demo@example.com` / `password123`)
- ✅ **Forgot Password** - Password reset flow
- ✅ **Reset Password** - Token-based password reset
- ✅ **Email Verification** - Email validation (demo code: `123456`)

**Features:**

- Client + server validation with Zod
- Password hashing with bcrypt
- Toast notifications
- Loading states
- Error handling
- Auto-redirects

### 🚂 Railway-Native Deployment

Deploys perfectly on Railway with:

- ✅ Health check endpoint (`/api/health`)
- ✅ System monitoring (`/api/system`)
- ✅ Environment validation at startup
- ✅ Graceful shutdown (SIGTERM handling)
- ✅ Production logging
- ✅ Zero configuration needed

### 🛡️ Type Safety Everywhere

```typescript
// Environment variables validated at startup
const config = loadAppConfig(); // Throws if invalid

// Forms validated on client AND server
const schema = signupSchema; // Single source of truth

// API responses are type-safe
const health: HealthCheckResponse = await HealthService.check();
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

## 📚 Documentation

### Getting Started

- **[Setup Guide](docs/SETUP.md)** - Detailed setup instructions
- **[Quick Reference](docs/QUICK_REFERENCE.md)** - Common commands and tasks
- **[Deployment Guide](docs/DEPLOYMENT.md)** - Railway deployment guide

### Architecture & Patterns

- **[Architecture Overview](docs/ARCHITECTURE.md)** - Why it's structured this way
- **[Server Actions Guide](docs/SERVER_ACTIONS_GUIDE.md)** - Complete server actions guide
- **[Server Actions Quick Start](docs/SERVER_ACTIONS_QUICK_START.md)** - Quick reference
- **[Architecture Update](docs/ARCHITECTURE_UPDATE.md)** - Latest improvements

### Migration & Cleanup

- **[API Routes Cleanup](docs/API_ROUTES_CLEANUP_GUIDE.md)** - API routes vs server actions
- **[Theme & Migration Summary](docs/THEME_AND_MIGRATION_SUMMARY.md)** - Complete migration summary
- **[Migration Checklist](docs/MIGRATION_CHECKLIST.md)** - Step-by-step guide
- **[Implementation Summary](docs/IMPLEMENTATION_SUMMARY_SERVER_ACTIONS.md)** - Detailed implementation

## 🔧 Built With

| Technology          | Purpose                         | Version  |
| ------------------- | ------------------------------- | -------- |
| **Next.js**         | React framework with App Router | 15.5.4   |
| **React**           | UI library                      | 19.2.0   |
| **TypeScript**      | Type safety                     | 5.9.3    |
| **Tailwind CSS**    | Utility-first styling           | 4.1.14   |
| **shadcn/ui**       | Component library               | Latest   |
| **Zod**             | Runtime validation              | 4.1.11   |
| **React Hook Form** | Form validation                 | 7.64.0   |
| **Server Actions**  | Data mutations                  | Built-in |
| **bcryptjs**        | Password hashing                | 3.0.2    |
| **Sonner**          | Toast notifications             | 2.0.7    |
| **next-themes**     | Theme management                | 0.4.6    |

## 🎓 Learn the Patterns

### Server Actions Pattern

All auth forms follow this pattern:

1. **Shared Schema** - Single Zod schema for validation
2. **Server Action** - Server-side logic with `'use server'`
3. **Client Form** - React Hook Form + useFormState
4. **Toast Feedback** - Success/error notifications

Example:

```typescript
// 1. Schema (src/features/auth/types/auth.types.ts)
export const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword);

// 2. Server Action (src/features/auth/actions/signup.action.ts)
'use server';

export async function signupAction(
  _prevState: SignupActionState | null,
  formData: FormData
): Promise<SignupActionState> {
  const result = signupSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
  });

  if (!result.success) {
    return { success: false, message: 'Validation failed', errors: result.error };
  }

  // Hash password, create user, etc.
  return { success: true, message: 'Account created!' };
}

// 3. Client Form (src/features/auth/components/SignupForm.tsx)
'use client';

export function SignupForm() {
  const [state, formAction] = useFormState(signupAction, null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = (data) => {
    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('password', data.password);
    formData.append('confirmPassword', data.confirmPassword);

    startTransition(() => formAction(formData));
  };

  return <form onSubmit={handleSubmit(onSubmit)}>...</form>;
}
```

## 🔮 Better-Auth Ready

This architecture is **designed for easy migration** to [better-auth](https://www.better-auth.com/):

### Why This Helps

1. **Pattern Alignment** - Better-auth uses server-side logic (like our server actions)
2. **Reusable Schemas** - Your Zod schemas work with better-auth
3. **Same Client Patterns** - Form components stay mostly the same
4. **Easy Migration** - Just swap server actions for better-auth actions

### Migration Path

```typescript
// Current (our server actions)
import { signupAction } from '@/features/auth/actions';

// Future (better-auth) - same pattern!
import { signUp } from '@/lib/auth-client';
```

**Estimated migration time:** 2-4 hours

**What you get:**

- OAuth providers (Google, GitHub, etc.)
- Session management
- 2FA support
- Email verification (built-in)
- Password reset (built-in)

## 🚀 Deployment

### Railway (Recommended)

**✅ Fully Optimized for Railway Railpack Builder**

This template is production-ready with all Railway deployment issues resolved:

1. Click the deploy button above
2. Set environment variables (if needed)
3. Deploy!

Railway automatically:

- ✅ Uses Railpack builder (modern, optimized)
- ✅ Detects Next.js and installs dependencies
- ✅ Builds the app with static asset copying
- ✅ Runs health checks on `/api/health`
- ✅ Binds to `0.0.0.0` for container networking
- ✅ Handles zero-downtime deployments

**Recent Fixes (October 2025):**

- Fixed server path for Railpack builder
- Fixed health check failures with `HOSTNAME=0.0.0.0`
- Fixed static files not being served (README showing instead of app)

See [CHANGELOG.md](CHANGELOG.md) for detailed fix information.

### Other Platforms

This template works on any platform that supports Next.js:

- **Vercel** - Native Next.js support
- **Netlify** - Next.js runtime
- **AWS** - Amplify or EC2
- **Google Cloud** - Cloud Run
- **Azure** - App Service

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) first.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📝 License

This project is licensed under the **MIT License with Attribution** - see the [LICENSE](LICENSE) file for details.

**TL;DR:** You can use this for anything (including commercial projects), but please give credit to the original project.

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing framework
- **shadcn** - For the beautiful UI components
- **Railway** - For the best deployment platform
- **tweakcn** - For the Amber Minimal theme
- **Community** - For all the feedback and contributions

## 📞 Support

- **Documentation** - Check the [docs](docs/) folder
- **Issues** - [GitHub Issues](https://github.com/contourkde/nextjs_best_practices/issues)
- **Discussions** - [GitHub Discussions](https://github.com/contourkde/nextjs_best_practices/discussions)

## 🗺️ Roadmap

- [ ] Add database integration examples (Prisma, Drizzle)
- [ ] Better-auth integration guide
- [ ] OAuth provider examples
- [ ] 2FA implementation
- [ ] Email service integration
- [ ] Stripe payment integration example
- [ ] Admin dashboard example
- [ ] Multi-tenancy example

## ⭐ Star History

If this template helped you, please consider giving it a star! It helps others discover the project.

---

**Built with ❤️ by the community**

**[Deploy Now](https://railway.com/deploy/nextjs-155-server-actions-with-shadcn?referralCode=fvqeo8&utm_medium=integration&utm_source=template&utm_campaign=generic)** | **[View Docs](docs/)** | **[Report Bug](https://github.com/contourkde/railway_nextjs_with_shadcn/issues)** | **[Request Feature](https://github.com/contourkde/railway_nextjs_with_shadcn/issues)**
