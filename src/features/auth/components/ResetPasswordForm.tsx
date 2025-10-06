'use client';

import { useEffect, useActionState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { resetPasswordSchema, type ResetPasswordFormData } from '../types/auth.types';
import { resetPasswordAction } from '../actions';

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();

  // Get reset token from URL
  const token = searchParams.get('token') || '';

  // useActionState for server action integration (React 19)
  const [state, formAction, isPending] = useActionState(resetPasswordAction, null);

  // React Hook Form for client-side validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  // Handle successful password reset
  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      // Redirect to login after 2 seconds
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    }
  }, [state?.success, state?.message, toast, router]);

  // Client-side validation wrapper for server action
  const onSubmit = async (data: ResetPasswordFormData) => {
    // Create FormData for server action
    const formData = new FormData();
    formData.append('password', data.password);
    formData.append('confirmPassword', data.confirmPassword);
    formData.append('token', token);

    // Submit to server action (isPending is automatically managed by useActionState)
    formAction(formData);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Reset Password</CardTitle>
        <CardDescription>Enter your new password</CardDescription>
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
            <Label htmlFor="password">New Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              {...register('password')}
              disabled={isPending || state?.success}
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

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              {...register('confirmPassword')}
              disabled={isPending || state?.success}
            />
            {/* Client-side validation error */}
            {errors.confirmPassword && (
              <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>
            )}
            {/* Server-side validation error */}
            {state?.errors?.confirmPassword && (
              <p className="text-sm text-destructive">{state.errors.confirmPassword[0]}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isPending || state?.success}>
            {isPending ? 'Resetting...' : state?.success ? 'Password Reset' : 'Reset Password'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
