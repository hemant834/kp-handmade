// src/stores/productStore.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '@/types'

const API_URL = 'https://kp-handmade.onrender.com';

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([])
  const selectedCategory = ref<string>('all')

  const loadProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products`);
      if (res.ok) {
        const data = await res.json();
        products.value = data;
      }
    } catch (e) {
      console.error('Failed to load products from database', e);
    }
  }

  const runMigration = async () => {
    try {
      if (localStorage.getItem('migrated') === 'true') return;
      
      // Attempt to load from their literal requested key, or fallback to the one we know they had
      const stored = localStorage.getItem('products') || localStorage.getItem('demo_products');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.length > 0) {
          const res = await fetch(`${API_URL}/migrate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ products: parsed })
          });
          if (res.ok) {
            localStorage.setItem('migrated', 'true');
            console.log('Migration successful');
          }
        } else {
           localStorage.setItem('migrated', 'true');
        }
      } else {
        localStorage.setItem('migrated', 'true');
      }
    } catch (e) {
      console.error('Migration error:', e);
    }
  }

  // Initialize
  runMigration().then(() => loadProducts());

  // Computed properties
  const categories = computed(() => {
    const cats = new Set(products.value.map((p) => p.category))
    return Array.from(cats).sort()
  })

  const filteredProducts = computed(() => {
    if (selectedCategory.value === 'all') {
      return products.value
    }
    return products.value.filter((p) => p.category === selectedCategory.value)
  })

  // Methods
  const getProductById = (id: number): Product | undefined => {
    return products.value.find((p) => p.id === id)
  }

  const setCategory = (category: string) => {
    selectedCategory.value = category
  }

  const searchProducts = (query: string): Product[] => {
    const lowQuery = query.toLowerCase()
    return products.value.filter(
      (p) =>
        p.name.toLowerCase().includes(lowQuery) ||
        p.description.toLowerCase().includes(lowQuery) ||
        p.tags?.some((tag) => tag.toLowerCase().includes(lowQuery))
    )
  }

  const addProduct = async (product: Product) => {
    try {
      const res = await fetch(`${API_URL}/add-product`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });
      const data = await res.json();
      
      if (data.success) {
        product.id = data.id; // Assign actual MySQL ID
        products.value.push(product); // Add to UI state
      } else {
        alert("Failed to add product to database.");
      }
    } catch (e) {
      console.error("Database connection error:", e);
      alert("Cannot reach database. Is server.js running?");
    }
  }

  const removeProduct = async (id: number) => {
    try {
      const res = await fetch(`${API_URL}/delete-product/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        products.value = products.value.filter((p) => p.id !== id);
      } else {
        alert("Failed to delete product from database.");
      }
    } catch (e) {
      console.error("Delete product error:", e);
      alert("Error deleting product.");
    }
  }

  const updateProduct = async (updatedProduct: Product) => {
    try {
      const res = await fetch(`${API_URL}/update-product/${updatedProduct.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProduct)
      });
      const data = await res.json();
      if (data.success) {
        const index = products.value.findIndex((p) => p.id === updatedProduct.id);
        if (index !== -1) {
          products.value[index] = updatedProduct;
        }
      } else {
        alert("Failed to update product in database.");
      }
    } catch (e) {
      console.error("Update product error:", e);
      alert("Error updating product.");
    }
  }

  return {
    products,
    selectedCategory,
    categories,
    filteredProducts,
    getProductById,
    setCategory,
    searchProducts,
    addProduct,
    removeProduct,
    updateProduct,
    loadProducts
  }
})
