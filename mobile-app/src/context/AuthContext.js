import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api, setAuthToken } from '../api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

// Read the "role" out of a JWT without a library: the middle part is base64 JSON.
function roleFromToken(token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(payload)).user.role;
  } catch (e) {
    return 'user';
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { name, email, role } or null
  const [loading, setLoading] = useState(true); // true while we read the saved login

  // On app start: load the saved token and check with the server that it still works.
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem('auth');
        if (saved) {
          const { token } = JSON.parse(saved);
          setAuthToken(token);
          const me = await api('/api/shop/me'); // fails if the token expired
          setUser(me);
        }
      } catch (e) {
        setAuthToken(null);
        await AsyncStorage.removeItem('auth');
      }
      setLoading(false);
    })();
  }, []);

  async function saveLogin(token, userInfo) {
    setAuthToken(token);
    await AsyncStorage.setItem('auth', JSON.stringify({ token }));
    setUser(userInfo);
  }

  // Customer login / register: the new /api/shop routes
  async function login(email, password) {
    const data = await api('/api/shop/login', { method: 'POST', body: { email, password } });
    await saveLogin(data.token, data.user);
    return data.user;
  }

  async function register(name, email, password) {
    const data = await api('/api/shop/register', { method: 'POST', body: { name, email, password } });
    await saveLogin(data.token, data.user);
    return data.user;
  }

  // Admin login: the SAME endpoint the React admin uses (POST /api/auth, returns only a token)
  async function adminLogin(email, password) {
    const data = await api('/api/auth', { method: 'POST', body: { email, password } });
    const role = roleFromToken(data.token);
    if (role !== 'admin') {
      throw new Error('This account is not an administrator.');
    }
    await saveLogin(data.token, { name: 'Administrator', email, role });
  }

  async function logout() {
    setAuthToken(null);
    await AsyncStorage.removeItem('auth');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin: user?.role === 'admin', login, register, adminLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
