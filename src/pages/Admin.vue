<!-- src/pages/Admin.vue -->
<template>
  <div v-if="!isAuthenticated"
    class="min-h-[70vh] flex items-center justify-center bg-theme-light/30 py-12 px-4 shadow-inner">
    <div class="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-100">
      <div class="text-center">
        <div class="w-16 h-16 bg-theme-light rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
            stroke="currentColor" class="w-8 h-8 text-theme-accent">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
          </svg>
        </div>
        <h2 class="text-3xl font-extrabold text-gray-900 font-serif">Admin Access</h2>
        <p class="mt-2 text-sm text-gray-600">Restricted secure area for store owner</p>
      </div>
      <form class="mt-8 space-y-6" @submit.prevent="handleAdminLogin">
        <div>
          <input v-model="adminPassword" type="password" required
            class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-theme-accent focus:border-theme-accent focus:z-10 sm:text-sm shadow-sm"
            placeholder="Enter admin password">
        </div>
        <div v-if="loginError" class="text-red-500 text-sm text-center font-semibold bg-red-50 py-2 rounded">{{
          loginError }}</div>
        <div>
          <button type="submit"
            class="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-theme-accent hover:bg-opacity-90 shadow-md transition-all">
            Unlock Dashboard
          </button>
        </div>
      </form>
    </div>
  </div>

  <div v-else>
    <!-- Page Header -->
    <div class="bg-theme-light py-12">
      <div
        class="container mx-auto px-4 flex sm:flex-row flex-col justify-between items-center gap-4 text-center sm:text-left">
        <div>
          <h1 class="text-4xl font-bold text-dark-text">Admin Dashboard</h1>
          <p class="text-dark-text mt-2">Manage your store inventory, analytics, and settings</p>
        </div>
        <button @click="handleAdminLogout"
          class="px-6 py-2 bg-white text-gray-700 font-bold border border-gray-200 rounded-lg shadow-sm hover:shadow hover:bg-gray-50 transition-all whitespace-nowrap">
          🔒 Logout Securely
        </button>
      </div>
    </div>

    <!-- Content -->
    <div class="container mx-auto px-4 py-12">
      <!-- Stats Row -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div class="card p-6">
          <p class="text-gray-600 text-sm mb-2">Total Products</p>
          <p class="text-4xl font-bold text-theme-accent">{{ totalProducts }}</p>
        </div>

        <div class="card p-6">
          <p class="text-gray-600 text-sm mb-2">Total Orders</p>
          <p class="text-4xl font-bold text-theme-accent">{{ totalOrders }}</p>
        </div>

        <div class="card p-6">
          <p class="text-gray-600 text-sm mb-2">Total Revenue</p>
          <p class="text-4xl font-bold text-theme-accent">{{ totalRevenue }}</p>
        </div>

        <div class="card p-6">
          <p class="text-gray-600 text-sm mb-2">Categories</p>
          <p class="text-4xl font-bold text-theme-accent">{{ totalCategories }}</p>
        </div>
      </div>

      <!-- Two Column Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Products Management -->
        <div class="card p-6">
          <h2 class="text-2xl font-bold text-dark-text mb-6">Products</h2>

          <div
            :class="['space-y-4 pr-2 transition-all duration-300', isExpanded ? 'max-h-[800px] overflow-y-auto' : 'max-h-96 overflow-y-auto']">
            <div v-for="product in productStore.products" :key="product.id"
              class="flex justify-between items-center pb-4 border-b border-theme-light">
              <div class="flex-1">
                <p class="font-semibold text-dark-text">{{ product.name }}</p>
                <p class="text-sm text-gray-600">{{ product.category }} &bull; ₹{{ product.price }}</p>
              </div>
              <div class="flex items-center gap-3">
                <span
                  :class="product.inStock ? 'text-green-600 font-bold text-sm' : 'text-red-600 font-bold text-sm'">{{
                    product.inStock ? 'In Stock' : 'Out of Stock' }}</span>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" v-model="product.inStock" @change="productStore.updateProduct(product)" class="sr-only peer">
                  <div
                    class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-500">
                  </div>
                </label>
                <!-- Edit Button -->
                <button @click="openEditModal(product)" class="text-blue-500 hover:text-blue-700 ml-2"
                  title="Edit Product">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15.232 5.232l3.536 3.536M9 11l6-6 2.5 2.5-6 6H9v-2.5z" />
                  </svg>
                </button>
                <!-- Remove Button -->
                <button @click="removeProduct(product.id)" class="text-red-500 hover:text-red-700 ml-1"
                  title="Remove Product">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <button @click="isExpanded = !isExpanded" class="btn-secondary w-full mt-6">
            {{ isExpanded ? 'Show Less Products' : 'Manage All Products (Expand)' }}
          </button>
        </div>

        <!-- Recent Orders -->
        <div class="card p-6">
          <h2 class="text-2xl font-bold text-dark-text mb-6">Recent Orders</h2>

          <div class="space-y-4 max-h-96 overflow-y-auto">
            <div v-for="order in recentOrders" :key="order.id" class="pb-4 border-b border-theme-light">
              <div class="flex justify-between items-start mb-2">
                <div>
                  <p class="font-semibold text-dark-text">{{ order.userInfo.name }}</p>
                  <p class="text-xs text-gray-600">Order #{{ order.id }}</p>
                </div>
                <span :class="[
                  'text-xs font-bold px-2 py-1 rounded',
                  order.status === 'completed'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700',
                ]">
                  {{ order.status }}
                </span>
              </div>
              <p class="text-sm text-gray-600">₹{{ order.total }}</p>
            </div>

            <div v-if="recentOrders.length === 0" class="text-center py-8">
              <p class="text-gray-500">No orders yet</p>
            </div>
          </div>

          <button class="btn-secondary w-full mt-6">
            View All Orders
          </button>
        </div>
      </div>

      <!-- Review Stats -->
      <div class="mt-8 card p-6">
        <h2 class="text-2xl font-bold text-dark-text mb-6">Product Ratings & Reviews (MySQL)</h2>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-200">
                <th class="p-3 font-semibold text-gray-600">Product Name</th>
                <th class="p-3 font-semibold text-gray-600 text-center">Average Rating</th>
                <th class="p-3 font-semibold text-gray-600 text-center">Total Reviews</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="stat in aggregatedReviews" :key="stat.productId" class="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
                <td class="p-3 font-medium text-dark-text">{{ stat.name }}</td>
                <td class="p-3 text-center">
                  <span class="inline-flex items-center justify-center bg-yellow-100 text-yellow-800 px-2.5 py-0.5 rounded-full text-sm font-bold">
                    ★ {{ stat.average }}
                  </span>
                </td>
                <td class="p-3 text-center text-gray-600 font-semibold">{{ stat.count }}</td>
              </tr>
              <tr v-if="aggregatedReviews.length === 0">
                <td colspan="3" class="p-6 text-center text-gray-500">No reviews have been submitted yet.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <button @click="openAddModal"
          class="card p-6 text-center hover:shadow-soft-lg transition-shadow cursor-pointer">
          <div class="text-4xl mb-4">📦</div>
          <p class="font-bold text-dark-text">Add Product</p>
        </button>

        <button @click="showAnalyticsModal = true"
          class="card p-6 text-center hover:shadow-soft-lg transition-shadow cursor-pointer">
          <div class="text-4xl mb-4">📊</div>
          <p class="font-bold text-dark-text">Analytics</p>
        </button>

        <button @click="showSettingsModal = true"
          class="card p-6 text-center hover:shadow-soft-lg transition-shadow cursor-pointer">
          <div class="text-4xl mb-4">⚙️</div>
          <p class="font-bold text-dark-text">Settings</p>
        </button>
      </div>
    </div>
    
    <!-- ADD/EDIT PRODUCT MODAL -->
    <div v-if="showAddModal" class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto relative shadow-2xl">
        <button @click="showAddModal = false"
          class="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl font-bold">
          ✕
        </button>
        <h2 class="text-2xl font-bold mb-6 text-dark-text">{{ isEditing ? 'Edit Product' : 'Add New Product' }}</h2>
        <form @submit.prevent class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
            <input v-model="productForm.name" type="text" required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-accent focus:border-theme-accent outline-none">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
              <input v-model.number="productForm.price" type="number" required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-accent outline-none">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Old Price (₹)</label>
              <input v-model.number="productForm.originalPrice" type="number"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-accent outline-none">
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <input v-model="productForm.category" type="text" required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-accent outline-none">
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea v-model="productForm.description" required rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-accent outline-none"></textarea>
          </div>
          
          <!-- MAIN IMAGE UPLOAD -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Upload File or Image URL (Main Image)</label>
            <div class="flex gap-2 mb-2">
              <input v-model="productForm.image" type="text" required placeholder="https://example.com/image.jpg"
                  class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-accent outline-none">
              
              <input type="file" ref="fileInput" accept="image/*" @change="handleFileUpload" class="hidden">
              <button type="button" @click="() => fileInput?.click()"
                class="px-4 py-2 flex items-center justify-center bg-gray-100 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors">
                <span v-if="isUploading">⏳...</span>
                <span v-else>📁 Browse</span>
              </button>
            </div>
            <img v-if="productForm.image && productForm.image.length > 0" :src="productForm.image"
              class="h-16 w-16 object-cover rounded border border-gray-200 shadow-sm" alt="Preview" />
          </div>
          
          <!-- GALLERY IMAGES -->
          <div class="mt-4 border-t border-gray-100 pt-4">
            <label class="block text-sm font-medium text-gray-700 mb-1">Gallery Images</label>
            
            <div class="flex gap-2">
              <input type="text" placeholder="https://img1.jpg, https://img2.jpg"
                @input="e => productForm.images = (e.target as HTMLInputElement).value.split(',').map(s => s.trim()).filter(Boolean)"
                :value="productForm.images && Array.isArray(productForm.images) ? productForm.images.join(', ') : ''"
                class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-accent outline-none">
              
              <input type="file" ref="galleryInput" accept="image/*" multiple @change="handleGalleryUpload" class="hidden">
              <button type="button" @click="() => galleryInput?.click()" class="px-4 py-2 flex items-center justify-center bg-gray-50 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                <span v-if="isUploadingGallery">⏳...</span>
                <span v-else>📸 Upload</span>
              </button>
            </div>
              
            <div v-if="productForm.images && productForm.images.length > 0" class="flex gap-3 mt-3 overflow-x-auto py-2">
              <div v-for="(img, index) in productForm.images" :key="index" class="relative shrink-0">
                <img :src="img" class="h-16 w-16 object-cover rounded border border-gray-200 shadow-sm" alt="Gallery Preview"/>
                <button type="button" @click="productForm.images.splice(index, 1)" class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600 shadow">✕</button>
              </div>
            </div>
          </div>
          
          <div class="flex items-center mt-2">
            <input v-model="productForm.inStock" type="checkbox" id="instock-check"
              class="w-5 h-5 text-theme-accent rounded cursor-pointer">
            <label for="instock-check" class="ml-2 text-sm text-gray-700 font-medium cursor-pointer">In Stock</label>
          </div>
          
          <button type="button" @click="submitProduct"
            class="w-full bg-theme-accent text-white py-3 rounded-lg font-bold hover:bg-opacity-90 transition-all mt-4">
            {{ isEditing ? 'Update Product' : 'Save Product' }}
          </button>
        </form>
      </div>
    </div>

    <!-- Analytics Modal -->
    <div v-if="showAnalyticsModal" class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-2xl">
        <button @click="showAnalyticsModal = false"
          class="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl font-bold">✕</button>
        <h2 class="text-2xl font-bold mb-6 text-dark-text">📊 Store Analytics</h2>

        <div class="grid grid-cols-2 gap-4 mb-8">
          <div class="bg-theme-light p-4 rounded-lg">
            <p class="text-sm text-gray-600">Avg. Order Value</p>
            <p class="text-2xl font-bold text-theme-accent">₹{{ totalOrders > 0 ? Math.round(totalRevenue / totalOrders)
              : 0 }}</p>
          </div>
          <div class="bg-theme-light p-4 rounded-lg">
            <p class="text-sm text-gray-600">Store Conversion Rate</p>
            <p class="text-2xl font-bold text-theme-accent">4.8%</p>
            <p class="text-xs text-green-600 mt-1">↑ 1.2% from last week</p>
          </div>
        </div>

        <h3 class="font-bold text-lg mb-4 border-b pb-2">Stock Breakdown by Category</h3>
        <div class="space-y-4">
          <div v-for="category in productStore.categories" :key="category"
            class="flex justify-between items-center text-sm">
            <span class="text-gray-700 capitalize font-medium">{{ category }}</span>
            <span class="font-bold bg-gray-100 px-3 py-1 rounded-full">{{productStore.products.filter(p => p.category === category).length }} items</span>
          </div>
        </div>

        <h3 class="font-bold text-lg mt-8 mb-4 border-b pb-2">Recent Traffic (Last 7 Days)</h3>
        <div class="relative h-48 mt-6 px-2">
          <!-- Background grid lines -->
          <div class="absolute inset-0 flex flex-col justify-between pt-4 pb-8 pointer-events-none z-0">
            <div class="border-t border-gray-100 w-full h-0"></div>
            <div class="border-t border-gray-100 w-full h-0"></div>
            <div class="border-t border-gray-100 w-full h-0"></div>
            <div class="border-t border-gray-200 w-full h-0"></div>
          </div>

          <!-- Bars -->
          <div class="flex items-end justify-between gap-2 sm:gap-4 h-full pb-8 relative z-10 pt-4">
            <div v-for="day in last7DaysData" :key="day.dateStr"
              class="flex-1 bg-pink-50 rounded-t-md h-full flex items-end group relative transition-all cursor-pointer shadow-sm">
              <div class="w-full rounded-t-md transition-all duration-300"
                :class="day.revenue > 0 ? 'bg-theme-accent hover:brightness-110' : 'bg-transparent'"
                :style="{ height: day.heightPercent + '%' }"></div>
              <span
                class="absolute -top-12 left-1/2 -translate-x-1/2 text-xs font-bold text-theme-accent opacity-0 group-hover:opacity-100 transition-opacity bg-white shadow-md border py-1 px-2 rounded whitespace-nowrap z-20 text-center">
                ₹{{ day.revenue }}<br><span class="text-[9px] text-gray-500 font-normal">{{ day.ordersCount }} order{{ day.ordersCount !== 1 ? 's' : '' }}</span>
              </span>
            </div>
          </div>

          <!-- X Axis Labels -->
          <div
            class="absolute bottom-1 left-0 right-0 flex justify-between text-xs text-gray-400 font-semibold px-2 z-10">
            <span v-for="day in last7DaysData" :key="day.dateStr" class="flex-1 text-center"
              :class="day.revenue > 0 ? 'text-theme-accent' : ''">{{ day.dayName }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Settings Modal -->
    <div v-if="showSettingsModal" class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto relative shadow-2xl">
        <button @click="showSettingsModal = false"
          class="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl font-bold">✕</button>
        <h2 class="text-2xl font-bold mb-6 text-dark-text">⚙️ Store Settings</h2>

        <div class="space-y-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="font-semibold text-gray-800">Store Status (Online)</p>
              <p class="text-xs text-gray-500">Temporarily close your store</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked class="sr-only peer">
              <div
                class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500">
              </div>
            </label>
          </div>

          <div class="flex items-center justify-between">
            <div>
              <p class="font-semibold text-gray-800">Accept COD Orders</p>
              <p class="text-xs text-gray-500">Allow Pay on Delivery</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked class="sr-only peer">
              <div
                class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500">
              </div>
            </label>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1">Tax Rate (%)</label>
            <input type="number" value="18"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-accent outline-none">
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-1">Support Email</label>
            <input type="email" value="support@kphandmade.com"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-theme-accent outline-none">
          </div>

          <button @click="showSettingsModal = false"
            class="w-full bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-opacity-90 transition-all mt-4">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, reactive, onMounted } from 'vue'
import { useProductStore } from '@/stores/productStore'
import { useReviewStore } from '@/stores/reviewStore'
import { loadOrders } from '@/utils/storage'
import type { Product } from '@/types'

// Security System
const isAuthenticated = ref(localStorage.getItem('kp_admin_auth') === 'true')
const adminPassword = ref('')
const loginError = ref('')

const handleAdminLogin = () => {
  if (adminPassword.value === 'kpadmin123') { // Secret password
    localStorage.setItem('kp_admin_auth', 'true')
    isAuthenticated.value = true
    loginError.value = ''
    reviewStore.loadAllReviewsForAdmin()
  } else {
    loginError.value = 'Incorrect password. Access denied.'
  }
}

const handleAdminLogout = () => {
  localStorage.removeItem('kp_admin_auth')
  isAuthenticated.value = false
  adminPassword.value = ''
}

const productStore = useProductStore()
const reviewStore = useReviewStore()

onMounted(() => {
  if (isAuthenticated.value) {
    reviewStore.loadAllReviewsForAdmin()
  }
})

const aggregatedReviews = computed(() => {
  const map = new Map<number, { count: number, totalRating: number, name: string }>()
  
  reviewStore.reviews.forEach(r => {
    if (!map.has(r.productId)) {
      const prod = productStore.getProductById(r.productId)
      map.set(r.productId, { count: 0, totalRating: 0, name: prod?.name || 'Unknown Product' })
    }
    const stat = map.get(r.productId)!
    stat.count++
    stat.totalRating += r.rating
  })
  
  const result = []
  for (const [id, stat] of map.entries()) {
    result.push({
      productId: id,
      name: stat.name,
      count: stat.count,
      average: (stat.totalRating / stat.count).toFixed(1)
    })
  }
  return result.sort((a,b) => b.count - a.count)
})

const totalProducts = computed(() => productStore.products.length)
const totalCategories = computed(() => productStore.categories.length)

const orders = loadOrders()
const totalOrders = computed(() => orders.length)
const totalRevenue = computed(() => {
  return orders.reduce((total, order) => total + order.total, 0)
})

const recentOrders = computed(() => {
  return orders.slice(-5).reverse()
})

const last7DaysData = computed(() => {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return {
      dateStr: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      revenue: 0,
      ordersCount: 0
    }
  })

  orders.forEach((order: any) => {
    if (!order.createdAt) return
    const orderDate = new Date(order.createdAt).toISOString().split('T')[0]
    const day = days.find(d => d.dateStr === orderDate)
    if (day) {
      day.revenue += (order.total || 0)
      day.ordersCount += 1
    }
  })

  // Set max limit so we can display visual bars up to 100%
  const maxRevenue = Math.max(...days.map(d => d.revenue), 100)

  return days.map(d => ({
    ...d,
    heightPercent: d.revenue > 0 ? Math.max((d.revenue / maxRevenue) * 100, 5) : 0 // At least 5% bar height if revenue exists
  }))
})

const showAddModal = ref(false)
const showAnalyticsModal = ref(false)
const showSettingsModal = ref(false)
const isExpanded = ref(false)
const isEditing = ref(false)
const editingProductId = ref<number | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const galleryInput = ref<HTMLInputElement | null>(null)

const productForm = reactive({
  name: '',
  price: 0,
  originalPrice: 0,
  category: '',
  description: '',
  image: '',
  images: [] as string[],
  inStock: true,
})

const isUploading = ref(false)
const isUploadingGallery = ref(false)

const uploadToServer = async (file: File): Promise<string> => {
  const formData = new FormData()
  formData.append('image', file)
  try {
    const res = await fetch('http://localhost:3000/upload', {
      method: 'POST',
      body: formData
    })
    const data = await res.json()
    if (data.success) {
      return data.url
    }
  } catch (err) {
    console.error("Upload error:", err)
  }
  return ""
}

const handleFileUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    isUploading.value = true
    const url = await uploadToServer(target.files[0])
    if (url) {
      productForm.image = url
    } else {
      alert("Failed to upload image.")
    }
    isUploading.value = false
    if (fileInput.value) fileInput.value.value = ''
  }
}

const handleGalleryUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    isUploadingGallery.value = true
    const newFiles = Array.from(target.files)
    
    for (const file of newFiles) {
      const url = await uploadToServer(file)
      if (url) {
        if (!productForm.images) productForm.images = []
        productForm.images.push(url)
      }
    }
    isUploadingGallery.value = false
    if (galleryInput.value) galleryInput.value.value = ''
  }
}

// Image processing logic removed since user explicitly requested only image URLs.
// Base64 logic caused local storage limits.

const resetForm = () => {
  productForm.name = ''
  productForm.price = 0
  productForm.originalPrice = 0
  productForm.category = ''
  productForm.description = ''
  productForm.image = ''
  productForm.images = []
  productForm.inStock = true
  isEditing.value = false
  editingProductId.value = null
}

const openAddModal = () => {
  resetForm()
  showAddModal.value = true
}

const openEditModal = (product: Product) => {
  productForm.name = product.name
  productForm.price = product.price
  productForm.originalPrice = product.originalPrice || product.price
  productForm.category = product.category
  productForm.description = product.longDescription || product.description
  productForm.image = product.image
  productForm.images = product.images ? product.images.filter(img => img !== product.image) : []
  productForm.inStock = product.inStock

  isEditing.value = true
  editingProductId.value = product.id
  showAddModal.value = true
}

const removeProduct = (id: number) => {
  if (confirm('Are you sure you want to remove this product?')) {
    productStore.removeProduct(id)
  }
}

const submitProduct = async () => {
  try {
    if (isEditing.value && editingProductId.value !== null) {
      const existing = productStore.getProductById(editingProductId.value)
      if (existing) {
        const updatedProduct: Product = {
          ...existing,
          name: productForm.name,
          price: productForm.price,
          originalPrice: productForm.originalPrice,
          category: productForm.category,
          description: productForm.description,
          longDescription: productForm.description,
          image: productForm.image,
          images: [productForm.image, ...(productForm.images || []).filter(img => img !== productForm.image)],
          inStock: productForm.inStock,
        }
        await productStore.updateProduct(updatedProduct)
      } else {
        alert("Product with ID " + editingProductId.value + " not found.");
      }
    } else {
      const p: Product = {
        id: Date.now(), // Generate unique ID
        name: productForm.name,
        price: productForm.price,
        originalPrice: productForm.originalPrice,
        image: productForm.image,
        images: [productForm.image, ...(productForm.images || []).filter(img => img !== productForm.image)],
        category: productForm.category,
        description: productForm.description,
        longDescription: productForm.description,
        rating: 0,
        reviews: 0,
        inStock: productForm.inStock,
        tags: [productForm.category.toLowerCase()],
        sku: `SKU-${Date.now().toString().slice(-4)}`
      }
      await productStore.addProduct(p)
    }
    
    showAddModal.value = false
    resetForm()
  } catch (err) {
    console.error("Settings Update Failed:", err);
    alert("There was an error updating the product. Please check console");
  }
}
</script>
