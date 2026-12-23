<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 px-3 py-1 font-bold rounded-full text-xs transition-colors',
      typeStyles[variant]
    ]"
  >
    <span v-if="dot" class="w-1.5 h-1.5 rounded-full bg-current"></span>
    <slot></slot>
  </span>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'danger' | 'teen' | 'warning' | 'neutral';
  dot?: boolean;
}

withDefaults(defineProps<Props>(), {
  variant: 'neutral',
  dot: false
});

const typeStyles = {
  primary: 'bg-numo-primary/15 text-numo-primary',
  secondary: 'bg-numo-secondary/20 text-[#D97950]',
  accent: 'bg-numo-accent/40 text-[#9E7B15]',
  success: 'bg-numo-success/20 text-[#4D8C63]',
  danger: 'bg-numo-danger/15 text-numo-danger',
  teen: 'bg-numo-teen/15 text-numo-teen',
  warning: 'bg-amber-100 text-amber-700',
  neutral: 'bg-gray-100 text-gray-700'
};
</script>