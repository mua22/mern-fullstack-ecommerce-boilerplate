// All the navigation in one file:
//
//   Root stack
//   ├── ShopArea  (bottom tabs: Home, Shop, Cart, Account)      <- what customers use
//   ├── AdminArea (bottom tabs: Dashboard, Products, ...)       <- shop administrators
//   └── ProductDetail, Login, Checkout, MyOrders, Intro        <- screens that open on top
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Loading } from '../components/ui';

import HomeScreen from '../screens/shop/HomeScreen';
import ShopScreen from '../screens/shop/ShopScreen';
import CartScreen from '../screens/shop/CartScreen';
import AccountScreen from '../screens/shop/AccountScreen';
import ProductDetailScreen from '../screens/shop/ProductDetailScreen';
import LoginScreen from '../screens/shop/LoginScreen';
import CheckoutScreen from '../screens/shop/CheckoutScreen';
import MyOrdersScreen from '../screens/shop/MyOrdersScreen';
import OnboardingScreen from '../screens/OnboardingScreen';

import AdminLoginScreen from '../screens/admin/AdminLoginScreen';
import DashboardScreen from '../screens/admin/DashboardScreen';
import AdminProductsScreen from '../screens/admin/AdminProductsScreen';
import AdminCategoriesScreen from '../screens/admin/AdminCategoriesScreen';
import AdminOrdersScreen from '../screens/admin/AdminOrdersScreen';
import AdminMoreScreen from '../screens/admin/AdminMoreScreen';
import ProductFormScreen from '../screens/admin/ProductFormScreen';

const Root = createNativeStackNavigator();
const AdminStack = createNativeStackNavigator();
const ShopTabs = createBottomTabNavigator();
const AdminTabs = createBottomTabNavigator();

const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: colors.bg, primary: colors.primary } };
const stackHeader = { headerTintColor: colors.heading, headerTitleStyle: { fontWeight: '700' } };
const adminHeader = { headerStyle: { backgroundColor: colors.adminDark }, headerTintColor: '#fff', headerTitleStyle: { fontWeight: '700' } };

// ---------- Shop section ----------
function ShopArea() {
  const { count } = useCart();
  const icons = { Home: 'home', Shop: 'grid', Cart: 'cart', Account: 'person' };
  return (
    <ShopTabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} size={size} color={color} />
      })}
    >
      <ShopTabs.Screen name="Home" component={HomeScreen} />
      <ShopTabs.Screen name="Shop" component={ShopScreen} />
      <ShopTabs.Screen name="Cart" component={CartScreen} options={{ tabBarBadge: count > 0 ? count : undefined }} />
      <ShopTabs.Screen name="Account" component={AccountScreen} />
    </ShopTabs.Navigator>
  );
}

// ---------- Admin section ----------
function AdminTabsScreen() {
  const icons = { Dashboard: 'speedometer', Products: 'pricetags', Categories: 'albums', Orders: 'receipt', Settings: 'settings' };
  return (
    <AdminTabs.Navigator
      screenOptions={({ route }) => ({
        ...adminHeader,
        tabBarActiveTintColor: colors.adminDark,
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} size={size} color={color} />
      })}
    >
      <AdminTabs.Screen name="Dashboard" component={DashboardScreen} />
      <AdminTabs.Screen name="Products" component={AdminProductsScreen} />
      <AdminTabs.Screen name="Categories" component={AdminCategoriesScreen} />
      <AdminTabs.Screen name="Orders" component={AdminOrdersScreen} />
      <AdminTabs.Screen name="Settings" component={AdminMoreScreen} />
    </AdminTabs.Navigator>
  );
}

// Not an admin yet? Show the admin login. Admin? Show the admin screens.
function AdminArea({ navigation }) {
  const { isAdmin } = useAuth();
  // the admin screens have dark headers, so switch the phone's status bar icons to white
  if (!isAdmin) {
    return (
      <>
        <StatusBar style="light" />
        <AdminLoginScreen navigation={navigation} />
      </>
    );
  }
  return (
    <>
      <StatusBar style="light" />
      <AdminStack.Navigator screenOptions={adminHeader}>
        <AdminStack.Screen name="AdminTabs" component={AdminTabsScreen} options={{ headerShown: false }} />
        <AdminStack.Screen name="ProductForm" component={ProductFormScreen} />
      </AdminStack.Navigator>
    </>
  );
}

export default function Navigation() {
  const { loading } = useAuth();
  if (loading) return <Loading />; // reading the saved login

  return (
    <NavigationContainer theme={theme}>
      <Root.Navigator screenOptions={stackHeader}>
        <Root.Screen name="ShopArea" component={ShopArea} options={{ headerShown: false }} />
        <Root.Screen name="AdminArea" component={AdminArea} options={{ headerShown: false }} />
        <Root.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Product' }} />
        <Root.Screen name="Login" component={LoginScreen} options={{ title: '' }} />
        <Root.Screen name="Checkout" component={CheckoutScreen} />
        <Root.Screen name="MyOrders" component={MyOrdersScreen} options={{ title: 'My orders' }} />
        <Root.Screen name="Intro" options={{ headerShown: false }}>
          {({ navigation }) => <OnboardingScreen onDone={() => navigation.goBack()} />}
        </Root.Screen>
      </Root.Navigator>
    </NavigationContainer>
  );
}
