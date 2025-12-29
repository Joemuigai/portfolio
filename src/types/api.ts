/**
 * Standard API response wrapper
 */
export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

/**
 * Paginated API response
 */
export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    currentPage: number
    lastPage: number
    perPage: number
    total: number
  }
}

/**
 * API error response
 */
export interface ApiError {
  message: string
  errors?: Record<string, string[]>
  statusCode: number
}

/**
 * Query parameters for list endpoints
 */
export interface QueryParams {
  page?: number
  perPage?: number
  search?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  [key: string]: unknown
}
