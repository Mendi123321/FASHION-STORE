import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('fashionCart');
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      setCartItems(parsed);
      updateStats(parsed);
    }
  }, []);

  const updateStats = (items) => {
    setCartCount(items.reduce((sum, item) => sum + item.quantity, 0));
    setCartTotal(items.reduce((sum, item) => sum + (item.price * item.quantity), 0));
  };

  const addToCart = (product, quantity = 1, size = 'M', color = 'Black') => {
    console.log(product)
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id && item.size === size && item.color === color);
      let newCart;
      if (existing) {
        newCart = prev.map(item =>
          item.id === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newCart = [...prev, { ...product, quantity, size, color }];
      }
      localStorage.setItem('fashionCart', JSON.stringify(newCart));
      updateStats(newCart);
      return newCart;
    });
  };

  const removeFromCart = (productId, size, color) => {
    setCartItems(prev => {
      const newCart = prev.filter(item => 
        !(item.id === productId && item.size === size && item.color === color)
      );
      localStorage.setItem('fashionCart', JSON.stringify(newCart));
      updateStats(newCart);
      return newCart;
    });
  };

  const updateQuantity = (productId, size, color, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId, size, color);
      return;
    }
    setCartItems(prev => {
      const newCart = prev.map(item =>
        item.id === productId && item.size === size && item.color === color
          ? { ...item, quantity: newQuantity }
          : item
      );
      localStorage.setItem('fashionCart', JSON.stringify(newCart));
      updateStats(newCart);
      return newCart;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('fashionCart');
    updateStats([]);
  };

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false)
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};