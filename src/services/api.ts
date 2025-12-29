import { axiosInstance } from '@/lib/axios'
import type { ApiResponse, PaginatedResponse, QueryParams } from '@/types/api'

/**
 * Base API service class
 * Provides typed HTTP methods for making API requests
 */
export class ApiService {
  protected baseUrl: string

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl
  }

  /**
   * GET request
   */
  protected async get<T>(url: string, params?: QueryParams): Promise<T> {
    const { data } = await axiosInstance.get<ApiResponse<T>>(this.baseUrl + url, { params })
    return data.data
  }

  /**
   * GET paginated request
   */
  protected async getPaginated<T>(
    url: string,
    params?: QueryParams,
  ): Promise<PaginatedResponse<T>> {
    const { data } = await axiosInstance.get<PaginatedResponse<T>>(this.baseUrl + url, { params })
    return data
  }

  /**
   * POST request
   */
  protected async post<T, D = unknown>(url: string, payload?: D): Promise<T> {
    const { data } = await axiosInstance.post<ApiResponse<T>>(this.baseUrl + url, payload)
    return data.data
  }

  /**
   * PUT request
   */
  protected async put<T, D = unknown>(url: string, payload?: D): Promise<T> {
    const { data } = await axiosInstance.put<ApiResponse<T>>(this.baseUrl + url, payload)
    return data.data
  }

  /**
   * PATCH request
   */
  protected async patch<T, D = unknown>(url: string, payload?: D): Promise<T> {
    const { data } = await axiosInstance.patch<ApiResponse<T>>(this.baseUrl + url, payload)
    return data.data
  }

  /**
   * DELETE request
   */
  protected async delete<T>(url: string): Promise<T> {
    const { data } = await axiosInstance.delete<ApiResponse<T>>(this.baseUrl + url)
    return data.data
  }
}
