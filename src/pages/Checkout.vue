<!-- src/pages/Checkout.vue -->
<template>
  <div>
    <!-- Page Header -->
    <div class="bg-theme-light py-12">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold text-dark-text">Checkout</h1>
      </div>
    </div>

    <!-- Content -->
    <div class="container mx-auto px-4 py-12">
      <div v-if="cartStore.items.length > 0" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Checkout Form -->
        <div class="lg:col-span-2">
          <form @submit.prevent="handleCheckout" class="space-y-8">
            <!-- Personal Information -->
            <div class="bg-white card p-6">
              <h2 class="text-xl font-bold text-dark-text mb-6">Personal Information</h2>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label class="block text-sm font-semibold text-dark-text mb-2">
                    Full Name *
                  </label>
                  <input
                    v-model="checkoutData.userInfo.name"
                    type="text"
                    required
                    class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label class="block text-sm font-semibold text-dark-text mb-2">
                    Email Address *
                  </label>
                  <input
                    v-model="checkoutData.userInfo.email"
                    type="email"
                    required
                    class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div class="mb-4">
                <label class="block text-sm font-semibold text-dark-text mb-2">
                  Phone Number *
                </label>
                <input
                  v-model="checkoutData.userInfo.phone"
                  type="tel"
                  required
                  class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent"
                  placeholder="9876543210"
                />
              </div>
            </div>

            <!-- Shipping Address -->
            <div class="bg-white card p-6">
              <h2 class="text-xl font-bold text-dark-text mb-6">Shipping Address</h2>

              <div class="mb-4">
                <label class="block text-sm font-semibold text-dark-text mb-2">
                  Address *
                </label>
                <input
                  v-model="checkoutData.userInfo.address"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent"
                  placeholder="123 Main Street"
                />
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label class="block text-sm font-semibold text-dark-text mb-2">
                    City *
                  </label>
                  <input
                    v-model="checkoutData.userInfo.city"
                    type="text"
                    required
                    class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent"
                    placeholder="Mumbai"
                  />
                </div>

                <div>
                  <label class="block text-sm font-semibold text-dark-text mb-2">
                    Pincode *
                  </label>
                  <input
                    v-model="checkoutData.userInfo.pincode"
                    type="text"
                    required
                    class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent"
                    placeholder="400001"
                  />
                </div>

                <div>
                  <label class="block text-sm font-semibold text-dark-text mb-2">
                    State *
                  </label>
                  <input
                    v-model="checkoutData.userInfo.state"
                    type="text"
                    required
                    class="w-full px-4 py-2 border border-theme-light rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent"
                    placeholder="Maharashtra"
                  />
                </div>
              </div>
            </div>

            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="isProcessing"
              class="w-full bg-[#25D366] text-white hover:bg-[#128C7E] py-3 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
              {{ isProcessing ? 'Processing...' : 'Order on WhatsApp' }}
            </button>
          </form>
        </div>

        <!-- Order Summary Sidebar -->
        <div class="lg:col-span-1">
          <OrderSummary />
        </div>
      </div>

      <!-- Empty Cart -->
      <div v-else class="text-center py-16">
        <h2 class="text-2xl font-bold text-dark-text mb-4">Your cart is empty</h2>
        <RouterLink to="/shop" class="btn-primary">
          Continue Shopping
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import OrderSummary from '@/components/OrderSummary.vue'
import { useCartStore } from '@/stores/cartStore'
import { useCheckout } from '@/composables/useCheckout'
import { useToast } from '@/utils/toast'
const router = useRouter()
const cartStore = useCartStore()
const { userInfo, isProcessing, validateForm, createOrder, saveOrderData } = useCheckout()
const { addToast } = useToast()

const checkoutData = { userInfo }

const handleCheckout = async () => {
  if (!validateForm()) {
    return
  }

  isProcessing.value = true

  try {
    const order = createOrder()
    order.status = 'pending_whatsapp'

    const baseUrl = window.location.origin
    let message = `*Order Details:*\n\n`

    cartStore.items.forEach((item: any) => {
      // Handle structure variations defensively
      const productName = item.product?.name || item.name
      const productPrice = item.product?.price || item.price 
      const productImage = item.product?.image || item.image

      const imageUrl = baseUrl + productImage
      message += `*Product:* ${productName}\n`
      message += `*Qty:* ${item.quantity}\n`
      message += `*Price:* ₹${productPrice}\n`
      message += `*Image:* ${imageUrl}\n\n`
    })

    message += `*Total Amount:* ₹${cartStore.total}\n\n`

    message += `*Customer Details:*\n`
    message += `Name: ${userInfo.name}\n`
    message += `Phone: ${userInfo.phone}\n`
    message += `Email: ${userInfo.email}\n`
    message += `Address: ${userInfo.address}, ${userInfo.city}, ${userInfo.state} - ${userInfo.pincode}`

    const encodedMessage = encodeURIComponent(message)
    const whatsappNumber = '918094991751' // India code 91 + your number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    // Open WhatsApp link
    window.open(whatsappUrl, '_blank')

    // Save order data successfully 
    order.status = 'completed'
    saveOrderData(order)
    cartStore.clearCart()

    // Redirect to success page
    router.push({
      name: 'success',
      params: { orderId: order.id },
    })

  } catch (error) {
    console.error('Checkout error:', error)
    addToast('Failed to process order. Please try again.', 'error')
  } finally {
    isProcessing.value = false
  }
}
</script>
