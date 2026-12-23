<template>
    <div class="max-w-5xl mx-auto px-4 py-8 space-y-8">

        <!-- بطاقة المستوى والنقاط والشارات -->
        <div
            class="bg-white rounded-3xl p-6 border border-numo-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="flex items-center gap-4">
                <img :src="child.avatar"
                    class="w-20 h-20 rounded-2xl bg-numo-creamy p-1 border-2 border-numo-primary shadow-xs" />
                <div>
                    <div class="flex items-center gap-2">
                        <h1 class="text-2xl font-black text-gray-800">مرحباً يا بطل {{ child.name }} 🚀</h1>
                        <span
                            class="px-2.5 py-0.5 rounded-full text-xs font-black bg-numo-primary/10 text-numo-primary">المستوى
                            3</span>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">تابع إنجاز مهامك لتحافظ على سلسلة إنجازاتك المتتالية!</p>
                </div>
            </div>

            <div class="flex items-center gap-4">
                <div class="text-center px-4 py-2 bg-numo-creamy rounded-2xl border border-numo-border">
                    <span class="text-xs text-gray-500 block">رصيد النقاط</span>
                    <span class="text-2xl font-black text-numo-primary">⭐ {{ child.points }}</span>
                </div>
                <div class="text-center px-4 py-2 bg-numo-creamy rounded-2xl border border-numo-border">
                    <span class="text-xs text-gray-500 block">الشارات</span>
                    <span class="text-2xl font-black text-numo-accent-hover">🏅 {{ unlockedBadgesCount }}</span>
                </div>
            </div>
        </div>

        <!-- شبكة المهام والشارات ولوحة الترتيب -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

            <!-- المهام الحالية (2 أعمدة) -->
            <div class="lg:col-span-2 space-y-4">
                <div class="flex items-center justify-between">
                    <h2 class="text-lg font-black text-gray-800">مهامك المجدولة</h2>
                    <span class="text-xs font-bold text-gray-500">{{ pendingTasksCount }} مهام متبقية اليوم</span>
                </div>

                <div class="space-y-3">
                    <BaseCard v-for="task in childTasks" :key="task.id" hoverEffect
                        class="flex items-center justify-between p-4">
                        <div class="flex items-center gap-3">
                            <!-- أزرار الإنجاز Checkbox -->
                            <button @click="toggleTask(task)" :disabled="task.status === 'approved'" :class="[
                                'w-8 h-8 rounded-xl border-2 flex items-center justify-center font-bold smooth-transition',
                                task.status === 'approved' ? 'bg-numo-success border-numo-success text-white cursor-default' :
                                    task.status === 'completed' ? 'bg-numo-star border-numo-star text-gray-800' :
                                        'border-gray-300 hover:border-numo-primary text-transparent'
                            ]">
                                ✓
                            </button>

                            <div>
                                <h4
                                    :class="['font-bold text-sm text-gray-800', task.status === 'approved' ? 'line-through text-gray-400' : '']">
                                    {{ task.title }}
                                </h4>
                                <div class="flex items-center gap-2 mt-1">
                                    <BaseBadge :variant="task.type === 'home' ? 'accent' : 'primary'">
                                        {{ task.type === 'home' ? 'بيتي 🏡' : 'مدرسي 🎒' }}
                                    </BaseBadge>
                                    <span class="text-[11px] text-gray-400">تستحق: {{ task.dueDate }}</span>
                                </div>
                            </div>
                        </div>

                        <div class="flex items-center gap-3">
                            <span
                                class="text-sm font-black text-numo-primary bg-numo-primary/10 px-2.5 py-1 rounded-xl">
                                +{{ task.points }} ن
                            </span>
                            <BaseBadge
                                :variant="task.status === 'approved' ? 'success' : task.status === 'completed' ? 'warning' : 'neutral'">
                                {{ task.status === 'approved' ? 'معتمد' : task.status === 'completed' ? 'بانتظار التأكيد' : 'قيد العمل' }}
                            </BaseBadge>
                        </div>
                    </BaseCard>
                </div>
            </div>

            <!-- العمود الجانبي: الشارات ولوحة الترتيب العائلي (FR-08) -->
            <div class="space-y-6">

                <!-- لوحة الترتيب بين الإخوة (Leaderboard) -->
                <BaseCard padding="normal">
                    <template #header>
                        <h3 class="font-bold text-gray-800 flex items-center gap-2">
                            <span>🏆</span> لوحة شرف الإخوة
                        </h3>
                    </template>

                    <div class="space-y-2.5">
                        <div v-for="(sibling, idx) in sortedSiblings" :key="sibling.id" :class="[
                            'p-2.5 rounded-xl flex items-center justify-between text-xs font-bold',
                            sibling.id === child.id ? 'bg-numo-primary/10 border border-numo-primary text-numo-primary' : 'bg-numo-creamy text-gray-700'
                        ]">
                            <div class="flex items-center gap-2">
                                <span class="w-5 text-center">{{ idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉' }}</span>
                                <span>{{ sibling.name }}</span>
                            </div>
                            <span>{{ sibling.points }} نقطة</span>
                        </div>
                    </div>
                </BaseCard>

                <!-- الشارات والإنجازات (Badges) -->
                <BaseCard padding="normal">
                    <template #header>
                        <h3 class="font-bold text-gray-800 flex items-center gap-2">
                            <span>🎖️</span> شاراتك المكتسبة
                        </h3>
                    </template>

                    <div class="grid grid-cols-2 gap-2 text-center text-xs">
                        <div v-for="badge in moodStore.badges" :key="badge.id" :class="[
                            'p-3 rounded-2xl border smooth-transition',
                            badge.unlockedFor.includes(child.id)
                                ? 'bg-numo-creamy border-numo-star/60 shadow-xs'
                                : 'bg-gray-50 border-gray-100 opacity-40 grayscale'
                        ]">
                            <span class="text-2xl block mb-1">{{ badge.icon }}</span>
                            <span class="font-bold text-gray-800 block leading-tight">{{ badge.title }}</span>
                            <span class="text-[10px] text-gray-500 mt-0.5 block">{{ badge.description }}</span>
                        </div>
                    </div>
                </BaseCard>

            </div>

        </div>

    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useTasksStore } from '../../stores/tasks';
import { useMoodStore } from '../../stores/mood';
import BaseCard from '../common/BaseCard.vue';
import BaseBadge from '../common/BaseBadge.vue';

const props = defineProps({
    child: {
        type: Object,
        required: true
    }
});

const tasksStore = useTasksStore();
const moodStore = useMoodStore();

const childTasks = computed(() => {
    return tasksStore.tasks.filter(t => t.childId === props.child.id);
});

const pendingTasksCount = computed(() => {
    return childTasks.value.filter(t => t.status === 'pending').length;
});

const sortedSiblings = computed(() => {
    return [...tasksStore.childrenList].sort((a, b) => b.points - a.points);
});

const unlockedBadgesCount = computed(() => {
    return moodStore.badges.filter(b => b.unlockedFor.includes(props.child.id)).length;
});

function toggleTask(task) {
    if ((task.status === 'pending' || task.status === 'rejected')) {
        task.status = 'completed'; // علامة الإنجاز بانتظار اعتماد الأهل/المعلم (FR-07)
    }
}
</script>