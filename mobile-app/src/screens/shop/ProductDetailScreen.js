import React, { useState } from 'react';
import { Alert, ScrollView, Text, View, Pressable } from 'react-native';
import { api, money } from '../../api';
import { colors } from '../../theme';
import { useCart } from '../../context/CartContext';
import { Button, ErrorView, Loading, ProductImage, useLoad } from '../../components/ui';

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const cart = useCart();
  const [quantity, setQuantity] = useState(1);
  // GET /api/shop/products/:id
  const { data: product, loading, error, reload } = useLoad(() => api('/api/shop/products/' + id), [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={reload} />;

  function addToCart() {
    cart.add(product, quantity);
    Alert.alert('Added to cart', `${quantity} x ${product.name}`, [
      { text: 'Keep shopping', style: 'cancel', onPress: () => navigation.goBack() },
      { text: 'View cart', onPress: () => navigation.navigate('ShopArea', { screen: 'Cart' }) }
    ]);
  }

  const stepper = (label, onPress) => (
    <Pressable onPress={onPress} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 22, color: colors.primary, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );

  return (
    <ScrollView style={{ backgroundColor: colors.bg }}>
      <ProductImage path={product.image} style={{ width: '100%', height: 300 }} />
      <View style={{ padding: 18 }}>
        <Text style={{ color: colors.primary, fontWeight: '700', textTransform: 'uppercase', fontSize: 12 }}>{product.category?.name}</Text>
        <Text style={{ fontSize: 24, fontWeight: '800', color: colors.heading, marginTop: 4 }}>{product.name}</Text>
        <Text style={{ fontSize: 26, fontWeight: '800', color: colors.primary, marginVertical: 10 }}>{money(product.price)}</Text>
        <Text style={{ fontSize: 16, color: colors.text, lineHeight: 24 }}>{product.description}</Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 22, marginBottom: 16 }}>
          <Text style={{ fontWeight: '700', color: colors.heading, marginRight: 14 }}>Quantity</Text>
          {stepper('-', () => setQuantity(Math.max(1, quantity - 1)))}
          <Text style={{ width: 44, textAlign: 'center', fontSize: 18, fontWeight: '700' }}>{quantity}</Text>
          {stepper('+', () => setQuantity(Math.min(99, quantity + 1)))}
        </View>
        <Button title={`Add to cart · ${money(product.price * quantity)}`} onPress={addToCart} />
      </View>
    </ScrollView>
  );
}
