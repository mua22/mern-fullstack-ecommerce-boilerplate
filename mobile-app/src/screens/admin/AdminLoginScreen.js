import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { Button, Field } from '../../components/ui';

export default function AdminLoginScreen({ navigation }) {
  const { adminLogin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    try {
      await adminLogin(email.trim(), password); // POST /api/auth, same as the React admin
      // AdminArea re-renders by itself once the user is an admin
    } catch (e) {
      Alert.alert('Admin login failed', e.message);
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={{ backgroundColor: colors.adminDark }} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }} keyboardShouldPersistTaps="handled">
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <Ionicons name="shield-checkmark" size={56} color="#fff" />
          <Text style={{ color: '#fff', fontSize: 26, fontWeight: '800', marginTop: 8 }}>Admin area</Text>
          <Text style={{ color: '#94a3b8', marginTop: 4, textAlign: 'center' }}>Sign in with an administrator account.</Text>
        </View>
        <View style={{ backgroundColor: colors.bg, borderRadius: 16, padding: 18 }}>
          <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="admin@example.com" />
          <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" placeholder="Your password" />
          <Button title="Sign in" onPress={submit} loading={busy} disabled={!email || !password} />
        </View>
        <Button title="Back to shop" variant="outline" onPress={() => navigation.goBack()} style={{ marginTop: 16, borderColor: '#94a3b8' }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
