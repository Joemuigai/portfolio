import { env } from './env'

/**
 * Feature flags for controlling application features
 * Can be toggled via environment variables or runtime configuration
 */
export interface FeatureFlags {
  /** Enable Progressive Web App features */
  pwa: boolean
  /** Use mock API for development */
  mockApi: boolean
  /** Enable dark mode toggle */
  darkMode: boolean
  /** Enable analytics tracking */
  analytics: boolean
  /** Enable Sentry error reporting */
  sentry: boolean
  /** Enable maintenance mode - redirects all routes to maintenance page */
  maintenanceMode: boolean
}

/**
 * Default feature flags based on environment
 */
export const features: FeatureFlags = {
  pwa: env.VITE_FEATURE_PWA,
  mockApi: env.VITE_FEATURE_MOCK_API,
  darkMode: true,
  analytics: !!env.VITE_ANALYTICS_ID,
  sentry: !!env.VITE_SENTRY_DSN,
  maintenanceMode: env.VITE_MAINTENANCE_MODE,
}

/**
 * Check if a feature is enabled
 */
export function isFeatureEnabled(feature: keyof FeatureFlags): boolean {
  return features[feature]
}
