import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useDogTheme} from '../../theme/useDogTheme';

interface GreetingHeaderProps {
  title: string;
  subtitle: string;
}

export function GreetingHeader({title, subtitle}: GreetingHeaderProps) {
  const theme = useDogTheme();
  return (
    <View style={styles.row}>
      <View style={[styles.avatar, {borderColor: theme.colors.primaryGreen}]} />
      <View style={styles.textCol}>
        <Text style={[styles.subtitle, {color: theme.colors.neutral500}]}>{subtitle}</Text>
        <Text style={[styles.title, {color: theme.colors.neutral900}]}>{title}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {flexDirection: 'row', alignItems: 'center', marginBottom: 16},
  avatar: {width: 44, height: 44, borderRadius: 22, borderWidth: 2},
  textCol: {marginLeft: 12},
  subtitle: {fontSize: 14, fontFamily: 'Poppins-Medium'},
  title: {fontSize: 30, fontFamily: 'Poppins-Bold'}
});
