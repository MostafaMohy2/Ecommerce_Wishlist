import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { cartApi } from '../../../../lib/features/commerce/api/cartApi';
import { wishlistApi } from '../../../../lib/features/commerce/api/wishlistApi';
import { WishlistCartProvider } from '../../../../lib/features/commerce/context/WishlistCartContext';
import { FavoriteTab } from '../../../../lib/features/commerce/screens/tabs/FavoriteTab';
import { makeProduct } from '../../../utils/builders/commerceBuilders';

describe('FavoriteTab', () => {
  const navProp = { navigate: jest.fn() } as never;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(cartApi, 'fetchCart').mockResolvedValue({
      status: 'success',
      numOfCartItems: 1,
    });
  });

  it('renders populated wishlist items and filters by search query', async () => {
    jest.spyOn(wishlistApi, 'fetchWishlist').mockResolvedValue({
      status: 'success',
      count: 2,
      data: [
        makeProduct({ id: 'p-1', _id: 'p-1', title: 'Nike Shoe' }),
        makeProduct({ id: 'p-2', _id: 'p-2', title: 'Cotton Shirt' }),
      ],
    });

    let tree: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      tree = ReactTestRenderer.create(
        <WishlistCartProvider>
          <FavoriteTab navigation={navProp} route={{} as never} />
        </WishlistCartProvider>,
      );
    });

    expect(
      tree!.root.findByProps({ testID: 'wishlist.item.p-1' }),
    ).toBeTruthy();
    expect(
      tree!.root.findByProps({ testID: 'wishlist.item.p-2' }),
    ).toBeTruthy();

    act(() => {
      tree!.root
        .findByProps({ testID: 'header.input.search' })
        .props.onChangeText('no-match-xyz');
    });
    expect(
      tree!.root.findByProps({ testID: 'wishlist.emptySearchState' }),
    ).toBeTruthy();
  });

  it('renders empty state and navigates to Home on Explore Products tap', async () => {
    jest.spyOn(wishlistApi, 'fetchWishlist').mockResolvedValue({
      status: 'success',
      count: 0,
      data: [],
    });

    let tree: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      tree = ReactTestRenderer.create(
        <WishlistCartProvider>
          <FavoriteTab navigation={navProp} route={{} as never} />
        </WishlistCartProvider>,
      );
    });

    act(() => {
      tree!.root
        .findByProps({ testID: 'wishlist.emptyState.action' })
        .props.onPress();
    });
    expect((navProp as { navigate: jest.Mock }).navigate).toHaveBeenCalledWith(
      'Home',
    );
  });

  it('renders error view when initial load fails', async () => {
    jest
      .spyOn(wishlistApi, 'fetchWishlist')
      .mockRejectedValue({ kind: 'network', message: 'Offline' });

    let tree: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      tree = ReactTestRenderer.create(
        <WishlistCartProvider>
          <FavoriteTab navigation={navProp} route={{} as never} />
        </WishlistCartProvider>,
      );
    });

    expect(tree!.root.findByProps({ testID: 'defaultErrorView' })).toBeTruthy();
  });
});
