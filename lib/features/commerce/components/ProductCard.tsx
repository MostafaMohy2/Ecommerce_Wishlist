import React, { memo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { AppImage } from '../../../core/components/AppImage';
import { t } from '../../../core/l10n/i18n';
import {
  AppColors,
  AppComponentTokens,
  AppFontScaling,
  AppIconSizes,
  AppRadii,
  AppShadows,
  AppSpacing,
  AppTouchTargets,
  AppTypography,
} from '../../../core/theme/AppTheme';
import { AppFormatters } from '../../../core/utils/AppFormatters';

export interface ProductCardProps {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly imageUri: string;
  readonly formattedPrice: string;
  readonly formattedOriginalPrice?: string;
  readonly ratingAverage: number;
  readonly isWishlisted: boolean;
  readonly isAddingToCart?: boolean;
  readonly onPress: () => void;
  readonly onToggleWishlist: () => void;
  readonly onAddToCart: () => void;
  readonly testIDPrefix?: string;
}

function ProductCardComponent({
  id,
  title,
  subtitle,
  imageUri,
  formattedPrice,
  formattedOriginalPrice,
  ratingAverage,
  isWishlisted,
  isAddingToCart = false,
  onPress,
  onToggleWishlist,
  onAddToCart,
  testIDPrefix = 'home.product',
}: ProductCardProps) {
  const formattedRating = AppFormatters.formatRating(ratingAverage);

  return (
    <Pressable
      testID={`${testIDPrefix}.${id}`}
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.imageContainer}>
        <AppImage
          uri={imageUri}
          resizeMode="cover"
          borderRadius={AppRadii.md}
          accessibilityLabel={title}
          style={styles.image}
        />
        <Pressable
          testID={`${testIDPrefix}.wishlist.${id}`}
          accessibilityRole="button"
          accessibilityLabel={
            isWishlisted
              ? t('home.removeFromWishlist', { title })
              : t('home.addToWishlist', { title })
          }
          accessibilityState={{ selected: isWishlisted }}
          hitSlop={AppTouchTargets.hitSlopCompact}
          onPress={event => {
            event.stopPropagation?.();
            onToggleWishlist();
          }}
          style={styles.heartButton}
        >
          <Ionicons
            name={isWishlisted ? 'heart' : 'heart-outline'}
            size={AppIconSizes.sm}
            color={AppColors.primary}
          />
        </Pressable>
      </View>

      <View style={styles.body}>
        <Text
          numberOfLines={1}
          maxFontSizeMultiplier={AppFontScaling.cappedCard}
          style={styles.title}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text
            numberOfLines={1}
            maxFontSizeMultiplier={AppFontScaling.cappedCard}
            style={styles.subtitle}
          >
            {subtitle}
          </Text>
        ) : null}

        <View style={styles.priceRow}>
          <Text
            maxFontSizeMultiplier={AppFontScaling.cappedCard}
            style={styles.price}
          >
            {formattedPrice}
          </Text>
          {formattedOriginalPrice ? (
            <Text
              maxFontSizeMultiplier={AppFontScaling.cappedCard}
              style={styles.originalPrice}
            >
              {formattedOriginalPrice}
            </Text>
          ) : null}
        </View>

        <View style={styles.footerRow}>
          <View style={styles.ratingRow}>
            <Text
              maxFontSizeMultiplier={AppFontScaling.cappedCard}
              style={styles.ratingText}
            >
              {t('home.review', { rating: formattedRating })}
            </Text>
            <Ionicons
              name="star"
              size={AppIconSizes.xs}
              color={AppColors.ratingStar}
              style={styles.starIcon}
            />
          </View>
          <Pressable
            testID={`${testIDPrefix}.addToCart.${id}`}
            accessibilityRole="button"
            accessibilityLabel={t('home.addToCart', { title })}
            accessibilityState={{ busy: isAddingToCart }}
            disabled={isAddingToCart}
            hitSlop={AppTouchTargets.hitSlopCompact}
            onPress={event => {
              event.stopPropagation?.();
              onAddToCart();
            }}
            style={styles.addFab}
          >
            {isAddingToCart ? (
              <ActivityIndicator size="small" color={AppColors.textInverse} />
            ) : (
              <Ionicons
                name="add"
                size={AppIconSizes.sm}
                color={AppColors.textInverse}
              />
            )}
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

export const ProductCard = memo(ProductCardComponent);

const cardTokens = AppComponentTokens.productCard;

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: cardTokens.backgroundColor,
    borderRadius: cardTokens.borderRadius,
    borderWidth: cardTokens.borderWidth,
    borderColor: cardTokens.borderColor,
    padding: AppSpacing.cardPaddingCompact,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 128,
    marginBottom: AppSpacing.xs,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  heartButton: {
    position: 'absolute',
    top: AppSpacing.xs,
    end: AppSpacing.xs,
    width: cardTokens.floatingHeartSize,
    height: cardTokens.floatingHeartSize,
    borderRadius: AppRadii.pill,
    backgroundColor: AppColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...AppShadows.floatingBadge,
  },
  body: {
    flex: 1,
  },
  title: {
    ...AppTypography.bodyMedium,
    color: AppColors.textPrimary,
    marginBottom: AppSpacing.xxs,
    textAlign: 'auto',
  },
  subtitle: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
    marginBottom: AppSpacing.xxs,
    textAlign: 'auto',
  },
  priceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: AppSpacing.xxs,
  },
  price: {
    ...AppTypography.priceCard,
    color: AppColors.textPrimary,
    marginEnd: AppSpacing.xs,
  },
  originalPrice: {
    ...AppTypography.priceStrikethrough,
    color: AppColors.priceStrikethrough,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  ratingText: {
    ...AppTypography.bodySmall,
    color: AppColors.textPrimary,
  },
  starIcon: {
    marginStart: AppSpacing.xxs,
  },
  addFab: {
    width: cardTokens.addFabSize,
    height: cardTokens.addFabSize,
    borderRadius: AppRadii.pill,
    backgroundColor: AppColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginStart: AppSpacing.xs,
  },
});
