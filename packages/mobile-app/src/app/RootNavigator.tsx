import React from 'react';
import {StyleSheet, View} from 'react-native';
import {registerSuperAppNavigator} from '@dogapp/shared-core';
import type {ServiceModule} from '@dogapp/shared-types';

interface RootNavigatorProps {
  services: ServiceModule[];
}

export function RootNavigator({services}: RootNavigatorProps) {
  const sorted = [...services].sort((a, b) => a.getTabConfig().order - b.getTabConfig().order);
  const [activeKey, setActiveKey] = React.useState(sorted[0]?.getTabConfig().key ?? 'feed');
  const active = sorted.find(service => service.getTabConfig().key === activeKey) ?? sorted[0];

  React.useEffect(() => {
    registerSuperAppNavigator(setActiveKey);
  }, []);

  if (!active) {
    return <View style={styles.container} />;
  }

  const ActiveScreen = active.getNavigator();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <ActiveScreen />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  content: {flex: 1}
});
