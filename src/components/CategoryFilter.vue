<!-- src/components/CategoryFilter.vue -->
<template>
  <div class="bg-white rounded-xl card p-6">
    <h3 class="font-bold text-lg text-dark-text mb-4">Categories</h3>

    <div class="flex flex-wrap gap-2">
      <!-- All Products -->
      <button @click="selectCategory('all')" :class="[
        'px-4 py-1.5 rounded-full transition-colors font-medium text-sm whitespace-nowrap border',
        isSelected('all')
          ? 'bg-theme-accent border-theme-accent text-white shadow-sm'
          : 'bg-white border-gray-200 text-gray-700 hover:border-theme-accent hover:text-theme-accent',
      ]">
        All Products
      </button>

      <!-- Categories -->
      <button v-for="category in categories" :key="category" @click="selectCategory(category)" :class="[
        'px-4 py-1.5 rounded-full transition-colors font-medium text-sm whitespace-nowrap border',
        isSelected(category)
          ? 'bg-theme-accent border-theme-accent text-white shadow-sm'
          : 'bg-white border-gray-200 text-gray-700 hover:border-theme-accent hover:text-theme-accent',
      ]">
        {{ category }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()

const categories = computed(() => productStore.categories)

const isSelected = (category: string) => {
  return productStore.selectedCategory === category || (category === 'all' && productStore.selectedCategory === 'all')
}

const selectCategory = (category: string) => {
  productStore.setCategory(category)
}
</script>
