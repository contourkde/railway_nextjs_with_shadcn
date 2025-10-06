import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const authPages = [
  {
    title: 'Sign Up',
    description: 'Server action with Zod validation & bcrypt hashing',
    href: '/signup',
    badge: 'Server Action',
  },
  {
    title: 'Login',
    description: 'Demo: demo@example.com / password123',
    href: '/login',
    badge: 'Server Action',
  },
  {
    title: 'Forgot Password',
    description: 'Password reset request with email validation',
    href: '/forgot-password',
    badge: 'Server Action',
  },
  {
    title: 'Reset Password',
    description: 'Token-based password reset with confirmation',
    href: '/reset-password',
    badge: 'Server Action',
  },
  {
    title: 'Verify Email',
    description: 'Demo code: 123456',
    href: '/verify-email',
    badge: 'Server Action',
  },
];

const demoPages = [
  {
    title: 'Dashboard',
    description: 'Sidebar layout with stats and activity feed',
    href: '/dashboard',
  },
];

export function Demo() {
  return (
    <div className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">Try It Live</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          All authentication flows use{' '}
          <span className="text-primary font-semibold">server actions</span> (no API routes!).
          Explore the Amber theme, Zod validation, and modern patterns.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              Authentication Flows
              <Badge variant="secondary" className="text-xs">
                5 Complete Flows
              </Badge>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {authPages.map((page) => (
                <Card key={page.href} className="hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-lg">{page.title}</CardTitle>
                      <Badge variant="outline" className="text-xs">
                        {page.badge}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm">{page.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={page.href}>Try Demo →</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-4">Dashboard Example</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {demoPages.map((page) => (
                <Card key={page.href} className="hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <CardTitle className="text-lg">{page.title}</CardTitle>
                    <CardDescription className="text-sm">{page.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild variant="outline" className="w-full">
                      <Link href={page.href}>View Dashboard →</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-primary/5 border border-primary/20 rounded-lg">
          <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
            🔑 Demo Credentials
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Use these credentials to test the login flow:
          </p>
          <div className="bg-background p-4 rounded border font-mono text-sm space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground min-w-[80px]">Email:</span>
              <span className="text-primary font-semibold">demo@example.com</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground min-w-[80px]">Password:</span>
              <span className="text-primary font-semibold">password123</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground min-w-[80px]">Verify Code:</span>
              <span className="text-primary font-semibold">123456</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-muted rounded text-xs text-muted-foreground space-y-1">
            <div>✅ All forms use server actions (no API routes)</div>
            <div>✅ Double validation: Client (React Hook Form) + Server (Zod)</div>
            <div>✅ Password hashing with bcrypt (server-side only)</div>
            <div>✅ Toast notifications with Sonner</div>
            <div>✅ Loading states with useTransition</div>
            <div>✅ Amber Minimal theme (light & dark modes)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
