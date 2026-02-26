import React from 'react';
import {ImageBackground, Text, View, StyleSheet} from 'react-native';

interface MatchCardProps {
  imageUrl: string;
  name: string;
  breed: string;
  milesAway: number;
  matchPercent: number;
}

export function MatchCard({imageUrl, name, breed, milesAway, matchPercent}: MatchCardProps) {
  return (
    <ImageBackground source={{uri: imageUrl}} style={styles.card} imageStyle={styles.image}>
      <View style={styles.matchChip}>
        <Text style={styles.matchChipText}>{matchPercent}% MATCH</Text>
      </View>
      <View style={styles.bottom}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.meta}>{breed}</Text>
        <Text style={styles.meta}>{milesAway.toFixed(1)} miles away</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  card: {height: 520, borderRadius: 32, overflow: 'hidden', justifyContent: 'space-between', padding: 18},
  image: {borderRadius: 32},
  matchChip: {alignSelf: 'flex-start', borderWidth: 1, borderColor: '#FFFFFF66', borderRadius: 18, paddingHorizontal: 14, paddingVertical: 8},
  matchChipText: {fontFamily: 'Poppins-SemiBold', color: '#FFFFFF'},
  bottom: {marginBottom: 12},
  name: {fontFamily: 'Poppins-Bold', color: '#FFFFFF', fontSize: 38},
  meta: {fontFamily: 'Poppins-Medium', color: '#FFFFFF', fontSize: 16}
});
