import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {AuthEntryScreen, AuthProvider, useAuth} from '@dogapp/shared-core';
import {DogThemeProvider} from '@dogapp/shared-ui';
import {DatingNavigator} from '../navigation/DatingNavigator';

export function DatingStandaloneApp() {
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
        <AuthEntryScreen appLabel="Dog Dating" />
      </DogThemeProvider>
    );
  }

  return (
    <DogThemeProvider>
      <NavigationContainer>
        <DatingNavigator />
      </NavigationContainer>
    </DogThemeProvider>
  );
}
