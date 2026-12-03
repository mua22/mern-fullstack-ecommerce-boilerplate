import React, { useRef, useState } from 'react';
import { Animated, FlatList, Image, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import { Button } from '../components/ui';

// The slides. Each one has an icon, a colour and two lines of text. Add or remove freely.
const SLIDES = [
  {
    key: 'welcome',
    icon: null, // the first slide shows the logo instead of an icon
    color: '#4f46e5',
    title: 'Welcome to MERN Shop',
    text: 'A friendly shop for kids toys and dresses, built with React Native, Express and MongoDB.'
  },
  {
    key: 'browse',
    icon: 'search',
    color: '#0d9488',
    title: 'Find what you love',
    text: 'Browse categories, search by name and open any product to see its details.'
  },
  {
    key: 'order',
    icon: 'cart',
    color: '#d97706',
    title: 'Cart and checkout',
    text: 'Add products to your cart and place an order in a few taps. Follow it under My orders.'
  },
  {
    key: 'admin',
    icon: 'shield-checkmark',
    color: '#1e293b',
    title: 'Run the shop from your phone',
    text: 'Administrators have their own area to manage products, categories and orders.'
  }
];

export default function OnboardingScreen({ onDone }) {
  const { width } = useWindowDimensions();
  const listRef = useRef(null);
  const scrollX = useRef(new Animated.Value(0)).current; // drives the animated dots
  const [index, setIndex] = useState(0);
  const last = index === SLIDES.length - 1;

  function next() {
    if (last) onDone();
    else listRef.current.scrollToIndex({ index: index + 1, animated: true });
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={styles.top}>
        {!last ? (
          <Pressable onPress={onDone} hitSlop={12}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        ) : null}
      </View>

      <Animated.FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(s) => s.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.circle, { backgroundColor: item.color }]}>
              {item.icon ? (
                <Ionicons name={item.icon} size={92} color="#fff" />
              ) : (
                <Image source={require('../../assets/splash-icon.png')} style={{ width: 150, height: 150 }} resizeMode="contain" />
              )}
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.dots}>
        {SLIDES.map((s, i) => {
          // the dot under the current page stretches out
          const w = scrollX.interpolate({
            inputRange: [(i - 1) * width, i * width, (i + 1) * width],
            outputRange: [8, 26, 8],
            extrapolate: 'clamp'
          });
          const opacity = scrollX.interpolate({
            inputRange: [(i - 1) * width, i * width, (i + 1) * width],
            outputRange: [0.25, 1, 0.25],
            extrapolate: 'clamp'
          });
          return <Animated.View key={s.key} style={[styles.dot, { width: w, opacity }]} />;
        })}
      </View>

      <View style={{ paddingHorizontal: 24, paddingBottom: 18 }}>
        <Button title={last ? 'Get started' : 'Next'} onPress={next} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  top: { height: 44, alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: 24 },
  skip: { color: colors.muted, fontSize: 16, fontWeight: '600' },
  slide: { flex: 1, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 70, paddingHorizontal: 32 },
  circle: { width: 230, height: 230, borderRadius: 115, alignItems: 'center', justifyContent: 'center', marginBottom: 40 },
  title: { fontSize: 26, fontWeight: '800', color: colors.heading, textAlign: 'center', marginBottom: 12 },
  text: { fontSize: 16, color: colors.muted, textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: 22 },
  dot: { height: 8, borderRadius: 4, backgroundColor: colors.primary, marginHorizontal: 4 }
});
