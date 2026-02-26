import {mockDataStore} from '@dogapp/shared-core';
import type {HealthSummary} from '@dogapp/shared-types';
import {healthEnv} from '../config/env';

export async function getHealthSummary(): Promise<HealthSummary[]> {
  if (healthEnv.USE_MOCK_API) {
    const seeded = mockDataStore.get<HealthSummary[]>('health');
    if (seeded?.length) {
      return seeded;
    }
  }

  return [
    {
      id: 'health-1',
      nextShotName: 'Rabies Booster',
      daysLeft: 12,
      lastShotDate: 'Oct 2023',
      dueDate: 'Nov 2024',
      progress: 82
    }
  ];
}
