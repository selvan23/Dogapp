import {useEffect, useState} from 'react';
import type {DatingProfile} from '@dogapp/shared-types';
import {getProfiles} from '../services/datingApi';

export function useProfiles() {
  const [profiles, setProfiles] = useState<DatingProfile[]>([]);

  useEffect(() => {
    getProfiles().then(setProfiles);
  }, []);

  return profiles;
}
