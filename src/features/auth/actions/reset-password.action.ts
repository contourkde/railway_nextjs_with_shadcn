'use server';

import { resetPasswordSchema } from '../types/auth.types';
import { hashPassword } from '../lib/password';

/**
 * Server action response type
 */
export type ResetPasswordActionState = {
  success: boolean;
  message: string;
  errors?: {
    password?: string[];
    confirmPassword?: string[];
  };
};

/**
 * Reset Password Server Action
 * Handles password reset with server-side validation and hashing
 *
 * @param _prevState - Previous state from useFormState
 * @param formData - Form data from the client
 * @returns Action state with success/error information
 */
export async function resetPasswordAction(
  _prevState: ResetPasswordActionState | null,
  formData: FormData
): Promise<ResetPasswordActionState> {
  try {
    // Extract form data
    const rawFormData = {
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword'),
      token: formData.get('token'), // Reset token from URL
    };

    // Validate with Zod schema
    const validationResult = resetPasswordSchema.safeParse({
      password: rawFormData.password,
      confirmPassword: rawFormData.confirmPassword,
    });

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors;
      return {
        success: false,
        message: 'Validation failed. Please check your input.',
        errors: {
          password: errors.password,
          confirmPassword: errors.confirmPassword,
        },
      };
    }

    const { password } = validationResult.data;
    const token = rawFormData.token as string;

    // TODO: Verify reset token
    // Example:
    // const resetToken = await db.passwordResetToken.findUnique({
    //   where: { token },
    //   include: { user: true },
    // });
    //
    // if (!resetToken || resetToken.expiresAt < new Date()) {
    //   return {
    //     success: false,
    //     message: 'Invalid or expired reset token.',
    //   };
    // }

    // Hash the new password
    const hashedPassword = await hashPassword(password);

    // TODO: Update user password in database
    // Example:
    // await db.user.update({
    //   where: { id: resetToken.userId },
    //   data: { password: hashedPassword },
    // });
    //
    // // Delete used reset token
    // await db.passwordResetToken.delete({
    //   where: { id: resetToken.id },
    // });

    // Mock password reset logic
    // eslint-disable-next-line no-console
    console.log('Password would be reset with token:', token);
    // eslint-disable-next-line no-console
    console.log('New password hash:', hashedPassword.substring(0, 20) + '...');

    // Simulate database delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      success: true,
      message: 'Password reset successfully! You can now log in with your new password.',
    };
  } catch (error) {
    console.error('Reset password action error:', error);
    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    };
  }
}
