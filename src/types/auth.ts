import type { Permission, Role } from '@/config/permissions'

/**
 * User entity
 */
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: Role
  permissions: Permission[]
  createdAt: string
  updatedAt: string
}

/**
 * Login credentials
 */
export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

/**
 * Registration data
 */
export interface RegisterData {
  name: string
  email: string
  password: string
  passwordConfirmation: string
}

/**
 * Authentication tokens
 */
export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

/**
 * Login response
 */
export interface LoginResponse {
  user: User
  tokens: AuthTokens
}

/**
 * Password reset request
 */
export interface ForgotPasswordData {
  email: string
}

/**
 * Password reset
 */
export interface ResetPasswordData {
  token: string
  email: string
  password: string
  passwordConfirmation: string
}
