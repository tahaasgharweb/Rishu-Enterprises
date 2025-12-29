import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, User, Order } from '../types';

interface StoreContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  
  comparisonList: Product[];
  addToCompare: (product: Product) => void;
  removeFromCompare: (productId: string) => void;
  
  orders: Order[];
  placeOrder: (order: Order) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [comparisonList, setComparisonList] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const login = (email: string) => {
    // Mock login
    setUser({
      id: 'u1',
      name: 'Rishu Customer',
      email,
      isAdmin: email.includes('admin'),
    });
  };

  const logout = () => {
    setUser(null);
    setOrders([]);
  };

  const addToCompare = (product: Product) => {
    if (comparisonList.length < 3 && !comparisonList.find(p => p.id === product.id)) {
      setComparisonList(prev => [...prev, product]);
    }
  };

  const removeFromCompare = (productId: string) => {
    setComparisonList(prev => prev.filter(p => p.id !== productId));
  };

  const placeOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    clearCart();
  };

  return (
    <StoreContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal,
      user, login, logout,
      comparisonList, addToCompare, removeFromCompare,
      orders, placeOrder
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within a StoreProvider");
  return context;
};
