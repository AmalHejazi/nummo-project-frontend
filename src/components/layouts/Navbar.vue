<template>
  <nav class="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-numo-border/70 py-3.5 px-6">
    <div class="max-w-7xl mx-auto flex items-center justify-between">

      <!-- الشعار واسم المنصة -->
      <RouterLink to="/" class="flex items-center gap-3 group">
        <div class="w-10 h-10 rounded-2xl bg-gradient-to-tr from-numo-primary to-numo-success flex items-center justify-center text-white text-xl font-black shadow-md shadow-numo-primary/20 group-hover:scale-105 transition">
          ن
        </div>
        <div>
          <span class="text-2xl font-black text-numo-primary tracking-tight">نُمـوّ</span>
          <span class="text-xs text-gray-400 block -mt-1 font-medium">مرافقة لا مراقبة</span>
        </div>
      </RouterLink>

      <div class="flex items-center gap-3 sm:gap-4">
        <!-- مستخدم مسجّل الدخول -->
        <template v-if="authStore.isAuthenticated">
          <!-- نقاط الطفل -->
          <div v-if="authStore.currentUser?.role === 'child' && authStore.currentUser?.points !== undefined" class="hidden sm:flex items-center gap-2 bg-numo-accent/30 border border-numo-accent px-3.5 py-1.5 rounded-full font-bold text-sm text-gray-800">
            <span>⭐</span>
            <span>{{ authStore.currentUser.points }} نقطة</span>
          </div>

          <!-- بطاقة الحساب الحالي -->
          <div class="flex items-center gap-3">
            <img
              :src="authStore.currentUser?.avatar"
              :alt="authStore.currentUser?.name"
              class="w-9 h-9 rounded-full ring-2 ring-numo-primary/30 bg-numo-creamy"
            />
            <div class="hidden sm:block text-right">
              <p class="text-sm font-bold text-gray-800 leading-none">{{ authStore.currentUser?.name }}</p>
              <span class="text-xs text-gray-400 font-medium">{{ roleName(authStore.currentUser?.role) }}</span>
            </div>
          </div>

          <RouterLink
            v-if="['admin', 'school_manager', 'principal', 'teacher'].includes(authStore.currentUser?.role)"
            to="/dashboard"
            class="text-sm font-bold text-numo-primary"
          >
            الإحصائيات
          </RouterLink>
          <BaseButton v-if="route.path !== dashboardPath" variant="outline" size="sm" @click="router.push(dashboardPath)">
            لوحتي
          </BaseButton>
          <!-- تبديل الحساب: يُسجَّل الخروج أولاً ثم يُفتح تبويب تسجيل الدخول -->
          <BaseButton variant="secondary" size="sm" @click="switchAccount">
            تبديل الحساب
          </BaseButton>
          <BaseButton variant="ghost" size="sm" @click="handleLogout" class="text-gray-500 hover:text-numo-danger">
            خروج
          </BaseButton>
        </template>

        <!-- زائر أو غير مسجّل -->
        <template v-else>
          <span v-if="authStore.currentUser?.role === 'guest'" class="hidden sm:inline text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
            تتصفح كزائر
          </span>
          <RouterLink to="/login">
            <BaseButton variant="outline" size="sm">دخول</BaseButton>
          </RouterLink>
          <BaseButton v-if="authStore.currentUser?.role !== 'guest'" variant="secondary" size="sm" @click="browseAsGuest">
            تصفح كزائر
          </BaseButton>
        </template>
      </div>

    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
import BaseButton from '../common/BaseButton.vue';

const authStore = useAuthStore();
const router = useRouter();
const route = useRoute();

const roleName = (role) => {
  switch (role) {
    case 'admin': return 'مدير النظام';
    case 'school_manager': return 'مدير مدرسة';
    case 'teacher': return 'معلم';
    case 'parent': return 'ولي أمر';
    case 'child': return 'ابن / طالب';
    default: return 'زائر';
  }
};

// لوحة كل دور
const dashboardPath = computed(() => {
  switch (authStore.currentUser?.role) {
    case 'admin': return '/admin';
    case 'school_manager': return '/school-manager';
    case 'teacher': return '/teacher';
    case 'parent': return '/parent';
    case 'child': return '/child';
    default: return '/';
  }
});

const browseAsGuest = () => {
  authStore.setGuestSession();
  router.push('/');
};

// الخروج الكامل والعودة لصفحة التعريف
const handleLogout = () => {
  authStore.logout();
  router.push('/');
};

// تبديل الحساب عبر تسجيل الدخول فقط
const switchAccount = () => {
  authStore.logout();
  router.push('/login');
};
</script>
