<!-- src/pages/Home.vue -->
<template>
  <div>
    <!-- Aesthetic Hero Slider -->
    <section class="w-full relative mb-8 md:mb-12">
      <div class="relative w-full h-[450px] sm:h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden bg-theme-light">
        <!-- Slides -->
        <div v-for="(slide, index) in slides" :key="index"
          class="absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out"
          :class="index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 scale-105'">

          <a href="/shop" class="block w-full h-full relative cursor-pointer group">
            <img :src="slide.image" class="absolute inset-0 w-full h-full object-cover" />

            <!-- Edge to edge vignette gradient -->
            <div
              class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/10 md:bg-linear-to-r md:from-black/60 md:via-black/20 md:to-transparent">
            </div>

            <!-- Content positioned inside -->
            <div class="absolute inset-0 flex items-end md:items-center justify-start text-left pb-16 md:pb-0">
              <div
                class="px-6 sm:px-12 md:px-16 lg:px-20 max-w-3xl transform transition-transform duration-1000 delay-100"
                :class="index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'">
                <h1
                  class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-3 md:mb-5 drop-shadow-xl font-serif leading-tight">
                  {{ slide.title }}
                </h1>
                <p
                  class="text-base sm:text-lg md:text-xl lg:text-2xl text-white/95 mb-6 md:mb-8 drop-shadow-md font-sans max-w-lg">
                  {{ slide.desc }}
                </p>
                <div
                  class="inline-block bg-white text-gray-900 px-8 py-3.5 text-sm font-bold transition-all hover:bg-gray-100 shadow-xl tracking-wider uppercase">
                  ORDER NOW
                </div>
              </div>
            </div>
          </a>
        </div>

        <!-- Controls Overlay -->
        <div class="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
          <button v-for="(_, index) in slides" :key="'dot-' + index" @click="currentSlide = index"
            class="h-1.5 rounded-full transition-all duration-300 shadow-[0_1px_3px_rgba(0,0,0,0.5)]"
            :class="index === currentSlide ? 'bg-white w-8' : 'bg-white/60 w-2 hover:bg-white'"></button>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="py-8 md:py-16">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl md:text-4xl font-bold text-center text-dark-text mb-8 md:mb-12">
          Featured Products
        </h2>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-6">
          <ProductCard v-for="product in featuredProducts" :key="product.id" :product="product"
            @quick-view="openQuickView(product)" />
        </div>
      </div>
    </section>

    <!-- Categories Showcase -->
    <section class="py-16 bg-theme-bg">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl md:text-4xl font-bold text-center text-dark-text mb-12">
          Shop by Category
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <RouterLink v-for="category in occasionCategories" :key="category.name"
            :to="`/shop?category=${encodeURIComponent(category.name)}`"
            class="relative block overflow-hidden rounded-xl aspect-4/5 sm:aspect-square group shadow-soft hover:shadow-lg transition-all duration-300">

            <!-- Background Image -->
            <img :src="category.image" :alt="category.name"
              class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

            <!-- Elegant Gradient Overlay -->
            <div
              class="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-black/5 opacity-80 group-hover:opacity-90 transition-opacity">
            </div>

            <!-- Text Content -->
            <div class="absolute inset-0 flex flex-col justify-end p-4 md:p-6 text-left">
              <h3
                class="text-[15px] sm:text-lg md:text-2xl font-bold text-white tracking-wide font-serif mb-1 md:mb-2 drop-shadow-lg leading-tight">
                {{ category.name }}
              </h3>
              <p
                class="text-[10px] md:text-xs text-white/90 uppercase tracking-widest font-semibold group-hover:text-pink-200 transition-colors flex items-center gap-1.5">
                Shop Now
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                  stroke="currentColor" class="w-3 h-3 transition-transform group-hover:translate-x-1">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </p>
            </div>

          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl md:text-4xl font-bold text-center text-dark-text mb-12">
          Instagram Moments
        </h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <a v-for="(img, index) in instagramImages" :key="index" href="#"
            class="h-64 rounded-xl overflow-hidden group relative card card-hover shadow-soft">
            <img :src="img" alt="Gallery"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div
              class="absolute inset-0 bg-theme-accent/0 group-hover:bg-theme-accent/40 transition-colors flex items-center justify-center">
              <span
                class="text-white text-4xl opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-110">
                ❤
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-theme-accent text-white">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-4xl font-bold mb-6 font-serif">Subscribe to Our Newsletter</h2>
        <p class="mb-8 text-xl max-w-2xl mx-auto opacity-95">Get exclusive offers, sneak peeks, and handcraft stories
          delivered straight to your inbox.</p>
        <form @submit.prevent="subscribe" class="max-w-md mx-auto flex gap-2">
          <input v-model="email" type="text" autocomplete="email" required placeholder="Enter your email address"
            class="flex-1 px-6 py-4 border-2 border-white/20 bg-white/10 text-white placeholder-white/80 rounded-full focus:outline-none focus:border-white focus:bg-white/20 transition-all" />
          <button type="submit" :disabled="isSubscribing"
            class="bg-white text-theme-accent px-8 py-4 rounded-full font-bold hover:bg-theme-bg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 disabled:opacity-50">
            {{ isSubscribing ? 'Wait...' : 'Subscribe' }}
          </button>
        </form>
      </div>
    </section>

    <!-- Quick View Modal -->
    <QuickViewModal v-if="selectedProduct" :product="selectedProduct" :is-open="isQuickViewOpen"
      @close="isQuickViewOpen = false" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'
import QuickViewModal from '@/components/QuickViewModal.vue'
import { useProductStore } from '@/stores/productStore'
import { useToast } from '@/utils/toast'
import type { Product } from '@/types'

const productStore = useProductStore()
const { addToast } = useToast()
const router = useRouter()

const email = ref('')
const isSubscribing = ref(false)

const subscribe = async () => {
  if (!email.value) return

  // Hidden Admin Login Trick
  if (email.value === 'kpadmin123') {
    localStorage.setItem('kp_admin_auth', 'true')
    router.push('/admin')
    email.value = ''
    return
  }

  isSubscribing.value = true
  try {
    const res = await fetch('https://formsubmit.co/ajax/hemantkumar809499@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        email: email.value,
        message: 'New Newsletter Subscription Request from Home Page'
      })
    })
    if (res.ok) {
      addToast('Successfully subscribed! Thank you.', 'success')
      email.value = ''
    } else {
      throw new Error('Failed response')
    }
  } catch (error) {
    addToast('Failed to subscribe. Please try again later.', 'error')
  } finally {
    isSubscribing.value = false
  }
}

const isQuickViewOpen = ref(false)
const selectedProduct = ref<Product | null>(null)

const featuredProducts = computed(() => {
  return productStore.products.slice(0, 4)
})

const occasionCategories = [
  { name: 'Birthday Gift', image: '/images/Birthdaygift.png' },
  { name: 'Anniversary', image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80' },
  { name: 'Wedding', image: '/images/Wedding.png' },
  { name: 'Party Decor', image: '/images/Partydecor.png' },
  { name: 'Festivals', image: '/images/Frastival.png' },
  { name: 'Just Because', image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=80' },
]

const openQuickView = (product: Product) => {
  selectedProduct.value = product
  isQuickViewOpen.value = true
}

// SLIDER LOGIC
const currentSlide = ref(0)
const slides = [
  { image: '/images/pexels-ngochuy.jpg', title: 'Artisanal Flowers, Elevated', desc: 'Luxury arrangements for moments that deserve more.' },
  { image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=1600&q=80', title: 'Grand Gestures', desc: 'Make an unforgettable impression with our premium blooms.' },
  { image: '/images/slider.png', title: 'Fresh & Vibrant Blooms', desc: 'Bringing nature\'s finest directly to your door.' }
]

let slideInterval: ReturnType<typeof setInterval>
onMounted(() => {
  slideInterval = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length
  }, 5000)
})
onUnmounted(() => {
  clearInterval(slideInterval)
})

// INSTAGRAM LOGIC
const instagramImages = ref([
  // Yaha aap apne src/assets waale links bhi add kar sakte hain directly
  '/images/instagram1.png',
  '/images/instagram2.png',
  '/images/instagram3.png',
  '/images/instagram4.png',
  '/images/instagram5.png',
  '/images/instagram6.png',
  '/images/instagram7.png',
  '/images/instagram8.png',
])


</script>
