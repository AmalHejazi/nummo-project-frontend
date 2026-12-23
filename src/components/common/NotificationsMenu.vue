<template>
    <div class="relative">
        <!-- زر أيقونة الجرس مع العداد -->
        <button @click="isOpen = !isOpen"
            class="relative p-2 rounded-xl text-gray-600 hover:bg-numo-creamy smooth-transition focus:outline-none"
            title="الإشعارات">
            <span class="text-xl">🔔</span>
            <span v-if="notifStore.unreadCount > 0"
                class="absolute top-1 right-1 w-4 h-4 rounded-full bg-numo-accent text-gray-900 font-black text-[10px] flex items-center justify-center animate-pulse">
                {{ notifStore.unreadCount }}
            </span>
        </button>

        <!-- القائمة المنسدلة -->
        <div v-if="isOpen"
            class="absolute left-0 mt-2 w-80 sm:w-96 bg-white rounded-card shadow-xl border border-numo-border z-50 overflow-hidden">
            <div class="p-3 bg-numo-creamy border-b border-numo-border flex items-center justify-between">
                <span class="text-xs font-black text-gray-800">التنبيهات والإشعارات</span>
                <button v-if="notifStore.unreadCount > 0" @click="notifStore.markAllAsRead"
                    class="text-[11px] text-numo-primary font-bold hover:underline">
                    تحديد الكل كمقروء
                </button>
            </div>

            <div class="max-h-80 overflow-y-auto divide-y divide-gray-100">
                <div v-for="notif in notifStore.notifications" :key="notif.id" @click="notifStore.markAsRead(notif.id)"
                    :class="[
                        'p-3.5 text-right transition-colors cursor-pointer',
                        notif.read ? 'bg-white opacity-70' : 'bg-numo-primary-light/30'
                    ]">
                    <div class="flex items-start justify-between">
                        <h4 class="text-xs font-bold text-gray-800">{{ notif.title }}</h4>
                        <span class="text-[10px] text-gray-400">{{ notif.timestamp }}</span>
                    </div>
                    <p class="text-xs text-gray-600 mt-1 leading-relaxed">{{ notif.message }}</p>
                </div>

                <div v-if="notifStore.notifications.length === 0" class="p-6 text-center text-xs text-gray-400">
                    لا توجد تنبيهات جديدة حالياً
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useNotificationsStore } from '../../stores/notifications';

const notifStore = useNotificationsStore();
const isOpen = ref(false);
</script>