<template>
  <div 
    :class="[
      'bg-white rounded-3xl transition-all duration-300 border border-numo-border/60 overflow-hidden',
      hover ? 'hover:shadow-numo-soft hover:-translate-y-1' : 'shadow-numo-card',
      paddingClasses[padding]
    ]"
  >
    <div v-if="$slots.header || title" class="pb-4 mb-4 border-b border-gray-100 flex items-center justify-between">
      <slot name="header">
        <div class="flex items-center gap-2">
          <span v-if="icon" class="text-2xl">{{ icon }}</span>
          <h3 class="text-lg font-bold text-gray-800">{{ title }}</h3>
        </div>
        <slot name="header-action"></slot>
      </slot>
    </div>

    <slot></slot>

    <div v-if="$slots.footer" class="mt-5 pt-4 border-t border-gray-100 bg-gray-50/50 -mx-6 -mb-6 px-6 py-3">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string;
  icon?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

withDefaults(defineProps<Props>(), {
  hover: false,
  padding: 'md'
});

const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8'
};
</script>