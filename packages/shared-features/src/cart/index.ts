import type {ShopProduct} from '@dogapp/shared-types';

const items: ShopProduct[] = [];

export const cartFeature = {
  add(product: ShopProduct) {
    items.push(product);
  },
  list() {
    return items;
  },
  clear() {
    items.length = 0;
  }
};
