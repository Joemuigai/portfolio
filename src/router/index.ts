import { env } from '@/config/env'
import { isFeatureEnabled } from '@/config/features'
import type { Permission, Role } from '@/config/permissions'
import { useAuthStore } from '@/stores/auth.store'
import type { RouteMeta } from '@/types/router'
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'

/**
 * Vue Router instance
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
})

/**
 * Global before each guard
 * Handles maintenance mode, auth check, and applies route guards
 */
router.beforeEach(async (to, _from, next) => {
  const meta = to.meta as RouteMeta

  // Check maintenance mode first
  if (isFeatureEnabled('maintenanceMode')) {
    // Allow access to maintenance page itself
    if (to.name === 'maintenance') {
      return next()
    }
    // Redirect all other routes to maintenance page
    return next({ name: 'maintenance' })
  }

  const authStore = useAuthStore()

  // Try to restore auth state on first navigation
  if (!authStore.isAuthenticated && !authStore.user) {
    await authStore.fetchCurrentUser()
  }

  // Auth guard: Redirect to login if user is not authenticated
  if (meta.requiresAuth && !authStore.isAuthenticated) {
    return next({
      name: 'login',
      query: { redirect: to.fullPath },
    })
  }

  // Guest guard: Redirect to dashboard if user is already authenticated
  if (meta.guestOnly && authStore.isAuthenticated) {
    return next({ name: 'dashboard' })
  }

  // Permission guard: Check if user has required permissions
  if (meta.permissions && meta.permissions.length > 0) {
    const userPermissions = authStore.userPermissions
    const hasPermission = meta.permissions.some((p: Permission) => userPermissions.includes(p))

    if (!hasPermission) {
      return next({ name: 'forbidden' })
    }
  }

  // Role guard: Check if user has required role
  if (meta.roles && meta.roles.length > 0) {
    const userRole = authStore.userRole
    const hasRole = userRole && meta.roles.includes(userRole as Role)

    if (!hasRole) {
      return next({ name: 'forbidden' })
    }
  }

  next()
})

/**
 * Update document title after each navigation
 */
router.afterEach(to => {
  const meta = to.meta as RouteMeta
  const title = meta.title ? `${meta.title} | ${env.VITE_APP_NAME}` : env.VITE_APP_NAME
  document.title = title
})

export { router }
