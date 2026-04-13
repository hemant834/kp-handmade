<!-- src/pages/Success.vue -->
<template>
  <div class="min-h-screen bg-theme-light flex items-center justify-center py-12">
    <div class="bg-white card rounded-2xl p-8 max-w-md w-full text-center animate-slide-up">
      <!-- Success Icon -->
      <div class="text-6xl mb-6">✓</div>

      <h1 class="text-3xl font-bold text-dark-text mb-2">Order Placed Successfully!</h1>

      <p class="text-gray-600 mb-6">Thank you for your purchase. Your order has been confirmed.</p>

      <!-- Order Details -->
      <div class="bg-theme-light rounded-lg p-4 mb-6">
        <div class="text-sm text-gray-600 mb-2">Order ID</div>
        <div class="font-bold text-dark-text">{{ orderId }}</div>
      </div>

      <!-- Message -->
      <p class="text-sm text-gray-600 mb-8">
        A confirmation email has been sent to your registered email address. You can track your order status anytime.
      </p>

      <!-- Action Buttons -->
      <div class="space-y-3">
        <RouterLink to="/" class="btn-primary block py-3">
          Back to Home
        </RouterLink>
        <RouterLink to="/shop" class="btn-secondary block py-3">
          Continue Shopping
        </RouterLink>
      </div>

      <!-- Contact Support -->
      <div class="mt-8 pt-8 border-t border-theme-light">
        <p class="text-xs text-gray-600 mb-2">Have any questions?</p>
        <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-theme-accent hover:text-theme-hover transition-colors">
          💬 Chat with us on WhatsApp
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

const route = useRoute()

const orderId = computed(() => {
  return (route.params.orderId as string) || 'ORD-' + Date.now()
})
</script>
