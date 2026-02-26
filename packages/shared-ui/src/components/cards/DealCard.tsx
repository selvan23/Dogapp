import React from 'react';
import {ImageBackground, Text, View, Pressable, StyleSheet} from 'react-native';
import {useDogTheme} from '../../theme/useDogTheme';

interface DealCardProps {
  imageUrl: string;
  title: string;
}

export function DealCard({imageUrl, title}: DealCardProps) {
  const theme = useDogTheme();
  return (
    <ImageBackground source={{uri: imageUrl}} style={styles.card} imageStyle={styles.image}>
      <View style={[styles.badge, {backgroundColor: theme.colors.primaryGreen}]}>
        <Text style={styles.badgeText}>DEAL OF THE DAY</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Pressable style={styles.cta}>
        <Text style={styles.ctaText}>Shop Now</Text>
      </Pressable>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  card: {height: 250, borderRadius: 32, overflow: 'hidden', padding: 20, justifyContent: 'flex-end'},
  image: {borderRadius: 32},
  badge: {alignSelf: 'flex-start', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6, marginBottom: 10},
  badgeText: {fontFamily: 'Poppins-SemiBold', fontSize: 12},
  title: {fontFamily: 'Poppins-Bold', fontSize: 38, color: '#FFFFFF', lineHeight: 42, marginBottom: 14},
  cta: {backgroundColor: '#FFFFFF', alignSelf: 'flex-start', borderRadius: 28, paddingHorizontal: 20, paddingVertical: 10},
  ctaText: {fontFamily: 'Poppins-SemiBold', fontSize: 24, color: '#111827'}
});
