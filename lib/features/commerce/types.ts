export interface BrandRef {
  readonly _id: string;
  readonly name: string;
  readonly slug?: string;
  readonly image?: string;
}

export interface CategoryRef {
  readonly _id: string;
  readonly name: string;
  readonly slug?: string;
  readonly image?: string;
}

export interface Product {
  readonly id: string;
  readonly _id: string;
  readonly title: string;
  readonly description?: string;
  readonly imageCover: string;
  readonly images?: readonly string[];
  readonly price: number;
  readonly priceAfterDiscount?: number;
  readonly ratingsAverage: number;
  readonly ratingsQuantity?: number;
  readonly quantity?: number;
  readonly sold?: number;
  readonly category?: CategoryRef;
  readonly brand?: BrandRef;
}

export interface ProductsListResponse {
  readonly results: number;
  readonly data: readonly Product[];
}

export interface WishlistListResponse {
  readonly status: 'success' | 'fail';
  readonly count: number;
  readonly data: readonly Product[];
}

export interface WishlistMutationResponse {
  readonly status: 'success' | 'fail';
  readonly message: string;
  readonly data: readonly string[];
}

export interface CartProductEntry {
  readonly count: number;
  readonly _id: string;
  readonly price: number;
  readonly product: Product | string;
}

export interface CartResponse {
  readonly status: 'success' | 'fail';
  readonly numOfCartItems: number;
  readonly cartId?: string;
  readonly data?: {
    readonly _id: string;
    readonly totalCartPrice: number;
    readonly products: readonly CartProductEntry[];
  };
}
