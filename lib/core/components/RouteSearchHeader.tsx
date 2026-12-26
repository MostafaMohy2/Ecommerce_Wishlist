import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AppAssets } from '../constants/AppAssets';
import { t } from '../l10n/i18n';
import {
  AppColors,
  AppComponentTokens,
  AppFontScaling,
  AppIconSizes,
  AppRadii,
  AppSpacing,
  AppTouchTargets,
  AppTypography,
} from '../theme/AppTheme';
import { AppFormatters } from '../utils/AppFormatters';

export interface RouteSearchHeaderProps {
  readonly searchQuery: string;
  readonly onChangeSearchQuery: (query: string) => void;
  readonly onSubmitSearch?: () => void;
  readonly onPressCart?: () => void;
  readonly cartCount?: number;
  readonly placeholder?: string;
  readonly showLogo?: boolean;
  readonly testIDPrefix?: string;
}

export function RouteSearchHeader({
  searchQuery,
  onChangeSearchQuery,
  onSubmitSearch,
  onPressCart,
  cartCount = 0,
  placeholder = t('common.searchPlaceholder'),
  showLogo = true,
  testIDPrefix = 'header',
}: RouteSearchHeaderProps) {
  const badgeLabel = AppFormatters.formatBadgeCount(cartCount);
  const tokens = AppComponentTokens.searchHeader;

  return (
    <View style={styles.container}>
      {showLogo ? (
        <Image
          source={AppAssets.routeLogoBlue}
          resizeMode="contain"
          accessibilityLabel={t('common.brandName')}
          style={styles.logo}
        />
      ) : null}
      <View style={styles.row}>
        <View style={styles.searchPill}>
          <Ionicons
            name="search-outline"
            size={AppIconSizes.lg}
            color={tokens.iconColor}
            style={styles.searchIcon}
          />
          <TextInput
            testID={`${testIDPrefix}.input.search`}
            value={searchQuery}
            onChangeText={onChangeSearchQuery}
            onSubmitEditing={onSubmitSearch}
            placeholder={placeholder}
            placeholderTextColor={tokens.placeholderColor}
            accessibilityLabel={t('common.searchLabel')}
            returnKeyType="search"
            autoCapitalize="none"
            maxFontSizeMultiplier={AppFontScaling.cappedCard}
            style={styles.input}
          />
          {searchQuery.length > 0 ? (
            <Pressable
              testID={`${testIDPrefix}.button.clearSearch`}
              accessibilityRole="button"
              accessibilityLabel={t('common.clearSearch')}
              hitSlop={AppTouchTargets.hitSlopIcon24}
              onPress={() => onChangeSearchQuery('')}
              style={styles.clearButton}
            >
              <Ionicons
                name="close-circle"
                size={AppIconSizes.lg}
                color={AppColors.textSecondary}
              />
            </Pressable>
          ) : null}
        </View>
        <Pressable
          testID={`${testIDPrefix}.button.cart`}
          accessibilityRole="button"
          accessibilityLabel={t('common.cartWithCount', { count: cartCount })}
          onPress={onPressCart}
          style={styles.cartButton}
        >
          <Ionicons
            name="cart-outline"
            size={AppIconSizes.xl}
            color={tokens.iconColor}
          />
          {badgeLabel ? (
            <View testID={`${testIDPrefix}.cart.badge`} style={styles.badge}>
              <Text
                maxFontSizeMultiplier={AppFontScaling.cappedNav}
                style={styles.badgeText}
              >
                {badgeLabel}
              </Text>
            </View>
          ) : null}
        </Pressable>
      </View>
    </View>
  );
}

const tokens = AppComponentTokens.searchHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: tokens.backgroundColor,
    paddingHorizontal: AppSpacing.screenGutter,
    paddingTop: AppSpacing.xs,
    paddingBottom: AppSpacing.sm,
  },
  logo: {
    width: 68,
    height: 24,
    marginBottom: AppSpacing.xs,
    alignSelf: 'flex-start',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: AppTouchTargets.minSize,
    borderRadius: tokens.inputRadius,
    borderWidth: tokens.inputBorderWidth,
    borderColor: tokens.inputBorderColor,
    backgroundColor: AppColors.surface,
    paddingHorizontal: AppSpacing.md,
  },
  searchIcon: {
    marginEnd: AppSpacing.xs,
  },
  input: {
    flex: 1,
    ...AppTypography.bodyMedium,
    color: tokens.textColor,
    paddingVertical: AppSpacing.xs,
    textAlign: 'auto',
  },
  clearButton: {
    marginStart: AppSpacing.xs,
  },
  cartButton: {
    minWidth: AppTouchTargets.minSize,
    minHeight: AppTouchTargets.minSize,
    alignItems: 'center',
    justifyContent: 'center',
    marginStart: AppSpacing.xs,
  },
  badge: {
    position: 'absolute',
    top: AppSpacing.xxs,
    end: AppSpacing.xxs,
    minWidth: 18,
    height: 18,
    borderRadius: AppRadii.pill,
    backgroundColor: AppColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: AppSpacing.xxs,
  },
  badgeText: {
    ...AppTypography.caption,
    color: AppColors.textInverse,
    fontVariant: ['tabular-nums'],
  },
});
