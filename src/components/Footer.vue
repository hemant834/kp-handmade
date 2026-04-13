<!-- src/components/Footer.vue -->
<template>
  <footer class="bg-gray-50 border-t border-gray-200 mt-16 text-sm text-gray-600">
    <div class="container mx-auto px-4 pt-12 pb-8">

      <!-- Main Footer Content -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">

        <!-- Brand Info -->
        <div class="col-span-2 lg:col-span-1">
          <RouterLink to="/" class="flex items-center gap-2 mb-4 group">
            <svg class="w-6 h-6 text-[#0c5967] transform group-hover:scale-110 transition-transform" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 12c-2-2-5-2-5-5s3-3 5-1 5 1 5 5-3 3-5 1zm0 0c-2 2-5 2-5 5s3 3 5 1 5-1 5-5-3-3-5-1z" />
              <path d="M12 22v-3" />
            </svg>
            <span class="text-lg font-bold text-[#0c5967] tracking-widest uppercase font-sans">KP Handmade</span>
          </RouterLink>
          <p class="mb-6 leading-relaxed">
            Curating elegant, handcrafted floral arrangements and premium gifts directly to your door.
          </p>
          <div class="flex items-center gap-4 text-gray-400">
            <a href="https://www.instagram.com/_foreverflora.by.kiran_" class="hover:text-[#0c5967] transition-colors"
              aria-label="Instagram">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a href="#" class="hover:text-[#0c5967] transition-colors" aria-label="Facebook">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div class="col-span-1">
          <h3 class="font-bold text-gray-900 mb-5 uppercase text-xs tracking-wider">Quick Links</h3>
          <ul class="space-y-3">
            <li>
              <RouterLink to="/shop" class="hover:text-[#0c5967] transition-colors">Shop</RouterLink>
            </li>
            <li>
              <RouterLink to="/about" class="hover:text-[#0c5967] transition-colors">About</RouterLink>
            </li>
            <li>
              <RouterLink to="/contact" class="hover:text-[#0c5967] transition-colors">Contact</RouterLink>
            </li>
          </ul>
        </div>

        <!-- Customer Support -->
        <div class="col-span-1">
          <h3 class="font-bold text-gray-900 mb-5 uppercase text-xs tracking-wider">Support</h3>
          <ul class="space-y-3">
            <li><a href="#" class="hover:text-[#0c5967] transition-colors">FAQ</a></li>
            <li><a href="#" class="hover:text-[#0c5967] transition-colors">Shipping</a></li>
            <li><a href="#" class="hover:text-[#0c5967] transition-colors">Returns</a></li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div class="col-span-2 lg:col-span-1">
          <h3 class="font-bold text-gray-900 mb-5 uppercase text-xs tracking-wider">Newsletter</h3>
          <p class="mb-4 text-xs leading-relaxed">Subscribe to get special offers, free giveaways, and updates.</p>
          <form class="flex border border-gray-300 rounded overflow-hidden" @submit.prevent="subscribe">
            <input v-model="email" type="text" autocomplete="email" required placeholder="Your email"
              class="w-full px-4 py-2 focus:outline-none focus:bg-white bg-gray-50 text-sm" />
            <button type="submit" :disabled="isSubscribing"
              class="bg-[#0c5967] text-white px-4 py-2 text-sm font-medium hover:bg-opacity-90 transition-colors disabled:opacity-50">
              {{ isSubscribing ? '...' : 'Subscribe' }}
            </button>
          </form>
        </div>

      </div>

      <!-- Bottom Bar -->
      <div
        class="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
        <p>&copy; 2024 KP Handmade. All rights reserved.</p>
        <div class="flex items-center gap-6">
          <a href="#" class="hover:text-[#0c5967] transition-colors">Privacy Policy</a>
          <a href="#" class="hover:text-[#0c5967] transition-colors">Terms of Service</a>
        </div>
      </div>

    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useToast } from '@/utils/toast'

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
        message: 'New Newsletter Subscription Request from Footer'
      })
    })
    if (res.ok) {
      addToast('Successfully subscribed!', 'success')
      email.value = ''
    } else {
      throw new Error('Failed form submit')
    }
  } catch (error) {
    addToast('Failed to subscribe. Please try again.', 'error')
  } finally {
    isSubscribing.value = false
  }
}
</script>
