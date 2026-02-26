export interface FeedEnv {
  API_BASE_URL: string;
  FEATURE_FLAGS: string;
  ANALYTICS_KEY: string;
  USE_MOCK_API: boolean;
}

export const feedEnv: FeedEnv = {
  API_BASE_URL: process.env.FEED_API_BASE_URL ?? 'https://api.example.com/feed',
  FEATURE_FLAGS: process.env.FEED_FEATURE_FLAGS ?? '',
  ANALYTICS_KEY: process.env.FEED_ANALYTICS_KEY ?? 'feed-local',
  USE_MOCK_API: (process.env.FEED_USE_MOCK_API ?? 'true') === 'true'
};
