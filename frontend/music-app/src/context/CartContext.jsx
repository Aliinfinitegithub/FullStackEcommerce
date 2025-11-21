// src/context/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

// ✅ Create Cart Context
const CartContext = createContext();

// ✅ Custom hook for easy access
export const useCart = () => useContext(CartContext);

// ✅ Cart Provider
export const CartProvider = ({ children }) => {
  // Load cart from localStorage on init
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Store last placed order
  const [lastOrder, setLastOrder] = useState(null);

  // Sync cart with localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add product to cart (increase qty if exists)
  const addToCart = (product, qty = 1) => {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + qty }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty }]);
    }
  };

  // Remove product completely
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Update quantity for a product
  const updateQuantity = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
    } else {
      setCart(
        cart.map((item) => (item.id === id ? { ...item, qty } : item))
      );
    }
  };

  // Clear entire cart
  const clearCart = () => setCart([]);

  // Total quantity of items
  const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);

  // Total price
  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // Place order
  const placeOrder = ({ billing, paymentMethod }) => {
    if (cart.length === 0) return null;

    const order = {
      id: Math.floor(100000 + Math.random() * 900000), // random order ID
      items: [...cart],
      paymentMethod,
      shipping: 5,
      date: new Date(),
      billing,
    };

    setLastOrder(order);
    clearCart(); // clear cart after placing order
    return order;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        lastOrder,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
