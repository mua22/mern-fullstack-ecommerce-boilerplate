import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text } from 'react-native';
import { colors } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { Button, Field } from '../../components/ui';

// Used for both "Log in" and "Create account" (route.params.mode === 'register')
export default function LoginScreen({ navigation, route }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState(route.params?.mode || 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const isRegister = mode === 'register';

  async function submit() {
    if (!email.trim() || !password || (isRegister && !name.trim())) {
      return Alert.alert('Missing details', 'Please fill in all the fields.');
    }
    setBusy(true);
    try {
      if (isRegister) await register(name.trim(), email.trim(), password);
      else await login(email.trim(), password);
      // go on to where the user wanted to be (e.g. Checkout), or just go back
      if (route.params?.next) navigation.replace(route.params.next);
      else navigation.goBack();
    } catch (e) {
      Alert.alert(isRegister ? 'Could not create account' : 'Could not log in', e.message);
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 22 }} keyboardShouldPersistTaps="handled">
        <Text style={{ fontSize: 28, fontWeight: '800', color: colors.heading, marginBottom: 4 }}>
          {isRegister ? 'Create account' : 'Welcome back'}
        </Text>
        <Text style={{ color: colors.muted, marginBottom: 22 }}>
          {isRegister ? 'Sign up to place orders.' : 'Log in to place orders and see your order history.'}
        </Text>

        {isRegister && <Field label="Name" value={name} onChangeText={setName} placeholder="Your name" />}
        <Field label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" autoCapitalize="none" keyboardType="email-address" />
        <Field label="Password" value={password} onChangeText={setPassword} placeholder={isRegister ? 'At least 8 characters' : 'Your password'} secureTextEntry autoCapitalize="none" />

        <Button title={isRegister ? 'Create account' : 'Log in'} onPress={submit} loading={busy} style={{ marginTop: 6 }} />

        <Pressable onPress={() => setMode(isRegister ? 'login' : 'register')} style={{ marginTop: 20, alignItems: 'center' }}>
          <Text style={{ color: colors.primary, fontWeight: '700' }}>
            {isRegister ? 'Already have an account? Log in' : "New here? Create an account"}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
