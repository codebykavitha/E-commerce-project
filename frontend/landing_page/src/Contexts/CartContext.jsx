import React, { createContext, useState } from "react";

// Create Cart Context
export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // ✅ Add to Cart
  const addToCart = (product, quantity = 1, selectedVariant = null, size = null) => {
    const variant = selectedVariant || product.variants?.[0] || {};

    // Only include size if it exists
    const finalSize = size || variant.size || null;
    const color = variant.color || null;

    const existing = cartItems.find(
      (item) =>
        item.id === product.id &&
        item.color === color &&
        item.size === finalSize
    );

    if (existing) {
      // Update quantity if same product/color/size
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id &&
          item.color === color &&
          item.size === finalSize
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      // Add new product to cart
      setCartItems([
        ...cartItems,
        {
          ...product,
          color,
          price: variant.price || product.price,
          quantity,
          size: finalSize,
          image: variant.image || product.image,
        },
      ]);
    }
  };

  // ✅ Remove a specific item
  const removeFromCart = (productId, color, size) => {
    setCartItems(
      cartItems.filter(
        (item) =>
          !(
            item.id === productId &&
            item.color === color &&
            item.size === size
          )
      )
    );
  };

  // ✅ Update item quantity
  const updateQuantity = (productId, color, size, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(
      cartItems.map((item) =>
        item.id === productId && item.color === color && item.size === size
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // ✅ Clear all items
  const clearCart = () => setCartItems([]);

  // ✅ Calculate total price
  const getTotalPrice = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
