export interface HealthEnv {
  API_BASE_URL: string;
  FEATURE_FLAGS: string;
  ANALYTICS_KEY: string;
  USE_MOCK_API: boolean;
}

export const healthEnv: HealthEnv = {
  API_BASE_URL: process.env.HEALTH_API_BASE_URL ?? 'https://api.example.com/health',
  FEATURE_FLAGS: process.env.HEALTH_FEATURE_FLAGS ?? '',
  ANALYTICS_KEY: process.env.HEALTH_ANALYTICS_KEY ?? 'health-local',
  USE_MOCK_API: (process.env.HEALTH_USE_MOCK_API ?? 'true') === 'true'
};
