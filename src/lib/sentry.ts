import { env } from '@/config/env'
import { isFeatureEnabled } from '@/config/features'
import type { App } from 'vue'
import type { Router } from 'vue-router'

// Lazy-loaded Sentry module
let SentryModule: typeof import('@sentry/vue') | null = null

/**
 * Lazy load Sentry SDK
 * Only loads Sentry when actually needed (after initial render)
 */
async function loadSentry() {
  if (SentryModule) return SentryModule
  SentryModule = await import('@sentry/vue')
  return SentryModule
}

/**
 * Initialize Sentry error monitoring (lazy-loaded)
 * Called after app is mounted to avoid blocking initial render
 */
export async function initSentry(app: App, router: Router) {
  if (!isFeatureEnabled('sentry') || !env.VITE_SENTRY_DSN) {
    return
  }

  // Defer Sentry initialization to after initial render
  requestIdleCallback(
    async () => {
      const Sentry = await loadSentry()

      Sentry.init({
        app,
        dsn: env.VITE_SENTRY_DSN,
        environment: env.VITE_SENTRY_ENVIRONMENT,
        release: `${env.VITE_APP_NAME}@${env.VITE_APP_VERSION}`,

        // Only include essential integrations (tree-shaking)
        integrations: [
          Sentry.browserTracingIntegration({ router }),
          // Replay is heavy (~200KB) - only include in production if needed
          ...(import.meta.env.PROD
            ? [
                Sentry.replayIntegration({
                  maskAllText: true,
                  blockAllMedia: true,
                }),
              ]
            : []),
        ],

        // Sample rates - lower in production to reduce overhead
        tracesSampleRate: import.meta.env.PROD ? 0.1 : 1.0,
        replaysSessionSampleRate: 0.05,
        replaysOnErrorSampleRate: 1.0,

        // Filter out specific errors
        beforeSend(event) {
          // Filter out known non-critical errors
          const errorType = event.exception?.values?.[0]?.type
          if (
            errorType === 'ChunkLoadError' ||
            errorType === 'NetworkError' ||
            errorType === 'AbortError'
          ) {
            return null
          }
          return event
        },
      })
    },
    { timeout: 2000 },
  )
}

/**
 * Set user context for Sentry
 */
export async function setSentryUser(user: { id: string; email?: string; name?: string } | null) {
  if (!isFeatureEnabled('sentry')) return

  const Sentry = await loadSentry()

  if (user) {
    Sentry.setUser({
      id: user.id,
      email: user.email,
      username: user.name,
    })
  } else {
    Sentry.setUser(null)
  }
}

/**
 * Capture an exception with context
 */
export async function captureException(error: Error, context?: Record<string, unknown>) {
  if (!isFeatureEnabled('sentry')) {
    console.error(error, context)
    return
  }

  const Sentry = await loadSentry()
  Sentry.captureException(error, {
    extra: context,
  })
}

/**
 * Capture a message
 */
export async function captureMessage(
  message: string,
  level: 'fatal' | 'error' | 'warning' | 'log' | 'info' | 'debug' = 'info',
) {
  if (!isFeatureEnabled('sentry')) {
    console.log(`[${level}] ${message}`)
    return
  }

  const Sentry = await loadSentry()
  Sentry.captureMessage(message, level)
}
