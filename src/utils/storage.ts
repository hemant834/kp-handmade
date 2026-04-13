// src/utils/storage.ts

/**
 * LocalStorage utilities for persisting cart data
 */

const CART_KEY = 'kp_handmade_cart'
const ORDERS_KEY = 'kp_handmade_orders'

export function saveCart(cart: any): void {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  } catch (error) {
    console.error('Error saving cart:', error)
  }
}

export function loadCart(): any {
  try {
    const cart = localStorage.getItem(CART_KEY)
    return cart ? JSON.parse(cart) : null
  } catch (error) {
    console.error('Error loading cart:', error)
    return null
  }
}

export function clearCart(): void {
  try {
    localStorage.removeItem(CART_KEY)
  } catch (error) {
    console.error('Error clearing cart:', error)
  }
}

export function saveOrder(order: any): void {
  try {
    const orders = loadOrders() || []
    orders.push(order)
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  } catch (error) {
    console.error('Error saving order:', error)
  }
}

export function loadOrders(): any[] {
  try {
    const orders = localStorage.getItem(ORDERS_KEY)
    return orders ? JSON.parse(orders) : []
  } catch (error) {
    console.error('Error loading orders:', error)
    return []
  }
}
