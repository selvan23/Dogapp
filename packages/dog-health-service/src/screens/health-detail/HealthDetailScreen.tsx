import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export function HealthDetailScreen() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Health Detail</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  title: {fontFamily: 'Poppins-Bold', fontSize: 24}
});
