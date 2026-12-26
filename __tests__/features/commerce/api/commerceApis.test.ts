import { apiClient } from '../../../../lib/core/network/ApiClient';
import { productsApi } from '../../../../lib/features/commerce/api/productsApi';
import { wishlistApi } from '../../../../lib/features/commerce/api/wishlistApi';
import { cartApi } from '../../../../lib/features/commerce/api/cartApi';

describe('Commerce APIs', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('productsApi.fetchProducts forwards signal', async () => {
    const spy = jest
      .spyOn(apiClient, 'get')
      .mockResolvedValueOnce({ data: { results: 0, data: [] } });
    const controller = new AbortController();
    await productsApi.fetchProducts(controller.signal);
    expect(spy).toHaveBeenCalledWith('/api/v1/products', {
      signal: controller.signal,
    });
  });

  it('wishlistApi calls GET/POST/DELETE with exact paths', async () => {
    const getSpy = jest.spyOn(apiClient, 'get').mockResolvedValueOnce({
      data: { status: 'success', count: 0, data: [] },
    });
    const postSpy = jest.spyOn(apiClient, 'post').mockResolvedValueOnce({
      data: { status: 'success', message: 'ok', data: ['p1'] },
    });
    const deleteSpy = jest.spyOn(apiClient, 'delete').mockResolvedValueOnce({
      data: { status: 'success', message: 'ok', data: [] },
    });

    await wishlistApi.fetchWishlist();
    await wishlistApi.addToWishlist('p1');
    await wishlistApi.removeFromWishlist('p1');

    expect(getSpy).toHaveBeenCalledWith('/api/v1/wishlist', {
      signal: undefined,
    });
    expect(postSpy).toHaveBeenCalledWith('/api/v1/wishlist', {
      productId: 'p1',
    });
    expect(deleteSpy).toHaveBeenCalledWith('/api/v1/wishlist/p1');
  });

  it('cartApi calls /api/v2/cart for GET and POST', async () => {
    const getSpy = jest.spyOn(apiClient, 'get').mockResolvedValueOnce({
      data: { status: 'success', numOfCartItems: 2 },
    });
    const postSpy = jest.spyOn(apiClient, 'post').mockResolvedValueOnce({
      data: { status: 'success', numOfCartItems: 3 },
    });

    await cartApi.fetchCart();
    await cartApi.addToCart('p1');

    expect(getSpy).toHaveBeenCalledWith('/api/v2/cart', { signal: undefined });
    expect(postSpy).toHaveBeenCalledWith('/api/v2/cart', { productId: 'p1' });
  });
});
