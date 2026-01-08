"use client"

import { createContext, useContext, useState } from "react"

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [user, setUser] = useState({
    name: "Guest User",
    email: "guest@example.com",
    phone: "",
    address: "",
    orderHistory: [],
  })

  // Add item to cart
  const addToCart = (item, customization = {}) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (cartItem) =>
          cartItem.id === item.id && JSON.stringify(cartItem.customization) === JSON.stringify(customization),
      )

      if (existingIndex >= 0) {
        const newCart = [...prevCart]
        newCart[existingIndex].quantity += 1
        return newCart
      }

      return [
        ...prevCart,
        {
          ...item,
          cartId: Date.now() + Math.random(),
          quantity: 1,
          customization,
        },
      ]
    })
  }

  // Remove item from cart
  const removeFromCart = (cartId) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartId !== cartId))
  }

  // Update item quantity
  const updateQuantity = (cartId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartId)
      return
    }

    setCart((prevCart) => prevCart.map((item) => (item.cartId === cartId ? { ...item, quantity } : item)))
  }

  // Clear cart
  const clearCart = () => {
    setCart([])
  }

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => {
    let itemPrice = item.price

    // Add addon prices
    if (item.customization?.addons) {
      item.customization.addons.forEach((addon) => {
        if (addon === "Extra Meat" || addon === "Extra Chicken" || addon === "Extra Beef" || addon === "Extra Prawns") {
          itemPrice += 80
        } else if (addon === "Ice Cream Scoop") {
          itemPrice += 50
        } else {
          itemPrice += 20
        }
      })
    }

    return sum + itemPrice * item.quantity
  }, 0)

  const deliveryFee = subtotal > 0 ? 50 : 0
  const tax = subtotal * 0.05 // 5% tax
  const total = subtotal + deliveryFee + tax

  // Update user profile
  const updateUser = (userData) => {
    setUser((prev) => ({ ...prev, ...userData }))
  }

  // Add order to history
  const addOrderToHistory = (order) => {
    setUser((prev) => ({
      ...prev,
      orderHistory: [order, ...prev.orderHistory],
    }))
  }

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryFee,
    tax,
    total,
    itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    user,
    updateUser,
    addOrderToHistory,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
