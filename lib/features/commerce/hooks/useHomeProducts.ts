import { useCallback, useEffect, useMemo, useState } from 'react';
import { ErrorParser } from '../../../core/network/ErrorParser';
import type { AppError } from '../../../core/types/AppError';
import { productsApi } from '../api/productsApi';
import type { Product } from '../types';

export function useHomeProducts() {
  const [products, setProducts] = useState<readonly Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefetching, setIsRefetching] = useState(false);
  const [error, setError] = useState<AppError | null>(null);

  const loadProducts = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setIsRefetching(true);
    } else {
      setIsLoading(true);
    }
    try {
      const response = await productsApi.fetchProducts();
      setProducts(Array.isArray(response.data) ? response.data : []);
      setError(null);
    } catch (err) {
      setError(ErrorParser.parse(err));
    } finally {
      setIsLoading(false);
      setIsRefetching(false);
    }
  }, []);

  useEffect(() => {
    loadProducts(false);
  }, [loadProducts]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return products;
    }
    return products.filter(
      product =>
        product.title.toLowerCase().includes(query) ||
        product.brand?.name.toLowerCase().includes(query) ||
        product.category?.name.toLowerCase().includes(query),
    );
  }, [products, searchQuery]);

  return {
    products: filteredProducts,
    allProductsCount: products.length,
    searchQuery,
    setSearchQuery,
    clearSearch: useCallback(() => setSearchQuery(''), []),
    isLoading,
    isRefetching,
    error,
    refresh: useCallback(() => loadProducts(true), [loadProducts]),
    retry: useCallback(() => loadProducts(false), [loadProducts]),
  };
}
