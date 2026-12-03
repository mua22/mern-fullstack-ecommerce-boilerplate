import React from 'react';
import { RefreshControl, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { api, money } from '../../api';
import { colors } from '../../theme';
import { ErrorView, Loading, useLoad } from '../../components/ui';

function StatCard({ icon, label, value, color }) {
  return (
    <View style={{ width: '48%', backgroundColor: '#fff', borderRadius: 14, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border }}>
      <Ionicons name={icon} size={26} color={color} />
      <Text style={{ fontSize: 28, fontWeight: '800', color: colors.heading, marginTop: 8 }}>{value}</Text>
      <Text style={{ color: colors.muted }}>{label}</Text>
    </View>
  );
}

export default function DashboardScreen() {
  // three existing admin-area API calls, made together
  const { data, loading, error, reload } = useLoad(async () => {
    const [products, categories, orders] = await Promise.all([
      api('/api/products'),
      api('/api/categories'),
      api('/api/orders')
    ]);
    return { products, categories, orders };
  });

  if (!data && loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={reload} />;

  const { products, categories, orders } = data;
  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0);

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }} refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} />}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        <StatCard icon="pricetags-outline" label="Products" value={products.length} color={colors.primary} />
        <StatCard icon="albums-outline" label="Categories" value={categories.length} color="#0d9488" />
        <StatCard icon="receipt-outline" label="Orders" value={orders.length} color={colors.accent} />
        <StatCard icon="time-outline" label="Pending orders" value={orders.filter((o) => o.status === 'pending').length} color={colors.danger} />
      </View>
      <View style={{ backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border }}>
        <Text style={{ color: colors.muted }}>Revenue (not cancelled)</Text>
        <Text style={{ fontSize: 28, fontWeight: '800', color: colors.heading }}>{money(revenue)}</Text>
        <Text style={{ color: colors.muted, marginTop: 8 }}>
          {products.filter((p) => p.featured).length} featured products are shown on the shop home screen.
        </Text>
      </View>
    </ScrollView>
  );
}
