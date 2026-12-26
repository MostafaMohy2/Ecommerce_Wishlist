import { apiClient } from '../../../core/network/ApiClient';
import type { ProductsListResponse } from '../types';

export const productsApi = {
  async fetchProducts(signal?: AbortSignal): Promise<ProductsListResponse> {
    const response = await apiClient.get<ProductsListResponse>(
      '/api/v1/products',
      { signal },
    );
    return response.data;
  },
};
