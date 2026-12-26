import type { Product } from '../../../lib/features/commerce/types';

export function makeProduct(overrides: Partial<Product> = {}): Product {
  const id = overrides.id ?? overrides._id ?? 'prod-1';
  return {
    id,
    _id: id,
    title: 'Nike Air Max 90',
    description: 'Classic running shoes',
    imageCover: 'https://example.com/shoe.png',
    price: 2000,
    priceAfterDiscount: 1500,
    ratingsAverage: 4.8,
    ratingsQuantity: 120,
    brand: { _id: 'b-1', name: 'Nike' },
    category: { _id: 'c-1', name: 'Footwear' },
    ...overrides,
  };
}
