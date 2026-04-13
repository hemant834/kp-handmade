<!-- src/components/ProductCard.vue -->
<template>
  <div class="bg-white rounded-md border border-gray-200 overflow-hidden relative group hover:shadow-md transition-shadow">
    <!-- Image Section -->
    <div class="relative w-full aspect-4/5 bg-gray-100">
      <RouterLink :to="`/product/${product.id}`" class="block w-full h-full">
        <img
          :src="product.image"
          :alt="product.name"
          class="w-full h-full object-cover"
        />
      </RouterLink>

      <!-- Best Seller Ribbon -->
      <div v-if="displayRating && displayRating >= 4.5" class="absolute top-0 left-0 bg-[#0c5967] text-white text-[9px] md:text-[10px] font-bold px-2 py-1 rounded-br-lg z-10">
        Best Seller
      </div>

      <!-- Wishlist Heart -->
      <button class="absolute top-2 right-2 text-white drop-shadow-md hover:scale-110 transition-transform z-10" @click.prevent>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:h-6 md:w-6" fill="currentColor" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="fill: rgba(0,0,0,0.1);">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

    </div>

    <!-- Content Section -->
    <div class="p-2 md:p-3 relative bg-white">

      <!-- Title -->
      <h3 class="text-[11px] md:text-sm text-gray-800 font-medium truncate hover:text-theme-accent transition-colors leading-tight">
        <RouterLink :to="`/product/${product.id}`">{{ product.name }}</RouterLink>
      </h3>

      <!-- Price Row -->
      <div class="flex items-center mt-1 gap-1.5 flex-wrap">
        <span class="text-sm md:text-base font-bold text-gray-900">₹ {{ product.price }}</span>
        <span v-if="product.originalPrice" class="text-[10px] md:text-xs text-gray-400 line-through">₹ {{ product.originalPrice }}</span>
        <span v-if="product.originalPrice" class="text-[10px] md:text-xs font-bold text-orange-500">
          {{ Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) }}% OFF
        </span>
      </div>

      <!-- Rating Row -->
      <div class="flex items-center mt-1.5" v-if="displayRating">
        <div class="bg-[#429a46] text-white flex items-center px-1 py-0.5 rounded text-[10px] md:text-xs font-bold leading-none">
          ★ {{ displayRating }}
        </div>
        <span class="text-[10px] md:text-xs text-[#0c5967] ml-1.5 truncate">
          <span class="text-gray-400 mr-1">•</span>
          ({{ displayReviews }} Reviews)
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import type { Product } from '@/types'
import { useReviewStore } from '@/stores/reviewStore'

const { product } = defineProps<{
  product: Product
}>()

const reviewStore = useReviewStore()
const dynStats = computed(() => reviewStore.getProductStats(product.id))

const displayRating = computed(() => dynStats.value.count > 0 ? dynStats.value.average : (product.rating || null))
const displayReviews = computed(() => dynStats.value.count > 0 ? dynStats.value.count : (product.reviews || 0))

const emit = defineEmits<{
  quickView: []
}>()
</script>
