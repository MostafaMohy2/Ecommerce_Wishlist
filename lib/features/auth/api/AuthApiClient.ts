import { apiClient } from '../../../core/network/ApiClient';
import type { AuthResponse, LoginRequest, RegisterRequest } from '../types';

export const AuthApiClient = {
  async loginUser(payload: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      '/api/v1/auth/signin',
      payload,
    );
    return response.data;
  },

  async registerUser(payload: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      '/api/v1/auth/signup',
      payload,
    );
    return response.data;
  },
};
