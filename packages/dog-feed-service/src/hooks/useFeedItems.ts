import {useEffect, useState} from 'react';
import type {FeedItem} from '@dogapp/shared-types';
import {getFeedItems} from '../services/feedApi';

export function useFeedItems() {
  const [items, setItems] = useState<FeedItem[]>([]);

  useEffect(() => {
    getFeedItems().then(setItems);
  }, []);

  return items;
}
