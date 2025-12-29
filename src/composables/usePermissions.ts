import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import type { Permission, Role } from '@/config/permissions'

/**
 * Permissions composable for RBAC
 * Check user permissions and roles in components
 */
export function usePermissions() {
  const authStore = useAuthStore()

  const permissions = computed(() => authStore.userPermissions)
  const role = computed(() => authStore.userRole)

  /**
   * Check if user has a specific permission
   */
  function hasPermission(permission: Permission): boolean {
    return permissions.value.includes(permission)
  }

  /**
   * Check if user has any of the specified permissions
   */
  function hasAnyPermission(perms: Permission[]): boolean {
    return perms.some(p => permissions.value.includes(p))
  }

  /**
   * Check if user has all of the specified permissions
   */
  function hasAllPermissions(perms: Permission[]): boolean {
    return perms.every(p => permissions.value.includes(p))
  }

  /**
   * Check if user has a specific role
   */
  function hasRole(r: Role): boolean {
    return role.value === r
  }

  /**
   * Check if user has any of the specified roles
   */
  function hasAnyRole(roles: Role[]): boolean {
    return role.value !== null && roles.includes(role.value)
  }

  /**
   * Check if user is admin
   */
  const isAdmin = computed(() => role.value === 'admin')

  return {
    permissions,
    role,
    isAdmin,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    hasRole,
    hasAnyRole,
  }
}
