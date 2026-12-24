<template>
  <div dir="rtl" class="min-h-screen bg-slate-50 text-slate-800 flex font-sans">
    <!-- القائمة الجانبية (Sidebar) -->
    <aside :class="[
      'fixed inset-y-0 right-0 z-40 w-64 bg-slate-900 text-slate-100 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0',
      sidebarOpen ? 'translate-x-0' : 'translate-x-full'
    ]">
      <div class="h-16 px-6 flex items-center justify-between border-b border-slate-800">
        <div class="flex items-center gap-3">
          <div
            class="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center font-bold text-slate-950 text-lg">
            ن
          </div>
          <div>
            <h1 class="font-bold text-base leading-tight">منصة نمو</h1>
            <p class="text-xs text-slate-400">لوحة تحكم الإدارة</p>
          </div>
        </div>
        <button @click="sidebarOpen = false" class="lg:hidden text-slate-400 hover:text-white">
          ✕
        </button>
      </div>

      <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <button v-for="item in navItems" :key="item.id" @click="selectTab(item.id)" :class="[
          'w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors',
          activeTab === item.id
            ? 'bg-emerald-500/15 text-emerald-400'
            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        ]">
          <span class="flex items-center gap-3">
            <span class="text-base">{{ item.icon }}</span>
            <span>{{ item.label }}</span>
          </span>
          <span v-if="item.badge" class="px-2 py-0.5 text-xs rounded-full bg-amber-500/20 text-amber-300 font-semibold">
            {{ item.badge }}
          </span>
        </button>
      </nav>

      <div class="p-4 border-t border-slate-800">
        <div class="flex items-center gap-3 bg-slate-800/60 p-3 rounded-xl">
          <div class="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-sm">
            م
          </div>
          <div class="min-w-0">
            <p class="text-sm font-semibold truncate">مدير النظام</p>
            <p class="text-xs text-slate-400 truncate">admin@nomow.edu</p>
          </div>
        </div>
      </div>
    </aside>

    <!-- خلفية للموبايل عند فتح القائمة -->
    <div v-if="sidebarOpen" @click="sidebarOpen = false" class="fixed inset-0 bg-slate-900/50 z-30 lg:hidden"></div>

    <!-- المحتوى الرئيسي -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- الشريط العلوي (Topbar) -->
      <header
        class="h-16 bg-white border-b border-slate-200 px-4 lg:px-8 flex items-center justify-between sticky top-0 z-20">
        <div class="flex items-center gap-3">
          <button @click="sidebarOpen = true" class="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100">
            ☰
          </button>
          <h2 class="text-lg font-bold text-slate-800">{{ currentTabTitle }}</h2>
        </div>

        <div class="flex items-center gap-3">
          <div class="relative hidden sm:block">
            <input v-model="searchQuery" type="text" placeholder="ابحث عن مدرسة، مستخدم، مهمة..."
              class="w-64 pl-4 pr-9 py-2 text-sm bg-slate-100 border border-transparent rounded-xl focus:bg-white focus:border-emerald-500 focus:outline-none transition" />
            <span class="absolute right-3 top-2.5 text-slate-400 text-xs">🔍</span>
          </div>

          <button @click="showToast('لا توجد إشعارات جديدة غير مقروءة', 'info')"
            class="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100">
            🔔
            <span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500"></span>
          </button>
        </div>
      </header>

      <!-- جسم الصفحة -->
      <main class="flex-1 p-4 lg:p-8 space-y-6">
        <!-- ================= نظرة عامة (Overview) ================= -->
        <section v-if="activeTab === 'overview'" class="space-y-6">
          <!-- بطاقات الإحصائيات -->
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div v-for="stat in stats" :key="stat.label"
              class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-sm transition">
              <div class="flex items-center justify-between mb-3">
                <span class="text-sm font-medium text-slate-500">{{ stat.label }}</span>
                <span :class="['w-10 h-10 rounded-xl flex items-center justify-center text-lg', stat.bg]">
                  {{ stat.icon }}
                </span>
              </div>
              <div class="flex items-end justify-between">
                <p class="text-2xl font-bold text-slate-900">{{ stat.value }}</p>
                <span :class="[
                  'text-xs font-semibold px-2 py-0.5 rounded-full',
                  stat.up ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                ]">
                  {{ stat.trend }}
                </span>
              </div>
            </div>
          </div>

          <!-- أحدث طلبات ربط المدارس + ملخص النشاط -->
          <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div class="xl:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div class="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 class="font-bold text-slate-800">أحدث طلبات ربط المدارس</h3>
                  <p class="text-xs text-slate-500 mt-0.5">طلبات بانتظار موافقة الإدارة</p>
                </div>
                <button @click="activeTab = 'requests'"
                  class="text-sm font-medium text-emerald-600 hover:text-emerald-700">
                  عرض الكل ←
                </button>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-sm text-right">
                  <thead class="bg-slate-50 text-slate-500 text-xs">
                    <tr>
                      <th class="px-5 py-3 font-semibold">المدرسة</th>
                      <th class="px-5 py-3 font-semibold">مقدم الطلب</th>
                      <th class="px-5 py-3 font-semibold">الحالة</th>
                      <th class="px-5 py-3 font-semibold text-left">إجراء</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    <tr v-for="req in linkRequests.slice(0, 4)" :key="req.id" class="hover:bg-slate-50/70">
                      <td class="px-5 py-3.5 font-medium text-slate-800">{{ req.schoolName }}</td>
                      <td class="px-5 py-3.5 text-slate-600">{{ req.requester }}</td>
                      <td class="px-5 py-3.5">
                        <span :class="statusBadge(req.status)">
                          {{ statusLabel(req.status) }}
                        </span>
                      </td>
                      <td class="px-5 py-3.5 text-left space-x-2 space-x-reverse">
                        <button v-if="req.status === 'pending'" @click="updateRequestStatus(req.id, 'approved')"
                          class="px-2.5 py-1 text-xs font-medium rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100">
                          قبول
                        </button>
                        <button v-if="req.status === 'pending'" @click="updateRequestStatus(req.id, 'rejected')"
                          class="px-2.5 py-1 text-xs font-medium rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100">
                          رفض
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- نشاط المهام -->
            <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col">
              <h3 class="font-bold text-slate-800 mb-1">حالة المهام الحالية</h3>
              <p class="text-xs text-slate-500 mb-5">نسبة إنجاز المهام عبر جميع المدارس</p>
              <div class="space-y-4 flex-1">
                <div v-for="bar in taskProgress" :key="bar.label">
                  <div class="flex justify-between text-xs font-medium mb-1.5">
                    <span class="text-slate-700">{{ bar.label }}</span>
                    <span class="text-slate-500">{{ bar.percent }}%</span>
                  </div>
                  <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div :class="['h-full rounded-full transition-all', bar.color]"
                      :style="{ width: bar.percent + '%' }"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ================= طلبات ربط المدارس ================= -->
        <section v-if="activeTab === 'requests'" class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div class="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <h3 class="font-bold text-slate-800">إدارة طلبات ربط المدارس</h3>
            <div class="flex items-center gap-2">
              <button v-for="filter in ['all', 'pending', 'approved', 'rejected']" :key="filter"
                @click="requestFilter = filter" :class="[
                  'px-3 py-1.5 rounded-lg text-xs font-medium transition',
                  requestFilter === filter
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                ]">
                {{ filter === 'all' ? 'الكل' : statusLabel(filter) }}
              </button>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-sm text-right">
              <thead class="bg-slate-50 text-slate-500 text-xs">
                <tr>
                  <th class="px-5 py-3 font-semibold">#</th>
                  <th class="px-5 py-3 font-semibold">اسم المدرسة</th>
                  <th class="px-5 py-3 font-semibold">مقدم الطلب</th>
                  <th class="px-5 py-3 font-semibold">تاريخ الطلب</th>
                  <th class="px-5 py-3 font-semibold">الحالة</th>
                  <th class="px-5 py-3 font-semibold text-left">الإجراءات</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr v-for="req in filteredRequests" :key="req.id" class="hover:bg-slate-50/70">
                  <td class="px-5 py-3.5 text-slate-400">#{{ req.id }}</td>
                  <td class="px-5 py-3.5 font-medium text-slate-800">{{ req.schoolName }}</td>
                  <td class="px-5 py-3.5 text-slate-600">{{ req.requester }}</td>
                  <td class="px-5 py-3.5 text-slate-500">{{ req.date }}</td>
                  <td class="px-5 py-3.5">
                    <span :class="statusBadge(req.status)">{{ statusLabel(req.status) }}</span>
                  </td>
                  <td class="px-5 py-3.5 text-left space-x-2 space-x-reverse">
                    <button v-if="req.status === 'pending'" @click="updateRequestStatus(req.id, 'approved')"
                      class="px-3 py-1 text-xs font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700">
                      موافقة
                    </button>
                    <button v-if="req.status === 'pending'" @click="updateRequestStatus(req.id, 'rejected')"
                      class="px-3 py-1 text-xs font-medium rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100">
                      رفض
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- ================= المدارس ================= -->
        <section v-if="activeTab === 'schools'" class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-bold text-slate-800">المدارس المسجلة</h3>
            <button @click="showAddSchoolModal = true"
              class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition">
              + إضافة مدرسة
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <div v-for="school in schools" :key="school.id"
              class="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
              <div class="flex items-start justify-between">
                <div>
                  <h4 class="font-bold text-slate-800">{{ school.name }}</h4>
                  <p class="text-xs text-slate-500 mt-0.5">{{ school.city }}</p>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                  نشطة
                </span>
              </div>
              <div class="flex items-center justify-between text-xs text-slate-600 pt-3 border-t border-slate-100">
                <span>المستخدمون: <strong>{{ school.usersCount }}</strong></span>
                <span>المهام: <strong>{{ school.tasksCount }}</strong></span>
              </div>
            </div>
          </div>
        </section>

        <!-- ================= المستخدمون ================= -->
        <section v-if="activeTab === 'users'" class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div class="p-5 border-b border-slate-100">
            <h3 class="font-bold text-slate-800">إدارة المستخدمين</h3>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-right">
              <thead class="bg-slate-50 text-slate-500 text-xs">
                <tr>
                  <th class="px-5 py-3 font-semibold">الاسم</th>
                  <th class="px-5 py-3 font-semibold">البريد الإلكتروني</th>
                  <th class="px-5 py-3 font-semibold">الدور</th>
                  <th class="px-5 py-3 font-semibold">المدرسة</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-slate-50/70">
                  <td class="px-5 py-3.5 font-medium text-slate-800">{{ user.name }}</td>
                  <td class="px-5 py-3.5 text-slate-600">{{ user.email }}</td>
                  <td class="px-5 py-3.5">
                    <span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                      {{ user.role }}
                    </span>
                  </td>
                  <td class="px-5 py-3.5 text-slate-600">{{ user.school }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- ================= المهام ================= -->
        <section v-if="activeTab === 'tasks'" class="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div class="p-5 border-b border-slate-100">
            <h3 class="font-bold text-slate-800">متابعة المهام</h3>
          </div>
          <div class="divide-y divide-slate-100">
            <div v-for="task in tasks" :key="task.id"
              class="p-5 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/70">
              <div>
                <h4 class="font-semibold text-slate-800">{{ task.title }}</h4>
                <p class="text-xs text-slate-500 mt-0.5">{{ task.school }} • الاستحقاق: {{ task.due }}</p>
              </div>
              <span :class="statusBadge(task.status)">{{ statusLabel(task.status) }}</span>
            </div>
          </div>
        </section>
      </main>
    </div>

    <!-- نافذة إضافة مدرسة (Modal) -->
    <div v-if="showAddSchoolModal" class="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-md rounded-2xl p-6 space-y-4 shadow-xl">
        <div class="flex items-center justify-between">
          <h3 class="font-bold text-slate-800">إضافة مدرسة جديدة</h3>
          <button @click="showAddSchoolModal = false" class="text-slate-400 hover:text-slate-700">✕</button>
        </div>
        <div class="space-y-3">
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">اسم المدرسة</label>
            <input v-model="newSchool.name" type="text" placeholder="مثال: مدرسة الأمل النموذجية"
              class="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500" />
          </div>
          <div>
            <label class="block text-xs font-medium text-slate-600 mb-1">المدينة / المنطقة</label>
            <input v-model="newSchool.city" type="text" placeholder="مثال: غزة"
              class="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500" />
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button @click="showAddSchoolModal = false"
            class="px-4 py-2 text-sm rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200">
            إلغاء
          </button>
          <button @click="addSchool"
            class="px-4 py-2 text-sm rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">
            حفظ المدرسة
          </button>
        </div>
      </div>
    </div>

    <!-- إشعار منبثق (Toast) -->
    <div v-if="toast.visible"
      class="fixed bottom-5 left-5 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium bg-slate-900 text-white flex items-center gap-2">
      <span>{{ toast.type === 'success' ? '✅' : 'ℹ️' }}</span>
      <span>{{ toast.message }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { adminApi } from '../services/adminApi.js';

// --- حالة الواجهة ---
const activeTab = ref('overview')
const sidebarOpen = ref(false)
const searchQuery = ref('')
const requestFilter = ref('all')
const showAddSchoolModal = ref(false)

const toast = ref({ visible: false, message: '', type: 'success' })
const newSchool = ref({ name: '', city: '' })
async function loadDashboard() {
  try {
    const data = await adminApi.getDashboard();
    console.log('Admin dashboard data:', data);
    toast.value = {
      visible: true,
      message: 'تم تحميل بيانات لوحة الإدارة بنجاح',
      type: 'success',
    };
  } catch (error) {
    console.error('Admin dashboard error:', error);
    const status = error?.response?.status;

    if (status === 401) {
      toast.value = {
        visible: true,
        message: 'جلسة الدخول منتهية أو التوكن غير مرسل (401)',
        type: 'error',
      };
    } else if (status === 403) {
      toast.value = {
        visible: true,
        message: 'هذا الحساب لا يملك صلاحية أدمن (403)',
        type: 'error',
      };
    } else {
      toast.value = {
        visible: true,
        message: 'تعذر الاتصال بالسيرفر، تأكد من تشغيل Laravel',
        type: 'error',
      };
    }
  }
}


onMounted(() => {
  loadDashboard();
});

// --- بيانات تجريبية (سيتم استبدالها بطلبات Axios/Fetch من Laravel API لاحقاً) ---
const linkRequests = ref([
  { id: 101, schoolName: 'مدرسة الأمل الثانوية', requester: 'أحمد خليل', date: '2026-12-18', status: 'pending' },
  { id: 102, schoolName: 'مدرسة النور الأساسية', requester: 'سارة محمود', date: '2026-12-17', status: 'pending' },
  { id: 103, schoolName: 'أكاديمية الرواد', requester: 'خالد يوسف', date: '2026-12-15', status: 'approved' },
  { id: 104, schoolName: 'مدرسة المستقبل', requester: 'منى حسن', date: '2026-12-12', status: 'rejected' }
])

const schools = ref([
  { id: 1, name: 'أكاديمية الرواد', city: 'خانيونس', usersCount: 145, tasksCount: 38 },
  { id: 2, name: 'مدرسة الأفق الحديثة', city: 'غزة', usersCount: 210, tasksCount: 64 },
  { id: 3, name: 'مدرسة البيان', city: 'دير البلح', usersCount: 98, tasksCount: 22 }
])

const users = ref([
  { id: 1, name: 'أحمد خليل', email: 'ahmed@nomow.edu', role: 'مشرف مدرسة', school: 'مدرسة الأمل' },
  { id: 2, name: 'سارة محمود', email: 'sara@nomow.edu', role: 'معلمة', school: 'مدرسة النور' },
  { id: 3, name: 'خالد يوسف', email: 'khaled@nomow.edu', role: 'مدير مدرسة', school: 'أكاديمية الرواد' }
])

const tasks = ref([
  { id: 1, title: 'مراجعة بيانات الطلاب للفصل الحالي', school: 'أكاديمية الرواد', due: '2026-12-24', status: 'pending' },
  { id: 2, title: 'اعتماد جدول الأنشطة الأسبوعية', school: 'مدرسة الأفق الحديثة', due: '2026-12-22', status: 'approved' },
  { id: 3, title: 'رفع تقرير الحضور الشهري', school: 'مدرسة البيان', due: '2026-12-20', status: 'pending' }
])

// --- القيم المحسوبة ---
const pendingRequestsCount = computed(() =>
  linkRequests.value.filter(r => r.status === 'pending').length
)

const navItems = computed(() => [
  { id: 'overview', label: 'نظرة عامة', icon: '📊' },
  { id: 'requests', label: 'طلبات ربط المدارس', icon: '🔗', badge: pendingRequestsCount.value || null },
  { id: 'schools', label: 'المدارس', icon: '🏫' },
  { id: 'users', label: 'المستخدمون', icon: '👥' },
  { id: 'tasks', label: 'المهام', icon: '✅' }
])

const currentTabTitle = computed(() =>
  navItems.value.find(i => i.id === activeTab.value)?.label || 'لوحة التحكم'
)

const stats = computed(() => [
  { label: 'إجمالي المدارس', value: schools.value.length, trend: '+12%', up: true, icon: '🏫', bg: 'bg-emerald-50 text-emerald-600' },
  { label: 'طلبات ربط معلّقة', value: pendingRequestsCount.value, trend: 'تحتاج مراجعة', up: false, icon: '⏳', bg: 'bg-amber-50 text-amber-600' },
  { label: 'المستخدمون النشطون', value: users.value.length, trend: '+8%', up: true, icon: '👥', bg: 'bg-sky-50 text-sky-600' },
  { label: 'المهام المسجلة', value: tasks.value.length, trend: 'قيد المتابعة', up: true, icon: '📋', bg: 'bg-violet-50 text-violet-600' }
])

const taskProgress = [
  { label: 'مهام مكتملة', percent: 68, color: 'bg-emerald-500' },
  { label: 'قيد التنفيذ', percent: 24, color: 'bg-amber-500' },
  { label: 'متأخرة', percent: 8, color: 'bg-rose-500' }
]

const filteredRequests = computed(() => {
  return linkRequests.value.filter(r => {
    const matchStatus = requestFilter.value === 'all' || r.status === requestFilter.value
    const matchSearch = !searchQuery.value || r.schoolName.includes(searchQuery.value) || r.requester.includes(searchQuery.value)
    return matchStatus && matchSearch
  })
})

const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value
  return users.value.filter(u =>
    u.name.includes(searchQuery.value) || u.email.includes(searchQuery.value) || u.school.includes(searchQuery.value)
  )
})

// --- الدوال ---
function selectTab(id) {
  activeTab.value = id
  sidebarOpen.value = false
}

function updateRequestStatus(id, status) {
  const req = linkRequests.value.find(r => r.id === id)
  if (req) {
    req.status = status
    showToast(status === 'approved' ? `تم قبول طلب ${req.schoolName}` : `تم رفض طلب ${req.schoolName}`, 'success')
  }
}

function addSchool() {
  if (!newSchool.value.name.trim()) return
  schools.value.unshift({
    id: Date.now(),
    name: newSchool.value.name.trim(),
    city: newSchool.value.city.trim() || 'غير محدد',
    usersCount: 0,
    tasksCount: 0
  })
  newSchool.value = { name: '', city: '' }
  showAddSchoolModal.value = false
  showToast('تمت إضافة المدرسة بنجاح', 'success')
}

function statusLabel(status) {
  return { pending: 'قيد الانتظار', approved: 'مقبول', rejected: 'مرفوض' }[status] || status
}

function statusBadge(status) {
  const base = 'px-2.5 py-0.5 rounded-full text-xs font-medium '
  const map = {
    pending: 'bg-amber-50 text-amber-700',
    approved: 'bg-emerald-50 text-emerald-700',
    rejected: 'bg-rose-50 text-rose-700'
  }
  return base + (map[status] || 'bg-slate-100 text-slate-600')
}

function showToast(message, type = 'success') {
  toast.value = { visible: true, message, type }
  setTimeout(() => { toast.value.visible = false }, 3000)
}
</script>
