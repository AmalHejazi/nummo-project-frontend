<template>
  <div class="min-h-screen flex flex-col justify-center items-center px-4 py-12">
    <div class="text-center mb-8">
      <div class="w-16 h-16 rounded-3xl bg-gradient-to-tr from-numo-primary to-numo-secondary flex items-center justify-center text-white text-3xl font-black shadow-lg mx-auto mb-3">
        ن
      </div>
      <h1 class="text-3xl font-black text-gray-900">تسجيل الدخول إلى نُموّ</h1>
      <p class="text-sm text-gray-500 mt-1">اختر حسابك التجريبي أو أدخل بيانات الدخول</p>
    </div>

    <div class="w-full max-w-md bg-white rounded-3xl shadow-numo-soft border border-numo-border/80 p-8">
      <div v-if="errorMessage" class="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-600 font-bold flex items-center gap-2">
        <span>⚠️</span>
        <span>{{ errorMessage }}</span>
      </div>

      <form @submit.prevent="handleCustomLogin" class="space-y-4">
        <BaseInput
          v-model="email"
          label="البريد الإلكتروني أو اسم المستخدم"
          placeholder="admin@numo.com"
          type="email"
          required
        />

        <BaseInput
          v-model="password"
          label="كلمة المرور"
          type="password"
          placeholder="••••••••"
          required
        />

        <div class="flex items-center justify-between text-xs pt-1">
          <label class="flex items-center gap-2 text-gray-600 cursor-pointer">
            <input type="checkbox" v-model="rememberMe" class="rounded border-gray-300 text-numo-primary focus:ring-numo-primary">
            تذكرني
          </label>
          <a href="#" @click.prevent="showForgotHint" class="text-numo-primary hover:underline font-bold">
            نسيت كلمة المرور؟
          </a>
        </div>

        <BaseButton
          type="submit"
          variant="primary"
          size="lg"
          :loading="isLoading"
          class="w-full mt-2"
        >
          دخول
        </BaseButton>
      </form>

      <template v-if="isDev">
        <div class="relative my-8 text-center">
          <div class="absolute inset-0 flex items-center"><div class="w-full border-t border-gray-200"></div></div>
          <span class="relative bg-white px-3 text-xs text-gray-400 font-bold">أو اختر دوراً لتجربته فوراً</span>
        </div>

        <div class="grid grid-cols-2 gap-2 text-xs">
          <button
            @click="quickLogin('parent')"
            type="button"
            class="p-2.5 rounded-xl border border-numo-primary/40 bg-numo-primary/5 hover:bg-numo-primary hover:text-white transition font-bold text-numo-primary text-right"
          >
            👨‍👩‍👧 ولي أمر (سارة)
          </button>
          <button
            @click="quickLogin('teacher')"
            type="button"
            class="p-2.5 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-600 hover:text-white transition font-bold text-blue-700 text-right"
          >
            👩‍🏫 معلمة (أ. فاطمة)
          </button>
          <button
            @click="quickLogin('school_manager')"
            type="button"
            class="p-2.5 rounded-xl border border-purple-200 bg-purple-50 hover:bg-purple-600 hover:text-white transition font-bold text-purple-700 text-right"
          >
            🏫 مدير مدرسة (أ. عبد الله)
          </button>
          <button
            @click="quickLogin('admin')"
            type="button"
            class="p-2.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-600 hover:text-white transition font-bold text-red-700 text-right"
          >
            ⚙️ مدير المنصة (الأدمن)
          </button>
        </div>

        <div class="mt-3 pt-3 border-t border-dashed border-gray-200">
          <p class="text-[11px] font-bold text-gray-500 mb-2">الدخول كطفل لاختبار تكيّف الواجهة:</p>
          <div class="grid grid-cols-3 gap-1.5 text-[11px] font-bold">
            <button @click="quickLoginChild(10)" type="button" class="p-2 rounded-lg bg-numo-accent/40 hover:bg-numo-accent text-gray-900 transition">
              ليان (5 سنوات)
            </button>
            <button @click="quickLoginChild(11)" type="button" class="p-2 rounded-lg bg-numo-success/30 hover:bg-numo-success hover:text-white transition">
              عمر (10 سنوات)
            </button>
            <button @click="quickLoginChild(12)" type="button" class="p-2 rounded-lg bg-numo-teen/20 hover:bg-numo-teen hover:text-white transition">
              يوسف (15 سنة)
            </button>
          </div>
        </div>
      </template>
    </div>

    <RouterLink to="/" class="mt-6 text-xs text-gray-500 hover:text-numo-primary font-bold">
      ← العودة للتعريف بالمنصة
    </RouterLink>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import BaseInput from '../components/common/BaseInput.vue';
import BaseButton from '../components/common/BaseButton.vue';

const router = useRouter();
const isDev = import.meta.env.DEV;
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const rememberMe = ref(true);
const isLoading = ref(false);
const errorMessage = ref('');

const routeByRole = {
  parent: '/parent',
  teacher: '/teacher',
  school_manager: '/school-manager',
  admin: '/admin',
  child: '/child',
};

const goToRole = async (role) => {
  await router.replace(routeByRole[role] || '/');
};

const handleCustomLogin = async () => {
  isLoading.value = true;
  errorMessage.value = '';

  try {
    const cleanEmail = email.value.trim().toLowerCase();

    const res = await authStore.loginWithCredentials(cleanEmail, password.value);
    if (!res?.ok) {
      errorMessage.value = res?.message || 'بيانات الدخول غير صحيحة.';
      return;
    }

    const activeUser = authStore.currentUser || res.user;
    if (activeUser?.status === 'disabled') {
      authStore.logout();
      errorMessage.value = 'هذا الحساب معطّل من الإدارة.';
      return;
    }

    await goToRole(activeUser?.role);
  } finally {
    isLoading.value = false;
  }
};

const showForgotHint = () => {
  alert('في بيئة التطوير، يمكنك استخدام أزرار الدخول السريع الموضحة بالأسفل.');
};

const quickLogin = async (role) => {
  errorMessage.value = '';
  // الأدمن لازم يدخل عن طريق السيرفر عشان ينحفظ التوكن
  if (role === 'admin') {
    email.value = 'admin@numo.com';
    password.value = 'admin123';
    await handleCustomLogin();
    return;
  }
  authStore.loginAsRole(role);
  await goToRole(role);
};

const quickLoginChild = async (id) => {
  errorMessage.value = '';
  authStore.loginAsRole('child', id);
  await goToRole('child');
};
</script>
