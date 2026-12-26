import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { AppButton } from '../../../lib/core/components/AppButton';
import { AppTextField } from '../../../lib/core/components/AppTextField';
import { RouteSearchHeader } from '../../../lib/core/components/RouteSearchHeader';
import { DefaultErrorView } from '../../../lib/core/components/defaults/DefaultErrorView';
import { EmptyStateView } from '../../../lib/core/components/defaults/EmptyStateView';

describe('Core UI components', () => {
  it('AppButton calls onPress and shows spinner when isLoading', () => {
    const onPress = jest.fn();
    let tree: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      tree = ReactTestRenderer.create(
        <AppButton title="Login" onPress={onPress} testID="btn.login" />,
      );
    });
    const btn = tree!.root.findByProps({ testID: 'btn.login' });
    act(() => btn.props.onPress());
    expect(onPress).toHaveBeenCalledTimes(1);

    act(() => {
      tree!.update(
        <AppButton
          title="Login"
          onPress={onPress}
          isLoading
          testID="btn.login"
        />,
      );
    });
    expect(
      tree!.root.findByProps({ testID: 'btn.login.spinner' }),
    ).toBeTruthy();
  });

  it('AppTextField renders inline error and password toggle', () => {
    const onToggle = jest.fn();
    let tree: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      tree = ReactTestRenderer.create(
        <AppTextField
          label="Password"
          value="abc"
          onChangeText={jest.fn()}
          error="Too short"
          isPassword
          isPasswordVisible={false}
          onTogglePasswordVisibility={onToggle}
          testID="login.input.password"
          trailingActionTestID="login.button.togglePassword"
        />,
      );
    });
    expect(
      tree!.root.findByProps({ testID: 'login.input.password.error' }).props
        .children,
    ).toBe('Too short');
    act(() => {
      tree!.root
        .findByProps({ testID: 'login.button.togglePassword' })
        .props.onPress();
    });
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('RouteSearchHeader shows cart badge capped at 99+ and clears query', () => {
    const onChange = jest.fn();
    let tree: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      tree = ReactTestRenderer.create(
        <RouteSearchHeader
          searchQuery="nike"
          onChangeSearchQuery={onChange}
          cartCount={120}
        />,
      );
    });
    expect(
      tree!.root
        .findByProps({ testID: 'header.cart.badge' })
        .findAllByType(require('react-native').Text)[0].props.children,
    ).toBe('99+');
    const clearBtn = tree!.root.findByProps({
      testID: 'header.button.clearSearch',
    });
    expect(clearBtn.props.hitSlop).toEqual({
      top: 12,
      bottom: 12,
      left: 12,
      right: 12,
    });
    const clearIcon = clearBtn.findByProps({ name: 'close-circle' });
    expect(clearIcon.props.size).toBe(24);
    act(() => {
      clearBtn.props.onPress();
    });
    expect(onChange).toHaveBeenCalledWith('');
  });

  it('EmptyStateView and DefaultErrorView invoke callbacks', () => {
    const onAction = jest.fn();
    const onRetry = jest.fn();
    let emptyTree: ReactTestRenderer.ReactTestRenderer;
    let errorTree: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      emptyTree = ReactTestRenderer.create(
        <EmptyStateView
          icon="heart-outline"
          title="Empty"
          actionLabel="Explore"
          onAction={onAction}
        />,
      );
      errorTree = ReactTestRenderer.create(
        <DefaultErrorView
          error={{ kind: 'network', message: 'Offline' }}
          onRetry={onRetry}
        />,
      );
    });
    act(() => {
      emptyTree!.root
        .findByProps({ testID: 'emptyStateView.action' })
        .props.onPress();
      errorTree!.root
        .findByProps({ testID: 'defaultErrorView.retry' })
        .props.onPress();
    });
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
