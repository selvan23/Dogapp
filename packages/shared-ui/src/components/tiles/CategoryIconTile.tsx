import React from 'react';
import {Pressable, Text, StyleSheet} from 'react-native';
import {useDogTheme} from '../../theme/useDogTheme';

interface CategoryIconTileProps {
  label: string;
  selected?: boolean;
}

export function CategoryIconTile({label, selected}: CategoryIconTileProps) {
  const theme = useDogTheme();
  return (
    <Pressable
      style={[
        styles.tile,
        {backgroundColor: selected ? theme.colors.primaryGreen : theme.colors.neutral100}
      ]}>
      <Text style={[styles.label, {color: theme.colors.neutral900}]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {height: 46, paddingHorizontal: 20, borderRadius: 28, justifyContent: 'center'},
  label: {fontFamily: 'Poppins-SemiBold', fontSize: 16}
});
