import axios, {
  type AxiosInstance,
  type AxiosError,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
} from 'axios'
import { apiConfig } from '@/config/api'
import { useAuthStore } from '@/stores/auth.store'

/**
 * Extended request config with retry options
 */
interface ExtendedAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
  _retryCount?: number
}

/**
 * Axios instance configured for API requests
 */
const axiosInstance: AxiosInstance = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: apiConfig.timeout,
  headers: apiConfig.headers,
})

/**
 * Maximum number of retry attempts for failed requests
 */
const MAX_RETRIES = 3

/**
 * HTTP status codes that should trigger a retry
 */
const RETRY_STATUS_CODES = [408, 429, 500, 502, 503, 504]

/**
 * Calculate exponential backoff delay
 */
function getRetryDelay(retryCount: number): number {
  return Math.pow(2, retryCount) * 1000 // 1s, 2s, 4s
}

/**
 * Request interceptor - adds auth token to requests
 */
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const authStore = useAuthStore()
    const token = authStore.accessToken

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error: AxiosError) => {
    return Promise.reject(error)
  },
)

/**
 * Response interceptor - handles token refresh and retries
 */
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as ExtendedAxiosRequestConfig

    if (!originalRequest) {
      return Promise.reject(error)
    }

    // Handle 401 Unauthorized - attempt token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const authStore = useAuthStore()
        await authStore.refreshAccessToken()

        // Retry the original request with new token
        const token = authStore.accessToken
        if (token) {
          originalRequest.headers.Authorization = `Bearer ${token}`
        }

        return axiosInstance(originalRequest)
      } catch (refreshError) {
        // Refresh failed, logout user
        const authStore = useAuthStore()
        authStore.logout()
        return Promise.reject(refreshError)
      }
    }

    // Handle retry logic for specific status codes
    const retryCount = originalRequest._retryCount ?? 0
    const shouldRetry =
      RETRY_STATUS_CODES.includes(error.response?.status ?? 0) &&
      retryCount < MAX_RETRIES

    if (shouldRetry) {
      originalRequest._retryCount = retryCount + 1
      const delay = getRetryDelay(retryCount)

      await new Promise(resolve => setTimeout(resolve, delay))
      return axiosInstance(originalRequest)
    }

    return Promise.reject(error)
  },
)

export { axiosInstance }
export default axiosInstance
