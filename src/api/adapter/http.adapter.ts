import type { AxiosRequestConfig } from 'axios';
import type { ApiResponse } from '../../utils/interface/ApiResponse';

export interface HttpAdapter {
  get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
  post<T>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
  put<T>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
  patch<T>(url: string, body?: unknown, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
  delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>>;
}