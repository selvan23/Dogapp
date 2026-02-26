import React from 'react';
import {View, StyleSheet} from 'react-native';
import {navigateToService} from '@dogapp/shared-core';
import {ServiceShortcutTile, colors} from '@dogapp/shared-ui';

export function HealthShortcutRow() {
  return (
    <View style={styles.row}>
      <ServiceShortcutTile label="Dog Feed" color={colors.primaryGreen} onPress={() => navigateToService('feed')} />
      <ServiceShortcutTile label="Dog Dating" color={colors.datingPink} onPress={() => navigateToService('dating')} />
      <ServiceShortcutTile label="Dog Shop" color={colors.shopBlue} onPress={() => navigateToService('shop')} />
      <ServiceShortcutTile label="Dog Health" color={colors.healthOrange} onPress={() => navigateToService('health')} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16}
});
