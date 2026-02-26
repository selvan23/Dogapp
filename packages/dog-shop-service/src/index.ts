import type {ServiceModule} from '@dogapp/shared-types';
import {ShopNavigator} from './navigation/ShopNavigator';
import {getProducts} from './services/shopApi';

const shopModule: ServiceModule = {
  id: 'shop',
  version: '1.0.0',
  getTabConfig() {
    return {key: 'shop', title: 'Orders', icon: 'bag', order: 3};
  },
  getNavigator() {
    return ShopNavigator;
  },
  getDeepLinkPrefixes() {
    return ['dogapp://shop'];
  },
  async getMockDataSeed() {
    return getProducts();
  }
};

export default shopModule;
