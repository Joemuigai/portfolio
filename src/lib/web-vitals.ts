import { onCLS, onFCP, onINP, onLCP, onTTFB, type Metric } from 'web-vitals'
import { logger } from './logger'
import { isFeatureEnabled } from '@/config/features'

/**
 * Report Web Vitals metrics
 */
function reportMetric(metric: Metric) {
  // Log in development
  if (import.meta.env.DEV) {
    logger.debug('Web Vital', {
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
    })
  }

  // Send to analytics in production
  if (isFeatureEnabled('analytics') && import.meta.env.PROD) {
    // Example: Send to Google Analytics
    // gtag('event', metric.name, {
    //   event_category: 'Web Vitals',
    //   value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
    //   event_label: metric.id,
    //   non_interaction: true,
    // })
  }
}

/**
 * Initialize Web Vitals tracking
 * Measures Core Web Vitals:
 * - LCP (Largest Contentful Paint)
 * - INP (Interaction to Next Paint)
 * - CLS (Cumulative Layout Shift)
 * - FCP (First Contentful Paint)
 * - TTFB (Time to First Byte)
 */
export function initWebVitals() {
  onCLS(reportMetric)
  onFCP(reportMetric)
  onINP(reportMetric)
  onLCP(reportMetric)
  onTTFB(reportMetric)
}
