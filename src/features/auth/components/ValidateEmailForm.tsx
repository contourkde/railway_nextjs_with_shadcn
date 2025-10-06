'use client';

import { useEffect, useActionState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { validateEmailSchema, type ValidateEmailFormData } from '../types/auth.types';
import { validateEmailAction } from '../actions';

export function ValidateEmailForm() {
  const router = useRouter();
  const { toast } = useToast();

  // useActionState for server action integration (React 19)
  const [state, formAction, isPending] = useActionState(validateEmailAction, null);

  // React Hook Form for client-side validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ValidateEmailFormData>({
    resolver: zodResolver(validateEmailSchema),
  });

  // Handle successful email verification
  useEffect(() => {
    if (state?.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    }
  }, [state?.success, state?.message, toast, router]);

  // Client-side validation wrapper for server action
  const onSubmit = async (data: ValidateEmailFormData) => {
    // Create FormData for server action
    const formData = new FormData();
    formData.append('code', data.code);

    // Submit to server action (isPending is automatically managed by useActionState)
    formAction(formData);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Verify Email</CardTitle>
        <CardDescription>
          Enter the 6-digit code sent to your email (Demo code: 123456)
        </CardDescription>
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
            <Label htmlFor="code">Verification Code</Label>
            <Input
              id="code"
              type="text"
              placeholder="123456"
              maxLength={6}
              {...register('code')}
              disabled={isPending || state?.success}
              className="text-center text-2xl tracking-widest"
            />
            {/* Client-side validation error */}
            {errors.code && <p className="text-sm text-destructive">{errors.code.message}</p>}
            {/* Server-side validation error */}
            {state?.errors?.code && (
              <p className="text-sm text-destructive">{state.errors.code[0]}</p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={isPending || state?.success}>
            {isPending ? 'Verifying...' : state?.success ? 'Verified' : 'Verify Email'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
