import {useEffect, useState} from 'react';
import type {HealthSummary} from '@dogapp/shared-types';
import {getHealthSummary} from '../services/healthApi';

export function useHealthSummary() {
  const [summary, setSummary] = useState<HealthSummary[]>([]);

  useEffect(() => {
    getHealthSummary().then(setSummary);
  }, []);

  return summary;
}
