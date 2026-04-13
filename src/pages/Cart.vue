<!-- src/pages/Cart.vue -->
<template>
  <div>
    <!-- Page Header -->
    <div class="bg-theme-light py-12">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold text-dark-text">Shopping Cart</h1>
      </div>
    </div>

    <!-- Content -->
    <div class="container mx-auto px-4 py-12">
      <div v-if="cartStore.items.length > 0" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Cart Items -->
        <div class="lg:col-span-2 space-y-4">
          <CartItem
            v-for="item in cartStore.items"
            :key="item.id"
            :item="item"
            @update="refreshCart"
          />
        </div>

        <!-- Order Summary Sidebar -->
        <div class="lg:col-span-1">
          <OrderSummary />

          <!-- Checkout Button -->
          <RouterLink to="/checkout" class="btn-primary w-full block text-center py-3 mt-6">
            Proceed to Checkout
          </RouterLink>

          <!-- Continue Shopping -->
          <RouterLink
            to="/shop"
            class="btn-secondary w-full block text-center py-3 mt-4"
          >
            Continue Shopping
          </RouterLink>
        </div>
      </div>

      <!-- Empty Cart -->
      <div v-else class="text-center py-16">
        <div class="text-8xl mb-6">🛒</div>
        <h2 class="text-2xl font-bold text-dark-text mb-4">Your cart is empty</h2>
        <p class="text-gray-600 mb-8">Start shopping to add items to your cart</p>
        <RouterLink to="/shop" class="btn-primary">
          Start Shopping
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CartItem from '@/components/CartItem.vue'
import OrderSummary from '@/components/OrderSummary.vue'
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()

const refreshCart = () => {
  // Force reactivity update
  cartStore.$patch({})
}
</script>
