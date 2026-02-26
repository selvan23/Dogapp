import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export function DatingDetailScreen() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Dating Detail</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  title: {fontFamily: 'Poppins-Bold', fontSize: 24}
});
