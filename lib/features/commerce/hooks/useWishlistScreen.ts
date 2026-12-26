import { useCallback, useMemo, useState } from 'react';
import type { Product } from '../types';

export function useWishlistScreen(items: readonly Product[]) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return items;
    }
    return items.filter(
      item =>
        item.title.toLowerCase().includes(query) ||
        item.brand?.name.toLowerCase().includes(query) ||
        item.category?.name.toLowerCase().includes(query),
    );
  }, [items, searchQuery]);

  const isSearchActive = searchQuery.trim().length > 0;
  const isSearchEmpty =
    isSearchActive && items.length > 0 && filteredItems.length === 0;
  const isTrulyEmpty = items.length === 0;

  return {
    searchQuery,
    setSearchQuery,
    clearSearch: useCallback(() => setSearchQuery(''), []),
    filteredItems,
    isSearchActive,
    isSearchEmpty,
    isTrulyEmpty,
  };
}
