<template>
  <div class="mx-auto w-full max-w-6xl p-4 sm:p-6 space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-2xl font-black text-numo-teen">لوحة {{ ROLES[role].label }}</h1>
      <div class="flex gap-1 rounded-full bg-white border border-numo-border p-1">
        <button
          v-for="t in tabs"
          :key="t.id"
          type="button"
          :aria-pressed="tab === t.id"
          class="rounded-full px-4 py-1.5 text-sm font-bold"
          :class="tab === t.id ? 'bg-numo-teen text-white' : 'text-gray-600'"
          @click="tab = t.id"
        >
          {{ t.label }}
        </button>
      </div>
    </header>

    <p v-if="!view" class="text-gray-500">جارٍ تحميل البيانات…</p>

    <div v-else-if="tab === 'tree'" class="grid gap-6 lg:grid-cols-[1fr_20rem] items-start">
      <ul>
        <StaffNode
          v-if="root"
          :person="root"
          :staff="view.staff"
          :selected-id="selected?.id"
          @select="selectedId = $event"
        />
      </ul>

      <aside v-if="selected" class="rounded-numo bg-white border border-numo-border p-5 lg:sticky lg:top-24">
        <h2 class="font-black text-lg">{{ selected.name }}</h2>
        <p class="text-sm text-gray-500 mb-4">صلاحيات {{ ROLES[selected.role].label }}</p>
        <ul class="space-y-2 text-sm">
          <li v-for="p in PERMISSIONS" :key="p.label" class="flex justify-between gap-3">
            <span :class="{ 'text-gray-400': !p.roles.includes(selected.role) }">{{ p.label }}</span>
            <span class="font-bold">{{ p.roles.includes(selected.role) ? 'مسموح' : 'ممنوع' }}</span>
          </li>
        </ul>
        <button
          v-if="canToggle"
          type="button"
          class="mt-5 w-full rounded-xl border py-2 text-sm font-bold"
          :class="selected.active ? 'border-numo-danger text-numo-danger' : 'border-numo-primary text-numo-primary'"
          @click="selected.active = !selected.active"
        >
          {{ selected.active ? 'تعطيل الحساب' : 'تفعيل الحساب' }}
        </button>
      </aside>
    </div>

    <StatsPanel v-else :schools="view.schools" :staff="view.staff" :role="role" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { ROLES, PERMISSIONS, normalizeRole, fetchStaffDashboard, scopeFor } from '../services/staffDashboard'
import StaffNode from '../components/dashboard/StaffNode.vue'
import StatsPanel from '../components/dashboard/StatsPanel.vue'

const auth = useAuthStore()
// احتياط عند تسجيل الخروج: currentUser يصير null قبل مغادرة الصفحة
const role = computed(() => normalizeRole(auth.currentUser?.role) in ROLES ? normalizeRole(auth.currentUser.role) : 'teacher')

const tabs = [
  { id: 'tree', label: 'الهيكل الإداري' },
  { id: 'stats', label: 'الإحصائيات' },
]
const tab = ref('tree')
const view = ref(null)
const selectedId = ref(null)

onMounted(async () => {
  view.value = scopeFor(await fetchStaffDashboard(), auth.currentUser)
})

const root = computed(() => view.value?.staff.find((p) => p.id === view.value.rootId))
const selected = computed(() => view.value?.staff.find((p) => p.id === selectedId.value) || root.value)

// الأدمن يعطّل أي حساب غير حسابه، والمدير يعطّل معلميه فقط
const canToggle = computed(
  () =>
    (role.value === 'admin' && selected.value.role !== 'admin') ||
    (role.value === 'school_manager' && selected.value.role === 'teacher'),
)
</script>
