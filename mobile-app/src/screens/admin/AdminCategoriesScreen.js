import React, { useState } from 'react';
import { Alert, FlatList, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../../api';
import { colors } from '../../theme';
import { Button, Empty, ErrorView, Field, Loading, useLoad } from '../../components/ui';

export default function AdminCategoriesScreen() {
  const { data, loading, error, reload } = useLoad(() => api('/api/categories'));
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);

  async function add() {
    if (!name.trim()) return;
    setBusy(true);
    try {
      await api('/api/categories', { method: 'POST', body: { name: name.trim(), description: description.trim() } });
      setName('');
      setDescription('');
      reload();
    } catch (e) {
      Alert.alert('Could not add category', e.message);
    }
    setBusy(false);
  }

  function confirmDelete(category) {
    Alert.alert('Delete category', `Delete "${category.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await api('/api/categories/' + category._id, { method: 'DELETE' });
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
      contentContainerStyle={{ padding: 14 }}
      data={data}
      keyExtractor={(c) => c._id}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View style={{ backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: colors.border }}>
          <Text style={{ fontWeight: '800', color: colors.heading, marginBottom: 10 }}>Add a category</Text>
          <Field placeholder="Name" value={name} onChangeText={setName} style={{ marginBottom: 8 }} />
          <Field placeholder="Description (optional)" value={description} onChangeText={setDescription} style={{ marginBottom: 10 }} />
          <Button title="Add category" onPress={add} loading={busy} disabled={!name.trim()} />
        </View>
      }
      ListEmptyComponent={<Empty text="No categories yet." />}
      renderItem={({ item }) => (
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: colors.border }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '700', color: colors.heading }}>{item.name}</Text>
            {item.description ? <Text style={{ color: colors.muted, fontSize: 13 }} numberOfLines={1}>{item.description}</Text> : null}
          </View>
          <Pressable onPress={() => confirmDelete(item)} hitSlop={12}>
            <Ionicons name="trash-outline" size={22} color={colors.danger} />
          </Pressable>
        </View>
      )}
    />
  );
}
