import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

// The cart lives on the phone (AsyncStorage). The server only hears about it at checkout.
export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // [{ product: {...}, quantity: 2 }]
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('cart')
      .then((saved) => saved && setItems(JSON.parse(saved)))
      .finally(() => setReady(true));
  }, []);

  // save every change (but only after the first load, so we don't overwrite the saved cart)
  useEffect(() => {
    if (ready) AsyncStorage.setItem('cart', JSON.stringify(items));
  }, [items, ready]);

  function add(product, quantity = 1) {
    setItems((current) => {
      const found = current.find((i) => i.product._id === product._id);
      if (found) {
        return current.map((i) => (i === found ? { ...i, quantity: Math.min(i.quantity + quantity, 99) } : i));
      }
      // keep only what the cart needs to show
      const { _id, name, price, image } = product;
      return [...current, { product: { _id, name, price, image }, quantity }];
    });
  }

  function setQuantity(productId, quantity) {
    setItems((current) =>
      current
        .map((i) => (i.product._id === productId ? { ...i, quantity } : i))
        .filter((i) => i.quantity > 0)
    );
  }

  const remove = (productId) => setItems((current) => current.filter((i) => i.product._id !== productId));
  const clear = () => setItems([]);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + i.quantity * i.product.price, 0);

  return (
    <CartContext.Provider value={{ items, count, total, add, setQuantity, remove, clear }}>
      {children}
    </CartContext.Provider>
  );
}
