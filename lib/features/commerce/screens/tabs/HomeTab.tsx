import React, { useCallback } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  type ListRenderItemInfo,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteSearchHeader } from '../../../../core/components/RouteSearchHeader';
import { DefaultErrorView } from '../../../../core/components/defaults/DefaultErrorView';
import { EmptyStateView } from '../../../../core/components/defaults/EmptyStateView';
import { ProductGridShimmer } from '../../../../core/components/shimmer/ProductGridShimmer';
import { t } from '../../../../core/l10n/i18n';
import { AppColors, AppSpacing } from '../../../../core/theme/AppTheme';
import { AppFormatters } from '../../../../core/utils/AppFormatters';
import { ProductCard } from '../../components/ProductCard';
import { useWishlistCart } from '../../context/WishlistCartContext';
import { useHomeProducts } from '../../hooks/useHomeProducts';
import type { Product } from '../../types';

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

export function HomeTab() {
  const {
    products,
    allProductsCount,
    searchQuery,
    setSearchQuery,
    clearSearch,
    isLoading,
    isRefetching,
    error,
    refresh,
    retry,
  } = useHomeProducts();
  const { wishlistIds, cartCount, addingToCartIds, toggleWishlist, addToCart } =
    useWishlistCart();

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Product>) => {
      const id = item.id || item._id;
      const { formattedPrice, formattedOriginalPrice } = resolvePrices(item);
      return (
        <View style={styles.gridItem}>
          <ProductCard
            id={id}
            title={item.title}
            subtitle={item.brand?.name ?? item.category?.name}
            imageUri={item.imageCover}
            formattedPrice={formattedPrice}
            formattedOriginalPrice={formattedOriginalPrice}
            ratingAverage={item.ratingsAverage}
            isWishlisted={wishlistIds.has(id)}
            isAddingToCart={addingToCartIds.has(id)}
            onPress={() => undefined}
            onToggleWishlist={() => toggleWishlist(item)}
            onAddToCart={() => addToCart(id)}
          />
        </View>
      );
    },
    [addingToCartIds, addToCart, toggleWishlist, wishlistIds],
  );

  const isSearchActive = searchQuery.trim().length > 0;

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <RouteSearchHeader
        searchQuery={searchQuery}
        onChangeSearchQuery={setSearchQuery}
        cartCount={cartCount}
        testIDPrefix="header"
      />
      {isLoading ? (
        <ProductGridShimmer />
      ) : error && allProductsCount === 0 ? (
        <DefaultErrorView error={error} onRetry={retry} />
      ) : products.length === 0 ? (
        <EmptyStateView
          icon={isSearchActive ? 'search-outline' : 'bag-outline'}
          title={
            isSearchActive ? t('home.emptySearchTitle') : t('home.emptyTitle')
          }
          subtitle={
            isSearchActive
              ? t('home.emptySearchSubtitle')
              : t('home.emptySubtitle')
          }
          actionLabel={isSearchActive ? t('home.clearSearch') : undefined}
          onAction={isSearchActive ? clearSearch : undefined}
          testID="home.emptyState"
        />
      ) : (
        <FlatList
          testID="home.productList"
          data={products}
          renderItem={renderItem}
          keyExtractor={item => item.id || item._id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={refresh}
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
    paddingBottom: AppSpacing.xl,
  },
  columnWrapper: {
    gap: AppSpacing.gridGap,
    marginBottom: AppSpacing.gridGap,
  },
  gridItem: {
    flex: 1,
  },
});
