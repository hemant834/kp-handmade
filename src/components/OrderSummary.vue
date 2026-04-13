<!-- src/components/OrderSummary.vue -->
<template>
  <div class="bg-white rounded-xl card p-6">
    <h3 class="font-bold text-lg text-dark-text mb-6">Order Summary</h3>

    <!-- Items List -->
    <div class="space-y-4 mb-6 pb-6 border-b border-theme-light">
      <div v-for="item in cartStore.items" :key="item.id" class="flex justify-between">
        <span class="text-dark-text">
          {{ item.product.name }} × {{ item.quantity }}
        </span>
        <span class="font-semibold">₹{{ item.product.price * item.quantity }}</span>
      </div>
    </div>

    <!-- Pricing Breakdown -->
    <div class="space-y-3 mb-6">
      <div class="flex justify-between text-dark-text">
        <span>Subtotal</span>
        <span>₹{{ cartStore.subtotal }}</span>
      </div>
      <div class="flex justify-between text-dark-text">
        <span>GST (18%)</span>
        <span>₹{{ cartStore.tax }}</span>
      </div>
      <div class="flex justify-between text-dark-text">
        <span>Shipping</span>
        <span v-if="cartStore.shipping === 0" class="text-green-600 font-semibold">
          FREE
        </span>
        <span v-else>₹{{ cartStore.shipping }}</span>
      </div>
    </div>

    <!-- Total -->
    <div class="border-t-2 border-theme-accent pt-4">
      <div class="flex justify-between items-center">
        <span class="text-lg font-bold text-dark-text">Total</span>
        <span class="text-2xl font-bold text-theme-accent">₹{{ cartStore.total }}</span>
      </div>
    </div>

    <!-- Free Shipping Info -->
    <p v-if="cartStore.shipping > 0" class="text-xs text-gray-600 mt-4 p-3 bg-theme-light rounded-lg">
      📦 Free shipping on orders above ₹500
    </p>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()
</script>
