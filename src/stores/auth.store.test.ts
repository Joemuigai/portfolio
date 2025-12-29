import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '@/stores/auth.store'

// Mock the auth service
vi.mock('@/services/auth.service', () => ({
  authService: {
    login: vi.fn(),
    logout: vi.fn(),
    refreshToken: vi.fn(),
    getCurrentUser: vi.fn(),
  },
}))

// Mock crypto functions
vi.mock('@/lib/crypto', () => ({
  encrypt: vi.fn((val) => Promise.resolve(val)),
  decrypt: vi.fn((val) => Promise.resolve(val)),
}))

// Mock sentry
vi.mock('@/lib/sentry', () => ({
  setSentryUser: vi.fn(),
}))

describe('Auth Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('should start with unauthenticated state', () => {
    const store = useAuthStore()

    expect(store.user).toBeNull()
    expect(store.accessToken).toBeNull()
    expect(store.isAuthenticated).toBe(false)
    expect(store.isLoading).toBe(false)
    expect(store.error).toBeNull()
  })

  it('should have correct default computed values', () => {
    const store = useAuthStore()

    expect(store.userRole).toBeNull()
    expect(store.userPermissions).toEqual([])
  })

  it('should clear error when clearError is called', () => {
    const store = useAuthStore()
    store.error = 'Test error'

    store.clearError()

    expect(store.error).toBeNull()
  })
})
