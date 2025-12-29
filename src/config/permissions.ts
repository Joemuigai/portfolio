/**
 * Permission definitions for RBAC
 * Organized by resource/module
 */
export const PERMISSIONS = {
  // User management
  users: {
    view: 'users.view',
    create: 'users.create',
    update: 'users.update',
    delete: 'users.delete',
  },

  // Role management
  roles: {
    view: 'roles.view',
    create: 'roles.create',
    update: 'roles.update',
    delete: 'roles.delete',
    assign: 'roles.assign',
  },

  // Dashboard
  dashboard: {
    view: 'dashboard.view',
    analytics: 'dashboard.analytics',
  },

  // Settings
  settings: {
    view: 'settings.view',
    update: 'settings.update',
  },
} as const

/**
 * Role definitions with associated permissions
 */
export const ROLES = {
  admin: {
    name: 'Administrator',
    permissions: Object.values(PERMISSIONS).flatMap(p => Object.values(p)),
  },
  manager: {
    name: 'Manager',
    permissions: [
      PERMISSIONS.users.view,
      PERMISSIONS.users.create,
      PERMISSIONS.users.update,
      PERMISSIONS.dashboard.view,
      PERMISSIONS.dashboard.analytics,
      PERMISSIONS.settings.view,
    ],
  },
  user: {
    name: 'User',
    permissions: [PERMISSIONS.dashboard.view],
  },
} as const

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS][keyof (typeof PERMISSIONS)[keyof typeof PERMISSIONS]]
export type Role = keyof typeof ROLES
