<template>
  <div class="space-y-6">
    <dl class="grid grid-cols-2 lg:grid-cols-4 rounded-numo bg-white border border-numo-border">
      <div v-for="item in totals" :key="item.label" class="p-5">
        <dt class="text-sm text-gray-500">{{ item.label }}</dt>
        <dd class="mt-1 text-3xl font-black text-numo-teen">{{ item.value }}</dd>
      </div>
    </dl>

    <div class="grid gap-6 lg:grid-cols-2">
      <section class="rounded-numo bg-white border border-numo-border p-5">
        <h2 class="font-bold mb-4">المهام المنجزة هذا الأسبوع</h2>
        <div class="flex h-44 items-end gap-3">
          <div v-for="day in week" :key="day.name" class="flex flex-1 h-full flex-col justify-end text-center">
            <span class="text-xs font-bold">{{ day.value }}</span>
            <div class="rounded-t-lg bg-numo-primary" :style="{ height: day.height + '%' }"></div>
            <span class="mt-2 text-xs text-gray-500">{{ day.name }}</span>
          </div>
        </div>
      </section>

      <section class="rounded-numo bg-white border border-numo-border p-5">
        <h2 class="font-bold mb-4">حالة المهام</h2>
        <div v-for="s in statuses" :key="s.label" class="mb-4">
          <div class="flex justify-between text-sm mb-1">
            <span>{{ s.label }}</span>
            <span class="font-bold">{{ s.value }} ({{ s.percent }}%)</span>
          </div>
          <div class="h-3 rounded-full bg-numo-creamy">
            <div class="h-full rounded-full" :class="s.color" :style="{ width: s.percent + '%' }"></div>
          </div>
        </div>
      </section>
    </div>

    <section v-if="schools.length > 1" class="rounded-numo bg-white border border-numo-border p-5 overflow-x-auto">
      <h2 class="font-bold mb-3">مقارنة المدارس</h2>
      <table class="w-full text-sm text-right">
        <thead class="text-gray-500">
          <tr><th class="py-2">المدرسة</th><th>الطلاب</th><th>نسبة الاعتماد</th></tr>
        </thead>
        <tbody>
          <tr v-for="s in schools" :key="s.id" class="border-t border-numo-border">
            <td class="py-3 font-bold">{{ s.name }}</td>
            <td>{{ s.students }}</td>
            <td>{{ percent(s.approved, s.approved + s.completed + s.pending) }}%</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  schools: { type: Array, required: true },
  staff: { type: Array, required: true },
  role: { type: String, required: true },
})

const sum = (key) => props.schools.reduce((total, s) => total + s[key], 0)
const percent = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0)
const count = (role) => props.staff.filter((p) => p.role === role).length

const allTasks = computed(() => sum('approved') + sum('completed') + sum('pending'))

const totals = computed(() => {
  const list = [
    { label: 'الطلاب', value: sum('students') },
    { label: 'المهام', value: allTasks.value },
  ]
  if (props.role !== 'teacher') list.unshift({ label: 'المعلمون', value: count('teacher') })
  if (props.role === 'admin') list.unshift({ label: 'المدارس', value: props.schools.length })
  return list
})

const week = computed(() => {
  const values = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'].map((name, i) => ({
    name,
    value: props.schools.reduce((total, s) => total + s.week[i], 0),
  }))
  const max = Math.max(...values.map((d) => d.value), 1)
  return values.map((d) => ({ ...d, height: (d.value / max) * 75 }))
})

const statuses = computed(() =>
  [
    { label: 'معتمدة', value: sum('approved'), color: 'bg-numo-success' },
    { label: 'بانتظار الاعتماد', value: sum('completed'), color: 'bg-numo-accent-hover' },
    { label: 'لم تُنجز بعد', value: sum('pending'), color: 'bg-numo-secondary' },
  ].map((s) => ({ ...s, percent: percent(s.value, allTasks.value) })),
)
</script>
