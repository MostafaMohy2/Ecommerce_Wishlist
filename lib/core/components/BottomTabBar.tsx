import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { t, type TranslationKey } from '../l10n/i18n';
import {
  AppComponentTokens,
  AppIconSizes,
  AppRadii,
  AppShadows,
  AppTouchTargets,
} from '../theme/AppTheme';

const TAB_META: Record<
  string,
  { icon: string; labelKey: TranslationKey; testID: string }
> = {
  Home: { icon: 'home-outline', labelKey: 'tabs.home', testID: 'tab.home' },
  Categories: {
    icon: 'grid-outline',
    labelKey: 'tabs.categories',
    testID: 'tab.categories',
  },
  Favorite: {
    icon: 'heart-outline',
    labelKey: 'tabs.wishlist',
    testID: 'tab.favorite',
  },
  Profile: {
    icon: 'person-outline',
    labelKey: 'tabs.account',
    testID: 'tab.profile',
  },
};

export function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const tokens = AppComponentTokens.bottomTabBar;

  return (
    <View
      style={[
        styles.bar,
        {
          paddingBottom: insets.bottom,
          height: tokens.barHeight + insets.bottom,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const meta = TAB_META[route.name] ?? TAB_META.Home;

        const handlePress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            testID={meta.testID}
            accessibilityRole="tab"
            accessibilityLabel={t(meta.labelKey)}
            accessibilityState={{ selected: isFocused }}
            onPress={handlePress}
            style={styles.tab}
          >
            <View style={[styles.iconWrap, isFocused && styles.activeCircle]}>
              <Ionicons
                name={meta.icon}
                size={AppIconSizes.md}
                color={
                  isFocused ? tokens.activeIconColor : tokens.inactiveIconColor
                }
              />
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const tokens = AppComponentTokens.bottomTabBar;

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: tokens.backgroundColor,
    borderTopStartRadius: tokens.borderTopRadius,
    borderTopEndRadius: tokens.borderTopRadius,
    alignItems: 'center',
    justifyContent: 'space-around',
    ...AppShadows.stickyBar,
  },
  tab: {
    flex: 1,
    minWidth: AppTouchTargets.minSize,
    minHeight: tokens.barHeight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: tokens.activeCircleSize,
    height: tokens.activeCircleSize,
    borderRadius: AppRadii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeCircle: {
    backgroundColor: tokens.activeCircleBg,
  },
});
