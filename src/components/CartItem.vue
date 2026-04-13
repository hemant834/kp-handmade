<!-- src/components/CartItem.vue -->
<template>
  <div class="bg-white border border-theme-light rounded-xl p-4 flex gap-4">
    <!-- Product Image -->
    <div class="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-theme-light">
      <img
        :src="resolveImage(item.product.image)"
        :alt="item.product.name"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Product Details -->
    <div class="flex-1">
      <RouterLink
        :to="`/product/${item.product.id}`"
        class="font-bold text-dark-text hover:text-theme-accent transition-colors"
      >
        {{ item.product.name }}
      </RouterLink>
      <p class="text-sm text-gray-600 mt-1">₹{{ item.product.price }}</p>

      <!-- Quantity Control -->
      <div class="flex items-center gap-2 mt-3">
        <button
          @click="decreaseQuantity"
          :disabled="item.quantity <= 1"
          class="w-8 h-8 flex items-center justify-center border border-theme-accent rounded-lg transition-colors"
          :class="item.quantity <= 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-theme-light'"
        >
          −
        </button>
        <span class="w-8 text-center font-semibold">{{ item.quantity }}</span>
        <button
          @click="increaseQuantity"
          class="w-8 h-8 flex items-center justify-center border border-theme-accent rounded-lg
                 hover:bg-theme-light transition-colors"
        >
          +
        </button>
      </div>
    </div>

    <!-- Total Price & Remove -->
    <div class="flex flex-col items-end justify-between">
      <span class="font-bold text-dark-text">₹{{ item.product.price * item.quantity }}</span>
      <button
        @click="removeItem"
        class="text-red-500 hover:text-red-700 font-semibold transition-colors"
      >
        🗑️ Remove
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { CartItem as CartItemType } from '@/types'
import { useCartStore } from '@/stores/cartStore'

const { item } = defineProps<{
  item: CartItemType
}>()

const emit = defineEmits<{
  update: []
}>()

const cartStore = useCartStore()

const increaseQuantity = () => {
  cartStore.updateQuantity(item.product.id, item.quantity + 1)
  emit('update')
}

const decreaseQuantity = () => {
  if (item.quantity > 1) {
    cartStore.updateQuantity(item.product.id, item.quantity - 1)
    emit('update')
  }
}

const removeItem = () => {
  cartStore.removeFromCart(item.product.id)
  emit('update')
}

// Ensure relative local paths resolve correctly from deep nested routes like /cart
const resolveImage = (path: string) => {
  if (!path) return ''
  if (path.startsWith('http') || path.startsWith('data:') || path.startsWith('/')) {
    return path
  }
  return '/' + path
}

</script>
