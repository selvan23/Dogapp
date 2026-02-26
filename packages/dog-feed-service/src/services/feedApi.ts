import {mockDataStore} from '@dogapp/shared-core';
import type {FeedItem} from '@dogapp/shared-types';
import {feedEnv} from '../config/env';

export async function getFeedItems(): Promise<FeedItem[]> {
  if (feedEnv.USE_MOCK_API) {
    const seeded = mockDataStore.get<FeedItem[]>('feed');
    if (seeded?.length) {
      return seeded;
    }
  }

  return [
    {
      id: 'feed-1',
      title: 'Fresh Organic Turkey & Peas',
      subtitle: 'Deal of the Day',
      mediaUrl: 'https://placehold.co/600x900/png',
      likes: 24500
    }
  ];
}
