import { ValidateEmailForm } from '@/features/auth/components/ValidateEmailForm';
import Link from 'next/link';

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <ValidateEmailForm />
        <div className="text-center text-sm text-muted-foreground">
          <p>
            Didn&apos;t receive a code?{' '}
            <Link href="/signup" className="text-primary hover:underline">
              Resend
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
