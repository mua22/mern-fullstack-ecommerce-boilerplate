import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { api } from '../../api';
import { colors, radius } from '../../theme';
import { Button, ErrorView, Loading, ProductCard, useLoad } from '../../components/ui';

// One colour per category tile (cycled)
const TILE_COLORS = ['#fde68a', '#bfdbfe', '#fbcfe8', '#bbf7d0'];

export default function HomeScreen({ navigation }) {
  // GET /api/shop/home -> { categories, featured }
  const { data, loading, error, reload } = useLoad(() => api('/api/shop/home'));

  if (!data && loading) return <Loading />;
  if (error && !data) return <ErrorView message={error} onRetry={reload} />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} />}>
        <View style={styles.hero}>
          <Text style={styles.heroTag}>KIDS TOYS & DRESSES</Text>
          <Text style={styles.heroTitle}>Find something{'\n'}you'll love</Text>
          <Text style={styles.heroText}>Soft toys, learning toys and outfits for every little one.</Text>
          <Button title="Shop now" onPress={() => navigation.navigate('Shop')} style={styles.heroButton} />
        </View>

        <Text style={styles.heading}>Shop by category</Text>
        <View style={styles.tiles}>
          {data.categories.map((c, i) => (
            <Pressable
              key={c._id}
              style={[styles.tile, { backgroundColor: TILE_COLORS[i % TILE_COLORS.length] }]}
              onPress={() => navigation.navigate('Shop', { category: c.slug })}
            >
              <Text style={styles.tileText}>{c.name}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.heading}>Featured products</Text>
        <View style={styles.grid}>
          {data.featured.map((p) => (
            <View key={p._id} style={{ width: '50%' }}>
              <ProductCard product={p} onPress={() => navigation.navigate('ProductDetail', { id: p._id })} />
            </View>
          ))}
        </View>
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.primary, margin: 12, borderRadius: 20, padding: 22 },
  heroTag: { color: '#c7d2fe', fontWeight: '800', fontSize: 12, letterSpacing: 1 },
  heroTitle: { color: '#fff', fontSize: 30, fontWeight: '800', marginTop: 8, lineHeight: 36 },
  heroText: { color: '#e0e7ff', marginTop: 8, fontSize: 15 },
  heroButton: { backgroundColor: colors.accent, marginTop: 16, alignSelf: 'flex-start', paddingHorizontal: 26 },
  heading: { fontSize: 20, fontWeight: '800', color: colors.heading, marginHorizontal: 16, marginTop: 14, marginBottom: 8 },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 10 },
  tile: { width: '47%', margin: '1.5%', borderRadius: radius, paddingVertical: 22, paddingHorizontal: 12, alignItems: 'center' },
  tileText: { fontWeight: '800', color: colors.heading, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 6 }
});
