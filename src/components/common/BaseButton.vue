<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center font-bold transition-all duration-200 select-none focus:outline-none focus:ring-2 focus:ring-offset-2',
      sizeClasses[size],
      variantClasses[variant],
      roundedClasses,
      (disabled || loading) ? 'opacity-60 cursor-not-allowed shadow-none' : 'hover:-translate-y-0.5 active:translate-y-0 shadow-sm hover:shadow'
    ]"
    @click="$emit('click', $event)"
  >
    <!-- مؤشر التحميل -->
    <svg v-if="loading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
    </svg>

    <!-- الأيقونة التعبيرية أو الرمز إن وجد -->
    <span v-if="icon && !loading" class="text-lg leading-none" :class="{ 'ml-2': $slots.default }">{{ icon }}</span>

    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'teen' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl'; // xl مخصص للأطفال 3-7
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  icon?: string;
  pill?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  pill: false
});

defineEmits<{ (e: 'click', event: MouseEvent): void }>();

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
  xl: 'px-8 py-4 text-xl font-extrabold gap-3' // للأطفال لسهولة اللمس
};

const variantClasses = {
  primary: 'bg-numo-primary text-white hover:bg-opacity-90 focus:ring-numo-primary',
  secondary: 'bg-numo-secondary text-white hover:bg-opacity-95 focus:ring-numo-secondary',
  accent: 'bg-numo-accent text-gray-900 hover:bg-opacity-95 focus:ring-numo-accent',
  success: 'bg-numo-success text-white hover:bg-opacity-90 focus:ring-numo-success',
  teen: 'bg-numo-teen text-white hover:bg-opacity-90 focus:ring-numo-teen',
  danger: 'bg-numo-danger text-white hover:bg-opacity-90 focus:ring-numo-danger',
  outline: 'border-2 border-numo-primary text-numo-primary hover:bg-numo-primary hover:text-white',
  ghost: 'bg-transparent text-gray-600 hover:bg-gray-100'
};

const roundedClasses = computed(() => props.pill ? 'rounded-full' : 'rounded-2xl');
</script>