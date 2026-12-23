<template>
    <div>
        <!-- عرض واجهة الصغار (3–7) -->
        <YoungChildView v-if="currentAgeGroup === '3-7'" :child="activeChildData" />

        <!-- عرض واجهة الأطفال (8–12) -->
        <MidChildView v-else-if="currentAgeGroup === '8-12'" :child="activeChildData" />

        <!-- عرض واجهة اليافعين (13–17) -->
        <TeenChildView v-else :child="activeChildData" />
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useTasksStore } from '../stores/tasks';
import YoungChildView from '../components/kids/YoungChildView.vue';
import MidChildView from '../components/kids/MidChildView.vue';
import TeenChildView from '../components/kids/TeenChildView.vue';

const auth = useAuthStore();
const tasksStore = useTasksStore();

// التعرف على الطفل الحالي (معرّفات الحسابات تطابق معرّفات الأطفال في المتجر)
const activeChildData = computed(() => {
    const matching = tasksStore.childrenList.find(c => c.id === auth.currentUser?.id);
    if (matching) return matching;

    // احتياطي: اختيار طفل بحسب فئة العمر المحسوبة من تاريخ الميلاد
    if (auth.childAgeBracket === 'early') return tasksStore.childrenList[0];
    if (auth.childAgeBracket === 'teen') return tasksStore.childrenList[2];
    return tasksStore.childrenList[1];
});

// احتساب الفئة العمرية ديناميكياً من تاريخ الميلاد (FR-04)
const currentAgeGroup = computed(() => {
    return tasksStore.calculateAgeGroup(activeChildData.value.birthDate).key;
});
</script>
