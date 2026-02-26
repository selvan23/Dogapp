export interface DatingEnv {
  API_BASE_URL: string;
  FEATURE_FLAGS: string;
  ANALYTICS_KEY: string;
  USE_MOCK_API: boolean;
}

export const datingEnv: DatingEnv = {
  API_BASE_URL: process.env.DATING_API_BASE_URL ?? 'https://api.example.com/dating',
  FEATURE_FLAGS: process.env.DATING_FEATURE_FLAGS ?? '',
  ANALYTICS_KEY: process.env.DATING_ANALYTICS_KEY ?? 'dating-local',
  USE_MOCK_API: (process.env.DATING_USE_MOCK_API ?? 'true') === 'true'
};
