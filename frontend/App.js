import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View, NativeModules, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Constants from 'expo-constants';

const SERVER_PORT = '5005';
const scriptURL = NativeModules.SourceCode?.scriptURL || '';
const hostMatch = scriptURL.match(/(?:exp|http|https):\/\/([^:\/]+)(?::\d+)?/);
const hostUri = Constants.expoConfig?.hostUri || '';
const hostFromExpo = hostUri ? hostUri.split(':')[0] : '';
const rawHost = hostFromExpo || hostMatch?.[1] || 'localhost';
const isLoopback = rawHost === 'localhost' || rawHost === '127.0.0.1';
const host = isLoopback ? (Platform.OS === 'android' ? '10.0.2.2' : 'localhost') : rawHost;
const BASE_URL = `http://${host}:${SERVER_PORT}`;

export default function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedCuisine, setSelectedCuisine] = useState('All');

  useEffect(() => {
    fetch(`${BASE_URL}/restaurants`).then((r) => r.json()).then(setRestaurants);
  }, []);

  const cuisines = ['All', ...new Set(restaurants.map((r) => r.cuisine))];
  const filtered = useMemo(
    () => (selectedCuisine === 'All' ? restaurants : restaurants.filter((r) => r.cuisine === selectedCuisine)),
    [restaurants, selectedCuisine]
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerWrap}>
        <Text style={styles.header}>Food Delivery</Text>
        <Text style={styles.subHeader}>Find restaurants and filter by cuisine</Text>
      </View>

      <View style={styles.filters}>
        {cuisines.map((c) => (
          <Pressable key={c} style={[styles.chip, selectedCuisine === c && styles.activeChip]} onPress={() => setSelectedCuisine(c)}>
            <Text style={[styles.chipText, selectedCuisine === c && styles.activeChipText]}>{c}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16, paddingTop: 8 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.meta}>{item.cuisine}</Text>
            <Text style={styles.rating}>⭐ {item.rating} rating</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF3FA' },
  headerWrap: { paddingHorizontal: 18, paddingTop: 10 },
  header: { fontSize: 30, fontWeight: '800', color: '#0B1B37' },
  subHeader: { fontSize: 14, color: '#5A6F91', marginTop: 2 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16, paddingTop: 12 },
  chip: { backgroundColor: '#DFE8F6', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  activeChip: { backgroundColor: '#0B57D0' },
  chipText: { color: '#2E4468', fontWeight: '700', fontSize: 12 },
  activeChipText: { color: '#fff' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#10203C',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  name: { fontSize: 16, fontWeight: '800', color: '#10213E' },
  meta: { marginTop: 4, color: '#5A6F91' },
  rating: { marginTop: 8, color: '#0B57D0', fontWeight: '700' },
});


