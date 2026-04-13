<!-- src/components/Toast.vue -->
<template>
  <div class="fixed top-4 right-4 z-50 space-y-2">
    <transition-group name="slide-in">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="toast animate-slide-in"
        :data-type="toast.type"
      >
        <div :class="`toast-${toast.type}`">
          <span class="toast-icon"> {{ getIcon(toast.type) }} </span>
          <p class="toast-message">{{ toast.message }}</p>
          <button @click="removeToast(toast.id)" class="toast-close">✕</button>
        </div>
      </div>
    </transition-group>
  </div>
</template>

<script setup lang="ts">
import { useToast } from '@/utils/toast'

const { toasts, removeToast } = useToast()

const getIcon = (type: string) => {
  const icons: Record<string, string> = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  }
  return icons[type] || 'ℹ'
}
</script>

<style scoped>
@reference "../assets/style.css";

.toast {
  max-width: 400px;
  min-width: 250px;
}

.toast-success {
  @apply bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg
         flex items-center gap-3 shadow-soft-md;
}

.toast-error {
  @apply bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg
         flex items-center gap-3 shadow-soft-md;
}

.toast-warning {
  @apply bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded-lg
         flex items-center gap-3 shadow-soft-md;
}

.toast-info {
  @apply bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-lg
         flex items-center gap-3 shadow-soft-md;
}

.toast-icon {
  @apply flex-shrink-0 font-bold text-lg;
}

.toast-message {
  @apply flex-1 text-sm;
}

.toast-close {
  @apply flex-shrink-0 bg-transparent border-none cursor-pointer font-bold text-lg
         hover:opacity-70 transition-opacity;
}

.slide-in-enter-active,
.slide-in-leave-active {
  transition: all 0.3s ease;
}

.slide-in-enter-from {
  transform: translateX(400px);
  opacity: 0;
}

.slide-in-leave-to {
  transform: translateX(400px);
  opacity: 0;
}
</style>
