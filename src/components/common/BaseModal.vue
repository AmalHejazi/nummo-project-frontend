<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
        <!-- طبقة الإغلاق عند النقر بالخارج -->
        <div class="fixed inset-0" @click="close"></div>

        <!-- صندوق المحتوى -->
        <div 
          class="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden z-10 transform transition-all text-right"
        >
          <div class="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
            <h3 class="text-xl font-bold text-gray-800 flex items-center gap-2">
              <span v-if="icon">{{ icon }}</span>
              {{ title }}
            </h3>
            <button 
              @click="close" 
              class="text-gray-400 hover:text-gray-600 rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition"
            >
              ✕
            </button>
          </div>

          <div class="my-3">
            <slot></slot>
          </div>

          <div v-if="$slots.footer" class="mt-6 pt-3 flex justify-end gap-3">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  isOpen: boolean;
  title?: string;
  icon?: string;
}

const props = defineProps<Props>();
const emit = defineEmits<{ (e: 'close'): void }>();

const close = () => {
  emit('close');
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>