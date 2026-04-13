<template>
  <div class="mt-8 pt-8 border-t border-gray-200">
    <h3 class="text-xl font-bold text-dark-text mb-6">Customer Reviews</h3>

    <!-- Review Form -->
    <div class="bg-gray-50 border border-gray-100 rounded-xl p-6 mb-8">
      <h4 class="font-bold text-dark-text mb-4">Write a Review</h4>
      <form @submit.prevent="submitReview" class="space-y-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Your Name</label>
          <input
            v-model="newReview.username"
            type="text"
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent border-gray-300"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Rating</label>
          <div class="flex items-center gap-1">
            <button
              v-for="star in 5"
              :key="star"
              type="button"
              @click="newReview.rating = star"
              @mouseenter="hoverRating = star"
              @mouseleave="hoverRating = 0"
              class="text-3xl focus:outline-none transition-colors"
              :class="(hoverRating ? star <= hoverRating : star <= newReview.rating) ? 'text-yellow-400' : 'text-gray-300'"
            >
              ★
            </button>
          </div>
        </div>

        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Your Review</label>
          <textarea
            v-model="newReview.comment"
            required
            rows="3"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-theme-accent border-gray-300 resize-none"
            placeholder="What did you like about this product?"
          ></textarea>
        </div>

        <button
          type="submit"
          :disabled="newReview.rating === 0"
          class="bg-theme-accent text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#5e212b] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit Review
        </button>
      </form>
    </div>

    <!-- Review List -->
    <div v-if="reviews.length > 0" class="space-y-6">
      <div v-for="review in reviews" :key="review.id" class="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
        <div class="flex items-center justify-between mb-2">
          <span class="font-bold text-gray-800">{{ review.username }}</span>
          <span class="text-sm text-gray-500">{{ review.date }}</span>
        </div>
        <div class="flex items-center gap-1 text-yellow-400 text-sm mb-2">
          <span v-for="i in 5" :key="i" :class="i <= review.rating ? 'text-yellow-400' : 'text-gray-300'">★</span>
        </div>
        <p class="text-gray-600 text-sm leading-relaxed">{{ review.comment }}</p>
      </div>
    </div>
    <div v-else class="text-center py-8 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-200">
      No reviews yet. Be the first to review this product!
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useReviewStore } from '@/stores/reviewStore'

const props = defineProps<{
  productId: number
}>()

const reviewStore = useReviewStore()
const reviews = computed(() => reviewStore.getProductReviews(props.productId))

const hoverRating = ref(0)
const newReview = reactive({
  username: '',
  rating: 0,
  comment: ''
})

const submitReview = () => {
  if (newReview.rating === 0) return

  reviewStore.addReview({
    productId: props.productId,
    username: newReview.username,
    rating: newReview.rating,
    comment: newReview.comment
  })

  // Reset form
  newReview.username = ''
  newReview.rating = 0
  newReview.comment = ''
}
</script>
