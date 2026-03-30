import React, { createContext, useContext, useReducer, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api/client';

// ─── Cart ─────────────────────────────────────────────────────────────────────
const CartContext = createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((i) => i.productId === action.item.productId);
      if (existing) {
        return state.map((i) =>
          i.productId === action.item.productId
            ? { ...i, qty: Math.min(i.qty + action.item.qty, action.item.stock) }
            : i
        );
      }
      return [...state, action.item];
    }
    case 'REMOVE':
      return state.filter((i) => i.productId !== action.productId);
    case 'UPDATE_QTY':
      return state.map((i) =>
        i.productId === action.productId ? { ...i, qty: action.qty } : i
      );
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const addToCart = (product, qty = 1) =>
    dispatch({ type: 'ADD', item: { productId: product.id, name: product.name, price: product.price, photo: product.photo, qty, stock: product.stock } });

  const removeFromCart = (productId) => dispatch({ type: 'REMOVE', productId });
  const updateQty = (productId, qty) => dispatch({ type: 'UPDATE_QTY', productId, qty });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const itemCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

// ─── Auth ─────────────────────────────────────────────────────────────────────
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('bsn_token');
      const userStr = await AsyncStorage.getItem('bsn_user');
      if (token && userStr) setUser(JSON.parse(userStr));
      setLoading(false);
    })();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    await AsyncStorage.setItem('bsn_token', data.token);
    await AsyncStorage.setItem('bsn_user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const register = async (name, email, password, phone) => {
    const { data } = await api.post('/auth/register', { name, email, password, phone });
    await AsyncStorage.setItem('bsn_token', data.token);
    await AsyncStorage.setItem('bsn_user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('bsn_token');
    await AsyncStorage.removeItem('bsn_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
