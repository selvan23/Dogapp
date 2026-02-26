import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';
import {AuthProvider, useAuth} from '@dogapp/shared-core';
import {ServiceRegistry} from './ServiceRegistry';
import {RootNavigator} from './RootNavigator';
import {ThemeProviderBridge} from '../theme/ThemeProviderBridge';
import {loadServices} from '../bootstrap/loadServices';
import {LoginScreen} from '../auth/LoginScreen';
import type {ServiceModule} from '@dogapp/shared-types';

export function AppRoot() {
  return (
    <AuthProvider>
      <AppRootContent />
    </AuthProvider>
  );
}

function AppRootContent() {
  const {isAuthenticated, isHydrating} = useAuth();
  const [services, setServices] = React.useState<ServiceModule[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      const loaded = await loadServices();
      if (!cancelled) {
        setServices(loaded);
        setIsLoading(false);
      }
    }

    bootstrap();

    return () => {
      cancelled = true;
    };
  }, []);

  const registry = React.useMemo(() => {
    const nextRegistry = new ServiceRegistry();
    services.forEach(service => nextRegistry.register(service));
    return nextRegistry;
  }, [services]);

  if (isHydrating) {
    return (
      <ThemeProviderBridge>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
        </View>
      </ThemeProviderBridge>
    );
  }

  if (!isAuthenticated) {
    return (
      <ThemeProviderBridge>
        <LoginScreen />
      </ThemeProviderBridge>
    );
  }

  return (
    <ThemeProviderBridge>
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <RootNavigator services={registry.getAll()} />
      )}
    </ThemeProviderBridge>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
