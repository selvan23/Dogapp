import {mockDataStore} from '@dogapp/shared-core';
import type {DatingProfile} from '@dogapp/shared-types';
import {datingEnv} from '../config/env';

export async function getProfiles(): Promise<DatingProfile[]> {
  if (datingEnv.USE_MOCK_API) {
    const seeded = mockDataStore.get<DatingProfile[]>('dating');
    if (seeded?.length) {
      return seeded;
    }
  }

  return [
    {
      id: 'match-1',
      name: 'Bella, 3',
      breed: 'Golden Retriever',
      age: 3,
      milesAway: 2.4,
      imageUrl: 'https://placehold.co/600x900/png',
      matchPercent: 98
    }
  ];
}
