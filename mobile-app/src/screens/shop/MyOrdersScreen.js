import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { api, money } from '../../api';
import { colors } from '../../theme';
import { Empty, ErrorView, Loading, StatusBadge, useLoad } from '../../components/ui';

export default function MyOrdersScreen() {
  // GET /api/shop/orders - only the logged-in user's orders
  const { data, loading, error, reload } = useLoad(() => api('/api/shop/orders'));

  if (!data && loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={reload} />;
  if (data.length === 0) return <Empty text="You have not placed any orders yet." />;

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 14 }}
      data={data}
      keyExtractor={(o) => o._id}
      refreshing={loading}
      onRefresh={reload}
      renderItem={({ item: order }) => (
        <View style={{ backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: colors.border }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <Text style={{ fontWeight: '700', color: colors.heading }}>{new Date(order.createdAt).toLocaleDateString()}</Text>
            <StatusBadge status={order.status} />
          </View>
          {order.items.map((i) => (
            <Text key={i._id} style={{ color: colors.text, marginBottom: 2 }}>
              {i.quantity} x {i.product ? i.product.name : '(removed product)'}
            </Text>
          ))}
          <Text style={{ fontWeight: '800', color: colors.heading, marginTop: 8 }}>Total {money(order.total)}</Text>
          <Text style={{ color: colors.muted, marginTop: 2, fontSize: 12 }}>
            Ship to: {order.shippingInfo.address}, {order.shippingInfo.city} {order.shippingInfo.zip}
          </Text>
        </View>
      )}
    />
  );
}
