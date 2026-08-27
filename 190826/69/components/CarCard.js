// =========================================================
// components/CarCard.js
// =========================================================
// Reusable card that displays a summary of a car object.
// Receives an onPress callback — the router navigation logic
// lives in the screen that uses this card, not in the card
// itself, so it stays reusable either way.
// =========================================================

import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

function formatPrice(value) {
  return `$${value.toLocaleString('en-US')}`;
}

export default function CarCard({ car, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image
        source={{ uri: car.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.info}>
        <Text style={styles.brand}>{car.brand}</Text>
        <Text style={styles.model}>{car.model}</Text>

        <View style={styles.row}>
          <Text style={styles.year}>{car.year}</Text>
          <Text style={styles.price}>{formatPrice(car.price)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  image: {
    width: '100%',
    height: 180,
    backgroundColor: '#e5e5e5',
  },
  info: {
    padding: 12,
  },
  brand: {
    fontSize: 13,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  model: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  year: {
    fontSize: 14,
    color: '#555',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0a7d3f',
  },
});
