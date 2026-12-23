<template>
    <header class="bg-white/80 backdrop-blur-md border-b border-numo-border sticky top-0 z-30">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

            <!-- Logo -->
            <router-link to="/" class="flex items-center gap-2">
                <div
                    class="w-10 h-10 rounded-xl bg-numo-primary flex items-center justify-center text-white font-extrabold text-xl shadow-sm">
                    نـ
                </div>
                <div>
                    <span class="text-xl font-black text-gray-800 tracking-tight">منصة نُمُو</span>
                    <span
                        class="hidden sm:inline-block mr-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-numo-accent/20 text-numo-accent-hover">
                        مرافقة لا مراقبة
                    </span>
                </div>
            </router-link>

            <!-- Navigation & User Info -->
            <div class="flex items-center gap-3">
                <template v-if="auth.isAuthenticated">
                    <!-- Profile Badge -->
                    <div
                        class="flex items-center gap-2 bg-numo-creamy px-3 py-1.5 rounded-xl border border-numo-border">
                        <img :src="auth.currentUser?.avatar" alt="avatar" class="w-7 h-7 rounded-full bg-white shadow-xs" />
                        <div class="text-right">
                            <p class="text-xs font-bold text-gray-800 leading-tight">{{ auth.currentUser?.name }}</p>
                            <p class="text-[10px] text-gray-500">{{ roleLabel }}</p>
                        </div>
                    </div>

                    <BaseButton variant="ghost" size="sm" @click="handleLogout">
                        خروج
                    </BaseButton>
                </template>

                <template v-else>
                    <router-link to="/login">
                        <BaseButton variant="primary" size="sm">تسجيل الدخول</BaseButton>
                    </router-link>
                </template>
            </div>

        </div>
    </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
import BaseButton from '../common/BaseButton.vue';

const auth = useAuthStore();
const router = useRouter();

const bracketLabel = { early: '3-7', middle: '8-12', teen: '13-17' };

const roleLabel = computed(() => {
    const map = {
        admin: 'مدير المنصة',
        school_manager: 'مدير مدرسة',
        teacher: 'معلم',
        parent: 'ولي أمر',
        child: `طفل (${bracketLabel[auth.childAgeBracket] || ''})`
    };
    return map[auth.userRole] || 'مستخدم';
});

function handleLogout() {
    auth.logout();
    router.push('/login');
}
</script>