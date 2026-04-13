// src/stores/cartStore.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItem, Product } from '@/types'
import { saveCart, loadCart } from '@/utils/storage'

export const useCartStore = defineStore('cart', () => {
  // State
  const items = ref<CartItem[]>(loadCart() || [])

  // Computed
  const itemCount = computed(() => {
    return items.value.reduce((count, item) => count + item.quantity, 0)
  })

  const subtotal = computed(() => {
    return items.value.reduce((total, item) => {
      return total + item.product.price * item.quantity
    }, 0)
  })

  const tax = computed(() => {
    return Math.round(subtotal.value * 0.18) // 18% GST
  })

  const shipping = computed(() => {
    return subtotal.value > 500 ? 0 : 99 // Free shipping over 500
  })

  const total = computed(() => {
    return subtotal.value + tax.value + shipping.value
  })

  // Methods
  const addToCart = (product: Product, quantity: number = 1) => {
    const existingItem = items.value.find((item) => item.product.id === product.id)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      items.value.push({
        id: Date.now(),
        product,
        quantity,
      })
    }

    saveCart(items.value)
  }

  const removeFromCart = (productId: number) => {
    const index = items.value.findIndex((item) => item.product.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
    saveCart(items.value)
  }

  const updateQuantity = (productId: number, quantity: number) => {
    const item = items.value.find((item) => item.product.id === productId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId)
      } else {
        item.quantity = quantity
      }
    }
    saveCart(items.value)
  }

  const clearCart = () => {
    items.value = []
    saveCart([])
  }

  return {
    items,
    itemCount,
    subtotal,
    tax,
    shipping,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  }
})
