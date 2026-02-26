import type {ServiceModule} from '@dogapp/shared-types';
import {FeedNavigator} from './navigation/FeedNavigator';
import {getFeedItems} from './services/feedApi';

const feedModule: ServiceModule = {
  id: 'feed',
  version: '1.0.0',
  getTabConfig() {
    return {key: 'feed', title: 'Home', icon: 'home', order: 1};
  },
  getNavigator() {
    return FeedNavigator;
  },
  getDeepLinkPrefixes() {
    return ['dogapp://feed'];
  },
  async getMockDataSeed() {
    return getFeedItems();
  }
};

export default feedModule;
