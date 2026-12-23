<template>
    <div class="max-w-7xl mx-auto px-4 py-8 sm:px-6 space-y-8">

        <!-- الترويسة والترحيب + شريط الهدف العائلي (FR-09) -->
        <div
            class="bg-white rounded-3xl p-6 border border-numo-border shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
                <h1 class="text-2xl font-black text-gray-800">مرحباً بعائلة العلي 👋</h1>
                <p class="text-sm text-gray-500 mt-1">هنا تجدون ملخص مهام أبنائكم، والموافقات بانتظاركم.</p>
            </div>

            <!-- بطاقة الهدف المشترك -->
            <div class="w-full lg:w-96 bg-numo-creamy p-4 rounded-2xl border border-numo-border">
                <div class="flex items-center justify-between text-xs font-bold text-gray-700 mb-1.5">
                    <span class="flex items-center gap-1">🎯 {{ tasksStore.familyGoal.title }}</span>
                    <span class="text-numo-primary">{{ tasksStore.familyGoal.currentPoints }} / {{
                        tasksStore.familyGoal.targetPoints }} نقطة</span>
                </div>
                <!-- Progress Bar -->
                <div class="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                    <div class="bg-numo-primary h-full rounded-full transition-all duration-500"
                        :style="{ width: `${Math.min(100, (tasksStore.familyGoal.currentPoints / tasksStore.familyGoal.targetPoints) * 100)}%` }">
                    </div>
                </div>
                <p class="text-[11px] text-gray-500 mt-1 text-center font-medium">الهدف العائلي يعزز التعاون وروح الفريق
                    بين الإخوة</p>
            </div>
        </div>

        <!-- تنبيه طلبات ربط المدرسة المعلقة (FR-21) إن وجدت -->
        <div v-if="tasksStore.pendingSchoolLinks.length > 0" class="space-y-3">
            <div v-for="req in tasksStore.pendingSchoolLinks" :key="req.id"
                class="bg-numo-star/20 border border-numo-star p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4">
                <div class="flex items-center gap-3">
                    <span class="text-2xl">🏫</span>
                    <div>
                        <p class="text-sm font-bold text-gray-800">طلب ربط مدرسي جديد!</p>
                        <p class="text-xs text-gray-600">
                            ترغب <span class="font-bold text-numo-primary">{{ req.schoolName }}</span> بواسطة ({{
                            req.teacherName }}) بربط الطالب
                            <span class="font-bold underline">{{ req.childName }}</span>.
                        </p>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <BaseButton variant="success" size="sm" @click="tasksStore.approveSchoolLink(req.id)">
                        موافقة على الربط
                    </BaseButton>
                    <BaseButton variant="ghost" size="sm" class="text-rose-600"
                        @click="tasksStore.rejectSchoolLink(req.id)">
                        رفض الطلب
                    </BaseButton>
                </div>
            </div>
        </div>

        <!-- قسم بطاقات الأبناء (FR-03, FR-04, FR-21) -->
        <div>
            <div class="flex items-center justify-between mb-4">
                <h2 class="text-lg font-black text-gray-800">الأبناء في العائلة</h2>
                <BaseButton variant="outline" size="sm" @click="isAddChildModalOpen = true">
                    + إضافة ابن جديد
                </BaseButton>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <BaseCard v-for="child in tasksStore.childrenList" :key="child.id" class="relative">
                    <div class="flex items-start justify-between">
                        <div class="flex items-center gap-3">
                            <img :src="child.avatar"
                                class="w-12 h-12 rounded-full border border-numo-border bg-numo-creamy p-1" />
                            <div>
                                <h3 class="font-bold text-gray-800">{{ child.name }}</h3>
                                <span
                                    class="text-xs px-2 py-0.5 rounded-full bg-numo-primary/10 text-numo-primary font-bold">
                                    {{ tasksStore.calculateAgeGroup(child.birthDate).label }}
                                </span>
                            </div>
                        </div>
                        <div class="text-left">
                            <span class="text-xs text-gray-400 block">النقاط</span>
                            <span class="text-xl font-black text-numo-primary">⭐ {{ child.points }}</span>
                        </div>
                    </div>

                    <!-- تفاصيل الربط المدرسي والرمز الخاص (FR-21) -->
                    <div class="mt-4 pt-3 border-t border-gray-100 text-xs space-y-2">
                        <div class="flex items-center justify-between bg-numo-creamy p-2 rounded-xl">
                            <span class="text-gray-500 font-medium">الرمز المدرسي الخاص:</span>
                            <code
                                class="font-mono font-bold text-numo-teen bg-white px-2 py-0.5 rounded border border-numo-border select-all">
                {{ child.code }}
              </code>
                        </div>

                        <div class="flex items-center justify-between">
                            <span class="text-gray-500">حالة الربط المدرسي:</span>
                            <span v-if="child.schoolLinked"
                                class="text-numo-success font-bold flex items-center gap-1">
                                ✓ مرتبطة بـ {{ child.schoolName }}
                                <button @click="tasksStore.unlinkSchool(child.id)"
                                    class="text-[10px] text-rose-500 underline mr-1" title="فك الارتباط">(فك)</button>
                            </span>
                            <span v-else class="text-gray-400">غير مرتبط بمدرسة بعد</span>
                        </div>
                    </div>
                </BaseCard>
            </div>
        </div>

        <!-- قسمان: الموافقات المعلقة (يمين) + قائمة المهام وإضافتها (يسار) -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

            <!-- طلبات الموافقة المعلقة (FR-07) -->
            <div class="lg:col-span-1 space-y-4">
                <div class="flex items-center justify-between">
                    <h2 class="text-lg font-black text-gray-800">موافقات تنتظر اعتمادك</h2>
                    <BaseBadge variant="warning">{{ tasksStore.pendingApprovals.length }} معلقة</BaseBadge>
                </div>

                <div v-if="tasksStore.pendingApprovals.length === 0"
                    class="bg-white rounded-card p-6 border text-center text-gray-400 text-sm">
                    لا توجد مهام منجزة تنتظر موافقتك حالياً 🎉
                </div>

                <div v-else class="space-y-3">
                    <BaseCard v-for="task in tasksStore.pendingApprovals" :key="task.id"
                        class="border-r-4 border-r-numo-accent">
                        <div class="flex items-start justify-between">
                            <div>
                                <span class="text-xs font-bold text-numo-primary">{{ task.childName }} أتمّ(ت):</span>
                                <h4 class="font-bold text-gray-800 text-sm mt-0.5">{{ task.title }}</h4>
                            </div>
                            <span
                                class="text-sm font-black text-numo-primary bg-numo-primary/10 px-2 py-0.5 rounded-lg">
                                +{{ task.points }} ن
                            </span>
                        </div>

                        <div class="flex items-center justify-end gap-2 mt-4 pt-2 border-t border-gray-100">
                            <BaseButton variant="ghost" size="sm" class="text-rose-600 text-xs"
                                @click="tasksStore.rejectTask(task.id)">
                                رفض
                            </BaseButton>
                            <BaseButton variant="success" size="sm" @click="tasksStore.approveTask(task.id)">
                                اعتماد ومنح النقاط ✓
                            </BaseButton>
                        </div>
                    </BaseCard>
                </div>
            </div>

            <!-- قائمة المهام الحالية وإمكانية إضافة مهمة منزلية (FR-05, FR-06, FR-22) -->
            <div class="lg:col-span-2 space-y-4">
                <div class="flex items-center justify-between">
                    <div>
                        <h2 class="text-lg font-black text-gray-800">سجل المهام العائلية</h2>
                        <p class="text-xs text-gray-500">المهام المنزلية الخاصة بالبيت فقط (المهام المدرسية تُدار من قبل
                            المعلم)</p>
                    </div>
                    <BaseButton variant="primary" size="sm" @click="isAddTaskModalOpen = true">
                        + مهمة منزلية جديدة
                    </BaseButton>
                </div>

                <div class="bg-white rounded-card border border-numo-border overflow-hidden shadow-xs">
                    <table class="w-full text-right text-xs">
                        <thead class="bg-numo-creamy border-b border-numo-border text-gray-600 font-bold">
                            <tr>
                                <th class="p-3.5">المهمة</th>
                                <th class="p-3.5">الطفل</th>
                                <th class="p-3.5">النوع</th>
                                <th class="p-3.5">النقاط</th>
                                <th class="p-3.5">الحالة</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100 font-medium">
                            <tr v-for="task in tasksStore.tasks" :key="task.id" class="hover:bg-gray-50/60">
                                <td class="p-3.5 font-bold text-gray-800">{{ task.title }}</td>
                                <td class="p-3.5 text-gray-600">{{ task.childName }}</td>
                                <td class="p-3.5">
                                    <BaseBadge :variant="task.type === 'home' ? 'accent' : 'primary'">
                                        {{ task.type === 'home' ? 'منزلية' : 'مدرسية' }}
                                    </BaseBadge>
                                </td>
                                <td class="p-3.5 font-bold text-numo-primary">+{{ task.points }}</td>
                                <td class="p-3.5">
                                    <BaseBadge :variant="statusBadgeVariant(task.status)">
                                        {{ statusBadgeLabel(task.status) }}
                                    </BaseBadge>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>

        <!-- متجر مكافآت العائلة (FR-10) -->
        <div class="pt-6 border-t border-numo-border">
            <div class="flex items-center justify-between mb-4">
                <div>
                    <h2 class="text-lg font-black text-gray-800">متجر المكافآت العائلي</h2>
                    <p class="text-xs text-gray-500">حوافز ومكافآت يستبدل الأبناء نقاطهم بها</p>
                </div>
                <BaseButton variant="outline" size="sm" @click="isAddRewardModalOpen = true">
                    + إضافة مكافأة جديدة
                </BaseButton>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <BaseCard v-for="reward in tasksStore.rewards" :key="reward.id"
                    class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                        <span class="text-3xl p-2 bg-numo-creamy rounded-xl">{{ reward.icon }}</span>
                        <div>
                            <h4 class="font-bold text-sm text-gray-800">{{ reward.title }}</h4>
                            <span class="text-xs text-numo-primary font-bold">{{ reward.pointsCost }} نقطة</span>
                        </div>
                    </div>
                </BaseCard>
            </div>
        </div>

        <!-- نافذة منبثقة: إضافة مهمة منزلية جديدة (FR-05) -->
        <BaseModal :isOpen="isAddTaskModalOpen" title="إنشاء مهمة منزلية جديدة" @close="isAddTaskModalOpen = false">
            <form @submit.prevent="handleCreateTask" class="space-y-4 text-xs">
                <BaseInput label="عنوان المهمة" v-model="newTask.title"
                    placeholder="مثال: ري النباتات، ترتيب الحقيبة..." required />

                <div>
                    <label class="block text-sm font-semibold text-gray-700 mb-1.5">إسناد المهمة للطفل</label>
                    <select v-model="newTask.childId"
                        class="w-full px-3 py-2 border rounded-xl bg-white border-numo-border text-sm" required>
                        <option v-for="c in tasksStore.childrenList" :key="c.id" :value="c.id">{{ c.name }}</option>
                    </select>
                </div>

                <div class="grid grid-cols-2 gap-3">
                    <BaseInput label="النقاط المستحقة" type="number" v-model="newTask.points" required />
                    <div>
                        <label class="block text-sm font-semibold text-gray-700 mb-1.5">التكرار</label>
                        <select v-model="newTask.frequency"
                            class="w-full px-3 py-2 border rounded-xl bg-white border-numo-border text-sm">
                            <option value="once">مرة واحدة</option>
                            <option value="daily">يومية</option>
                            <option value="weekly">أسبوعية</option>
                        </select>
                    </div>
                </div>

                <BaseInput label="تاريخ الاستحقاق" type="date" v-model="newTask.dueDate" required />

                <div class="flex justify-end gap-2 pt-4">
                    <BaseButton variant="ghost" @click="isAddTaskModalOpen = false">إلغاء</BaseButton>
                    <BaseButton variant="primary" type="submit">حفظ المهمة</BaseButton>
                </div>
            </form>
        </BaseModal>

        <!-- نافذة منبثقة: إضافة ابن جديد (FR-03, FR-04) -->
        <BaseModal :isOpen="isAddChildModalOpen" title="إضافة ابن جديد لحساب العائلة"
            @close="isAddChildModalOpen = false">
            <form @submit.prevent="handleCreateChild" class="space-y-4 text-xs">
                <BaseInput label="اسم الابن / الابنة" v-model="newChild.name" placeholder="مثال: ريان" required />
                <BaseInput label="تاريخ الميلاد (لحساب الفئة العمرية تلقائياً)" type="date" v-model="newChild.birthDate"
                    required />

                <div class="flex justify-end gap-2 pt-4">
                    <BaseButton variant="ghost" @click="isAddChildModalOpen = false">إلغاء</BaseButton>
                    <BaseButton variant="primary" type="submit">إضافة الطفل</BaseButton>
                </div>
            </form>
        </BaseModal>

        <!-- نافذة منبثقة: إضافة مكافأة جديدة (FR-10) -->
        <BaseModal :isOpen="isAddRewardModalOpen" title="إضافة مكافأة جديدة لمتجر العائلة"
            @close="isAddRewardModalOpen = false">
            <form @submit.prevent="handleCreateReward" class="space-y-4 text-xs">
                <BaseInput label="اسم المكافأة" v-model="newReward.title" placeholder="مثال: وجبة عشاء مفضلة"
                    required />
                <BaseInput label="تكلفة النقاط" type="number" v-model="newReward.pointsCost" required />
                <BaseInput label="أيقونة تعبيرية (رمز Emoji)" v-model="newReward.icon" placeholder="🍕 أو 🎮"
                    required />

                <div class="flex justify-end gap-2 pt-4">
                    <BaseButton variant="ghost" @click="isAddRewardModalOpen = false">إلغاء</BaseButton>
                    <BaseButton variant="accent" type="submit">حفظ المكافأة</BaseButton>
                </div>
            </form>
        </BaseModal>

    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useTasksStore } from '../stores/tasks';
import BaseButton from '../components/common/BaseButton.vue';
import BaseCard from '../components/common/BaseCard.vue';
import BaseBadge from '../components/common/BaseBadge.vue';
import BaseModal from '../components/common/BaseModal.vue';
import BaseInput from '../components/common/BaseInput.vue';

const tasksStore = useTasksStore();

// Modals states
const isAddTaskModalOpen = ref(false);
const isAddChildModalOpen = ref(false);
const isAddRewardModalOpen = ref(false);

// New Task form state
const newTask = ref({
    title: '',
    childId: tasksStore.childrenList[0]?.id || 10,
    points: 20,
    frequency: 'daily',
    dueDate: new Date().toISOString().split('T')[0]
});

// New Child form state
const newChild = ref({
    name: '',
    birthDate: '2018-05-10'
});

// New Reward form state
const newReward = ref({
    title: '',
    pointsCost: 200,
    icon: '🎁'
});

function handleCreateTask() {
    const selectedChild = tasksStore.childrenList.find(c => c.id === Number(newTask.value.childId));
    tasksStore.addTask({
        title: newTask.value.title,
        childId: Number(newTask.value.childId),
        childName: selectedChild ? selectedChild.name : 'طفل',
        points: Number(newTask.value.points),
        frequency: newTask.value.frequency,
        dueDate: newTask.value.dueDate,
        type: 'home' // الأهل ينشئون مهام منزلية فقط حسب FR-22
    });
    isAddTaskModalOpen.value = false;
    newTask.value.title = '';
}

function handleCreateChild() {
    tasksStore.addChild({
        name: newChild.value.name,
        birthDate: newChild.value.birthDate
    });
    isAddChildModalOpen.value = false;
    newChild.value.name = '';
}

function handleCreateReward() {
    tasksStore.addReward({
        title: newReward.value.title,
        pointsCost: Number(newReward.value.pointsCost),
        icon: newReward.value.icon || '🎁'
    });
    isAddRewardModalOpen.value = false;
    newReward.value.title = '';
}

function statusBadgeVariant(status) {
    switch (status) {
        case 'approved': return 'success';
        case 'completed': return 'warning';
        case 'rejected': return 'danger';
        default: return 'neutral';
    }
}

function statusBadgeLabel(status) {
    switch (status) {
        case 'approved': return 'مقبولة (+نقاط)';
        case 'completed': return 'منجزة (معلقة)';
        case 'rejected': return 'مرفوضة';
        default: return 'قيد الإنجاز';
    }
}
</script>