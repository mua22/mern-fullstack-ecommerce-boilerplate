import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { api } from '../../api';
import { colors } from '../../theme';
import { Chip, Empty, ErrorView, Field, Loading, ProductCard } from '../../components/ui';

// The product list: search box, category chips and "load more" paging.
export default function ShopScreen({ navigation, route }) {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(null); // category slug, or null for "All"
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // categories for the chips
  useEffect(() => {
    api('/api/categories').then(setCategories).catch(() => {});
  }, []);

  // when the home screen sends us a category: select it
  useEffect(() => {
    if (route.params?.category) setCategory(route.params.category);
  }, [route.params?.category]);

  const load = useCallback(async (pageToLoad, replace) => {
    setLoading(true);
    setError(null);
    try {
      const query = new URLSearchParams({ page: String(pageToLoad) });
      if (category) query.set('category', category);
      if (search.trim()) query.set('search', search.trim());
      const data = await api('/api/shop/products?' + query.toString());
      setProducts((old) => (replace ? data.products : [...old, ...data.products]));
      setPage(data.page);
      setTotalPages(data.totalPages);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  }, [category, search]);

  // reload from page 1 when the category or search text changes (wait a little while typing)
  useEffect(() => {
    const timer = setTimeout(() => load(1, true), search ? 350 : 0);
    return () => clearTimeout(timer);
  }, [load]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <View style={{ padding: 12, paddingBottom: 0 }}>
        <Field placeholder="Search products..." value={search} onChangeText={setSearch} style={{ marginBottom: 10 }} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, marginBottom: 6 }}>
          <Chip title="All" active={!category} onPress={() => setCategory(null)} />
          {categories.map((c) => (
            <Chip key={c._id} title={c.name} active={category === c.slug} onPress={() => setCategory(c.slug)} />
          ))}
        </ScrollView>
      </View>

      {error && products.length === 0 ? (
        <ErrorView message={error} onRetry={() => load(1, true)} />
      ) : loading && products.length === 0 ? (
        <Loading />
      ) : (
        <FlatList
          // with an odd number of products add an empty cell so the last card keeps its size
          data={products.length % 2 ? [...products, { _id: 'spacer', spacer: true }] : products}
          keyExtractor={(p) => p._id}
          numColumns={2}
          contentContainerStyle={{ padding: 6 }}
          renderItem={({ item }) =>
            item.spacer ? (
              <View style={{ flex: 1, margin: 6 }} />
            ) : (
              <ProductCard product={item} onPress={() => navigation.navigate('ProductDetail', { id: item._id })} />
            )
          }
          ListEmptyComponent={<Empty text="No products found." />}
          onEndReachedThreshold={0.4}
          onEndReached={() => {
            if (!loading && page < totalPages) load(page + 1, false);
          }}
          ListFooterComponent={loading && products.length > 0 ? <Text style={{ textAlign: 'center', color: colors.muted, padding: 12 }}>Loading...</Text> : null}
        />
      )}
    </SafeAreaView>
  );
}
