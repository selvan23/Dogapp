import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useDogTheme} from '../../theme/useDogTheme';

interface SearchPillInputProps {
  placeholder: string;
}

export function SearchPillInput({placeholder}: SearchPillInputProps) {
  const theme = useDogTheme();
  return (
    <View style={[styles.wrapper, {backgroundColor: theme.colors.neutral100}]}>
      <Text style={[styles.placeholder, {color: theme.colors.neutral500}]}>{placeholder}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {height: 56, borderRadius: 28, justifyContent: 'center', paddingHorizontal: 20},
  placeholder: {fontFamily: 'Poppins-Medium', fontSize: 16}
});
