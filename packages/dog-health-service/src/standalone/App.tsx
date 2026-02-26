import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {AuthEntryScreen, AuthProvider, useAuth} from '@dogapp/shared-core';
import {DogThemeProvider} from '@dogapp/shared-ui';
import {HealthNavigator} from '../navigation/HealthNavigator';

export function HealthStandaloneApp() {
  return (
    <AuthProvider>
      <StandaloneContent />
    </AuthProvider>
  );
}

function StandaloneContent() {
  const {isAuthenticated, isHydrating} = useAuth();

  if (isHydrating) {
    return (
      <DogThemeProvider>
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
          <ActivityIndicator size="large" />
        </View>
      </DogThemeProvider>
    );
  }

  if (!isAuthenticated) {
    return (
      <DogThemeProvider>
        <AuthEntryScreen appLabel="Dog Health" />
      </DogThemeProvider>
    );
  }

  return (
    <DogThemeProvider>
      <NavigationContainer>
        <HealthNavigator />
      </NavigationContainer>
    </DogThemeProvider>
  );
}
