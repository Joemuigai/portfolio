import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import type { Permission, Role } from '@/config/permissions'
import type { RouteMeta } from '@/types/router'

/**
 * Authentication guard
 * Redirects to login if user is not authenticated
 */
export function authGuard(
  to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext,
) {
  const authStore = useAuthStore()
  const meta = to.meta as RouteMeta

  if (meta.requiresAuth && !authStore.isAuthenticated) {
    next({
      name: 'login',
      query: { redirect: to.fullPath },
    })
    return
  }

  next()
}

/**
 * Guest guard
 * Redirects to dashboard if user is already authenticated
 */
export function guestGuard(
  to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext,
) {
  const authStore = useAuthStore()
  const meta = to.meta as RouteMeta

  if (meta.guestOnly && authStore.isAuthenticated) {
    next({ name: 'dashboard' })
    return
  }

  next()
}

/**
 * Permission guard
 * Checks if user has required permissions for the route
 */
export function permissionGuard(
  to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext,
) {
  const authStore = useAuthStore()
  const meta = to.meta as RouteMeta

  if (meta.permissions && meta.permissions.length > 0) {
    const userPermissions = authStore.userPermissions
    const hasPermission = meta.permissions.some((p: Permission) =>
      userPermissions.includes(p),
    )

    if (!hasPermission) {
      next({ name: 'forbidden' })
      return
    }
  }

  next()
}

/**
 * Role guard
 * Checks if user has required role for the route
 */
export function roleGuard(
  to: RouteLocationNormalized,
  _from: RouteLocationNormalized,
  next: NavigationGuardNext,
) {
  const authStore = useAuthStore()
  const meta = to.meta as RouteMeta

  if (meta.roles && meta.roles.length > 0) {
    const userRole = authStore.userRole
    const hasRole = userRole && meta.roles.includes(userRole as Role)

    if (!hasRole) {
      next({ name: 'forbidden' })
      return
    }
  }

  next()
}
