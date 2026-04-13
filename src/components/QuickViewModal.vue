<!-- src/components/QuickViewModal.vue -->
<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
      <!-- Close Button -->
      <button
        @click="close"
        class="sticky top-4 right-4 float-right bg-white rounded-full p-2 hover:bg-theme-light
               transition-colors z-10"
      >
        ✕
      </button>

      <div class="p-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Image Gallery -->
          <div>
            <div class="bg-theme-light rounded-xl overflow-hidden mb-4">
              <img :src="selectedImage" :alt="product.name" class="w-full h-96 object-cover" />
            </div>
            <div class="flex gap-2 overflow-x-auto">
              <button
                v-for="img in product.images"
                :key="img"
                @click="selectedImage = img"
                class="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2"
                :class="selectedImage === img ? 'border-theme-accent' : 'border-theme-light'"
              >
                <img :src="img" :alt="product.name" class="w-full h-full object-cover" />
              </button>
            </div>
          </div>

          <!-- Product Details -->
          <div>
            <p class="text-xs text-theme-accent font-bold uppercase mb-2">
              {{ product.category }}
            </p>

            <h2 class="text-3xl font-bold text-dark-text mb-4">{{ product.name }}</h2>

            <!-- Rating -->
            <div v-if="displayRating" class="flex items-center gap-2 mb-4">
              <span class="text-yellow-400">
                <span v-for="i in 5" :key="i" :class="i <= Math.round(displayRating) ? 'text-yellow-400' : 'text-gray-300'">★</span>
              </span>
              <span class="text-sm text-gray-500">
                {{ displayRating }} ({{ displayReviews }} reviews)
              </span>
            </div>

            <!-- Price -->
            <div class="mb-6">
              <div class="flex items-baseline gap-2 mb-2">
                <span class="text-3xl font-bold text-theme-accent">₹{{ product.price }}</span>
                <span v-if="product.originalPrice" class="text-lg text-gray-500 line-through">
                  ₹{{ product.originalPrice }}
                </span>
              </div>
              <p v-if="product.inStock" class="text-green-600 font-semibold">✓ In Stock</p>
              <p v-else class="text-red-500 font-semibold">✕ Out of Stock</p>
            </div>

            <!-- Description -->
            <p class="text-gray-600 mb-6">{{ product.longDescription || product.description }}</p>

            <!-- Quantity Selector -->
            <div class="mb-6">
              <label class="block text-sm font-semibold text-dark-text mb-2">Quantity</label>
              <div class="flex items-center gap-4">
                <button
                  @click="quantity = Math.max(1, quantity - 1)"
                  class="w-10 h-10 border border-theme-accent rounded-lg hover:bg-theme-light transition-colors"
                >
                  −
                </button>
                <span class="text-lg font-semibold w-8 text-center">{{ quantity }}</span>
                <button
                  @click="quantity = quantity + 1"
                  class="w-10 h-10 border border-theme-accent rounded-lg hover:bg-theme-light transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex gap-4">
              <button @click="addToCart" :disabled="!product.inStock" :class="['flex-1 py-3 h-12 font-bold rounded-lg transition-colors', product.inStock ? 'btn-primary' : 'bg-gray-300 text-gray-500 cursor-not-allowed']">
                {{ product.inStock ? 'Add to Cart' : 'Out of Stock' }}
              </button>
              <button @click="buyNow" :disabled="!product.inStock" :class="['flex-1 py-3 h-12 font-bold rounded-lg transition-colors', product.inStock ? 'btn-secondary' : 'bg-gray-200 text-gray-400 border border-gray-300 cursor-not-allowed']">
                {{ product.inStock ? 'Buy Now' : 'Out of Stock' }}
              </button>
            </div>

            <!-- Handmade Code -->
            <div class="mt-6">
              <p class="text-sm text-gray-500">
                Handmade Code: <span class="font-semibold text-gray-700">KP-BOUQ-{{ product.id.toString().padStart(2, '0') }}-HK</span>
              </p>
              <p class="text-[11px] text-[#d88ea9] mt-1 italic">Made with ❤️ by KP Handmade</p>
            </div>
          </div>
        </div>

        <ReviewSection :productId="product.id" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Product } from '@/types'
import { useCartStore } from '@/stores/cartStore'
import { useToast } from '@/utils/toast'
import ReviewSection from '@/components/ReviewSection.vue'
import { useReviewStore } from '@/stores/reviewStore'

interface Props {
  product: Product
  isOpen: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  close: []
}>()

const router = useRouter()
const cartStore = useCartStore()
const { addToast } = useToast()
const reviewStore = useReviewStore()

const dynStats = computed(() => reviewStore.getProductStats(props.product.id))
const displayRating = computed(() => dynStats.value.count > 0 ? dynStats.value.average : (props.product.rating || null))
const displayReviews = computed(() => dynStats.value.count > 0 ? dynStats.value.count : (props.product.reviews || 0))

const quantity = ref(1)
const selectedImage = ref(props.product.image)

watch(
  () => props.product.id,
  () => {
    selectedImage.value = props.product.image
    quantity.value = 1
  }
)

watch(
  () => props.isOpen,
  (newVal) => {
    if (newVal) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }
)

const close = () => {
  emit('close')
}

const addToCart = () => {
  cartStore.addToCart(props.product, quantity.value)
  addToast(`${props.product.name} added to cart!`, 'success', 2000)
  quantity.value = 1
}

const buyNow = () => {
  addToCart()
  router.push('/checkout')
  close()
}
</script>
