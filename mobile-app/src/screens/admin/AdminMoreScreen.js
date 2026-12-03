import React, { useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { api } from '../../api';
import { colors } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { Button, Field } from '../../components/ui';

// Change password (POST /api/auth/change-password), back to the shop, log out.
export default function AdminMoreScreen({ navigation }) {
  const { user, logout } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);

  async function changePassword() {
    if (newPassword.length < 8) return Alert.alert('Too short', 'The new password must be at least 8 characters.');
    if (newPassword !== confirm) return Alert.alert('Not the same', 'The new passwords do not match.');
    setBusy(true);
    try {
      await api('/api/auth/change-password', { method: 'POST', body: { currentPassword, newPassword } });
      setCurrentPassword('');
      setNewPassword('');
      setConfirm('');
      Alert.alert('Done', 'Your password was changed.');
    } catch (e) {
      Alert.alert('Could not change the password', e.message);
    }
    setBusy(false);
  }

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
      <View style={{ backgroundColor: colors.adminDark, borderRadius: 14, padding: 16, marginBottom: 16 }}>
        <Text style={{ color: '#94a3b8', fontSize: 12 }}>Signed in as administrator</Text>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700', marginTop: 2 }}>{user?.email}</Text>
      </View>

      <View style={{ backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: colors.border, marginBottom: 16 }}>
        <Text style={{ fontWeight: '800', color: colors.heading, fontSize: 16, marginBottom: 12 }}>Change password</Text>
        <Field label="Current password" value={currentPassword} onChangeText={setCurrentPassword} secureTextEntry autoCapitalize="none" />
        <Field label="New password" value={newPassword} onChangeText={setNewPassword} secureTextEntry autoCapitalize="none" placeholder="At least 8 characters" />
        <Field label="Confirm new password" value={confirm} onChangeText={setConfirm} secureTextEntry autoCapitalize="none" />
        <Button title="Change password" onPress={changePassword} loading={busy} disabled={!currentPassword || !newPassword} />
      </View>

      <Button title="Back to shop" variant="outline" onPress={() => navigation.navigate('ShopArea')} />
      <Button title="Log out" variant="danger" onPress={async () => { await logout(); navigation.navigate('ShopArea'); }} style={{ marginTop: 10 }} />
    </ScrollView>
  );
}
