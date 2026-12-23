import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useMoodStore = defineStore('mood', () => {
    // خيارات المزاج
    const moodOptions = [
        { id: 'happy', emoji: '😄', label: 'سعيد ومتحمس', color: 'bg-emerald-100 text-emerald-700' },
        { id: 'calm', emoji: '😌', label: 'هادئ ومطمئن', color: 'bg-teal-100 text-teal-700' },
        { id: 'tired', emoji: '🥱', label: 'متعب وبحاجة لراحة', color: 'bg-amber-100 text-amber-700' },
        { id: 'sad', emoji: '🥺', label: 'حزين أو قلق', color: 'bg-indigo-100 text-indigo-700' },
        { id: 'frustrated', emoji: '😤', label: 'منزعج أو مضغوط', color: 'bg-rose-100 text-rose-700' }
    ];

    // سجل المشاعر اليومية للطفل
    const checkins = ref([
        {
            id: 1,
            childId: 12, // يوسف (15 سنة)
            childName: "يوسف",
            mood: "frustrated",
            date: "2026-11-25",
            note: "ضغط الامتحانات المدرسية كبير هذا الأسبوع.",
            isPrivate: false // FR-15: المراهق وافق على مشاركة الملاحظة
        },
        {
            id: 2,
            childId: 11, // عمر (10 سنوات)
            mood: "happy",
            date: "2026-11-26",
            note: "أنهيت واجب الرياضيات وحصلت على شارة جديدة!",
            isPrivate: false
        },
        {
            id: 3,
            childId: 10, // ليان (5 سنوات)
            mood: "happy",
            date: "2026-11-26",
            note: null, // الصغار رموز فقط
            isPrivate: false
        }
    ]);

    // الشارات التي حصل عليها الأطفال (FR-08)
    const badges = ref([
        { id: 'streak-7', title: 'بطل الاستمرار', description: 'إنجاز مهام 7 أيام متتالية', icon: '🔥', unlockedFor: [11, 12] },
        { id: 'math-star', title: 'عبقري الرياضيات', description: 'إتمام 5 واجبات مدرسية بنجاح', icon: '📐', unlockedFor: [11] },
        { id: 'early-bird', title: 'طائر الصباح', description: 'ترتيب السرير قبل الساعة 8 صباحاً', icon: '🌅', unlockedFor: [10, 11] },
        { id: 'family-helper', title: 'سند العائلة', description: 'المساهمة في 10 مهام منزلية', icon: '🤝', unlockedFor: [12] }
    ]);

    // تقارير الأنماط واقتراحات أسئلة الحوار للأهل (FR-14)
    const patternInsights = ref([
        {
            id: 1,
            childId: 11,
            childName: "عمر",
            observation: "لوحظ تحسن ملحوظ في المزاج والحماس بعد إتمام المهام التعليمية المدرسية.",
            suggestedQuestions: [
                "ما الجزء الذي استمتعت به أكثر في درس اليوم؟",
                "هل تحب أن نستكشف معاً موضوعاً مشابهاً في نهاية الأسبوع؟"
            ],
            disclaimer: "ملاحظة: هذه الاقتراحات تهدف لفتح حوار ودي وتقارب عائلي وليست تقييماً نفسياً."
        },
        {
            id: 2,
            childId: 12,
            childName: "يوسف",
            observation: "يميل يوسف للشعور بالإجهاد في منتصف الأسبوع مع تراكم مهام المدرسة.",
            suggestedQuestions: [
                "كيف كان يومك الدراسي اليوم؟ هل تحب أن نأخذ استراحة ونشرب شيئاً معاً؟",
                "ما الذي يمكنني مساعدتك فيه لتخفيف الضغط هذا المساء؟"
            ],
            disclaimer: "ملاحظة: هذه الاقتراحات تهدف لفتح حوار ودي وتقارب عائلي وليست تقييماً نفسياً."
        }
    ]);

    // Actions
    function recordMood({ childId, childName, mood, note = '', isPrivate = false }) {
        const today = new Date().toISOString().split('T')[0];
        const existingIndex = checkins.value.findIndex(c => c.childId === childId && c.date === today);

        const record = {
            id: Date.now(),
            childId,
            childName,
            mood,
            date: today,
            note,
            isPrivate
        };

        if (existingIndex !== -1) {
            checkins.value[existingIndex] = record;
        } else {
            checkins.value.unshift(record);
        }
    }

    function getTodayMood(childId) {
        const today = new Date().toISOString().split('T')[0];
        return checkins.value.find(c => c.childId === childId && c.date === today);
    }

    return {
        moodOptions,
        checkins,
        badges,
        patternInsights,
        recordMood,
        getTodayMood
    };
});