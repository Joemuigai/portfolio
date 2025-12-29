import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import type { LoginCredentials, RegisterData } from '@/types/auth'

/**
 * Auth composable for components
 * Provides reactive auth state and actions
 */
export function useAuth() {
  const authStore = useAuthStore()

  // Reactive state
  const user = computed(() => authStore.user)
  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const isLoading = computed(() => authStore.isLoading)
  const error = computed(() => authStore.error)

  // Actions
  async function login(credentials: LoginCredentials) {
    await authStore.login(credentials)
  }

  async function register(data: RegisterData) {
    await authStore.register(data)
  }

  async function logout() {
    await authStore.logout()
  }

  function clearError() {
    authStore.clearError()
  }

  return {
    // State
    user,
    isAuthenticated,
    isLoading,
    error,

    // Actions
    login,
    register,
    logout,
    clearError,
  }
}
