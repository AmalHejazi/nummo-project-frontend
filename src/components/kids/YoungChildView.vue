<template>
    <div class="max-w-4xl mx-auto px-4 py-8 space-y-8 text-center">

        <!-- بطاقة الترحيب والنجوم للصغار -->
        <div
            class="bg-gradient-to-b from-numo-star/30 to-white rounded-child p-8 border-4 border-numo-star shadow-md">
            <div class="w-24 h-24 mx-auto rounded-full bg-white shadow-md p-2 mb-4 animate-bounce">
                <img :src="child.avatar" class="w-full h-full rounded-full" />
            </div>
            <h1 class="text-3xl font-black text-gray-800">أهلاً يا بطل، {{ child.name }}! 🌟</h1>
            <p class="text-lg font-bold text-gray-600 mt-2">معك اليوم في جعبتك:</p>

            <div
                class="inline-flex items-center gap-2 bg-numo-star px-6 py-3 rounded-full text-2xl font-black text-gray-900 shadow-sm mt-3">
                <span>⭐</span>
                <span>{{ child.points }} نجمة لامعة</span>
            </div>
        </div>

        <!-- تسجيل المزاج للصغار بالرموز فقط (FR-13) -->
        <div class="bg-white rounded-child p-6 border-2 border-numo-border">
            <h2 class="text-xl font-black text-gray-800 mb-4">كيف تشعر اليوم يا {{ child.name }}؟ 👇</h2>
            <div class="flex justify-center gap-4 flex-wrap">
                <button v-for="m in moodStore.moodOptions" :key="m.id" @click="selectMood(m.id)" :class="[
                    'w-16 h-16 sm:w-20 sm:h-20 text-3xl sm:text-4xl rounded-2xl flex items-center justify-center transition-all transform hover:scale-110 active:scale-95 shadow-xs',
                    todayMood?.mood === m.id ? 'ring-4 ring-numo-primary bg-numo-primary/20 scale-105' : 'bg-numo-creamy'
                ]">
                    {{ m.emoji }}
                </button>
            </div>
            <p v-if="todayMood" class="text-sm font-bold text-numo-primary mt-3">
                رائع! شاركتنا شعورك الجميل اليوم 🥰
            </p>
        </div>

        <!-- قائمة المهام المصورة بأزرار ضخمة (FR-07) -->
        <div>
            <h2 class="text-2xl font-black text-gray-800 mb-6">مغامراتك ومهامك اليوم 🎯</h2>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div v-for="task in childTasks" :key="task.id" :class="[
                    'p-6 rounded-child border-3 transition-all text-center flex flex-col items-center justify-between gap-4',
                    task.status === 'completed' || task.status === 'approved'
                        ? 'bg-numo-success/20 border-numo-success'
                        : 'bg-white border-numo-border shadow-md hover:border-numo-accent'
                ]">
                    <div class="text-5xl">
                        {{ getTaskEmoji(task.title) }}
                    </div>

                    <div>
                        <h3 class="text-xl font-black text-gray-800">{{ task.title }}</h3>
                        <span
                            class="inline-block mt-2 px-3 py-1 bg-numo-star/60 rounded-full text-sm font-black text-gray-800">
                            ⭐ +{{ task.points }} نقطة
                        </span>
                    </div>

                    <!-- زر الإنجاز الضخم للصغار -->
                    <div class="w-full">
                        <button v-if="(task.status === 'pending' || task.status === 'rejected')" @click="markComplete(task)"
                            class="w-full py-4 text-xl font-black bg-numo-accent hover:bg-numo-accent-hover text-gray-900 rounded-2xl shadow-lg transform active:scale-95 transition-all flex items-center justify-center gap-2">
                            <span>أنا خلصتها!</span>
                            <span>🎉</span>
                        </button>
                        <div v-else-if="task.status === 'completed'"
                            class="py-3 bg-numo-star/40 text-gray-800 font-extrabold rounded-2xl text-sm">
                            ⏳ شاطر! بانتظار موافقة ماما وبابا
                        </div>
                        <div v-else
                            class="py-3 bg-numo-success text-white font-extrabold rounded-2xl text-sm flex items-center justify-center gap-1">
                            <span>✓ أحسنت يا بطل! أخذت النجوم</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useTasksStore } from '../../stores/tasks';
import { useMoodStore } from '../../stores/mood';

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

const todayMood = computed(() => moodStore.getTodayMood(props.child.id));

function selectMood(moodId) {
    moodStore.recordMood({
        childId: props.child.id,
        childName: props.child.name,
        mood: moodId,
        note: '',
        isPrivate: false
    });
}

function markComplete(task) {
    task.status = 'completed'; // ترسل للأهل للموافقة
}

function getTaskEmoji(title) {
    if (title.includes('سرير') || title.includes('غرفة')) return '🛏️';
    if (title.includes('أسنان')) return '🪥';
    if (title.includes('ألعاب') || title.includes('ترتيب')) return '🧸';
    if (title.includes('كتاب') || title.includes('قصة')) return '📚';
    return '⭐';
}
</script>