import React, { useEffect, useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, Switch, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { api, imageUrl } from '../../api';
import { colors } from '../../theme';
import { Button, Chip, Field } from '../../components/ui';

// Add a product, or edit one when route.params.product is given.
export default function ProductFormScreen({ navigation, route }) {
  const editing = route.params?.product;
  const [name, setName] = useState(editing?.name || '');
  const [description, setDescription] = useState(editing?.description || '');
  const [price, setPrice] = useState(editing ? String(editing.price) : '');
  const [categoryId, setCategoryId] = useState(editing?.category?._id || null);
  const [featured, setFeatured] = useState(!!editing?.featured);
  const [picked, setPicked] = useState(null); // the new image chosen from the phone's gallery
  const [categories, setCategories] = useState([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: editing ? 'Edit product' : 'New product' });
    api('/api/categories').then(setCategories).catch((e) => Alert.alert('Could not load categories', e.message));
  }, []);

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!result.canceled) setPicked(result.assets[0]);
  }

  async function save() {
    if (!name.trim() || !price || !categoryId) {
      return Alert.alert('Missing details', 'Name, price and category are required.');
    }
    // the products API takes multipart form data because it can include an image file
    const form = new FormData();
    form.append('name', name.trim());
    form.append('description', description.trim());
    form.append('price', price);
    form.append('category', categoryId);
    form.append('featured', String(featured));
    if (picked) {
      form.append('image', { uri: picked.uri, name: picked.fileName || 'photo.jpg', type: picked.mimeType || 'image/jpeg' });
    }

    setBusy(true);
    try {
      if (editing) await api('/api/products/' + editing._id, { method: 'PUT', form });
      else await api('/api/products', { method: 'POST', form });
      navigation.goBack();
    } catch (e) {
      Alert.alert('Could not save', e.message);
      setBusy(false);
    }
  }

  const preview = picked ? picked.uri : editing ? imageUrl(editing.image) : null;

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        {preview ? <Image source={{ uri: preview }} style={{ width: '100%', height: 180, borderRadius: 14, marginBottom: 10, backgroundColor: colors.primarySoft }} resizeMode="cover" /> : null}
        <Button title={preview ? 'Change image' : 'Choose image'} variant="outline" onPress={pickImage} style={{ marginBottom: 16 }} />

        <Field label="Name" value={name} onChangeText={setName} />
        <Field label="Description" value={description} onChangeText={setDescription} multiline />
        <Field label="Price" value={price} onChangeText={setPrice} keyboardType="decimal-pad" placeholder="19.99" />

        <Text style={{ fontSize: 13, fontWeight: '600', color: colors.heading, marginBottom: 8 }}>Category</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 }}>
          {categories.map((c) => (
            <Chip key={c._id} title={c.name} active={categoryId === c._id} onPress={() => setCategoryId(c._id)} />
          ))}
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.border, marginBottom: 18 }}>
          <View style={{ flex: 1, paddingRight: 10 }}>
            <Text style={{ fontWeight: '700', color: colors.heading }}>Featured</Text>
            <Text style={{ color: colors.muted, fontSize: 13 }}>Show on the home screen</Text>
          </View>
          <Switch value={featured} onValueChange={setFeatured} trackColor={{ true: colors.primary }} />
        </View>

        <Button title={editing ? 'Save changes' : 'Create product'} onPress={save} loading={busy} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
