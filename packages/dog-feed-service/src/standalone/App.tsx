import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {AuthEntryScreen, AuthProvider, useAuth} from '@dogapp/shared-core';
import {DogThemeProvider} from '@dogapp/shared-ui';
import {FeedNavigator} from '../navigation/FeedNavigator';

export function FeedStandaloneApp() {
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
        <AuthEntryScreen appLabel="Dog Feed" />
      </DogThemeProvider>
    );
  }

  return (
    <DogThemeProvider>
      <NavigationContainer>
        <FeedNavigator />
      </NavigationContainer>
    </DogThemeProvider>
  );
}
