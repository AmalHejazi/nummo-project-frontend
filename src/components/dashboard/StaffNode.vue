<template>
  <li>
    <button
      type="button"
      :aria-pressed="selectedId === person.id"
      class="flex w-full sm:w-80 items-center gap-3 rounded-2xl border bg-white px-4 py-3 text-right focus-visible:outline focus-visible:outline-2 focus-visible:outline-numo-primary"
      :class="selectedId === person.id ? 'border-numo-primary bg-numo-primary-light' : 'border-numo-border'"
      @click="$emit('select', person.id)"
    >
      <span class="h-10 w-1.5 rounded-full" :style="{ background: ROLES[person.role].color }"></span>
      <span class="flex-1">
        <span class="block font-bold">{{ person.name }}</span>
        <span class="block text-xs text-gray-500">{{ ROLES[person.role].label }}</span>
      </span>
      <span v-if="!person.active" class="text-xs font-bold text-numo-danger">معطّل</span>
    </button>

    <!-- الفروع: نفس المكوّن يستدعي نفسه -->
    <ul v-if="children.length" class="mt-3 mr-5 space-y-3 border-r-2 border-numo-border pr-5">
      <StaffNode
        v-for="child in children"
        :key="child.id"
        :person="child"
        :staff="staff"
        :selected-id="selectedId"
        @select="$emit('select', $event)"
      />
    </ul>
  </li>
</template>

<script setup>
import { computed } from 'vue'
import { ROLES } from '../../services/staffDashboard'

const props = defineProps({
  person: { type: Object, required: true },
  staff: { type: Array, required: true },
  selectedId: { type: Number, default: null },
})
defineEmits(['select'])

const children = computed(() => props.staff.filter((p) => p.parentId === props.person.id))
</script>
