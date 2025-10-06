'use client';

import { useEffect, useActionState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { loginSchema, type LoginFormData } from '../types/auth.types';
import { loginAction } from '../actions';

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();

  // useActionState for server action integration (React 19)
  const [state, formAction, isPending] = useActionState(loginAction, null);

  // React Hook Form for client-side validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  // Handle successful login
  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      // Redirect to dashboard after successful login
      setTimeout(() => {
        router.push('/dashboard');
      }, 1500);
    }
  }, [state?.success, state?.message, router, toast]);

  // Client-side validation wrapper for server action
  const onSubmit = async (data: LoginFormData) => {
    // Create FormData for server action
    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('password', data.password);

    // Submit to server action (isPending is automatically managed by useActionState)
    formAction(formData);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Server-side error message */}
          {state && !state.success && (
            <div className="p-3 text-sm text-destructive-foreground bg-destructive/10 border border-destructive rounded-md">
              {state.message}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register('email')}
              disabled={isPending}
            />
            {/* Client-side validation error */}
            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            {/* Server-side validation error */}
            {state?.errors?.email && (
              <p className="text-sm text-destructive">{state.errors.email[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register('password')}
              disabled={isPending}
            />
            {/* Client-side validation error */}
            {errors.password && (
              <p className="text-sm text-destructive">{errors.password.message}</p>
            )}
            {/* Server-side validation error */}
            {state?.errors?.password && (
              <p className="text-sm text-destructive">{state.errors.password[0]}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? 'Logging in...' : 'Login'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
