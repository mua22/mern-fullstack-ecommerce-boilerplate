import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { api, money } from '../../api';
import { colors } from '../../theme';
import { useCart } from '../../context/CartContext';
import { Button, Field } from '../../components/ui';

export default function CheckoutScreen({ navigation }) {
  const cart = useCart();
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [busy, setBusy] = useState(false);

  async function placeOrder() {
    if (!address.trim() || !city.trim() || !zip.trim()) {
      return Alert.alert('Missing details', 'Please fill in address, city and zip code.');
    }
    setBusy(true);
    try {
      // POST /api/shop/orders - we send product ids and quantities, the server looks up the prices
      await api('/api/shop/orders', {
        method: 'POST',
        body: {
          items: cart.items.map((i) => ({ productId: i.product._id, quantity: i.quantity })),
          shippingInfo: { address, city, zip }
        }
      });
      cart.clear();
      Alert.alert('Order placed', 'Thank you! You can follow your order under Account > My orders.', [
        { text: 'OK', onPress: () => navigation.popToTop() }
      ]);
    } catch (e) {
      Alert.alert('Could not place the order', e.message);
    }
    setBusy(false);
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 18 }} keyboardShouldPersistTaps="handled">
        <Text style={{ fontSize: 20, fontWeight: '800', color: colors.heading, marginBottom: 12 }}>Shipping details</Text>
        <Field label="Address" value={address} onChangeText={setAddress} placeholder="House 1, Main Street" />
        <Field label="City" value={city} onChangeText={setCity} placeholder="Lahore" />
        <Field label="Zip code" value={zip} onChangeText={setZip} placeholder="54000" keyboardType="number-pad" />

        <View style={{ backgroundColor: '#fff', borderRadius: 14, padding: 14, marginVertical: 8, borderWidth: 1, borderColor: colors.border }}>
          {cart.items.map((i) => (
            <View key={i.product._id} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
              <Text style={{ flex: 1, color: colors.text }} numberOfLines={1}>{i.quantity} x {i.product.name}</Text>
              <Text style={{ color: colors.text }}>{money(i.quantity * i.product.price)}</Text>
            </View>
          ))}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, borderTopWidth: 1, borderColor: colors.border, paddingTop: 8 }}>
            <Text style={{ fontWeight: '800', color: colors.heading }}>Total</Text>
            <Text style={{ fontWeight: '800', color: colors.heading }}>{money(cart.total)}</Text>
          </View>
        </View>
        <Button title="Place order" onPress={placeOrder} loading={busy} style={{ marginTop: 8 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
