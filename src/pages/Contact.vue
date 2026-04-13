<!-- src/pages/Contact.vue -->
<template>
  <div>
    <!-- Page Header -->
    <div class="bg-theme-light py-12">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold text-dark-text">Contact Us</h1>
        <p class="text-dark-text mt-2">We'd love to hear from you</p>
      </div>
    </div>

    <!-- Content -->
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <!-- Contact Form -->
        <div>
          <h2 class="text-2xl font-bold text-dark-text mb-6">Send us a Message</h2>
          <form @submit.prevent="submitForm" class="space-y-4">
            <div>
              <label class="block text-sm font-semibold text-dark-text mb-2">
                Name
              </label>
              <input
                v-model="form.name"
                type="text"
                required
                class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent"
                placeholder="Your Name"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-dark-text mb-2">
                Email
              </label>
              <input
                v-model="form.email"
                type="email"
                required
                class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-dark-text mb-2">
                Subject
              </label>
              <input
                v-model="form.subject"
                type="text"
                required
                class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent"
                placeholder="How can we help?"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-dark-text mb-2">
                Message
              </label>
              <textarea
                v-model="form.message"
                required
                rows="5"
                class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent resize-none"
                placeholder="Your message..."
              ></textarea>
            </div>

            <button type="submit" class="btn-primary w-full py-3">
              Send Message
            </button>
          </form>
        </div>

        <!-- Contact Information -->
        <div>
          <h2 class="text-2xl font-bold text-dark-text mb-6">Get in Touch</h2>

          <div class="space-y-8">
            <!-- Email -->
            <div class="card p-6">
              <h3 class="font-bold text-dark-text mb-2">Email</h3>
              <a href="mailto:hello@kphandmade.com" class="text-theme-accent hover:text-theme-hover transition-colors">
                hello@kphandmade.com
              </a>
            </div>

            <!-- Phone -->
            <div class="card p-6">
              <h3 class="font-bold text-dark-text mb-2">Phone</h3>
              <a href="tel:+919876543210" class="text-theme-accent hover:text-theme-hover transition-colors">
                +91 98765 43210
              </a>
            </div>

            <!-- WhatsApp -->
            <div class="card p-6">
              <h3 class="font-bold text-dark-text mb-2">WhatsApp</h3>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-theme-accent hover:text-theme-hover transition-colors"
              >
                💬 Chat with us
              </a>
            </div>

            <!-- Location -->
            <div class="card p-6">
              <h3 class="font-bold text-dark-text mb-2">Location</h3>
              <p class="text-gray-600">
                Mumbai, India<br />
                Workshop & Studio
              </p>
            </div>

            <!-- Hours -->
            <div class="card p-6">
              <h3 class="font-bold text-dark-text mb-2">Business Hours</h3>
              <p class="text-gray-600">
                Monday - Friday: 10 AM - 6 PM<br />
                Saturday: 11 AM - 5 PM<br />
                Sunday: Closed
              </p>
            </div>

            <!-- Social Media -->
            <div class="card p-6">
              <h3 class="font-bold text-dark-text mb-4">Follow Us</h3>
              <div class="flex gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="text-2xl hover:scale-110 transition-transform">
                  📷
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="text-2xl hover:scale-110 transition-transform">
                  f
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" class="text-2xl hover:scale-110 transition-transform">
                  📌
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useToast } from '@/utils/toast'

const { addToast } = useToast()

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const submitForm = () => {
  // In production, send data to backend
  console.log('Form submitted:', form)
  addToast('Thank you! We\'ll get back to you soon.', 'success')

  // Reset form
  form.name = ''
  form.email = ''
  form.subject = ''
  form.message = ''
}
</script>
