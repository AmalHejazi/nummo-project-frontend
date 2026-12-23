<template>
    <div class="max-w-5xl mx-auto px-4 py-8 space-y-8">

        <!-- ترويسة بطابع هادئ وأنضج لليافعين -->
        <div
            class="bg-numo-teen text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="flex items-center gap-4">
                <img :src="child.avatar" class="w-16 h-16 rounded-2xl bg-white/10 p-1 border border-white/20" />
                <div>
                    <h1 class="text-2xl font-black">أهلاً {{ child.name }} 👋</h1>
                    <p class="text-xs text-numo-teen-light/80 mt-1">مساحتك الخاصة لتنظيم أهدافك ومتابعة إنجازك اليومي.
                    </p>
                </div>
            </div>

            <div class="flex items-center gap-4">
                <div class="bg-white/10 px-4 py-2.5 rounded-2xl backdrop-blur-xs text-center border border-white/10">
                    <span class="text-xs text-white/70 block">النقاط المجمعة</span>
                    <span class="text-xl font-black">⭐ {{ child.points }}</span>
                </div>
            </div>
        </div>

        <!-- قسم تدوين المزاج والملاحظات اليومية مع خيار الخصوصية (FR-13, FR-15) -->
        <BaseCard padding="normal" class="border-t-4 border-t-numo-teen">
            <template #header>
                <div class="flex items-center justify-between w-full">
                    <div>
                        <h3 class="font-bold text-gray-800 text-base">مذكراتك وحالتك اليومية</h3>
                        <p class="text-xs text-gray-500">اختر حالتك ويمكنك كتابة ملاحظة خاصة أو مشاركتها مع والديك</p>
                    </div>
                    <span class="text-xs px-2.5 py-1 bg-numo-teen-light text-numo-teen font-bold rounded-lg">
                        🔒 مساحتك الآمنة
                    </span>
                </div>
            </template>

            <div class="space-y-4">
                <!-- خيارات المزاج -->
                <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    <button v-for="m in moodStore.moodOptions" :key="m.id" @click="selectedMood = m.id" :class="[
                        'p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-1',
                        selectedMood === m.id
                            ? 'border-numo-teen bg-numo-teen-light/60 font-bold text-numo-teen shadow-xs'
                            : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                    ]">
                        <span class="text-2xl">{{ m.emoji }}</span>
                        <span class="text-xs">{{ m.label }}</span>
                    </button>
                </div>

                <!-- تدوين الملاحظة النصية للمراهق -->
                <div>
                    <textarea v-model="moodNote" rows="2" placeholder="ملاحظاتك عن يومك (اختياري)..."
                        class="w-full p-3 rounded-xl border border-numo-border text-xs focus:outline-none focus:ring-2 focus:ring-numo-teen/20"></textarea>
                </div>

                <!-- خيار خصوصية المراهق (FR-15) -->
                <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <label class="flex items-center gap-2 cursor-pointer text-xs text-gray-700">
                        <input type="checkbox" v-model="isPrivateNote"
                            class="w-4 h-4 rounded text-numo-teen focus:ring-0 cursor-pointer" />
                        <span class="font-medium">إبقاء الملاحظة خاصة بي فقط (عدم إظهارها في لوحة الأهل)</span>
                    </label>

                    <BaseButton variant="teen" size="sm" @click="saveDailyMood">
                        حفظ تحديث اليوم
                    </BaseButton>
                </div>
            </div>
        </BaseCard>

        <!-- قائمة المهام والتحديات الشخصية -->
        <div class="space-y-4">
            <h2 class="text-lg font-black text-gray-800">المهام والتحديات الموكلة إليك</h2>

            <div class="space-y-3">
                <BaseCard v-for="task in childTasks" :key="task.id" class="flex items-center justify-between p-4">
                    <div class="flex items-center gap-3">
                        <button @click="markComplete(task)" :disabled="task.status === 'approved'" :class="[
                            'w-7 h-7 rounded-lg border-2 flex items-center justify-center font-bold text-xs smooth-transition',
                            task.status === 'approved' ? 'bg-numo-success border-numo-success text-white' :
                                task.status === 'completed' ? 'bg-numo-star border-numo-star text-gray-800' :
                                    'border-gray-300 hover:border-numo-teen'
                        ]">
                            ✓
                        </button>
                        <div>
                            <h4 class="font-bold text-sm text-gray-800">{{ task.title }}</h4>
                            <div class="flex items-center gap-2 mt-0.5">
                                <BaseBadge :variant="task.type === 'home' ? 'accent' : 'teen'">
                                    {{ task.type === 'home' ? 'عائلي' : 'دراسي' }}
                                </BaseBadge>
                                <span class="text-xs text-gray-400">الموعد: {{ task.dueDate }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="flex items-center gap-3">
                        <span class="text-xs font-black text-numo-teen bg-numo-teen-light px-2.5 py-1 rounded-lg">
                            +{{ task.points }} نقطة
                        </span>
                        <BaseBadge
                            :variant="task.status === 'approved' ? 'success' : task.status === 'completed' ? 'warning' : 'neutral'">
                            {{ task.status === 'approved' ? 'مكتمل وموافق عليه' : task.status === 'completed' ? 'تم الإرسال للأهل' : 'مستمر' }}
                        </BaseBadge>
                    </div>
                </BaseCard>
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useTasksStore } from '../../stores/tasks';
import { useMoodStore } from '../../stores/mood';
import BaseCard from '../common/BaseCard.vue';
import BaseBadge from '../common/BaseBadge.vue';
import BaseButton from '../common/BaseButton.vue';

const props = defineProps({
    child: {
        type: Object,
        required: true
    }
});

const tasksStore = useTasksStore();
const moodStore = useMoodStore();

const selectedMood = ref('calm');
const moodNote = ref('');
const isPrivateNote = ref(false); // FR-15

const childTasks = computed(() => {
    return tasksStore.tasks.filter(t => t.childId === props.child.id);
});

function markComplete(task) {
    if ((task.status === 'pending' || task.status === 'rejected')) {
        task.status = 'completed';
    }
}

function saveDailyMood() {
    moodStore.recordMood({
        childId: props.child.id,
        childName: props.child.name,
        mood: selectedMood.value,
        note: moodNote.value,
        isPrivate: isPrivateNote.value
    });
    alert('تم حفظ حالتك وملاحظاتك بنجاح!');
}
</script>