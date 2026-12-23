<template>
  <div class="w-full text-right">
    <label v-if="label" :for="id" class="block text-sm font-bold text-gray-700 mb-1.5">
      {{ label }}
      <span v-if="required" class="text-numo-danger">*</span>
    </label>
    
    <div class="relative rounded-2xl shadow-sm">
      <input
        :id="id"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        :class="[
          'w-full px-4 py-3 bg-white text-gray-900 rounded-2xl border transition duration-200 outline-none text-sm placeholder-gray-400',
          error 
            ? 'border-numo-danger focus:ring-2 focus:ring-numo-danger/20 focus:border-numo-danger' 
            : 'border-numo-border focus:ring-2 focus:ring-numo-primary/20 focus:border-numo-primary',
          disabled ? 'bg-gray-50 cursor-not-allowed opacity-75' : ''
        ]"
      />
      <div v-if="$slots.suffix" class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <slot name="suffix"></slot>
      </div>
    </div>

    <p v-if="error" class="mt-1.5 text-xs text-numo-danger font-medium">{{ error }}</p>
    <p v-else-if="hint" class="mt-1 text-xs text-gray-500">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue: string | number;
  label?: string;
  id?: string;
  type?: string;
  placeholder?: string;
  error?: string;
  hint?: string;
  disabled?: boolean;
  required?: boolean;
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  disabled: false,
  required: false
});

defineEmits<{ (e: 'update:modelValue', value: string): void }>();
</script>