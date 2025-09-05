import type { HttpAdapter } from '../../api/adapter/http.adapter';
import type { ApiResponse } from '../../utils/interface/ApiResponse';

export type LoginDTO  = { email: string; password: string };
export type SignUpDTO = { username: string; email: string; password: string };

export type AuthUser = {
  token?: string;
  user?: { userId: string; email: string; username: string };
};

export class AuthUC {
  constructor(private readonly http: HttpAdapter) {}

  signIn(dto: LoginDTO): Promise<ApiResponse<AuthUser>> {
    return this.http.post<AuthUser>('/auth/sign-in', {
      email: dto.email,
      password: dto.password,
    });
  }

  signUp(dto: SignUpDTO): Promise<ApiResponse<unknown>> {
    return this.http.post<unknown>('/auth/sign-up', dto);
  }

  signOut(): Promise<ApiResponse<{ ok: true }>> {
    return this.http.post<{ ok: true }>('/auth/sign-out', {});
  }

  me(): Promise<ApiResponse<{ userId: string }>> {
    return this.http.get<{ userId: string }>('/auth/me');
  }
}