import { z } from 'zod'

/**
 * Custom boolean transformer for env variables
 * Properly handles 'true'/'false' strings
 */
const booleanString = z
  .string()
  .transform(val => val === 'true')
  .default('false')

/**
 * Environment variable schema validation
 * Validates all required environment variables at runtime
 */
const envSchema = z.object({
  // Application
  VITE_APP_NAME: z.string().default('Vue Enterprise Starter'),
  VITE_APP_VERSION: z.string().default('1.0.0'),
  VITE_APP_URL: z.string().url().default('http://localhost:5173'),

  // API Configuration
  VITE_API_URL: z.string().url().default('http://localhost:8000/api'),
  VITE_API_TIMEOUT: z.coerce.number().default(30000),

  // Authentication
  VITE_AUTH_TOKEN_KEY: z.string().default('auth_token'),
  VITE_AUTH_REFRESH_KEY: z.string().default('refresh_token'),

  // Sentry
  VITE_SENTRY_DSN: z.string().optional(),
  VITE_SENTRY_ENVIRONMENT: z.string().default('development'),

  // Feature Flags
  VITE_FEATURE_PWA: booleanString,
  VITE_FEATURE_MOCK_API: booleanString,
  VITE_MAINTENANCE_MODE: booleanString,

  // Analytics
  VITE_ANALYTICS_ID: z.string().optional(),
})

/**
 * Parsed and validated environment variables
 * Throws an error if required variables are missing
 */
export const env = envSchema.parse(import.meta.env)

/**
 * Type-safe environment variable access
 */
export type Env = z.infer<typeof envSchema>
