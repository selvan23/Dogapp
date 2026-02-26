export interface FeedItem {
  id: string;
  title: string;
  subtitle: string;
  mediaUrl: string;
  likes: number;
}

export interface DatingProfile {
  id: string;
  name: string;
  breed: string;
  age: number;
  milesAway: number;
  imageUrl: string;
  matchPercent: number;
}

export interface ShopProduct {
  id: string;
  brand: string;
  name: string;
  price: number;
  imageUrl: string;
}

export interface HealthSummary {
  id: string;
  nextShotName: string;
  daysLeft: number;
  lastShotDate: string;
  dueDate: string;
  progress: number;
}
