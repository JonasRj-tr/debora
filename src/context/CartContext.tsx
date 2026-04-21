import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartItem {
  id: string;
  productId: string; // ID original do produto
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
  selectedAddons?: { name: string, price: number }[];
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: any, selectedAddons?: { name: string, price: number }[]) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product: any, selectedAddons?: { name: string, price: number }[]) => {
    setItems((prev) => {
      // Criar um ID único para a combinação produto + adicionais
      const addonHash = selectedAddons?.map(a => a.name).sort().join('|') || 'none';
      const cartItemId = `${product.id}-${addonHash}`;

      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      
      return [...prev, { 
        id: cartItemId,
        productId: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity: 1,
        selectedAddons 
      }];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((acc, item) => {
    const itemBasePrice = item.price;
    const addonsPrice = item.selectedAddons?.reduce((sum, a) => sum + a.price, 0) || 0;
    return acc + (itemBasePrice + addonsPrice) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
