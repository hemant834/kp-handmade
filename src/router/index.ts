// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/Home.vue'),
    meta: {
      title: 'KP Handmade - Artisanal Florals & Plants',
      description: 'Discover beautiful handcrafted floral arrangements and indoor plants. Petals shaped by hand, stories painted by heart.',
    },
  },
  {
    path: '/shop',
    name: 'shop',
    component: () => import('@/pages/Shop.vue'),
    meta: {
      title: 'Shop - KP Handmade',
      description: 'Browse our collection of handcrafted florals and plants.',
    },
  },
  {
    path: '/product/:id',
    name: 'product',
    component: () => import('@/pages/ProductDetail.vue'),
    meta: {
      title: 'Product Details - KP Handmade',
    },
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('@/pages/Cart.vue'),
    meta: {
      title: 'Shopping Cart - KP Handmade',
    },
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: () => import('@/pages/Checkout.vue'),
    meta: {
      title: 'Checkout - KP Handmade',
    },
  },
  {
    path: '/success/:orderId',
    name: 'success',
    component: () => import('@/pages/Success.vue'),
    meta: {
      title: 'Order Successful - KP Handmade',
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/pages/About.vue'),
    meta: {
      title: 'About Us - KP Handmade',
      description: 'Learn about our handcrafted botanical products and values.',
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/pages/Contact.vue'),
    meta: {
      title: 'Contact Us - KP Handmade',
      description: 'Get in touch with our team.',
    },
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/pages/Admin.vue'),
    meta: {
      title: 'Admin Dashboard - KP Handmade',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: () => import('@/pages/Home.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

// Update meta tags
router.afterEach((to) => {
  document.title = (to.meta.title as string) || 'KP Handmade'
  
  // Update meta description
  const metaDescription = document.querySelector('meta[name="description"]')
  if (metaDescription && to.meta.description) {
    metaDescription.setAttribute('content', to.meta.description as string)
  }
})

export default router
