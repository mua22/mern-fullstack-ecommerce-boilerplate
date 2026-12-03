import React from 'react';
import { Alert, FlatList, ScrollView, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api, money } from '../../api';
import { colors } from '../../theme';
import { Chip, Empty, ErrorView, Loading, StatusBadge, useLoad } from '../../components/ui';

const STATUSES = ['pending', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrdersScreen() {
  // GET /api/orders (admin only) - every customer's orders
  const { data, loading, error, reload } = useLoad(() => api('/api/orders'));
  useFocusEffect(React.useCallback(() => { reload(); }, [reload]));

  async function setStatus(order, status) {
    if (order.status === status) return;
    try {
      await api(`/api/orders/${order._id}/status`, { method: 'PUT', body: { status } });
      reload();
    } catch (e) {
      Alert.alert('Could not update the order', e.message);
    }
  }

  if (!data && loading) return <Loading />;
  if (error && !data) return <ErrorView message={error} onRetry={reload} />;

  const newestFirst = [...(data || [])].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 14 }}
      data={newestFirst}
      keyExtractor={(o) => o._id}
      refreshing={loading}
      onRefresh={reload}
      ListEmptyComponent={<Empty text="No orders yet." />}
      renderItem={({ item: order }) => (
        <View style={{ backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: colors.border }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontWeight: '800', color: colors.heading }}>{order.user ? order.user.name : '(deleted user)'}</Text>
            <StatusBadge status={order.status} />
          </View>
          <Text style={{ color: colors.muted, fontSize: 12, marginBottom: 8 }}>
            {order.user?.email} · {new Date(order.createdAt).toLocaleString()}
          </Text>
          {order.items.map((i) => (
            <Text key={i._id} style={{ color: colors.text }}>{i.quantity} x {i.product ? i.product.name : '(removed product)'}</Text>
          ))}
          <Text style={{ fontWeight: '800', color: colors.heading, marginVertical: 8 }}>Total {money(order.total)}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {STATUSES.map((s) => (
              <Chip key={s} title={s} active={order.status === s} onPress={() => setStatus(order, s)} />
            ))}
          </ScrollView>
        </View>
      )}
    />
  );
}
