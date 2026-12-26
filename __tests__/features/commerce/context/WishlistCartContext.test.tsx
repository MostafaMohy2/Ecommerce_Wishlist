import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { Toaster } from '../../../../lib/core/utils/Toaster';
import { cartApi } from '../../../../lib/features/commerce/api/cartApi';
import { wishlistApi } from '../../../../lib/features/commerce/api/wishlistApi';
import {
  WishlistCartProvider,
  useWishlistCart,
  type WishlistCartContextValue,
} from '../../../../lib/features/commerce/context/WishlistCartContext';
import { makeProduct } from '../../../utils/builders/commerceBuilders';

describe('WishlistCartContext', () => {
  const sample = makeProduct({ id: 'p-1', _id: 'p-1' });
  let latest: WishlistCartContextValue;

  function Consumer() {
    latest = useWishlistCart();
    return null;
  }

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(wishlistApi, 'fetchWishlist').mockResolvedValue({
      status: 'success',
      count: 1,
      data: [sample],
    });
    jest.spyOn(cartApi, 'fetchCart').mockResolvedValue({
      status: 'success',
      numOfCartItems: 2,
    });
  });

  async function mountProvider() {
    await act(async () => {
      ReactTestRenderer.create(
        <WishlistCartProvider>
          <Consumer />
        </WishlistCartProvider>,
      );
    });
  }

  it('hydrates wishlist items and cartCount on mount', async () => {
    await mountProvider();
    expect(latest.wishlistItems).toHaveLength(1);
    expect(latest.wishlistIds.has('p-1')).toBe(true);
    expect(latest.cartCount).toBe(2);
    expect(latest.isWishlistLoading).toBe(false);
  });

  it('rolls back optimistic remove on API failure and shows error toast', async () => {
    jest
      .spyOn(wishlistApi, 'removeFromWishlist')
      .mockRejectedValueOnce({ kind: 'network', message: 'Offline' });
    const errorToast = jest.spyOn(Toaster, 'showError');

    await mountProvider();
    await act(async () => {
      await latest.removeFromWishlist('p-1');
    });

    expect(latest.wishlistItems).toHaveLength(1);
    expect(latest.wishlistIds.has('p-1')).toBe(true);
    expect(errorToast).toHaveBeenCalledWith('Offline');
  });

  it('toggles a new product into wishlist and confirms with toast', async () => {
    const second = makeProduct({ id: 'p-2', _id: 'p-2', title: 'Adidas' });
    jest.spyOn(wishlistApi, 'addToWishlist').mockResolvedValueOnce({
      status: 'success',
      message: 'Added',
      data: ['p-2', 'p-1'],
    });
    const successToast = jest.spyOn(Toaster, 'showSuccess');

    await mountProvider();
    await act(async () => {
      await latest.toggleWishlist(second);
    });

    expect(latest.wishlistIds.has('p-2')).toBe(true);
    expect(successToast).toHaveBeenCalled();
  });

  it('guards duplicate addToCart taps per item and updates badge count', async () => {
    let resolvePost: (val: {
      status: 'success';
      numOfCartItems: number;
    }) => void;
    const postSpy = jest.spyOn(cartApi, 'addToCart').mockImplementationOnce(
      () =>
        new Promise(resolve => {
          resolvePost = resolve;
        }),
    );

    await mountProvider();
    let p1: Promise<void>;
    let p2: Promise<void>;
    await act(async () => {
      p1 = latest.addToCart('p-1');
      p2 = latest.addToCart('p-1');
    });
    expect(postSpy).toHaveBeenCalledTimes(1);
    expect(latest.addingToCartIds.has('p-1')).toBe(true);

    await act(async () => {
      resolvePost!({ status: 'success', numOfCartItems: 5 });
      await Promise.all([p1!, p2!]);
    });
    expect(latest.cartCount).toBe(5);
    expect(latest.addingToCartIds.has('p-1')).toBe(false);
  });
});
