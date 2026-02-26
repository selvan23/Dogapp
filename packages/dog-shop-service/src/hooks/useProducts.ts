import {useEffect, useState} from 'react';
import type {ShopProduct} from '@dogapp/shared-types';
import {getProducts} from '../services/shopApi';

export function useProducts() {
  const [products, setProducts] = useState<ShopProduct[]>([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return products;
}
