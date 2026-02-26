import {mockDataStore} from '@dogapp/shared-core';
import type {ShopProduct} from '@dogapp/shared-types';
import {shopEnv} from '../config/env';

export async function getProducts(): Promise<ShopProduct[]> {
  if (shopEnv.USE_MOCK_API) {
    const seeded = mockDataStore.get<ShopProduct[]>('shop');
    if (seeded?.length) {
      return seeded;
    }
  }

  return [
    {
      id: 'product-1',
      brand: 'Kong Premium',
      name: 'Indestructible Rubber Bone',
      price: 18.99,
      imageUrl: 'https://placehold.co/480x480/png'
    },
    {
      id: 'product-2',
      brand: 'PoshPaws',
      name: 'Handcrafted Leather Collar',
      price: 45,
      imageUrl: 'https://placehold.co/480x480/png'
    }
  ];
}
