import React from 'react';
import {Image, Text, View, StyleSheet} from 'react-native';

interface ProductCardProps {
  imageUrl: string;
  brand: string;
  name: string;
  price: number;
}

export function ProductCard({imageUrl, brand, name, price}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{uri: imageUrl}} style={styles.image} />
      <Text style={styles.brand}>{brand}</Text>
      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
      <Text style={styles.price}>${price.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {width: '48%', marginBottom: 16},
  image: {width: '100%', height: 170, borderRadius: 20, backgroundColor: '#F3F4F6'},
  brand: {fontFamily: 'Poppins-Medium', fontSize: 14, color: '#6B7280', marginTop: 8},
  name: {fontFamily: 'Poppins-SemiBold', fontSize: 16, color: '#111827'},
  price: {fontFamily: 'Poppins-Bold', fontSize: 22, color: '#19E61E', marginTop: 4}
});
