import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Feature {
  title: string;
  description: string;
  category: string;
}

const features: Feature[] = [
  {
    category: 'Architecture',
    title: 'Screaming Architecture',
    description:
      'Code organized by business domain, not technical layers. features/auth/, features/dashboard/ - your structure screams what the app does.',
  },
  {
    category: 'Modern Patterns',
    title: 'Server Actions Only',
    description:
      'Zero API routes for auth. All forms use Next.js 15 server actions with useFormState and useTransition. Type-safe, performant, modern.',
  },
  {
    category: 'Authentication',
    title: 'Complete Auth Flows',
    description:
      'Signup, login, password reset, email verification - all with server actions, Zod validation, bcrypt hashing, and toast notifications.',
  },
  {
    category: 'UI/UX',
    title: 'Amber Minimal Theme',
    description:
      'Beautiful warm amber theme from tweakcn. Professional light & dark modes. All shadcn/ui components pre-themed and ready to use.',
  },
  {
    category: 'Type Safety',
    title: 'Double Validation',
    description:
      'Client-side validation with React Hook Form for instant feedback. Server-side validation with Zod for security. Single source of truth.',
  },
  {
    category: 'Deployment',
    title: 'Railway-Native',
    description:
      'Health checks, environment validation, graceful shutdown. One-click deploy. Zero configuration. No mysterious failures.',
  },
  {
    category: 'Future-Proof',
    title: 'Better-Auth Ready',
    description:
      'Architecture designed for easy migration to better-auth. Reusable schemas, compatible patterns. Add OAuth in 2-4 hours.',
  },
  {
    category: 'Developer Experience',
    title: 'Comprehensive Docs',
    description:
      '8+ documentation files covering architecture, server actions, migration guides, and best practices. Learn the patterns, not just the code.',
  },
];

export function Features() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">What You Get</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          A foundation to build on, not features to remove. Proven patterns from production apps,
          not experimental ideas.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="hover:border-primary transition-colors">
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-2">
                  {feature.category}
                </Badge>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
