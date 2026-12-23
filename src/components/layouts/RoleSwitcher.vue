<template>
  <div class="fixed bottom-4 left-4 z-40 bg-white shadow-xl rounded-full px-3 py-1.5 border border-numo-border flex items-center gap-2 text-xs">
    <span class="font-bold text-gray-500">تبديل الحساب التجريبي:</span>
    <select 
      :value="currentRoleKey" 
      @change="handleSwitch($event.target.value)"
      class="bg-numo-border/40 font-bold text-numo-primary px-2 py-1 rounded-lg outline-none cursor-pointer"
    >
      <option value="parent">الأهل (عائلة العلي)</option>
      <option value="child_young">طفل صغير (ليان - 5 سنوات)</option>
      <option value="child_mid">طفل متوسط (عمر - 10 سنوات)</option>
      <option value="child_teen">مراهق (يوسف - 15 سنة)</option>
      <option value="teacher">معلم (أ. طارق)</option>
      <option value="school_manager">مديرة مدرسة (أ. خديجة)</option>
      <option value="admin">مدير النظام (أدمن)</option>
    </select>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const auth = useAuthStore();
const router = useRouter();

// معرّفات الأطفال التجريبيين (تطابق stores/tasks.js)
const childIds = { child_young: 10, child_mid: 11, child_teen: 12 };

const currentRoleKey = computed(() => {
  const user = auth.currentUser;
  if (user?.role === 'child') {
    return Object.keys(childIds).find(key => childIds[key] === user.id) || 'child_mid';
  }
  return user?.role || 'parent';
});

function handleSwitch(roleKey) {
  if (childIds[roleKey]) {
    auth.loginAsRole('child', childIds[roleKey]);
  } else {
    auth.loginAsRole(roleKey);
  }
  const routeMap = {
    parent: '/parent',
    teacher: '/teacher',
    school_manager: '/school-manager',
    admin: '/admin',
    child_young: '/child',
    child_mid: '/child',
    child_teen: '/child'
  };
  router.push(routeMap[roleKey]);
}
</script>
