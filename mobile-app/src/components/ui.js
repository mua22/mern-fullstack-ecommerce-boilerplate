// Small reusable building blocks, so screens stay short and easy to read.
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius } from '../theme';
import { imageUrl, money } from '../api';

// useLoad(() => api('/api/products')) -> { data, loading, error, reload }
export function useLoad(loader, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await loader());
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, loading, error, reload };
}

export function Button({ title, onPress, variant = 'primary', loading, disabled, style }) {
  const isPrimary = variant === 'primary';
  const isDanger = variant === 'danger';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        isPrimary && { backgroundColor: colors.primary },
        isDanger && { backgroundColor: colors.danger },
        variant === 'outline' && { borderWidth: 1.5, borderColor: colors.primary, backgroundColor: 'transparent' },
        (disabled || loading) && { opacity: 0.5 },
        pressed && { opacity: 0.8 },
        style
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' ? colors.primary : '#fff'} />
      ) : (
        <Text style={[styles.buttonText, variant === 'outline' && { color: colors.primary }]}>{title}</Text>
      )}
    </Pressable>
  );
}

export function Field({ label, style, ...props }) {
  return (
    <View style={[{ marginBottom: 14 }, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        placeholderTextColor="#94a3b8"
        {...props}
        style={[styles.input, props.multiline && { height: 90, textAlignVertical: 'top' }]}
      />
    </View>
  );
}

export function Chip({ title, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && { color: '#fff' }]}>{title}</Text>
    </Pressable>
  );
}

export function Loading() {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

export function ErrorView({ message, onRetry }) {
  return (
    <View style={styles.center}>
      <Text style={{ color: colors.danger, textAlign: 'center', marginBottom: 14 }}>{message}</Text>
      {onRetry ? <Button title="Try again" onPress={onRetry} style={{ alignSelf: 'center', paddingHorizontal: 28 }} /> : null}
    </View>
  );
}

export function Empty({ text }) {
  return (
    <View style={styles.center}>
      <Text style={{ color: colors.muted, textAlign: 'center' }}>{text}</Text>
    </View>
  );
}

export function ProductImage({ path, style }) {
  return <Image source={{ uri: imageUrl(path) }} style={[{ backgroundColor: colors.primarySoft }, style]} resizeMode="cover" />;
}

// The card used on the home screen and the shop list
export function ProductCard({ product, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <ProductImage path={product.image} style={styles.cardImage} />
      <View style={{ padding: 10 }}>
        <Text style={styles.cardCategory} numberOfLines={1}>{product.category?.name}</Text>
        <Text style={styles.cardName} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.cardPrice}>{money(product.price)}</Text>
      </View>
    </Pressable>
  );
}

export function StatusBadge({ status }) {
  const palette = {
    pending: ['#fef3c7', '#92400e'],
    shipped: ['#dbeafe', '#1e40af'],
    delivered: ['#dcfce7', '#166534'],
    cancelled: ['#fee2e2', '#991b1b']
  }[status] || ['#e2e8f0', '#334155'];
  return (
    <View style={{ backgroundColor: palette[0], borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 }}>
      <Text style={{ color: palette[1], fontSize: 12, fontWeight: '700', textTransform: 'capitalize' }}>{status}</Text>
    </View>
  );
}

export const styles = StyleSheet.create({
  button: { backgroundColor: colors.primary, paddingVertical: 14, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  label: { fontSize: 13, fontWeight: '600', color: colors.heading, marginBottom: 6 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 16, color: colors.heading },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, marginRight: 8 },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.text, fontWeight: '600', fontSize: 14 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { flex: 1, backgroundColor: colors.card, borderRadius: radius, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, margin: 6 },
  cardImage: { width: '100%', height: 130 },
  cardCategory: { fontSize: 11, color: colors.primary, fontWeight: '700', textTransform: 'uppercase' },
  cardName: { fontSize: 14, fontWeight: '600', color: colors.heading, marginTop: 2, minHeight: 36 },
  cardPrice: { fontSize: 16, fontWeight: '800', color: colors.heading, marginTop: 4 }
});
