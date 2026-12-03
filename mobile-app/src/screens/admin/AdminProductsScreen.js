import React, { useLayoutEffect } from 'react';
import { Alert, FlatList, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { api, money } from '../../api';
import { colors } from '../../theme';
import { Empty, ErrorView, Loading, ProductImage, useLoad } from '../../components/ui';

export default function AdminProductsScreen({ navigation }) {
  // GET /api/products (public list, includes the category name)
  const { data, loading, error, reload } = useLoad(() => api('/api/products'));

  // refresh the list whenever we come back from the edit form
  useFocusEffect(React.useCallback(() => { reload(); }, [reload]));

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={() => navigation.navigate('ProductForm')} hitSlop={10}>
          <Ionicons name="add-circle" size={30} color="#fff" />
        </Pressable>
      )
    });
  }, [navigation]);

  function confirmDelete(product) {
    Alert.alert('Delete product', `Delete "${product.name}"? This cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await api('/api/products/' + product._id, { method: 'DELETE' });
            reload();
          } catch (e) {
            Alert.alert('Could not delete', e.message);
          }
        }
      }
    ]);
  }

  if (!data && loading) return <Loading />;
  if (error && !data) return <ErrorView message={error} onRetry={reload} />;

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 12 }}
      data={data}
      keyExtractor={(p) => p._id}
      refreshing={loading}
      onRefresh={reload}
      ListEmptyComponent={<Empty text="No products yet. Tap + to add one." />}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => navigation.navigate('ProductForm', { product: item })}
          style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 10, marginBottom: 10, borderWidth: 1, borderColor: colors.border }}
        >
          <ProductImage path={item.image} style={{ width: 56, height: 56, borderRadius: 10 }} />
          <View style={{ flex: 1, marginHorizontal: 12 }}>
            <Text style={{ fontWeight: '700', color: colors.heading }} numberOfLines={1}>{item.name}</Text>
            <Text style={{ color: colors.muted, fontSize: 13 }}>{item.category?.name} · {money(item.price)}</Text>
            {item.featured ? <Text style={{ color: colors.accent, fontWeight: '700', fontSize: 12, marginTop: 2 }}>★ Featured</Text> : null}
          </View>
          <Pressable onPress={() => confirmDelete(item)} hitSlop={12}>
            <Ionicons name="trash-outline" size={22} color={colors.danger} />
          </Pressable>
        </Pressable>
      )}
    />
  );
}
