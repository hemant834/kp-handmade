import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Review } from '@/types'

const API_URL = 'http://localhost:3000';

export const useReviewStore = defineStore('review', () => {
  const reviews = ref<Review[]>([])
  const loadedProducts = new Set<number>()

  const loadProductReviews = async (productId: number) => {
    // If we already loaded this session, skip fetching unless forced
    if (loadedProducts.has(productId)) return;
    
    try {
      const res = await fetch(`${API_URL}/reviews/${productId}`);
      if (res.ok) {
        const productReviews: Review[] = await res.json();
        
        // Remove old ones from same product and append newly fetched
        reviews.value = [
          ...reviews.value.filter(r => r.productId !== productId),
          ...productReviews
        ];
        
        loadedProducts.add(productId);
      }
    } catch (e) {
      console.error('Failed to load reviews for product ' + productId, e);
    }
  }

  const addReview = async (review: Omit<Review, 'id' | 'date'>) => {
    try {
      const res = await fetch(`${API_URL}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: review.productId,
          username: review.username,
          rating: review.rating,
          comment: review.comment
        })
      });
      
      const data = await res.json();
      if (data.success) {
        // Optimistically update the UI
        const newReview: Review = {
          ...review,
          id: data.id,
          date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
        };
        
        // Unshift to put at top
        reviews.value = [newReview, ...reviews.value];
        
      } else {
        alert("Failed to save review to database: " + data.error);
      }
    } catch (e) {
      console.error("FIREBASE API ERROR - Failed to add document:", e);
      alert("Error connecting to server. Is Node.js backend running?");
    }
  }

  const getProductReviews = (productId: number) => {
    if (!loadedProducts.has(productId)) {
      loadProductReviews(productId);
    }
    return reviews.value.filter(r => r.productId === productId);
  }

  const getProductStats = (productId: number) => {
    const productReviews = getProductReviews(productId);
    const count = productReviews.length;
    if (count === 0) return { average: 0, count: 0 };
    
    const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
    return { average: Number((sum / count).toFixed(1)), count };
  }

  const loadAllReviewsForAdmin = async () => {
    try {
      const res = await fetch(`${API_URL}/reviews`);
      if (res.ok) {
        reviews.value = await res.json();
      }
    } catch (e) {
      console.error('Failed to load all reviews for admin', e);
    }
  }

  return {
    reviews,
    addReview,
    getProductReviews,
    getProductStats,
    loadProductReviews,
    loadAllReviewsForAdmin
  }
})
