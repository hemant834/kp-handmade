<!-- src/pages/ProductDetail.vue -->
<template>
  <div v-if="product" class="container mx-auto px-4 py-12">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Image Gallery -->
      <div>
        <div class="bg-theme-light rounded-xl overflow-hidden mb-4">
          <img :src="selectedImage" :alt="product.name" class="w-full h-96 md:h-[500px] object-cover" />
        </div>

        <!-- Thumbnails -->
        <div class="flex gap-2 overflow-x-auto">
          <button @click="selectedImage = product.image" class="shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2"
            :class="selectedImage === product.image ? 'border-theme-accent' : 'border-theme-light'">
            <img :src="product.image" :alt="product.name" class="w-full h-full object-cover" />
          </button>
          <button v-for="img in product.images" :key="img" @click="selectedImage = img"
            class="shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2"
            :class="selectedImage === img ? 'border-theme-accent' : 'border-theme-light'">
            <img :src="img" :alt="product.name" class="w-full h-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Product Details -->
      <div>
        <!-- Category & Rating -->
        <div class="flex items-center justify-between mb-4">
          <p class="text-xs text-theme-accent font-bold uppercase">{{ product.category }}</p>
          <div v-if="displayRating" class="flex items-center gap-2">
            <span class="text-yellow-400">
              <span v-for="i in 5" :key="i"
                :class="i <= Math.round(displayRating) ? 'text-yellow-400' : 'text-gray-300'">★</span>
            </span>
            <span class="text-sm font-medium text-gray-600">{{ displayRating }} ({{ displayReviews }} reviews)</span>
          </div>
        </div>

        <!-- Title -->
        <h1 class="text-3xl md:text-4xl font-bold text-dark-text mb-4">{{ product.name }}</h1>

        <!-- Price -->
        <div class="mb-6">
          <div class="flex items-baseline gap-2 mb-2">
            <span class="text-4xl font-bold text-theme-accent">₹{{ product.price }}</span>
            <span v-if="product.originalPrice" class="text-lg text-gray-500 line-through">
              ₹{{ product.originalPrice }}
            </span>
            <span v-if="product.originalPrice" class="text-sm font-bold text-theme-accent">
              Save {{ Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) }}%
            </span>
          </div>
          <p v-if="product.inStock" class="text-green-600 font-semibold">✓ In Stock</p>
          <p v-else class="text-red-500 font-semibold">✕ Out of Stock</p>
        </div>

        <!-- Description -->
        <p class="text-gray-600 mb-6 leading-relaxed">
          {{ product.longDescription || product.description }}
        </p>

        <!-- Quantity Selector -->
        <div class="mb-6">
          <label class="block text-sm font-semibold text-dark-text mb-2">Quantity</label>
          <div class="flex items-center gap-4">
            <button @click="quantity = Math.max(1, quantity - 1)"
              class="w-12 h-12 border border-theme-accent rounded-lg hover:bg-theme-light transition-colors font-bold">
              −
            </button>
            <span class="text-2xl font-bold w-12 text-center">{{ quantity }}</span>
            <button @click="quantity = quantity + 1"
              class="w-12 h-12 border border-theme-accent rounded-lg hover:bg-theme-light transition-colors font-bold">
              +
            </button>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-4 mb-8">
          <button @click="addToCart" :disabled="!product.inStock"
            :class="['flex-1 py-4 font-bold rounded-lg transition-colors', product.inStock ? 'btn-primary' : 'bg-gray-300 text-gray-500 cursor-not-allowed']">
            {{ product.inStock ? 'Add to Cart' : 'Out of Stock' }}
          </button>
          <button @click="buyNow" :disabled="!product.inStock"
            :class="['flex-1 py-4 font-bold rounded-lg transition-colors', product.inStock ? 'btn-secondary' : 'bg-gray-200 text-gray-400 border border-gray-300 cursor-not-allowed']">
            {{ product.inStock ? 'Buy Now' : 'Out of Stock' }}
          </button>
        </div>

        <!-- Handmade Code & Details -->
        <div class="space-y-3 pt-8 border-t border-theme-light relative">
          <div class="flex justify-between items-center">
            <span class="text-gray-600">Handmade Code:</span>
            <span class="font-semibold text-gray-800">KP-BOUQ-{{ product.id.toString().padStart(2, '0') }}-HK</span>
          </div>
          <p class="text-xs text-[#d88ea9] italic mt-1 text-right">Made with ❤️ by KP Handmade</p>
          <div v-if="product.tags" class="flex justify-between">
            <span class="text-gray-600">Tags:</span>
            <div class="flex flex-wrap gap-2 justify-end">
              <span v-for="tag in product.tags" :key="tag" class="text-xs bg-theme-light px-3 py-1 rounded-full">
                {{ tag }}
              </span>
            </div>
          </div>
        </div>

        <!-- Trust Badges -->
        <div class="mt-8 p-4 bg-theme-light rounded-xl flex gap-4">
          <div class="text-center">
            <span class="text-2xl">✓</span>
            <p class="text-xs font-semibold mt-1">Handmade</p>
          </div>
          <div class="text-center">
            <span class="text-2xl">🚚</span>
            <p class="text-xs font-semibold mt-1">Free Shipping</p>
          </div>
          <div class="text-center">
            <span class="text-2xl">↩️</span>
            <p class="text-xs font-semibold mt-1">No Returns</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Review Section -->
    <section class="mt-8">
      <ReviewSection :productId="product.id" />
    </section>

    <!-- Related Products -->
    <section class="mt-16 py-12 border-t border-theme-light">
      <h2 class="text-2xl font-bold text-dark-text mb-8">Related Products</h2>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-6">
        <ProductCard v-for="relatedProduct in relatedProducts" :key="relatedProduct.id" :product="relatedProduct"
          @quick-view="openQuickView(relatedProduct)" />
      </div>
    </section>

    <!-- Quick View Modal -->
    <QuickViewModal v-if="selectedProduct" :product="selectedProduct" :is-open="isQuickViewOpen"
      @close="isQuickViewOpen = false" />
  </div>

  <div v-else class="container mx-auto px-4 py-12 text-center">
    <p class="text-xl text-gray-500">Product not found</p>
    <RouterLink to="/shop" class="mt-4 inline-block btn-primary">
      Back to Shop
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'
import QuickViewModal from '@/components/QuickViewModal.vue'
import ReviewSection from '@/components/ReviewSection.vue'
import { useProductStore } from '@/stores/productStore'
import { useCartStore } from '@/stores/cartStore'
import { useReviewStore } from '@/stores/reviewStore'
import { useToast } from '@/utils/toast'
import type { Product } from '@/types'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()
const reviewStore = useReviewStore()
const { addToast } = useToast()

const quantity = ref(1)
const selectedImage = ref('')
const isQuickViewOpen = ref(false)
const selectedProduct = ref<Product | null>(null)

const productId = computed(() => parseInt(route.params.id as string))

const product = computed(() => {
  const prod = productStore.getProductById(productId.value)
  if (prod) {
    selectedImage.value = prod.image
  }
  return prod
})

const dynStats = computed(() => reviewStore.getProductStats(productId.value))
const displayRating = computed(() => dynStats.value.count > 0 ? dynStats.value.average : (product.value?.rating || null))
const displayReviews = computed(() => dynStats.value.count > 0 ? dynStats.value.count : (product.value?.reviews || 0))

const relatedProducts = computed(() => {
  if (!product.value) return []
  return productStore.products
    .filter((p) => p.category === product.value?.category && p.id !== product.value?.id)
    .slice(0, 4)
})

const addToCart = () => {
  if (product.value) {
    cartStore.addToCart(product.value, quantity.value)
    addToast(`${product.value.name} added to cart!`, 'success', 2000)
  }
}

const buyNow = () => {
  addToCart()
  router.push('/checkout')
}

const openQuickView = (prod: Product) => {
  selectedProduct.value = prod
  isQuickViewOpen.value = true
}
</script>
