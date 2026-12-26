import { apiClient } from '../../../core/network/ApiClient';
import type { WishlistListResponse, WishlistMutationResponse } from '../types';

export const wishlistApi = {
  async fetchWishlist(signal?: AbortSignal): Promise<WishlistListResponse> {
    const response = await apiClient.get<WishlistListResponse>(
      '/api/v1/wishlist',
      { signal },
    );
    return response.data;
  },

  async addToWishlist(productId: string): Promise<WishlistMutationResponse> {
    const response = await apiClient.post<WishlistMutationResponse>(
      '/api/v1/wishlist',
      { productId },
    );
    return response.data;
  },

  async removeFromWishlist(
    productId: string,
  ): Promise<WishlistMutationResponse> {
    const response = await apiClient.delete<WishlistMutationResponse>(
      `/api/v1/wishlist/${encodeURIComponent(productId)}`,
    );
    return response.data;
  },
};
