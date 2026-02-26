export interface ShopEnv {
  API_BASE_URL: string;
  FEATURE_FLAGS: string;
  ANALYTICS_KEY: string;
  USE_MOCK_API: boolean;
}

export const shopEnv: ShopEnv = {
  API_BASE_URL: process.env.SHOP_API_BASE_URL ?? 'https://api.example.com/shop',
  FEATURE_FLAGS: process.env.SHOP_FEATURE_FLAGS ?? '',
  ANALYTICS_KEY: process.env.SHOP_ANALYTICS_KEY ?? 'shop-local',
  USE_MOCK_API: (process.env.SHOP_USE_MOCK_API ?? 'true') === 'true'
};
