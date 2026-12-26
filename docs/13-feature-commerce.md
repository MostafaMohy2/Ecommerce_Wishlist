# 13 — Feature: Commerce (`HomeTab`, `FavoriteTab`, `CategoriesTab`, `ProfileTab`)

End-to-end product browsing, live wishlist management, and add-to-cart synchronization across tabs.

---

## 1. Screen Inventory

Navigator: `lib/features/commerce/screens/HomeScreen.tsx` (`createBottomTabNavigator<HomeTabParamList>`) wrapped in `<WishlistCartProvider>` using custom `BottomTabBar`.

| Tab Route | Screen File | Status | Notes |
| --- | --- | --- | --- |
| `Home` | `lib/features/commerce/screens/tabs/HomeTab.tsx` | Implemented | 2-column product grid (`GET /api/v1/products`), search filtering, wishlist heart toggle, `+` add-to-cart FAB, pull-to-refresh, shimmer/empty/error states. |
| `Categories` | `lib/features/commerce/screens/tabs/CategoriesTab.tsx` | Placeholder | Clean `#FFFFFF` surface rendering `EmptyStateView` (`categories.placeholder`). |
| `Favorite` | `lib/features/commerce/screens/tabs/FavoriteTab.tsx` | Implemented | Live wishlist feed (`GET /api/v1/wishlist`), optimistic remove, add-to-cart with live badge, silent refetch on focus (`useFocusEffect`), search filter, pull-to-refresh, shimmer/empty/error states. |
| `Profile` | `lib/features/commerce/screens/tabs/ProfileTab.tsx` | Verbatim (`DEC-002`) | Retained verbatim from `ECommerce-RN-c20` (`<View style={{backgroundColor:"#cdff60", flex:1}} />`). Explicitly exempted from design-system styling and Sign Out requirements. |

---

## 2. State & Context (`WishlistCartContext`)

File: `lib/features/commerce/context/WishlistCartContext.tsx`

```ts
export interface WishlistCartContextValue {
  readonly wishlistItems: readonly Product[];
  readonly wishlistIds: ReadonlySet<string>;
  readonly cartCount: number;
  readonly isWishlistLoading: boolean;
  readonly isWishlistRefetching: boolean;
  readonly wishlistError: AppError | null;
  readonly addingToCartIds: ReadonlySet<string>;
  readonly refreshWishlist: (silent?: boolean) => Promise<void>;
  readonly refreshCartCount: () => Promise<void>;
  readonly toggleWishlist: (product: Product) => Promise<void>;
  readonly removeFromWishlist: (productId: string) => Promise<void>;
  readonly addToCart: (productId: string) => Promise<void>;
}
```

### Behaviors
- **Initial mount:** Calls `refreshWishlist(false)` and `refreshCartCount()` once.
- **Optimistic wishlist add/remove:** Updates `wishlistItems` and `wishlistIds` immediately; rolls back to previous snapshot and shows `Toaster.showError` on failure; shows `Toaster.showSuccess` on success.
- **Double-tap guard on `addToCart`:** Uses `busyCartRef` (`Set<string>`) + `addingToCartIds` state to prevent duplicate concurrent `POST /api/v2/cart` calls for the same product.
- **Cart badge sync:** Updates `cartCount` from `response.numOfCartItems`; silent failure in `refreshCartCount()` preserves the previous badge count.

---

## 3. Feature Hooks

| Hook | File Path | Purpose |
| --- | --- | --- |
| `useHomeProducts` | `lib/features/commerce/hooks/useHomeProducts.ts` | Fetches `GET /api/v1/products`, manages loading/refresh/error states, and client-side search across `title`, `brand.name`, and `category.name`. |
| `useWishlistScreen` | `lib/features/commerce/hooks/useWishlistScreen.ts` | Client-side search filtering over `wishlistItems` exposing `filteredItems`, `isSearchActive`, `isSearchEmpty`, and `isTrulyEmpty`. |

---

## 4. API Modules & Types

- `lib/features/commerce/api/productsApi.ts` — `fetchProducts(signal?)` (`GET /api/v1/products`)
- `lib/features/commerce/api/wishlistApi.ts` — `fetchWishlist(signal?)`, `addToWishlist(productId)`, `removeFromWishlist(productId)`
- `lib/features/commerce/api/cartApi.ts` — `fetchCart(signal?)`, `addToCart(productId)`
- `lib/features/commerce/types.ts` — `BrandRef`, `CategoryRef`, `Product`, `ProductsListResponse`, `WishlistListResponse`, `WishlistMutationResponse`, `CartProductEntry`, `CartResponse`

See [09-network-layer.md](./09-network-layer.md) for interceptor, error normalization, and endpoint contracts.

---

## 5. Feature Components

### 5.1 `ProductCard` (`lib/features/commerce/components/ProductCard.tsx`)

```ts
export interface ProductCardProps {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly imageUri: string;
  readonly formattedPrice: string;
  readonly formattedOriginalPrice?: string;
  readonly ratingAverage: number;
  readonly isWishlisted: boolean;
  readonly isAddingToCart?: boolean; // default: false
  readonly onPress: () => void;
  readonly onToggleWishlist: () => void;
  readonly onAddToCart: () => void;
  readonly testIDPrefix?: string; // default: 'home.product'
}
```

### 5.2 `WishlistItemCard` (`lib/features/commerce/components/WishlistItemCard.tsx`)

```ts
export interface WishlistItemCardProps {
  readonly productId: string;
  readonly title: string;
  readonly imageUri: string;
  readonly colorHex?: string;
  readonly colorLabel?: string;
  readonly formattedPrice: string;
  readonly formattedOriginalPrice?: string;
  readonly isAddingToCart?: boolean; // default: false
  readonly onPress: () => void;
  readonly onRemoveWishlist: () => void;
  readonly onAddToCart: () => void;
}
```

*(Both components are wrapped in `React.memo`, use canonical tokens from `AppTheme`, cap font scaling with `AppFontScaling.cappedCard`, and stop event propagation on nested action buttons.)*

---

## 6. Deterministic `testID` Map

| Element | `testID` |
| --- | --- |
| Search input (shared header) | `header.input.search` |
| Clear search button | `header.button.clearSearch` |
| Cart button & badge | `header.button.cart` · `header.cart.badge` |
| Bottom tabs | `tab.home` · `tab.categories` · `tab.favorite` · `tab.profile` |
| `HomeTab` product list | `home.productList` |
| `HomeTab` empty state | `home.emptyState` |
| `ProductCard` container | `home.product.${id}` |
| `ProductCard` heart button | `home.product.wishlist.${id}` |
| `ProductCard` add-to-cart FAB | `home.product.addToCart.${id}` |
| `FavoriteTab` list | `wishlist.list` |
| `FavoriteTab` empty states | `wishlist.emptyState` · `wishlist.emptySearchState` |
| `WishlistItemCard` container | `wishlist.item.${productId}` |
| `WishlistItemCard` remove heart | `wishlist.item.remove.${productId}` |
| `WishlistItemCard` Add to Cart | `wishlist.item.addToCart.${productId}` |
| `CategoriesTab` placeholder | `categories.placeholder` |
| Shimmer skeletons | `shimmer.productGrid` · `shimmer.row` |
| Error / Empty views | `defaultErrorView` · `defaultErrorView.message` · `defaultErrorView.retry` |

---

## 7. Cross-Feature Integration

| Feature | Integration |
| --- | --- |
| `auth` ([13-feature-auth.md](./13-feature-auth.md)) | `HomeScreen` is rendered only when `AuthContext.isAuthenticated === true`. Protected wishlist/cart calls automatically attach the stored JWT and trigger single-shot `401` logout via `AuthContext.signOut`. |

---

## 8. Localization & Known Gaps

- Uses `common.*`, `tabs.*`, `home.*`, `wishlist.*`, `cart.*`, `categories.*`, and `errors.*` keys in `assets/translations/{en,ar}.json` (67/67 key parity verified).
- **Known Gaps:** Product card `onPress` and header cart `onPressCart` are no-ops (`ProductDetailsScreen` and `CartScreen` are out of scope for this phase). `ProfileTab.tsx` is intentionally unmodified per `DEC-002`.
