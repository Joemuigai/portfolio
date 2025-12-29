import type { Permission, Role } from '@/config/permissions'
import type { RouteLocationNormalized } from 'vue-router'

/**
 * Extended route meta with auth and permissions
 */
export interface RouteMeta {
  /**
   * Route requires authentication
   */
  requiresAuth?: boolean

  /**
   * Route is only for guests (non-authenticated users)
   */
  guestOnly?: boolean

  /**
   * Required permissions to access route
   */
  permissions?: Permission[]

  /**
   * Required roles to access route
   */
  roles?: Role[]

  /**
   * Page title for document title
   */
  title?: string

  /**
   * Layout to use for this route
   */
  layout?: 'public' | 'auth' | 'dashboard' | 'blank'
}

/**
 * Type-safe route location
 */
export type TypedRouteLocation = RouteLocationNormalized & {
  meta: RouteMeta
}

/**
 * Route names for type-safe navigation
 */
export type RouteNames =
  | 'home'
  | 'about'
  | 'services'
  | 'pricing'
  | 'contact'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'reset-password'
  | 'dashboard'
  | 'profile'
  | 'settings'
  | 'not-found'
  | 'forbidden'
