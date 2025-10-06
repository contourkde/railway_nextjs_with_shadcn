'use server';

import { validateEmailSchema } from '../types/auth.types';

/**
 * Server action response type
 */
export type ValidateEmailActionState = {
  success: boolean;
  message: string;
  errors?: {
    code?: string[];
  };
};

/**
 * Validate Email Server Action
 * Handles email verification with server-side validation
 *
 * @param _prevState - Previous state from useFormState
 * @param formData - Form data from the client
 * @returns Action state with success/error information
 */
export async function validateEmailAction(
  _prevState: ValidateEmailActionState | null,
  formData: FormData
): Promise<ValidateEmailActionState> {
  try {
    // Extract form data
    const rawFormData = {
      code: formData.get('code'),
    };

    // Validate with Zod schema
    const validationResult = validateEmailSchema.safeParse(rawFormData);

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors;
      return {
        success: false,
        message: 'Validation failed. Please check your input.',
        errors: {
          code: errors.code,
        },
      };
    }

    const { code } = validationResult.data;

    // TODO: Verify code against database
    // Example:
    // const verification = await db.emailVerification.findUnique({
    //   where: { code },
    //   include: { user: true },
    // });
    //
    // if (!verification || verification.expiresAt < new Date()) {
    //   return {
    //     success: false,
    //     message: 'Invalid or expired verification code.',
    //   };
    // }
    //
    // // Mark email as verified
    // await db.user.update({
    //   where: { id: verification.userId },
    //   data: { emailVerified: true },
    // });
    //
    // // Delete used verification code
    // await db.emailVerification.delete({
    //   where: { id: verification.id },
    // });

    // Mock email validation logic
    // eslint-disable-next-line no-console
    console.log('Email verification code:', code);

    // Demo code check (for testing)
    if (code === '123456') {
      // Simulate database delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      return {
        success: true,
        message: 'Email verified successfully! You can now access all features.',
      };
    }

    return {
      success: false,
      message: 'Invalid verification code. Please check and try again.',
    };
  } catch (error) {
    console.error('Validate email action error:', error);
    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    };
  }
}
