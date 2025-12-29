import { axiosInstance } from '@/lib/axios'
import { apiConfig } from '@/config/api'
import type {
  User,
  AuthTokens,
  LoginCredentials,
  RegisterData,
  LoginResponse,
  ForgotPasswordData,
  ResetPasswordData,
} from '@/types/auth'
import type { ApiResponse } from '@/types/api'

/**
 * Authentication API service
 */
class AuthService {
  private endpoints = apiConfig.endpoints.auth

  /**
   * Login with email and password
   */
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const { data } = await axiosInstance.post<ApiResponse<LoginResponse>>(
      this.endpoints.login,
      credentials,
    )
    return data.data
  }

  /**
   * Register a new user
   */
  async register(registerData: RegisterData): Promise<LoginResponse> {
    const { data } = await axiosInstance.post<ApiResponse<LoginResponse>>(
      this.endpoints.register,
      registerData,
    )
    return data.data
  }

  /**
   * Logout current user
   */
  async logout(): Promise<void> {
    await axiosInstance.post(this.endpoints.logout)
  }

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string): Promise<AuthTokens> {
    const { data } = await axiosInstance.post<ApiResponse<AuthTokens>>(
      this.endpoints.refresh,
      { refreshToken },
    )
    return data.data
  }

  /**
   * Get current authenticated user
   */
  async getCurrentUser(): Promise<User> {
    const { data } = await axiosInstance.get<ApiResponse<User>>(this.endpoints.me)
    return data.data
  }

  /**
   * Request password reset
   */
  async forgotPassword(data: ForgotPasswordData): Promise<void> {
    await axiosInstance.post(this.endpoints.forgotPassword, data)
  }

  /**
   * Reset password with token
   */
  async resetPassword(data: ResetPasswordData): Promise<void> {
    await axiosInstance.post(this.endpoints.resetPassword, data)
  }
}

export const authService = new AuthService()
