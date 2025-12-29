import { VueQueryPlugin } from '@tanstack/vue-query'
import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import { isFeatureEnabled } from './config/features'
import { queryClient } from './lib/query-client'
import { initWebVitals } from './lib/web-vitals'
import { router } from './router'

// Import global styles with Tailwind CSS
import '@/assets/styles/main.css'

// Create Vue application
const app = createApp(App)

// Create Pinia store
const pinia = createPinia()

// Use plugins
app.use(pinia)
app.use(router)
app.use(VueQueryPlugin, { queryClient })

// Global error handler
app.config.errorHandler = (err, _instance, info) => {
  console.error('Global error:', err)
  console.error('Component info:', info)
}

// Mount the app first for faster initial render
app.mount('#app')

// Initialize Sentry lazily after mount (non-blocking)
if (isFeatureEnabled('sentry')) {
  import('./lib/sentry').then(({ initSentry }) => {
    initSentry(app, router)
  })
}

// Initialize Web Vitals tracking
if (isFeatureEnabled('analytics')) {
  initWebVitals()
}
