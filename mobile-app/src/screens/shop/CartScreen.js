import React from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { money } from '../../api';
import { colors } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { Button, Empty, ProductImage } from '../../components/ui';

export default function CartScreen({ navigation }) {
  const cart = useCart();
  const { user } = useAuth();

  function checkout() {
    // you must be logged in to order; Login sends you on to Checkout afterwards
    if (!user) navigation.navigate('Login', { next: 'Checkout' });
    else navigation.navigate('Checkout');
  }

  const qtyButton = (label, onPress) => (
    <Pressable onPress={onPress} style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 18, color: colors.primary, fontWeight: '700' }}>{label}</Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <Text style={{ fontSize: 24, fontWeight: '800', color: colors.heading, padding: 16, paddingBottom: 6 }}>Your cart</Text>
      {cart.items.length === 0 ? (
        <Empty text="Your cart is empty. Find something you like in the Shop tab." />
      ) : (
        <>
          <FlatList
            data={cart.items}
            keyExtractor={(i) => i.product._id}
            contentContainerStyle={{ padding: 12 }}
            renderItem={({ item }) => (
              <View style={{ flexDirection: 'row', backgroundColor: '#fff', borderRadius: 14, padding: 10, marginBottom: 10, borderWidth: 1, borderColor: colors.border }}>
                <ProductImage path={item.product.image} style={{ width: 76, height: 76, borderRadius: 10 }} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={{ fontWeight: '700', color: colors.heading }} numberOfLines={2}>{item.product.name}</Text>
                  <Text style={{ color: colors.muted, marginVertical: 2 }}>{money(item.product.price)}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    {qtyButton('-', () => cart.setQuantity(item.product._id, item.quantity - 1))}
                    <Text style={{ width: 34, textAlign: 'center', fontWeight: '700' }}>{item.quantity}</Text>
                    {qtyButton('+', () => cart.setQuantity(item.product._id, Math.min(99, item.quantity + 1)))}
                  </View>
                </View>
                <View style={{ alignItems: 'flex-end', justifyContent: 'space-between' }}>
                  <Pressable onPress={() => cart.remove(item.product._id)} hitSlop={10}>
                    <Ionicons name="trash-outline" size={20} color={colors.danger} />
                  </Pressable>
                  <Text style={{ fontWeight: '800', color: colors.heading }}>{money(item.product.price * item.quantity)}</Text>
                </View>
              </View>
            )}
          />
          <View style={{ padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderColor: colors.border }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
              <Text style={{ fontSize: 18, color: colors.text }}>Total</Text>
              <Text style={{ fontSize: 22, fontWeight: '800', color: colors.heading }}>{money(cart.total)}</Text>
            </View>
            <Button title={user ? 'Checkout' : 'Log in to checkout'} onPress={checkout} />
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
