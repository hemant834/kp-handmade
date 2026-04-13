// src/composables/useCheckout.ts
import { ref, reactive } from 'vue'
import type { UserInfo, Order } from '@/types'
import { useCartStore } from '@/stores/cartStore'
import { useToast } from '@/utils/toast'
import { saveOrder } from '@/utils/storage'
import { generateId } from '@/utils/format'

export function useCheckout() {
  const cartStore = useCartStore()
  const { addToast } = useToast()
  const isProcessing = ref(false)

  const userInfo = reactive<UserInfo>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    state: '',
  })

  const validateForm = (): boolean => {
    if (
      !userInfo.name ||
      !userInfo.email ||
      !userInfo.phone ||
      !userInfo.address ||
      !userInfo.city ||
      !userInfo.pincode ||
      !userInfo.state
    ) {
      addToast('Please fill all fields', 'error')
      return false
    }

    if (!/^\d{6}$/.test(userInfo.pincode)) {
      addToast('Invalid pincode', 'error')
      return false
    }

    if (!/^\d{10}$/.test(userInfo.phone)) {
      addToast('Invalid phone number', 'error')
      return false
    }

    return true
  }

  const createOrder = (paymentId?: string): Order => {
    return {
      id: generateId(),
      items: cartStore.items,
      userInfo: { ...userInfo },
      total: cartStore.total,
      subtotal: cartStore.subtotal,
      tax: cartStore.tax,
      shipping: cartStore.shipping,
      status: 'pending',
      createdAt: new Date(),
      paymentId,
    }
  }

  const saveOrderData = (order: Order) => {
    saveOrder(order)
    cartStore.clearCart()
    addToast('Order placed successfully!', 'success')
  }

  return {
    userInfo,
    isProcessing,
    validateForm,
    createOrder,
    saveOrderData,
  }
}
