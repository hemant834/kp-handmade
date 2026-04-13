<!-- src/components/Header.vue -->
<template>
  <header class="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
    <nav class="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between">

      <!-- Left Section: Hamburger + Logo -->
      <div class="flex items-center gap-3 md:gap-6">
        <!-- Mobile Menu Toggle -->
        <button @click="mobileMenuOpen = !mobileMenuOpen"
          class="md:hidden p-1 text-[#0c5967] hover:opacity-70 focus:outline-none">
          <svg v-if="!mobileMenuOpen" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            stroke-width="2" stroke="currentColor" class="w-7 h-7">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
            stroke="currentColor" class="w-7 h-7">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-1.5 md:gap-2.5 group py-0.5">
          <div
            class="relative flex items-center justify-center p-0.5 rounded-full bg-transparent group-hover:bg-pink-50 transition-colors duration-500">
            <img src="/images/logo.png" alt="KP Handmade Logo"
              class="h-7 md:h-9 object-cover rounded-full transform group-hover:scale-110 drop-shadow-sm transition-all duration-500" />
          </div>
          <div class="flex flex-col items-start overflow-hidden">
            <span
              class="text-[1.05rem] md:text-xl font-serif font-bold text-[#5e212b] tracking-widest uppercase leading-none group-hover:text-theme-accent transition-colors duration-300">
              KP Handmade
            </span>
            <span
              class="text-[0.55rem] md:text-[0.65rem] font-mono text-gray-500 tracking-[0.2em] uppercase mt-0.5 opacity-80 group-hover:opacity-100 transition-opacity">
              Forever Flora
            </span>
            <div
              class="h-[1.5px] w-0 bg-[#5e212b] group-hover:w-full transition-all duration-700 ease-in-out mt-1 rounded-full">
            </div>
          </div>
        </RouterLink>
      </div>

      <!-- Right Section: Desktop Menu + Cart -->
      <div class="flex items-center gap-4 border-l border-gray-100 pl-4 md:border-none md:pl-0">

        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-7 items-center pr-6">
          <RouterLink to="/"
            class="text-sm text-gray-700 font-medium hover:text-[#0c5967] transition-colors tracking-wide uppercase">
            Home</RouterLink>
          <RouterLink to="/shop"
            class="text-sm text-gray-700 font-medium hover:text-[#0c5967] transition-colors tracking-wide uppercase">
            Shop</RouterLink>
          <RouterLink to="/about"
            class="text-sm text-gray-700 font-medium hover:text-[#0c5967] transition-colors tracking-wide uppercase">
            About</RouterLink>
          <RouterLink to="/contact"
            class="text-sm text-gray-700 font-medium hover:text-[#0c5967] transition-colors tracking-wide uppercase">
            Contact</RouterLink>
        </div>

        <!-- Cart Icon -->
        <RouterLink to="/cart"
          class="relative p-1.5 hover:bg-gray-50 rounded-full transition-colors flex items-center justify-center text-[#0c5967]">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
            stroke="currentColor" class="w-6 h-6 md:w-7 md:h-7">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
          </svg>
          <span v-if="cartStore.itemCount > 0"
            class="absolute top-0 right-0 bg-red-500 text-white rounded-full w-4 h-4 md:w-5 md:h-5 flex items-center justify-center text-[10px] md:text-xs font-bold ring-2 ring-white">
            {{ cartStore.itemCount }}
          </span>
        </RouterLink>
      </div>
    </nav>

    <!-- Mobile Menu -->
    <div v-if="mobileMenuOpen" class="md:hidden bg-theme-bg border-t border-theme-accent">
      <div class="container mx-auto px-4 py-4 space-y-3">
        <RouterLink to="/" class="block text-dark-text hover:text-theme-accent py-2" @click="mobileMenuOpen = false">
          Home
        </RouterLink>
        <RouterLink to="/shop" class="block text-dark-text hover:text-theme-accent py-2"
          @click="mobileMenuOpen = false">
          Shop
        </RouterLink>
        <RouterLink to="/about" class="block text-dark-text hover:text-theme-accent py-2"
          @click="mobileMenuOpen = false">
          About
        </RouterLink>
        <RouterLink to="/contact" class="block text-dark-text hover:text-theme-accent py-2"
          @click="mobileMenuOpen = false">
          Contact
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()
const mobileMenuOpen = ref(false)
</script>
