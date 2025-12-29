import { env } from './env'

/**
 * Centralized API configuration
 * Single point of change for all API settings
 */
export const apiConfig = {
  /**
   * Base URL for API requests
   */
  baseURL: env.VITE_API_URL,

  /**
   * Request timeout in milliseconds
   */
  timeout: env.VITE_API_TIMEOUT,

  /**
   * Default headers for all requests
   */
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },

  /**
   * API endpoints organized by resource
   */
  endpoints: {
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      logout: '/auth/logout',
      refresh: '/auth/refresh',
      me: '/auth/me',
      forgotPassword: '/auth/forgot-password',
      resetPassword: '/auth/reset-password',
    },
    users: {
      list: '/users',
      get: (id: string) => `/users/${id}`,
      create: '/users',
      update: (id: string) => `/users/${id}`,
      delete: (id: string) => `/users/${id}`,
    },
  },
} as const

export type ApiConfig = typeof apiConfig
