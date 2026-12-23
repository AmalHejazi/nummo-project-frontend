<template>
    <div class="max-w-7xl mx-auto px-4 py-8 sm:px-6 space-y-8">

        <!-- ترويسة لوحة المعلم -->
        <div
            class="bg-white rounded-3xl p-6 border border-numo-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
                <div class="flex items-center gap-2">
                    <span class="px-3 py-1 rounded-full text-xs font-bold bg-numo-primary/10 text-numo-primary">بوابة
                        المعلم التعليمية</span>
                    <span class="text-xs text-gray-400">|</span>
                    <span class="text-xs font-semibold text-gray-600">{{ schoolStore.currentSchool.name }}</span>
                </div>
                <h1 class="text-2xl font-black text-gray-800 mt-1">مرحباً، أ. طارق منصور 👨‍🏫</h1>
                <p class="text-xs text-gray-500">متابعة طلاب الصفوف، نشر الدروس واعتماد الواجبات التعليمية فقط.</p>
            </div>

            <div class="flex items-center gap-3">
                <BaseButton variant="outline" size="sm" @click="isLinkModalOpen = true">
                    🔗 طلب ربط طالب برمز
                </BaseButton>
                <BaseButton variant="primary" size="sm" @click="isAddLessonModalOpen = true">
                    + نشر درس ومهمة جديدة
                </BaseButton>
            </div>
        </div>

        <!-- تنبيه المهام المدرسية المنتظرة لموافقة المعلم (FR-07, FR-11) -->
        <div v-if="schoolStore.pendingTeacherApprovals.length > 0"
            class="bg-numo-star/20 border border-numo-star p-5 rounded-2xl">
            <div class="flex items-center justify-between mb-3">
                <h3 class="text-sm font-bold text-gray-800 flex items-center gap-2">
                    <span>🔔</span> مهام تعليمية أتمّها الطلاب وتنتظر تقييمك ومنح النقاط:
                </h3>
                <BaseBadge variant="warning">{{ schoolStore.pendingTeacherApprovals.length }} بانتظار الاعتماد
                </BaseBadge>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div v-for="task in schoolStore.pendingTeacherApprovals" :key="task.id"
                    class="bg-white p-4 rounded-xl border border-numo-border flex items-center justify-between shadow-xs">
                    <div>
                        <p class="text-xs font-bold text-numo-primary">{{ task.studentName }} ({{ task.className }})
                        </p>
                        <p class="text-sm font-bold text-gray-800 mt-0.5">{{ task.title }}</p>
                        <span class="text-[11px] text-gray-500">+{{ task.points }} نقطة تعليمية</span>
                    </div>
                    <BaseButton variant="success" size="sm" @click="schoolStore.approveSchoolTask(task.id)">
                        اعتماد ✓
                    </BaseButton>
                </div>
            </div>
        </div>

        <!-- شبكة الدروس المنشورة وقائمة طلاب الصف -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

            <!-- الدروس التعليمية المنشورة (عمودان) -->
            <div class="lg:col-span-2 space-y-4">
                <div class="flex items-center justify-between">
                    <h2 class="text-lg font-black text-gray-800">الدروس والأنشطة التعليمية المنشورة</h2>
                    <span class="text-xs text-gray-500 font-bold">{{ schoolStore.lessons.length }} دروس منشورة</span>
                </div>

                <div class="space-y-4">
                    <BaseCard v-for="lesson in schoolStore.lessons" :key="lesson.id" hoverEffect>
                        <div class="flex items-start justify-between">
                            <div>
                                <div class="flex items-center gap-2">
                                    <BaseBadge variant="primary">{{ lesson.subject }}</BaseBadge>
                                    <span class="text-xs text-gray-400 font-semibold">{{ lesson.className }}</span>
                                    <span class="text-xs text-gray-400">• {{ lesson.date }}</span>
                                </div>
                                <h3 class="text-base font-bold text-gray-800 mt-2">{{ lesson.title }}</h3>
                                <p class="text-xs text-gray-600 mt-1 leading-relaxed">{{ lesson.content }}</p>
                            </div>
                        </div>

                        <template #footer>
                            <div class="flex items-center justify-between text-xs text-gray-500">
                                <span class="font-medium">المعلم الناشر: {{ lesson.teacherName }}</span>
                                <span class="text-numo-primary font-bold">مهام هذا الدرس مفعلة للطلاب ✓</span>
                            </div>
                        </template>
                    </BaseCard>
                </div>
            </div>

            <!-- قائمة طلاب الصف المعين ومستوى إنجازهم (FR-11) -->
            <div class="space-y-4">
                <div class="flex items-center justify-between">
                    <h2 class="text-lg font-black text-gray-800">طلابك في الصف الرابع - أ</h2>
                    <span class="text-xs font-bold text-numo-primary">عزل تام: مهام دراسية فقط</span>
                </div>

                <BaseCard padding="none" class="divide-y divide-gray-100">
                    <div v-for="st in teacherStudents" :key="st.id"
                        class="p-3.5 flex items-center justify-between hover:bg-gray-50/60 transition-colors">
                        <div>
                            <h4 class="font-bold text-sm text-gray-800">{{ st.name }}</h4>
                            <p class="text-[11px] text-gray-400">إنجاز المهام: {{ st.tasksCompleted }} / {{
                                st.totalTasks }}</p>
                        </div>
                        <div class="text-left">
                            <span class="text-xs font-black text-numo-primary block">⭐ {{ st.points }} ن</span>
                            <span class="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 font-bold">
                                {{ st.completionRate }}% إنجاز
                            </span>
                        </div>
                    </div>
                </BaseCard>
            </div>

        </div>

        <!-- نظام مكافآت المدرسة: يختلف عن مكافآت الأهل (نقاط المدرسة فقط، كميات محدودة، موافقة المعلم) -->
        <div class="space-y-5">
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                    <h2 class="text-lg font-black text-gray-800">🎁 مكافآت المدرسة</h2>
                    <p class="text-xs text-gray-500">
                        تُشترى بنقاط المدرسة (من المهام التعليمية) فقط، وليس لها علاقة بمكافآت الأهل ونقاط البيت.
                    </p>
                </div>
                <BaseButton variant="primary" size="sm" @click="isAddRewardModalOpen = true">
                    + مكافأة مدرسية جديدة
                </BaseButton>
            </div>

            <!-- طلبات المكافآت المعلقة -->
            <div v-if="schoolStore.pendingRewardRequests.length > 0"
                class="bg-numo-star/20 border border-numo-star p-5 rounded-2xl">
                <h3 class="text-sm font-bold text-gray-800 mb-3">🛎️ طلبات مكافآت من الطلاب بانتظار موافقتك:</h3>
                <div class="space-y-2">
                    <div v-for="req in schoolStore.pendingRewardRequests" :key="req.id"
                        class="bg-white p-3.5 rounded-xl border border-numo-border flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p class="text-sm font-bold text-gray-800">{{ req.studentName }} يطلب: {{ req.rewardTitle }}</p>
                            <span class="text-[11px] text-gray-500">التكلفة {{ req.cost }} نقطة مدرسية • {{ req.date }}</span>
                        </div>
                        <div class="flex gap-2">
                            <BaseButton variant="success" size="sm" @click="handleApproveReward(req.id)">تسليم ✓</BaseButton>
                            <BaseButton variant="ghost" size="sm" @click="schoolStore.rejectRewardRequest(req.id)">رفض</BaseButton>
                        </div>
                    </div>
                </div>
            </div>

            <!-- كتالوج مكافآت المدرسة -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <BaseCard v-for="reward in schoolStore.schoolRewards" :key="reward.id" hoverEffect>
                    <div class="text-center">
                        <div class="text-4xl">{{ reward.icon }}</div>
                        <h4 class="font-bold text-sm text-gray-800 mt-2">{{ reward.title }}</h4>
                        <p class="text-[11px] text-gray-400 mt-0.5">{{ categoryLabel(reward.category) }}</p>
                        <div class="flex justify-center gap-2 mt-2">
                            <BaseBadge variant="accent">{{ reward.cost }} نقطة</BaseBadge>
                            <BaseBadge :variant="reward.stock > 0 ? 'success' : 'danger'">
                                {{ reward.stock > 0 ? 'متبقي ' + reward.stock : 'نفدت' }}
                            </BaseBadge>
                        </div>
                    </div>
                    <template #footer>
                        <div class="flex items-center justify-between gap-2">
                            <BaseButton variant="primary" size="sm" :disabled="reward.stock <= 0" @click="openGive(reward)">
                                منح لطالب
                            </BaseButton>
                            <BaseButton variant="ghost" size="sm" @click="handleRemoveReward(reward.id)">حذف</BaseButton>
                        </div>
                    </template>
                </BaseCard>
            </div>

            <!-- سجل المكافآت الأخيرة -->
            <div v-if="schoolStore.rewardHistory.length > 0" class="bg-white rounded-2xl border border-numo-border p-4">
                <h3 class="text-sm font-bold text-gray-800 mb-2">آخر المكافآت</h3>
                <div v-for="req in schoolStore.rewardHistory" :key="req.id"
                    class="flex items-center justify-between py-1.5 text-xs border-b border-gray-50 last:border-0">
                    <span class="text-gray-700">{{ req.studentName }}: {{ req.rewardTitle }}</span>
                    <BaseBadge :variant="req.status === 'given' ? 'success' : 'danger'">
                        {{ req.status === 'given' ? 'تم التسليم' : 'مرفوض' }}
                    </BaseBadge>
                </div>
            </div>
        </div>

        <!-- نافذة منبثقة: طلب ربط طالب جديد بالرمز السري (FR-21) -->
        <BaseModal :isOpen="isLinkModalOpen" title="إرسال طلب ربط طالب بالمدرسة" @close="isLinkModalOpen = false">
            <p class="text-xs text-gray-500 mb-4">
                أدخل الرمز المدرسي الخاص بالطالب (الموجود في لوحة أهله). لن يتم ربط الطالب أو مشاركة بياناته إلا بعد
                موافقة
                الأهل الصريحة.
            </p>

            <form @submit.prevent="handleSendLinkRequest" class="space-y-4 text-xs">
                <BaseInput label="الرمز الخاص بالطالب" v-model="linkCode" placeholder="مثال: NOM-501-O" required />
                <BaseInput label="اسم الطالب للتأكيد" v-model="studentNameConfirm" placeholder="مثال: عمر العلي"
                    required />

                <div class="flex justify-end gap-2 pt-4">
                    <BaseButton variant="ghost" @click="isLinkModalOpen = false">إلغاء</BaseButton>
                    <BaseButton variant="primary" type="submit">إرسال طلب الربط</BaseButton>
                </div>
            </form>
        </BaseModal>

        <!-- نافذة منبثقة: نشر درس ومهمة جديدة (FR-11) -->
        <BaseModal :isOpen="isAddLessonModalOpen" title="نشر درس تعليمي ومهمة للصف"
            @close="isAddLessonModalOpen = false">
            <form @submit.prevent="handlePublishLesson" class="space-y-4 text-xs">
                <BaseInput label="عنوان الدرس" v-model="newLesson.title" placeholder="مثال: الأشكال الهندسية والمساحات"
                    required />

                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-1.5">الصف المستهدف</label>
                        <select v-model="newLesson.className"
                            class="w-full px-3 py-2 border rounded-xl bg-white border-numo-border text-sm">
                            <option v-for="cls in schoolStore.classes" :key="cls.id" :value="cls.name">{{ cls.name }}
                            </option>
                        </select>
                    </div>
                    <BaseInput label="المادة التعليمية" v-model="newLesson.subject" placeholder="مثال: رياضيات"
                        required />
                </div>

                <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">وصف ومحتوى الدرس</label>
                    <textarea v-model="newLesson.content" rows="2"
                        class="w-full px-3 py-2 border rounded-xl border-numo-border text-xs focus:ring-2 focus:ring-numo-primary/20"
                        placeholder="اكتب نبذة أو توجيهات الدرس..." required></textarea>
                </div>

                <div class="pt-2 border-t border-gray-100">
                    <h4 class="font-bold text-gray-700 mb-2">المهمة التعليمية المرافقة (واجب منزلي تعليمي)</h4>
                    <div class="grid grid-cols-2 gap-3">
                        <BaseInput label="نقاط الإنجاز" type="number" v-model="newLesson.taskPoints" required />
                        <BaseInput label="تاريخ الاستحقاق" type="date" v-model="newLesson.dueDate" required />
                    </div>
                </div>

                <div class="flex justify-end gap-2 pt-4">
                    <BaseButton variant="ghost" @click="isAddLessonModalOpen = false">إلغاء</BaseButton>
                    <BaseButton variant="primary" type="submit">نشر للطلاب</BaseButton>
                </div>
            </form>
        </BaseModal>

        <!-- نافذة: إضافة مكافأة مدرسية -->
        <BaseModal :isOpen="isAddRewardModalOpen" title="إضافة مكافأة مدرسية" @close="isAddRewardModalOpen = false">
            <form @submit.prevent="handleCreateReward" class="space-y-4 text-xs">
                <BaseInput label="اسم المكافأة" v-model="newReward.title" placeholder="مثال: شهادة طالب الأسبوع" required />
                <div class="grid grid-cols-2 gap-3">
                    <BaseInput label="التكلفة (نقاط المدرسة)" type="number" v-model="newReward.cost" required />
                    <BaseInput label="الكمية المتاحة" type="number" v-model="newReward.stock" required />
                </div>
                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-1.5">النوع</label>
                        <select v-model="newReward.category"
                            class="w-full px-3 py-2 border rounded-xl bg-white border-numo-border text-sm">
                            <option value="certificate">شهادة</option>
                            <option value="privilege">امتياز صفي</option>
                            <option value="item">هدية عينية</option>
                        </select>
                    </div>
                    <BaseInput label="رمز تعبيري" v-model="newReward.icon" placeholder="🎁" />
                </div>
                <div class="flex justify-end gap-2 pt-4">
                    <BaseButton variant="ghost" @click="isAddRewardModalOpen = false">إلغاء</BaseButton>
                    <BaseButton variant="primary" type="submit">إضافة</BaseButton>
                </div>
            </form>
        </BaseModal>

        <!-- نافذة: منح مكافأة لطالب -->
        <BaseModal :isOpen="isGiveModalOpen" :title="'منح مكافأة: ' + (selectedReward ? selectedReward.title : '')"
            @close="isGiveModalOpen = false">
            <form @submit.prevent="handleGive" class="space-y-4 text-xs">
                <p v-if="selectedReward" class="text-gray-500">
                    التكلفة {{ selectedReward.cost }} نقطة مدرسية، وتُخصم من رصيد الطالب عند التسليم.
                </p>
                <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">الطالب</label>
                    <select v-model="giveStudentId" class="w-full px-3 py-2 border rounded-xl bg-white border-numo-border text-sm">
                        <option v-for="st in teacherStudents" :key="st.id" :value="st.id">
                            {{ st.name }} (المتاح {{ schoolStore.availablePoints(st.id) }} نقطة)
                        </option>
                    </select>
                </div>
                <div class="flex justify-end gap-2 pt-4">
                    <BaseButton variant="ghost" @click="isGiveModalOpen = false">إلغاء</BaseButton>
                    <BaseButton variant="success" type="submit">تسليم المكافأة</BaseButton>
                </div>
            </form>
        </BaseModal>

    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useSchoolStore } from '../stores/school';
import BaseButton from '../components/common/BaseButton.vue';
import BaseCard from '../components/common/BaseCard.vue';
import BaseBadge from '../components/common/BaseBadge.vue';
import BaseModal from '../components/common/BaseModal.vue';
import BaseInput from '../components/common/BaseInput.vue';

const schoolStore = useSchoolStore();

const isLinkModalOpen = ref(false);
const isAddLessonModalOpen = ref(false);

// حالة نظام مكافآت المدرسة
const isAddRewardModalOpen = ref(false);
const isGiveModalOpen = ref(false);
const selectedReward = ref(null);
const giveStudentId = ref(null);
const newReward = ref({ title: '', icon: '🎁', cost: 100, stock: 10, category: 'privilege' });

const linkCode = ref('');
const studentNameConfirm = ref('');

const newLesson = ref({
    title: '',
    className: 'الصف الرابع - أ',
    subject: 'رياضيات',
    content: '',
    taskPoints: 20,
    dueDate: new Date().toISOString().split('T')[0]
});

// طلاب صف المعلم الحالي
const teacherStudents = computed(() => {
    return schoolStore.students.filter(s => s.className === 'الصف الرابع - أ');
});

function categoryLabel(category) {
    const map = { certificate: 'شهادة', privilege: 'امتياز صفي', item: 'هدية عينية' };
    return map[category] || 'مكافأة';
}

function handleCreateReward() {
    schoolStore.addSchoolReward({
        title: newReward.value.title,
        icon: newReward.value.icon,
        cost: Number(newReward.value.cost),
        stock: Number(newReward.value.stock),
        category: newReward.value.category
    });
    isAddRewardModalOpen.value = false;
    newReward.value = { title: '', icon: '🎁', cost: 100, stock: 10, category: 'privilege' };
}

function handleRemoveReward(rewardId) {
    const result = schoolStore.removeSchoolReward(rewardId);
    if (!result.success) alert(result.message);
}

function openGive(reward) {
    selectedReward.value = reward;
    giveStudentId.value = teacherStudents.value[0]?.id ?? null;
    isGiveModalOpen.value = true;
}

function handleGive() {
    const result = schoolStore.giveReward(Number(giveStudentId.value), selectedReward.value.id);
    alert(result.message);
    if (result.success) isGiveModalOpen.value = false;
}

function handleApproveReward(requestId) {
    const result = schoolStore.approveRewardRequest(requestId);
    if (!result.success) alert(result.message);
}

function handleSendLinkRequest() {
    const result = schoolStore.sendStudentLinkRequest(linkCode.value, studentNameConfirm.value);
    alert(result.message);
    isLinkModalOpen.value = false;
    linkCode.value = '';
    studentNameConfirm.value = '';
}

function handlePublishLesson() {
    // نشر الدرس
    schoolStore.addLesson({
        title: newLesson.value.title,
        className: newLesson.value.className,
        subject: newLesson.value.subject,
        content: newLesson.value.content
    });

    // إنشاء المهمة التعليمية لطلاب الصف
    schoolStore.addSchoolTask({
        title: `واجب درس: ${newLesson.value.title}`,
        className: newLesson.value.className,
        points: newLesson.value.taskPoints,
        dueDate: newLesson.value.dueDate
    });

    isAddLessonModalOpen.value = false;
    newLesson.value.title = '';
    newLesson.value.content = '';
    alert('تم نشر الدرس وإسناد المهام لطلاب الصف بنجاح!');
}
</script>
