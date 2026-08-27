// =========================================================
// app/car/[id].jsx
// =========================================================
// Dynamic route: the [id] in the filename means this screen
// matches any URL like /car/1, /car/2, /car/3... Expo Router
// makes that id available via useLocalSearchParams().
// =========================================================

import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import cars from '../../data/cars';

function formatPrice(value) {
  return `$${value.toLocaleString('en-US')}`;
}

function SpecRow({ label, value }) {
  return (
    <View style={styles.specRow}>
      <Text style={styles.specLabel}>{label}</Text>
      <Text style={styles.specValue}>{value}</Text>
    </View>
  );
}

export default function CarDetailScreen() {
  // Reads the [id] segment from the current URL, e.g. "/car/3" -> id = "3"
  const { id } = useLocalSearchParams();
  const car = cars.find((c) => c.id === id);

  if (!car) {
    return (
      <View style={styles.container}>
        <Text>Car not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Sets the header title dynamically to the car's name */}
      <Stack.Screen options={{ title: `${car.brand} ${car.model}` }} />

      <Image source={{ uri: car.image }} style={styles.image} resizeMode="cover" />

      <View style={styles.content}>
        <Text style={styles.brand}>{car.brand}</Text>
        <Text style={styles.model}>{car.model}</Text>
        <Text style={styles.price}>{formatPrice(car.price)}</Text>

        <Text style={styles.description}>{car.description}</Text>

        <View style={styles.specs}>
          <SpecRow label="Year" value={car.year} />
          <SpecRow label="Horsepower" value={`${car.horsepower} hp`} />
          <SpecRow label="Top Speed" value={`${car.topSpeedKmh} km/h`} />
          <SpecRow label="Origin" value={car.country} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 260,
    backgroundColor: '#e5e5e5',
  },
  content: {
    padding: 20,
  },
  brand: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  model: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 2,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0a7d3f',
    marginTop: 6,
  },
  description: {
    fontSize: 15,
    color: '#444',
    lineHeight: 22,
    marginTop: 16,
  },
  specs: {
    marginTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  specLabel: {
    fontSize: 14,
    color: '#888',
  },
  specValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
});
