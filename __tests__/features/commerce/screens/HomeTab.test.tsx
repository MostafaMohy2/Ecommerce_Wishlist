import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { cartApi } from '../../../../lib/features/commerce/api/cartApi';
import { productsApi } from '../../../../lib/features/commerce/api/productsApi';
import { wishlistApi } from '../../../../lib/features/commerce/api/wishlistApi';
import { WishlistCartProvider } from '../../../../lib/features/commerce/context/WishlistCartContext';
import { HomeTab } from '../../../../lib/features/commerce/screens/tabs/HomeTab';
import { makeProduct } from '../../../utils/builders/commerceBuilders';

describe('HomeTab', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(wishlistApi, 'fetchWishlist').mockResolvedValue({
      status: 'success',
      count: 0,
      data: [],
    });
    jest.spyOn(cartApi, 'fetchCart').mockResolvedValue({
      status: 'success',
      numOfCartItems: 0,
    });
  });

  it('renders product grid and toggles search empty state', async () => {
    jest.spyOn(productsApi, 'fetchProducts').mockResolvedValue({
      results: 1,
      data: [makeProduct({ id: 'p-1', _id: 'p-1', title: 'Air Max' })],
    });

    let tree: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      tree = ReactTestRenderer.create(
        <WishlistCartProvider>
          <HomeTab />
        </WishlistCartProvider>,
      );
    });

    expect(tree!.root.findByProps({ testID: 'home.product.p-1' })).toBeTruthy();

    act(() => {
      tree!.root
        .findByProps({ testID: 'header.input.search' })
        .props.onChangeText('zzzzz');
    });
    expect(tree!.root.findByProps({ testID: 'home.emptyState' })).toBeTruthy();
  });

  it('renders DefaultErrorView on failed initial load', async () => {
    jest
      .spyOn(productsApi, 'fetchProducts')
      .mockRejectedValueOnce({ kind: 'network', message: 'Offline' });

    let tree: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      tree = ReactTestRenderer.create(
        <WishlistCartProvider>
          <HomeTab />
        </WishlistCartProvider>,
      );
    });
    expect(tree!.root.findByProps({ testID: 'defaultErrorView' })).toBeTruthy();
  });
});
