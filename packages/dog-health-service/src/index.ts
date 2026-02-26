import type {ServiceModule} from '@dogapp/shared-types';
import {HealthNavigator} from './navigation/HealthNavigator';
import {getHealthSummary} from './services/healthApi';

const healthModule: ServiceModule = {
  id: 'health',
  version: '1.0.0',
  getTabConfig() {
    return {key: 'health', title: 'Profile', icon: 'heart', order: 4};
  },
  getNavigator() {
    return HealthNavigator;
  },
  getDeepLinkPrefixes() {
    return ['dogapp://health'];
  },
  async getMockDataSeed() {
    return getHealthSummary();
  }
};

export default healthModule;
