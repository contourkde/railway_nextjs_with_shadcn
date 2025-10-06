'use client';

import { useEffect, useActionState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { forgotPasswordSchema, type ForgotPasswordFormData } from '../types/auth.types';
import { forgotPasswordAction } from '../actions';

export function ForgotPasswordForm() {
  const { toast } = useToast();

  // useActionState for server action integration (React 19)
  const [state, formAction, isPending] = useActionState(forgotPasswordAction, null);

  // React Hook Form for client-side validation
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  // Handle successful password reset request
  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      // Reset form after success
      reset();
    }
  }, [state?.success, state?.message, toast, reset]);

  // Client-side validation wrapper for server action
  const onSubmit = async (data: ForgotPasswordFormData) => {
    // Create FormData for server action
    const formData = new FormData();
    formData.append('email', data.email);

    // Submit to server action (isPending is automatically managed by useActionState)
    formAction(formData);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Forgot Password</CardTitle>
        <CardDescription>Enter your email to receive a password reset link</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Server-side error message */}
          {state && !state.success && (
            <div className="p-3 text-sm text-destructive-foreground bg-destructive/10 border border-destructive rounded-md">
              {state.message}
            </div>
          )}

          {/* Success message shown via toast, but keep inline for accessibility */}
          {state?.success && (
            <div className="p-3 text-sm text-green-700 bg-green-50 dark:bg-green-950 dark:text-green-300 border border-green-200 dark:border-green-800 rounded-md">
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
              disabled={isPending || state?.success}
            />
            {/* Client-side validation error */}
            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            {/* Server-side validation error */}
            {state?.errors?.email && (
              <p className="text-sm text-destructive">{state.errors.email[0]}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isPending || state?.success}>
            {isPending ? 'Sending...' : state?.success ? 'Email Sent' : 'Send Reset Link'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
