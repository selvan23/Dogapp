import React from 'react';
import {Pressable, Text, View, StyleSheet} from 'react-native';
import {useDogTheme} from '../../theme/useDogTheme';

interface ServiceShortcutTileProps {
  label: string;
  color: string;
  onPress?: () => void;
}

export function ServiceShortcutTile({label, color, onPress}: ServiceShortcutTileProps) {
  const theme = useDogTheme();
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={[styles.tile, {backgroundColor: color}]} />
      <Text style={[styles.label, {color: theme.colors.neutral900}]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {alignItems: 'center', width: 88},
  tile: {width: 84, height: 84, borderRadius: 20},
  label: {marginTop: 8, fontSize: 14, fontFamily: 'Poppins-SemiBold'}
});
