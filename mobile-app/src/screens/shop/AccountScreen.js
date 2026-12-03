import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { API_URL } from '../../config';
import { colors } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui';

// A tappable row with an icon
function Row({ icon, title, subtitle, onPress, tint }) {
  return (
    <Pressable onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 14, borderRadius: 14, marginBottom: 10, borderWidth: 1, borderColor: colors.border }}>
      <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
        <Ionicons name={icon} size={20} color={tint || colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: '700', color: colors.heading, fontSize: 16 }}>{title}</Text>
        {subtitle ? <Text style={{ color: colors.muted, marginTop: 2 }}>{subtitle}</Text> : null}
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.muted} />
    </Pressable>
  );
}

export default function AccountScreen({ navigation }) {
  const { user, isAdmin, logout } = useAuth();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={{ fontSize: 24, fontWeight: '800', color: colors.heading, marginBottom: 14 }}>Account</Text>

        {user ? (
          <View style={{ backgroundColor: colors.primary, borderRadius: 16, padding: 18, marginBottom: 16 }}>
            <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800' }}>{user.name}</Text>
            <Text style={{ color: '#c7d2fe', marginTop: 2 }}>{user.email}</Text>
          </View>
        ) : (
          <View style={{ marginBottom: 16 }}>
            <Button title="Log in" onPress={() => navigation.navigate('Login')} />
            <Button title="Create account" variant="outline" onPress={() => navigation.navigate('Login', { mode: 'register' })} style={{ marginTop: 10 }} />
          </View>
        )}

        {user && <Row icon="receipt-outline" title="My orders" subtitle="Track what you have ordered" onPress={() => navigation.navigate('MyOrders')} />}

        {/* The admin area is a separate section of the app with its own screens */}
        <Row
          icon="shield-checkmark-outline"
          tint={colors.adminDark}
          title="Admin area"
          subtitle={isAdmin ? 'Manage products, categories and orders' : 'For shop administrators'}
          onPress={() => navigation.navigate('AdminArea')}
        />

        <Row icon="images-outline" title="Show the intro again" subtitle="Replay the welcome screens" onPress={() => navigation.navigate('Intro')} />

        {user && <Button title="Log out" variant="outline" onPress={logout} style={{ marginTop: 10 }} />}

        <Text style={{ textAlign: 'center', color: colors.muted, fontSize: 12, marginTop: 28 }}>Connected to {API_URL}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
