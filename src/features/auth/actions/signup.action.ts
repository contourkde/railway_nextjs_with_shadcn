'use server';

import { signupSchema } from '../types/auth.types';
import { hashPassword } from '../lib/password';

/**
 * Server action response type
 */
export type SignupActionState = {
  success: boolean;
  message: string;
  errors?: {
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
};

/**
 * Signup Server Action
 * Handles user registration with server-side validation and password hashing
 *
 * @param prevState - Previous state from useActionState
 * @param formData - Form data from the client
 * @returns Action state with success/error information
 */
export async function signupAction(
  _prevState: SignupActionState | null,
  formData: FormData
): Promise<SignupActionState> {
  try {
    // Extract form data
    const rawFormData = {
      email: formData.get('email'),
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword'),
    };

    // Validate with Zod schema
    const validationResult = signupSchema.safeParse(rawFormData);

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors;
      return {
        success: false,
        message: 'Validation failed. Please check your input.',
        errors: {
          email: errors.email,
          password: errors.password,
          confirmPassword: errors.confirmPassword,
        },
      };
    }

    const { email, password } = validationResult.data;

    // Hash password securely
    const hashedPassword = await hashPassword(password);

    // TODO: Store user in database
    // Example:
    // const user = await db.user.create({
    //   data: {
    //     email,
    //     password: hashedPassword,
    //   },
    // });

    // Mock user creation for now
    // eslint-disable-next-line no-console
    console.log('User would be created:', {
      email,
      passwordHash: hashedPassword.substring(0, 20) + '...',
    });

    // Simulate database delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      success: true,
      message: 'Account created successfully! Redirecting to login...',
    };
  } catch (error) {
    console.error('Signup action error:', error);
    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    };
  }
}
