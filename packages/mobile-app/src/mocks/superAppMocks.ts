import type {DatingProfile, FeedItem, HealthSummary, ShopProduct} from '@dogapp/shared-types';

export const superAppMocks: {
  feed: FeedItem[];
  dating: DatingProfile[];
  shop: ShopProduct[];
  health: HealthSummary[];
} = {
  feed: [
    {
      id: 'feed-hero',
      title: 'Fresh Organic Turkey & Peas',
      subtitle: 'Deal of the Day',
      mediaUrl: 'https://placehold.co/600x900/png',
      likes: 24500
    }
  ],
  dating: [
    {
      id: 'dating-hero',
      name: 'Bella, 3',
      breed: 'Golden Retriever',
      age: 3,
      milesAway: 2.4,
      imageUrl: 'https://placehold.co/600x900/png',
      matchPercent: 98
    }
  ],
  shop: [
    {
      id: 'shop-1',
      brand: 'Kong Premium',
      name: 'Indestructible Rubber Bone',
      price: 18.99,
      imageUrl: 'https://placehold.co/480x480/png'
    },
    {
      id: 'shop-2',
      brand: 'PoshPaws',
      name: 'Handcrafted Leather Collar',
      price: 45,
      imageUrl: 'https://placehold.co/480x480/png'
    }
  ],
  health: [
    {
      id: 'health-hero',
      nextShotName: 'Rabies Booster',
      daysLeft: 12,
      lastShotDate: 'Oct 2023',
      dueDate: 'Nov 2024',
      progress: 82
    }
  ]
};
