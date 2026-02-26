import React, {type PropsWithChildren, useMemo} from 'react';
import {mockDataStore} from '@dogapp/shared-core';
import {DogThemeProvider} from '@dogapp/shared-ui';
import {superAppMocks} from '../mocks/superAppMocks';

export function ThemeProviderBridge({children}: PropsWithChildren) {
  useMemo(() => {
    mockDataStore.seed('feed', superAppMocks.feed);
    mockDataStore.seed('dating', superAppMocks.dating);
    mockDataStore.seed('shop', superAppMocks.shop);
    mockDataStore.seed('health', superAppMocks.health);
  }, []);

  return <DogThemeProvider>{children}</DogThemeProvider>;
}
