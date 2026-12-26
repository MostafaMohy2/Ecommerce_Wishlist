import React, { useCallback } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  type ListRenderItemInfo,
} from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteSearchHeader } from '../../../../core/components/RouteSearchHeader';
import { DefaultErrorView } from '../../../../core/components/defaults/DefaultErrorView';
import { EmptyStateView } from '../../../../core/components/defaults/EmptyStateView';
import { RowShimmer } from '../../../../core/components/shimmer/RowShimmer';
import { t } from '../../../../core/l10n/i18n';
import type { HomeTabParamList } from '../../../../core/navigation/NavigationTypes';
import { AppColors, AppSpacing } from '../../../../core/theme/AppTheme';
import { AppFormatters } from '../../../../core/utils/AppFormatters';
import { WishlistItemCard } from '../../components/WishlistItemCard';
import { useWishlistCart } from '../../context/WishlistCartContext';
import { useWishlistScreen } from '../../hooks/useWishlistScreen';
import type { Product } from '../../types';

type FavoriteTabProps = BottomTabScreenProps<HomeTabParamList, 'Favorite'>;

function resolvePrices(product: Product) {
  const hasDiscount =
    typeof product.priceAfterDiscount === 'number' &&
    product.priceAfterDiscount > 0 &&
    product.priceAfterDiscount < product.price;
  return {
    formattedPrice: AppFormatters.formatCurrency(
      hasDiscount ? product.priceAfterDiscount! : product.price,
      'EGP',
    ),
    formattedOriginalPrice: hasDiscount
      ? AppFormatters.formatCurrency(product.price, 'EGP')
      : undefined,
  };
}

export function FavoriteTab({ navigation }: FavoriteTabProps) {
  const {
    wishlistItems,
    cartCount,
    isWishlistLoading,
    isWishlistRefetching,
    wishlistError,
    addingToCartIds,
    refreshWishlist,
    removeFromWishlist,
    addToCart,
  } = useWishlistCart();

  const {
    searchQuery,
    setSearchQuery,
    clearSearch,
    filteredItems,
    isSearchEmpty,
    isTrulyEmpty,
  } = useWishlistScreen(wishlistItems);

  useFocusEffect(
    useCallback(() => {
      refreshWishlist(true);
    }, [refreshWishlist]),
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Product>) => {
      const id = item.id || item._id;
      const { formattedPrice, formattedOriginalPrice } = resolvePrices(item);
      return (
        <View style={styles.itemWrapper}>
          <WishlistItemCard
            productId={id}
            title={item.title}
            imageUri={item.imageCover}
            formattedPrice={formattedPrice}
            formattedOriginalPrice={formattedOriginalPrice}
            isAddingToCart={addingToCartIds.has(id)}
            onPress={() => undefined}
            onRemoveWishlist={() => removeFromWishlist(id)}
            onAddToCart={() => addToCart(id)}
          />
        </View>
      );
    },
    [addingToCartIds, addToCart, removeFromWishlist],
  );

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <RouteSearchHeader
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        cartCount={cartCount}
        testIDPrefix="header"
      />
      {isWishlistLoading ? (
        <RowShimmer />
      ) : wishlistError && isTrulyEmpty ? (
        <DefaultErrorView
          error={wishlistError}
          onRetry={() => refreshWishlist(false)}
        />
      ) : isTrulyEmpty ? (
        <EmptyStateView
          icon="heart-outline"
          title={t('wishlist.emptyTitle')}
          subtitle={t('wishlist.emptySubtitle')}
          actionLabel={t('wishlist.exploreProducts')}
          onAction={() => navigation.navigate('Home')}
          testID="wishlist.emptyState"
        />
      ) : isSearchEmpty ? (
        <EmptyStateView
          icon="search-outline"
          title={t('wishlist.emptySearchTitle')}
          subtitle={t('wishlist.emptySearchSubtitle')}
          actionLabel={t('wishlist.clearSearch')}
          onAction={clearSearch}
          testID="wishlist.emptySearchState"
        />
      ) : (
        <FlatList
          testID="wishlist.list"
          data={filteredItems}
          renderItem={renderItem}
          keyExtractor={item => item.id || item._id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isWishlistRefetching}
              onRefresh={() => refreshWishlist(false)}
              tintColor={AppColors.primary}
              colors={[AppColors.primary]}
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.surface,
  },
  listContent: {
    paddingHorizontal: AppSpacing.screenGutter,
    paddingTop: AppSpacing.xs,
    paddingBottom: AppSpacing.xl,
  },
  itemWrapper: {
    marginBottom: AppSpacing.md,
  },
});
