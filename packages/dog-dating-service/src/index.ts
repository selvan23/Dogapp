import type {ServiceModule} from '@dogapp/shared-types';
import {DatingNavigator} from './navigation/DatingNavigator';
import {getProfiles} from './services/datingApi';

const datingModule: ServiceModule = {
  id: 'dating',
  version: '1.0.0',
  getTabConfig() {
    return {key: 'dating', title: 'Explore', icon: 'compass', order: 2};
  },
  getNavigator() {
    return DatingNavigator;
  },
  getDeepLinkPrefixes() {
    return ['dogapp://dating'];
  },
  async getMockDataSeed() {
    return getProfiles();
  }
};

export default datingModule;
