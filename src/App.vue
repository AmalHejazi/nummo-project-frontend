<template>
  <div class="min-h-screen flex flex-col bg-numo-creamy text-gray-800 font-tajawal">
    <!-- شريط التنقل الموحد: التبديل بين الحسابات يتم عبر صفحة تسجيل الدخول فقط -->
    <Navbar v-if="route.name !== 'login'" />

    <main class="flex-1 flex flex-col">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
import Navbar from './components/layouts/Navbar.vue';

const route = useRoute();
</script>
