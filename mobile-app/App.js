import React, { useEffect, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';
import Navigation from './src/navigation';
import OnboardingScreen from './src/screens/OnboardingScreen';

// Keep the native splash screen (our logo on indigo, set in app.json) on screen
// until we know whether to show the intro and whether the user is already logged in.
SplashScreen.preventAutoHideAsync();
const MIN_SPLASH_MS = 1200; // show the logo for at least this long, even if we are ready sooner

function Main() {
  const { loading } = useAuth();
  const [seenIntro, setSeenIntro] = useState(null); // null = still checking
  const started = useRef(Date.now());

  useEffect(() => {
    AsyncStorage.getItem('onboarded').then((value) => setSeenIntro(value === 'yes'));
  }, []);

  const ready = !loading && seenIntro !== null;
  useEffect(() => {
    if (!ready) return;
    const wait = Math.max(0, MIN_SPLASH_MS - (Date.now() - started.current));
    const timer = setTimeout(() => SplashScreen.hideAsync(), wait);
    return () => clearTimeout(timer);
  }, [ready]);

  if (!ready) return null;

  if (!seenIntro) {
    return (
      <OnboardingScreen
        onDone={async () => {
          await AsyncStorage.setItem('onboarded', 'yes'); // only show the intro once
          setSeenIntro(true);
        }}
      />
    );
  }
  return <Navigation />;
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <StatusBar style="dark" />
        <Main />
      </CartProvider>
    </AuthProvider>
  );
}
