import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useNotificationsStore = defineStore('notifications', () => {
    const notifications = ref([
        {
            id: 1,
            title: "مهمة منزلية منجزة 🎉",
            message: "أتمّت ليان مهمة (ترتيب السرير) وهي بانتظار موافقتك.",
            type: "task_completed",
            read: false,
            timestamp: "منذ 10 دقائق"
        },
        {
            id: 2,
            title: "شارة إنجاز جديدة! 🏅",
            message: "حصل عمر على شارة (بطل الاستمرار) بعد إنجاز 7 أيام متتالية.",
            type: "badge_unlocked",
            read: false,
            timestamp: "منذ ساعتين"
        },
        {
            id: 3,
            title: "طلب ربط مدرسي جديد 🏫",
            message: "ترغب مدرسة النور النموذجية بربط يوسف بصفوفها.",
            type: "school_link",
            read: true,
            timestamp: "منذ يوم"
        }
    ]);

    const unreadCount = computed(() => notifications.value.filter(n => !n.read).length);

    function markAsRead(id) {
        const item = notifications.value.find(n => n.id === id);
        if (item) item.read = true;
    }

    function markAllAsRead() {
        notifications.value.forEach(n => n.read = true);
    }

    function addNotification({ title, message, type = 'info' }) {
        notifications.value.unshift({
            id: Date.now(),
            title,
            message,
            type,
            read: false,
            timestamp: "الآن"
        });
    }

    return {
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        addNotification
    };
});