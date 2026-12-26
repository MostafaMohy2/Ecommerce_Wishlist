import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { BottomTabBar } from '../../../lib/core/components/BottomTabBar';

describe('BottomTabBar', () => {
  it('renders 4 route tabs and navigates on inactive tab press', () => {
    const navigate = jest.fn();
    const emit = jest.fn(() => ({ defaultPrevented: false }));
    const state = {
      index: 0,
      routes: [
        { key: 'home-1', name: 'Home' },
        { key: 'cat-1', name: 'Categories' },
        { key: 'fav-1', name: 'Favorite' },
        { key: 'prof-1', name: 'Profile' },
      ],
    };

    let tree: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      tree = ReactTestRenderer.create(
        <BottomTabBar
          state={state as never}
          navigation={{ navigate, emit } as never}
          descriptors={{} as never}
          insets={{ top: 0, right: 0, bottom: 0, left: 0 }}
        />,
      );
    });

    expect(tree!.root.findByProps({ testID: 'tab.home' })).toBeTruthy();
    expect(tree!.root.findByProps({ testID: 'tab.categories' })).toBeTruthy();
    expect(tree!.root.findByProps({ testID: 'tab.favorite' })).toBeTruthy();
    expect(tree!.root.findByProps({ testID: 'tab.profile' })).toBeTruthy();

    act(() => {
      tree!.root.findByProps({ testID: 'tab.favorite' }).props.onPress();
    });
    expect(emit).toHaveBeenCalledWith({
      type: 'tabPress',
      target: 'fav-1',
      canPreventDefault: true,
    });
    expect(navigate).toHaveBeenCalledWith('Favorite');
  });
});
