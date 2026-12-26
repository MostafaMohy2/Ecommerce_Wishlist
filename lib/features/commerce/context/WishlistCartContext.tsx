import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { t } from '../../../core/l10n/i18n';
import { ErrorParser } from '../../../core/network/ErrorParser';
import type { AppError } from '../../../core/types/AppError';
import { Toaster } from '../../../core/utils/Toaster';
import { cartApi } from '../api/cartApi';
import { wishlistApi } from '../api/wishlistApi';
import type { Product } from '../types';

export interface WishlistCartContextValue {
  readonly wishlistItems: readonly Product[];
  readonly wishlistIds: ReadonlySet<string>;
  readonly cartCount: number;
  readonly isWishlistLoading: boolean;
  readonly isWishlistRefetching: boolean;
  readonly wishlistError: AppError | null;
  readonly addingToCartIds: ReadonlySet<string>;
  readonly refreshWishlist: (silent?: boolean) => Promise<void>;
  readonly refreshCartCount: () => Promise<void>;
  readonly toggleWishlist: (product: Product) => Promise<void>;
  readonly removeFromWishlist: (productId: string) => Promise<void>;
  readonly addToCart: (productId: string) => Promise<void>;
}

const WishlistCartContext = createContext<WishlistCartContextValue | null>(
  null,
);

function buildIdSet(items: readonly Product[]): ReadonlySet<string> {
  return new Set(items.map(item => item.id || item._id));
}

export function WishlistCartProvider({
  children,
}: {
  readonly children: ReactNode;
}) {
  const [wishlistItems, setWishlistItems] = useState<readonly Product[]>([]);
  const [wishlistIds, setWishlistIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [cartCount, setCartCount] = useState(0);
  const [isWishlistLoading, setIsWishlistLoading] = useState(true);
  const [isWishlistRefetching, setIsWishlistRefetching] = useState(false);
  const [wishlistError, setWishlistError] = useState<AppError | null>(null);
  const [addingToCartIds, setAddingToCartIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const busyCartRef = useRef<Set<string>>(new Set());

  const wishlistItemsRef = useRef(wishlistItems);
  wishlistItemsRef.current = wishlistItems;
  const wishlistIdsRef = useRef(wishlistIds);
  wishlistIdsRef.current = wishlistIds;

  const refreshWishlist = useCallback(async (silent = false) => {
    const hasData = wishlistItemsRef.current.length > 0;
    if (!silent && !hasData) {
      setIsWishlistLoading(true);
    } else if (!silent) {
      setIsWishlistRefetching(true);
    }
    try {
      const response = await wishlistApi.fetchWishlist();
      const nextItems = Array.isArray(response.data) ? response.data : [];
      setWishlistItems(nextItems);
      setWishlistIds(buildIdSet(nextItems));
      setWishlistError(null);
    } catch (error) {
      const parsed = ErrorParser.parse(error);
      if (!silent || wishlistItemsRef.current.length === 0) {
        setWishlistError(parsed);
      }
    } finally {
      setIsWishlistLoading(false);
      setIsWishlistRefetching(false);
    }
  }, []);

  const refreshCartCount = useCallback(async () => {
    try {
      const response = await cartApi.fetchCart();
      setCartCount(response.numOfCartItems ?? 0);
    } catch {
      // Keep previous badge count on silent background failure
    }
  }, []);

  useEffect(() => {
    refreshWishlist(false);
    refreshCartCount();
  }, [refreshCartCount, refreshWishlist]);

  const removeFromWishlist = useCallback(async (productId: string) => {
    const prevItems = wishlistItemsRef.current;
    const prevIds = wishlistIdsRef.current;
    const nextItems = prevItems.filter(
      item => item.id !== productId && item._id !== productId,
    );
    setWishlistItems(nextItems);
    setWishlistIds(buildIdSet(nextItems));

    try {
      await wishlistApi.removeFromWishlist(productId);
      Toaster.showSuccess(t('wishlist.removed'));
    } catch (error) {
      setWishlistItems(prevItems);
      setWishlistIds(prevIds);
      Toaster.showError(ErrorParser.parse(error).message);
    }
  }, []);

  const toggleWishlist = useCallback(
    async (product: Product) => {
      const id = product.id || product._id;
      if (wishlistIdsRef.current.has(id)) {
        await removeFromWishlist(id);
        return;
      }

      const prevItems = wishlistItemsRef.current;
      const prevIds = wishlistIdsRef.current;
      const nextItems = [product, ...prevItems];
      setWishlistItems(nextItems);
      setWishlistIds(buildIdSet(nextItems));

      try {
        await wishlistApi.addToWishlist(id);
        Toaster.showSuccess(t('wishlist.added'));
      } catch (error) {
        setWishlistItems(prevItems);
        setWishlistIds(prevIds);
        Toaster.showError(ErrorParser.parse(error).message);
      }
    },
    [removeFromWishlist],
  );

  const addToCart = useCallback(async (productId: string) => {
    if (busyCartRef.current.has(productId)) {
      return;
    }
    busyCartRef.current.add(productId);
    setAddingToCartIds(new Set(busyCartRef.current));

    try {
      const response = await cartApi.addToCart(productId);
      if (typeof response.numOfCartItems === 'number') {
        setCartCount(response.numOfCartItems);
      }
      Toaster.showSuccess(t('cart.added'));
    } catch (error) {
      Toaster.showError(ErrorParser.parse(error).message);
    } finally {
      busyCartRef.current.delete(productId);
      setAddingToCartIds(new Set(busyCartRef.current));
    }
  }, []);

  const value = useMemo<WishlistCartContextValue>(
    () => ({
      wishlistItems,
      wishlistIds,
      cartCount,
      isWishlistLoading,
      isWishlistRefetching,
      wishlistError,
      addingToCartIds,
      refreshWishlist,
      refreshCartCount,
      toggleWishlist,
      removeFromWishlist,
      addToCart,
    }),
    [
      wishlistItems,
      wishlistIds,
      cartCount,
      isWishlistLoading,
      isWishlistRefetching,
      wishlistError,
      addingToCartIds,
      refreshWishlist,
      refreshCartCount,
      toggleWishlist,
      removeFromWishlist,
      addToCart,
    ],
  );

  return (
    <WishlistCartContext.Provider value={value}>
      {children}
    </WishlistCartContext.Provider>
  );
}

export function useWishlistCart(): WishlistCartContextValue {
  const context = useContext(WishlistCartContext);
  if (!context) {
    throw new Error('useWishlistCart must be used inside WishlistCartProvider');
  }
  return context;
}
