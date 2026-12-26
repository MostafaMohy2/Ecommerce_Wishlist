import { apiClient } from '../../../core/network/ApiClient';
import type { CartResponse } from '../types';

export const cartApi = {
  async fetchCart(signal?: AbortSignal): Promise<CartResponse> {
    const response = await apiClient.get<CartResponse>('/api/v2/cart', {
      signal,
    });
    return response.data;
  },

  async addToCart(productId: string): Promise<CartResponse> {
    const response = await apiClient.post<CartResponse>('/api/v2/cart', {
      productId,
    });
    return response.data;
  },
};
