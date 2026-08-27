// =========================================================
// app/(tabs)/cars.jsx
// =========================================================
// This file becomes the "/cars" route automatically because
// Expo Router uses file-based routing: any file inside app/
// is a screen, and its path in the folder structure IS the URL.
//
// Placing it inside app/(tabs)/ makes it show up as a tab,
// alongside the other tabs already in your project (Home,
// Explore, etc.) — you just need to register it in
// app/(tabs)/_layout.tsx (see instructions below).
// =========================================================

import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';
import cars from '../../data/cars';
import CarCard from '../../components/CarCard';

export default function CarsScreen() {
  // useRouter() replaces the `navigation` prop from React Navigation.
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Luxury Cars</Text>

      <FlatList
        data={cars}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarCard
            car={item}
            // Navigates to app/car/[id].jsx, passing the car's id
            // in the URL. The detail screen looks it up from there.
            onPress={() => router.push(`/car/${item.id}`)}
          />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
  },
  list: {
    paddingBottom: 24,
  },
});
