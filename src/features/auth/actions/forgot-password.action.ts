'use server';

import { forgotPasswordSchema } from '../types/auth.types';

/**
 * Server action response type
 */
export type ForgotPasswordActionState = {
  success: boolean;
  message: string;
  errors?: {
    email?: string[];
  };
};

/**
 * Forgot Password Server Action
 * Handles password reset request with server-side validation
 *
 * @param _prevState - Previous state from useFormState
 * @param formData - Form data from the client
 * @returns Action state with success/error information
 */
export async function forgotPasswordAction(
  _prevState: ForgotPasswordActionState | null,
  formData: FormData
): Promise<ForgotPasswordActionState> {
  try {
    // Extract form data
    const rawFormData = {
      email: formData.get('email'),
    };

    // Validate with Zod schema
    const validationResult = forgotPasswordSchema.safeParse(rawFormData);

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors;
      return {
        success: false,
        message: 'Validation failed. Please check your input.',
        errors: {
          email: errors.email,
        },
      };
    }

    const { email } = validationResult.data;

    // TODO: Check if user exists in database
    // Example:
    // const user = await db.user.findUnique({
    //   where: { email },
    // });
    //
    // if (!user) {
    //   // Return success anyway to prevent email enumeration
    //   return {
    //     success: true,
    //     message: 'If an account exists, a password reset email has been sent.',
    //   };
    // }

    // TODO: Generate password reset token
    // Example:
    // const resetToken = await generateResetToken(user.id);
    // const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`;

    // TODO: Send password reset email
    // Example:
    // await sendEmail({
    //   to: email,
    //   subject: 'Password Reset Request',
    //   html: `Click here to reset your password: ${resetUrl}`,
    // });

    // Mock password reset logic
    // eslint-disable-next-line no-console
    console.log('Password reset would be sent to:', email);

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Always return success to prevent email enumeration
    return {
      success: true,
      message: 'If an account exists with this email, a password reset link has been sent.',
    };
  } catch (error) {
    console.error('Forgot password action error:', error);
    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    };
  }
}
