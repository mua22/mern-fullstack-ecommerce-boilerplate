import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

// The JWT payload is base64 JSON: { user: { id, role }, exp, ... }.
// We only read it to know the role and expiry; the server verifies the signature.
const readToken = (token) => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (payload.exp && payload.exp * 1000 < Date.now()) return null; // expired
    return payload.user;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const tokenUser = token ? readToken(token) : null;
    if (tokenUser && tokenUser.role === 'admin') {
      setUser(tokenUser);
    } else {
      localStorage.removeItem('token');
    }
    setLoading(false);
  }, []);

  // Returns { ok: true } or { ok: false, message }
  const login = async (email, password) => {
    try {
      const res = await api.post('/auth', { email, password });
      const tokenUser = readToken(res.data.token);
      if (!tokenUser || tokenUser.role !== 'admin') {
        return { ok: false, message: 'This area is for administrators only' };
      }
      localStorage.setItem('token', res.data.token);
      setUser(tokenUser);
      return { ok: true };
    } catch (err) {
      return { ok: false, message: err.response?.data?.msg || 'Invalid credentials' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
