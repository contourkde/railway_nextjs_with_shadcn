'use server';

import { loginSchema } from '../types/auth.types';
// import { verifyPassword } from '../lib/password'; // TODO: Use when database is integrated

/**
 * Server action response type
 */
export type LoginActionState = {
  success: boolean;
  message: string;
  errors?: {
    email?: string[];
    password?: string[];
  };
};

/**
 * Login Server Action
 * Handles user authentication with server-side validation
 *
 * @param prevState - Previous state from useActionState
 * @param formData - Form data from the client
 * @returns Action state with success/error information
 */
export async function loginAction(
  _prevState: LoginActionState | null,
  formData: FormData
): Promise<LoginActionState> {
  try {
    // Extract form data
    const rawFormData = {
      email: formData.get('email'),
      password: formData.get('password'),
    };

    // Validate with Zod schema
    const validationResult = loginSchema.safeParse(rawFormData);

    if (!validationResult.success) {
      const errors = validationResult.error.flatten().fieldErrors;
      return {
        success: false,
        message: 'Validation failed. Please check your input.',
        errors: {
          email: errors.email,
          password: errors.password,
        },
      };
    }

    const { email, password } = validationResult.data;

    // TODO: Fetch user from database
    // Example:
    // const user = await db.user.findUnique({
    //   where: { email },
    // });
    //
    // if (!user) {
    //   return {
    //     success: false,
    //     message: 'Invalid email or password',
    //   };
    // }
    //
    // const isValidPassword = await verifyPassword(password, user.password);
    //
    // if (!isValidPassword) {
    //   return {
    //     success: false,
    //     message: 'Invalid email or password',
    //   };
    // }

    // Mock authentication for now
    // eslint-disable-next-line no-console
    console.log('User would be authenticated:', { email });

    // Demo credentials check
    if (email === 'demo@example.com' && password === 'password123') {
      // Simulate database delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // TODO: Create session/JWT token
      // Example:
      // const session = await createSession(user.id);
      // cookies().set('session', session.token, {
      //   httpOnly: true,
      //   secure: process.env.NODE_ENV === 'production',
      //   sameSite: 'lax',
      //   maxAge: 60 * 60 * 24 * 7, // 7 days
      // });

      return {
        success: true,
        message: 'Login successful! Redirecting to dashboard...',
      };
    }

    return {
      success: false,
      message: 'Invalid email or password',
    };
  } catch (error) {
    console.error('Login action error:', error);
    return {
      success: false,
      message: 'An unexpected error occurred. Please try again.',
    };
  }
}
