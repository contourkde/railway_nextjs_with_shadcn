import { z } from 'zod';

/**
 * Application Configuration Schema
 * Validates environment variables and provides type-safe configuration
 */
const appConfigSchema = z.object({
  app: z.object({
    name: z.string().default('Next.js Railway Template'),
    version: z.string().default('1.0.0'),
    env: z.enum(['development', 'production', 'test']).default('production'),
  }),
  server: z.object({
    port: z.number().int().positive().default(3000),
  }),
  railway: z.object({
    environment: z.string().optional(),
    projectId: z.string().optional(),
    serviceId: z.string().optional(),
  }),
});

export type AppConfig = z.infer<typeof appConfigSchema>;

/**
 * Load and validate application configuration
 */
export function loadAppConfig(): AppConfig {
  const config = {
    app: {
      name: process.env.NEXT_PUBLIC_APP_NAME || 'Next.js Railway Template',
      version: process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0',
      env: (process.env.NODE_ENV as 'development' | 'production' | 'test') || 'production',
    },
    server: {
      port: parseInt(process.env.PORT || '3000', 10),
    },
    railway: {
      environment: process.env.RAILWAY_ENVIRONMENT,
      projectId: process.env.RAILWAY_PROJECT_ID,
      serviceId: process.env.RAILWAY_SERVICE_ID,
    },
  };

  try {
    return appConfigSchema.parse(config);
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Configuration validation failed:', error.issues);
      throw new Error('Invalid application configuration');
    }
    throw error;
  }
}

/**
 * Get application configuration (singleton)
 */
let cachedConfig: AppConfig | null = null;

export function getAppConfig(): AppConfig {
  if (!cachedConfig) {
    cachedConfig = loadAppConfig();
  }
  return cachedConfig;
}
