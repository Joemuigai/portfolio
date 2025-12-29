import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, AuthTokens, LoginCredentials, RegisterData } from '@/types/auth'
import { authService } from '@/services/auth.service'
import { encrypt, decrypt } from '@/lib/crypto'
import { env } from '@/config/env'
import { setSentryUser } from '@/lib/sentry'
import { logger } from '@/lib/logger'

/**
 * Authentication store
 * Manages user state, tokens, and auth actions
 */
export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null)
  const accessToken = ref<string | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Computed
  const isAuthenticated = computed(() => !!accessToken.value && !!user.value)
  const userRole = computed(() => user.value?.role ?? null)
  const userPermissions = computed(() => user.value?.permissions ?? [])

  // Private methods
  async function loadRefreshToken(): Promise<string | null> {
    try {
      const encrypted = localStorage.getItem(env.VITE_AUTH_REFRESH_KEY)
      if (!encrypted) return null
      return await decrypt(encrypted)
    } catch {
      return null
    }
  }

  async function saveRefreshToken(token: string): Promise<void> {
    try {
      const encrypted = await encrypt(token)
      localStorage.setItem(env.VITE_AUTH_REFRESH_KEY, encrypted)
    } catch {
      // Fallback: store without encryption
      localStorage.setItem(env.VITE_AUTH_REFRESH_KEY, token)
    }
  }

  function clearTokens(): void {
    accessToken.value = null
    localStorage.removeItem(env.VITE_AUTH_REFRESH_KEY)
    sessionStorage.removeItem('_ek') // Clear encryption key
  }

  function setAuthState(userData: User, tokens: AuthTokens): void {
    user.value = userData
    accessToken.value = tokens.accessToken
    saveRefreshToken(tokens.refreshToken)
    setSentryUser({ id: userData.id, email: userData.email, name: userData.name })
  }

  // Public actions
  async function login(credentials: LoginCredentials): Promise<void> {
    isLoading.value = true
    error.value = null

    try {
      const response = await authService.login(credentials)
      setAuthState(response.user, response.tokens)
      logger.info('User logged in', { userId: response.user.id })
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Login failed'
      logger.error('Login failed', { error: error.value })
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function register(data: RegisterData): Promise<void> {
    isLoading.value = true
    error.value = null

    try {
      const response = await authService.register(data)
      setAuthState(response.user, response.tokens)
      logger.info('User registered', { userId: response.user.id })
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Registration failed'
      logger.error('Registration failed', { error: error.value })
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function logout(): Promise<void> {
    try {
      await authService.logout()
    } catch {
      // Ignore logout errors
    } finally {
      user.value = null
      clearTokens()
      setSentryUser(null)
      logger.info('User logged out')
    }
  }

  async function refreshAccessToken(): Promise<void> {
    const refreshToken = await loadRefreshToken()

    if (!refreshToken) {
      throw new Error('No refresh token available')
    }

    try {
      const tokens = await authService.refreshToken(refreshToken)
      accessToken.value = tokens.accessToken
      await saveRefreshToken(tokens.refreshToken)
    } catch (err) {
      clearTokens()
      throw err
    }
  }

  async function fetchCurrentUser(): Promise<void> {
    if (!accessToken.value) {
      // Try to restore from refresh token
      const refreshToken = await loadRefreshToken()
      if (refreshToken) {
        try {
          await refreshAccessToken()
        } catch {
          return
        }
      } else {
        return
      }
    }

    try {
      user.value = await authService.getCurrentUser()
      if (user.value) {
        setSentryUser({ id: user.value.id, email: user.value.email, name: user.value.name })
      }
    } catch {
      clearTokens()
    }
  }

  function clearError(): void {
    error.value = null
  }

  return {
    // State
    user,
    accessToken,
    isLoading,
    error,

    // Computed
    isAuthenticated,
    userRole,
    userPermissions,

    // Actions
    login,
    register,
    logout,
    refreshAccessToken,
    fetchCurrentUser,
    clearError,
  }
})
