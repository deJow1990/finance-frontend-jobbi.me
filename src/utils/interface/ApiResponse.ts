import type { AxiosResponseHeaders } from 'axios';

export type OkResponse<T> = {
  ok: true;
  status: number;
  headers?: AxiosResponseHeaders;
  data: T;
};

export type ErrResponse = {
  ok: false;
  status?: number;
  headers?: AxiosResponseHeaders;
  error?: {
    statusCode?: number;
    message?: string | string[];
    [k: string]: unknown;
  };
};

export type ApiResponse<T> = OkResponse<T> | ErrResponse;