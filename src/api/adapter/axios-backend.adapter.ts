import axios, { AxiosError, AxiosHeaders, type AxiosRequestConfig } from 'axios';
import type { HttpAdapter } from './http.adapter';
import type { ApiResponse } from '../../utils/interface/ApiResponse';
import { API_BASE } from '@/src/lib/env';

const axiosInstance = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
});

export class ApiAdapterBackend implements HttpAdapter {
  private async request<T>(
    method: AxiosRequestConfig['method'],
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<T>> {
    try {
      const res = await axiosInstance.request<T>({ method, url, data, ...(config ?? {}) });
      const headers = new AxiosHeaders(res.headers as Record<string, string>);

      return {
        ok: true,
        status: res.status,
        headers,
        data: res.data as T,
      };
    } catch (e) {
      const err = e as AxiosError<unknown>;
      const status = err.response?.status;
      const payload = (err.response?.data ?? {}) as Record<string, unknown>;

      const headers = err.response?.headers
        ? new AxiosHeaders(err.response.headers as Record<string, string>)
        : undefined;

      return {
        ok: false,
        status,
        headers,
        error: {
          statusCode: (payload.statusCode as number | undefined) ?? status,
          message: (payload.message as string | string[] | undefined) ?? err.message,
          ...payload,
        },
      };
    }
  }

  get<T>(url: string, config?: AxiosRequestConfig) {
    return this.request<T>('get', url, undefined, config);
  }
  post<T>(url: string, body?: unknown, config?: AxiosRequestConfig) {
    return this.request<T>('post', url, body, config);
  }
  put<T>(url: string, body?: unknown, config?: AxiosRequestConfig) {
    return this.request<T>('put', url, body, config);
  }
  patch<T>(url: string, body?: unknown, config?: AxiosRequestConfig) {
    return this.request<T>('patch', url, body, config);
  }
  delete<T>(url: string, config?: AxiosRequestConfig) {
    return this.request<T>('delete', url, undefined, config);
  }
}