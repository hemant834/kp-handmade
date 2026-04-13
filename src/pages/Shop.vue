<!-- src/pages/Shop.vue -->
<template>
  <div>
    <!-- Aesthetic Shop Hero Slider -->
    <section class="w-full mb-8 lg:mb-12 relative shadow-sm">
      <div class="relative w-full h-[220px] md:h-[400px] overflow-hidden">
        <div v-for="(slide, index) in slides" :key="index"
          class="absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out"
          :class="index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 scale-105'">

          <!-- Slider Image -->
          <img :src="slide.image" class="absolute inset-0 w-full h-full object-cover" />

          <!-- Elegant Gradient Overlay -->
          <div class="absolute inset-0 bg-linear-to-r from-black/60 via-black/30 to-transparent"></div>

          <!-- Slider Content -->
          <div class="absolute inset-0 flex items-center justify-start text-left">
            <div class="px-6 md:px-16 container mx-auto">
              <div class="max-w-2xl transform transition-transform duration-1000 delay-100"
                :class="index === currentSlide ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'">
                <h1
                  class="text-3xl md:text-5xl lg:text-7xl font-bold text-white mb-3 md:mb-5 font-serif drop-shadow-md leading-tight">
                  {{ productStore.selectedCategory === 'all' ? slide.title : `${productStore.selectedCategory}` }}
                </h1>
                <p class="text-sm md:text-xl text-white/90 font-sans drop-shadow-sm max-w-lg">
                  {{ productStore.selectedCategory === 'all' ? slide.desc : `Explore our premium
                  ${productStore.selectedCategory} specifically curated for you` }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Indicators -->
        <div class="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
          <button v-for="(_, index) in slides" :key="'dot-' + index" @click="currentSlide = index"
            class="h-1.5 rounded-full transition-all duration-500 shadow-sm"
            :class="index === currentSlide ? 'bg-white w-8' : 'bg-white/50 w-3 hover:bg-white/80'"></button>
        </div>
      </div>
    </section>

    <!-- Content -->
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Sidebar -->
        <div class="md:col-span-1">
          <CategoryFilter />
        </div>

        <!-- Products Grid -->
        <div class="md:col-span-3">
          <div v-if="productStore.filteredProducts.length > 0" class="grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6">
            <ProductCard v-for="product in productStore.filteredProducts" :key="product.id" :product="product"
              @quick-view="openQuickView(product)" />
          </div>

          <div v-else class="text-center py-12">
            <p class="text-xl text-gray-500">No products found in this category</p>
            <RouterLink to="/shop" class="mt-4 inline-block btn-primary">
              View All Products
            </RouterLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick View Modal -->
    <QuickViewModal v-if="selectedProduct" :product="selectedProduct" :is-open="isQuickViewOpen"
      @close="isQuickViewOpen = false" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'
import QuickViewModal from '@/components/QuickViewModal.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'
import { useProductStore } from '@/stores/productStore'
import type { Product } from '@/types'

const route = useRoute()
const productStore = useProductStore()

const isQuickViewOpen = ref(false)
const selectedProduct = ref<Product | null>(null)

const openQuickView = (product: Product) => {
  selectedProduct.value = product
  isQuickViewOpen.value = true
}

const syncCategoryFromUrl = () => {
  const category = route.query.category as string
  if (category && productStore.categories.includes(category)) {
    productStore.setCategory(category)
  } else {
    productStore.setCategory('all')
  }
}

// SLIDER LOGIC
const currentSlide = ref(0)
const slides = [
  { image: '/images/instagram1.png', title: 'Explore Our Collection', desc: 'Handmade gifts crafted with love, perfect for every special moment.' },
  { image: '/images/moreKeychain.png', title: 'Cute & Aesthetic Keychains', desc: 'Handmade keychains that add a personal touch to your everyday carry.' },
  { image: '/images/Bouquet.png', title: 'Made to Impress, Crafted with Love', desc: 'Unique handmade bouquets that last forever 💐.' }
]

let slideInterval: ReturnType<typeof setInterval>

onMounted(() => {
  syncCategoryFromUrl()
  slideInterval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length
  }, 5000)
})

onUnmounted(() => {
  clearInterval(slideInterval)
})

watch(() => route.query.category, syncCategoryFromUrl)
</script>
