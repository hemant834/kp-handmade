<!-- src/pages/About.vue -->
<template>
  <div>
    <!-- Page Header -->
    <div class="bg-theme-light py-12">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold text-dark-text">About KP Handmade</h1>
        <p class="text-dark-text mt-2">Our Story, Our Passion, Our Craft</p>
      </div>
    </div>

    <!-- Brand Story -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-bold text-dark-text mb-6">Our Story</h2>
            <p class="text-gray-600 mb-4 leading-relaxed">
              KP Handmade was born from a simple belief: that every handcrafted piece carries a story and a piece of the
              maker's heart.
            </p>
            <p class="text-gray-600 mb-4 leading-relaxed">
              Founded in 2020, we've been dedicated to creating beautiful, sustainable, and meaningful products that
              celebrate the art of handcrafting. Each item in our collection is made with meticulous attention to detail
              and a commitment to quality.
            </p>
            <p class="text-gray-600 leading-relaxed">
              From hand-tied bouquets to rare trailing vines, from succulents to carefully dried florals, every plant
              and arrangement is a testament to the skill and passion of our dedicated florists and botanists.
            </p>
          </div>
          <div class="rounded-xl overflow-hidden shadow-soft-lg">
            <img src="/images/Workshop.png" alt="Florist Workshop" class="w-full h-96 object-cover" />
          </div>
        </div>
      </div>
    </section>

    <!-- Why Handmade -->
    <section class="py-16 bg-theme-bg">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center text-dark-text mb-12">Why Choose Handmade</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card p-8 text-center">
            <div class="text-5xl mb-4">🎨</div>
            <h3 class="font-bold text-dark-text mb-3">Uniqueness</h3>
            <p class="text-gray-600">
              Each handmade piece is one-of-a-kind. No two items are exactly alike, making your purchase truly special.
            </p>
          </div>

          <div class="card p-8 text-center">
            <div class="text-5xl mb-4">♻️</div>
            <h3 class="font-bold text-dark-text mb-3">Sustainability</h3>
            <p class="text-gray-600">
              We use eco-friendly materials and processes, reducing our environmental footprint while creating beautiful
              products.
            </p>
          </div>

          <div class="card p-8 text-center">
            <div class="text-5xl mb-4">❤️</div>
            <h3 class="font-bold text-dark-text mb-3">Quality & Care</h3>
            <p class="text-gray-600">
              Every product is made with love and attention to detail, ensuring the highest quality standards.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Workshop -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-dark-text mb-12">Our Workshop</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div class="rounded-xl overflow-hidden shadow-soft-lg">
            <img src="/images/Workshop2.png" alt="Greenhouse" class="w-full h-96 object-cover" />
          </div>
          <div>
            <h3 class="text-2xl font-bold text-dark-text mb-6">Where Magic Happens</h3>
            <p class="text-gray-600 mb-4 leading-relaxed">
              Our workshop is where vision meets skill. Our team of talented artisans works tirelessly to create
              beautiful, functional, and meaningful pieces.
            </p>
            <ul class="space-y-3 mb-6">
              <li class="flex items-start gap-3">
                <span class="text-theme-accent font-bold mt-1">✓</span>
                <span class="text-gray-600">Traditional techniques combined with modern design</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-theme-accent font-bold mt-1">✓</span>
                <span class="text-gray-600">Small batch production for quality control</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-theme-accent font-bold mt-1">✓</span>
                <span class="text-gray-600">Customer-focused approach to design</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="text-theme-accent font-bold mt-1">✓</span>
                <span class="text-gray-600">Fair trade and ethical practices</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-16 bg-theme-accent text-white">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold mb-6">Join Our Community</h2>
        <p class="mb-8 text-lg">Discover the art, support the craft, and own a piece of handmade beauty.</p>
        <RouterLink to="/shop"
          class="bg-white text-theme-accent px-8 py-3 rounded-lg font-bold hover:bg-theme-light transition-colors inline-block">
          Explore Our Collection
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
