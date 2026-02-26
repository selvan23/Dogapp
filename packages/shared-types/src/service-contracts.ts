import type React from 'react';

export type ServiceId = 'feed' | 'dating' | 'shop' | 'health';

export interface ServiceTabConfig {
  key: string;
  title: string;
  icon: string;
  order: number;
}

export interface ServiceModule {
  id: ServiceId;
  version: string;
  getTabConfig(): ServiceTabConfig;
  getNavigator(): React.ComponentType;
  getDeepLinkPrefixes(): string[];
  getMockDataSeed?(): unknown;
}
