<template>
    <div class="max-w-7xl mx-auto px-4 py-8 sm:px-6 space-y-8">

        <!-- ترويسة لوحة المدير -->
        <div
            class="bg-white rounded-3xl p-6 border border-numo-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
                <div class="flex items-center gap-2">
                    <span class="px-3 py-1 rounded-full text-xs font-bold bg-numo-primary/10 text-numo-primary">لوحة
                        القيادة الإدارية</span>
                    <span class="text-xs text-gray-400">|</span>
                    <span class="text-xs font-semibold text-gray-600">رمز المنشأة: {{ schoolStore.currentSchool.code
                        }}</span>
                </div>
                <h1 class="text-2xl font-black text-gray-800 mt-1">{{ schoolStore.currentSchool.name }}</h1>
                <p class="text-xs text-gray-500">إدارة الطاقم التعليمي، استيراد الطلاب، ومراجعة تقارير الإنجاز والأداء
                    المدرسي.</p>
            </div>

            <div class="flex items-center gap-3">
                <BaseButton variant="outline" size="sm" @click="handleImportStudents">
                    📥 استيراد طلاب (Mock)
                </BaseButton>
                <BaseButton variant="primary" size="sm" @click="isAddTeacherModalOpen = true">
                    + إضافة معلم جديد
                </BaseButton>
            </div>
        </div>

        <!-- بطاقات الإحصاءات السريعة (FR-12) -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <BaseCard padding="sm" class="text-center">
                <span class="text-xs text-gray-500 block">إجمالي الطلاب</span>
                <span class="text-2xl font-black text-numo-primary">{{ schoolStore.students.length }}</span>
            </BaseCard>
            <BaseCard padding="sm" class="text-center">
                <span class="text-xs text-gray-500 block">المعلمون والمعلمات</span>
                <span class="text-2xl font-black text-numo-accent-hover">{{ schoolStore.teachers.length }}</span>
            </BaseCard>
            <BaseCard padding="sm" class="text-center">
                <span class="text-xs text-gray-500 block">الفصول الدراسية</span>
                <span class="text-2xl font-black text-numo-teen">{{ schoolStore.classes.length }}</span>
            </BaseCard>
            <BaseCard padding="sm" class="text-center">
                <span class="text-xs text-gray-500 block">متوسط نسبة الإنجاز</span>
                <span class="text-2xl font-black text-numo-success">86%</span>
            </BaseCard>
        </div>

        <!-- قسم تقارير الطلاب المتقدمة (FR-23) -->
        <div class="bg-white rounded-3xl p-6 border border-numo-border shadow-sm space-y-6">

            <!-- أدوات الفلترة والتبديل بين الترقيم وأفضل 10 -->
            <div class="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-gray-100 pb-4">
                <div>
                    <h2 class="text-lg font-black text-gray-800">تقارير إنجاز الطلاب (المهام والنقاط)</h2>
                    <p class="text-xs text-gray-500">متابعة دقيقة لمؤشرات أداء كل طالب في مدرستك فقط</p>
                </div>

                <div class="flex items-center gap-3">
                    <!-- زر التبديل بين كل الطلاب وأفضل 10 -->
                    <div class="inline-flex bg-numo-creamy p-1 rounded-xl border border-numo-border text-xs">
                        <button @click="reportMode = 'paginated'"
                            :class="['px-3 py-1.5 rounded-lg font-bold transition-all', reportMode === 'paginated' ? 'bg-white shadow-xs text-numo-primary' : 'text-gray-600']">
                            جميع الطلاب (ترقيم صفحات)
                        </button>
                        <button @click="reportMode = 'top10'"
                            :class="['px-3 py-1.5 rounded-lg font-bold transition-all', reportMode === 'top10' ? 'bg-white shadow-xs text-numo-primary' : 'text-gray-600']">
                            🏆 أفضل 10 طلاب
                        </button>
                    </div>

                    <!-- تحديد حجم الصفحة (5 أو 10 طلاب حسب FR-23) -->
                    <div v-if="reportMode === 'paginated'" class="flex items-center gap-1.5 text-xs text-gray-600">
                        <span>عرض:</span>
                        <select v-model="pageSize" class="border rounded-lg px-2 py-1 bg-numo-creamy font-bold">
                            <option :value="5">5 بالصفحة</option>
                            <option :value="10">10 بالصفحة</option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- جدول تقرير الطلاب -->
            <div class="overflow-x-auto">
                <table class="w-full text-right text-xs">
                    <thead class="bg-numo-creamy border-b border-numo-border text-gray-600 font-bold">
                        <tr>
                            <th class="p-3">#</th>
                            <th class="p-3">اسم الطالب</th>
                            <th class="p-3">الصف الدراسي</th>
                            <th class="p-3">المهام التعليمية المنجزة</th>
                            <th class="p-3">نسبة الإنجاز</th>
                            <th class="p-3">مجموع النقاط</th>
                            <th class="p-3 text-center">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 font-medium">
                        <tr v-for="(student, index) in displayedStudents" :key="student.id" class="hover:bg-gray-50/60">
                            <td class="p-3 text-gray-400">
                                {{ reportMode === 'top10' ? `#${index + 1}` : (currentPage - 1) * pageSize + index + 1
                                }}
                            </td>
                            <td class="p-3 font-bold text-gray-800">{{ student.name }}</td>
                            <td class="p-3 text-gray-600">{{ student.className }}</td>
                            <td class="p-3">
                                <span class="font-bold text-gray-700">{{ student.tasksCompleted }}</span>
                                <span class="text-gray-400"> / {{ student.totalTasks }} مهمة</span>
                            </td>
                            <td class="p-3">
                                <div class="flex items-center gap-2">
                                    <div class="w-16 bg-gray-100 rounded-full h-2 overflow-hidden">
                                        <div class="bg-numo-success h-full rounded-full"
                                            :style="{ width: `${student.completionRate}%` }"></div>
                                    </div>
                                    <span class="font-bold text-[11px] text-gray-600">{{ student.completionRate
                                        }}%</span>
                                </div>
                            </td>
                            <td class="p-3 font-black text-numo-primary">⭐ {{ student.points }}</td>
                            <td class="p-3 text-center">
                                <button @click="openStudentReport(student)"
                                    class="px-2.5 py-1 bg-numo-creamy hover:bg-numo-primary-light text-numo-primary font-bold rounded-lg transition-colors">
                                    تقرير تفصيلي
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- أشرطة ترقيم الصفحات (Pagination) في نمط الترقيم -->
            <div v-if="reportMode === 'paginated'"
                class="flex items-center justify-between border-t border-gray-100 pt-4 text-xs">
                <span class="text-gray-500">
                    عرض {{ (currentPage - 1) * pageSize + 1 }} إلى {{ Math.min(currentPage * pageSize,
                        schoolStore.students.length) }} من أصل {{ schoolStore.students.length }} طالب
                </span>

                <div class="flex items-center gap-1">
                    <button @click="currentPage--" :disabled="currentPage === 1"
                        class="px-3 py-1.5 border rounded-lg hover:bg-numo-creamy disabled:opacity-40 disabled:cursor-not-allowed font-medium">
                        السابق
                    </button>

                    <span class="px-3 py-1.5 font-bold text-numo-primary">
                        صفحة {{ currentPage }} من {{ totalPages }}
                    </span>

                    <button @click="currentPage++" :disabled="currentPage >= totalPages"
                        class="px-3 py-1.5 border rounded-lg hover:bg-numo-creamy disabled:opacity-40 disabled:cursor-not-allowed font-medium">
                        التالي
                    </button>
                </div>
            </div>

        </div>

        <!-- نافذة منبثقة: تقرير طالب محدد (FR-23) -->
        <BaseModal :isOpen="isStudentDetailModalOpen" title="تقرير أداء الطالب الفردي"
            @close="isStudentDetailModalOpen = false">
            <div v-if="selectedStudent" class="space-y-4 text-xs">
                <div class="bg-numo-creamy p-4 rounded-2xl flex items-center justify-between">
                    <div>
                        <h3 class="font-bold text-base text-gray-800">{{ selectedStudent.name }}</h3>
                        <p class="text-gray-500">{{ selectedStudent.className }}</p>
                    </div>
                    <div class="text-left">
                        <span class="text-xs text-gray-500 block">إجمالي النقاط</span>
                        <span class="text-xl font-black text-numo-primary">⭐ {{ selectedStudent.points }}</span>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-3 text-center">
                    <div class="p-3 bg-gray-50 rounded-xl border border-gray-100">
                        <span class="text-gray-500 block">المهام التعليمية</span>
                        <span class="text-lg font-bold text-gray-800">{{ selectedStudent.tasksCompleted }} منجزة</span>
                    </div>
                    <div class="p-3 bg-gray-50 rounded-xl border border-gray-100">
                        <span class="text-gray-500 block">نسبة الالتزام</span>
                        <span class="text-lg font-bold text-numo-success">{{ selectedStudent.completionRate }}%</span>
                    </div>
                </div>

                <div class="p-3 bg-numo-primary-light/50 rounded-xl text-numo-primary font-medium">
                    ℹ️ تماشياً مع معايير الخصوصية وعزل البيانات (FR-22)، تقتصر تقارير المدرسة على المهام التعليمية
                    المعتمدة فقط دون كشف المهام المنزلية أو المزاج العائلي.
                </div>

                <div class="flex justify-end pt-2">
                    <BaseButton variant="primary" size="sm" @click="isStudentDetailModalOpen = false">إغلاق التقرير
                    </BaseButton>
                </div>
            </div>
        </BaseModal>

        <!-- نافذة منبثقة: إضافة معلم للمدرسة (FR-20) -->
        <BaseModal :isOpen="isAddTeacherModalOpen" title="إضافة معلم لمدرستك" @close="isAddTeacherModalOpen = false">
            <form @submit.prevent="handleCreateTeacher" class="space-y-4 text-xs">
                <BaseInput label="اسم المعلم" v-model="newTeacher.name" placeholder="مثال: أ. يوسف السالم" required />
                <BaseInput label="البريد الإلكتروني" type="email" v-model="newTeacher.email"
                    placeholder="teacher@school.edu" required />
                <BaseInput label="المادة التعليمية" v-model="newTeacher.subject" placeholder="مثال: لغة عربية / علوم"
                    required />

                <div class="flex justify-end gap-2 pt-4">
                    <BaseButton variant="ghost" @click="isAddTeacherModalOpen = false">إلغاء</BaseButton>
                    <BaseButton variant="primary" type="submit">إضافة المعلم</BaseButton>
                </div>
            </form>
        </BaseModal>

    </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useSchoolStore } from '../stores/school';
import BaseButton from '../components/common/BaseButton.vue';
import BaseCard from '../components/common/BaseCard.vue';
import BaseModal from '../components/common/BaseModal.vue';
import BaseInput from '../components/common/BaseInput.vue';

const schoolStore = useSchoolStore();

// حالة التقارير (ترقيم الصفحات أو أفضل 10 طلاب - FR-23)
const reportMode = ref('paginated'); // 'paginated' | 'top10'
const pageSize = ref(5); // 5 أو 10 طلاب حسب وثيقة SRS
const currentPage = ref(1);

// العودة للصفحة الأولى عند تغيير حجم الصفحة أو نمط العرض
watch([pageSize, reportMode], () => {
    currentPage.value = 1;
});

const isStudentDetailModalOpen = ref(false);
const isAddTeacherModalOpen = ref(false);
const selectedStudent = ref(null);

const newTeacher = ref({
    name: '',
    email: '',
    subject: ''
});

// الحسابات الرياضية للترقيم
const totalPages = computed(() => {
    return Math.ceil(schoolStore.students.length / pageSize.value) || 1;
});

const displayedStudents = computed(() => {
    if (reportMode.value === 'top10') {
        return schoolStore.top10Students;
    }
    const start = (currentPage.value - 1) * pageSize.value;
    return schoolStore.students.slice(start, start + pageSize.value);
});

function openStudentReport(student) {
    selectedStudent.value = student;
    isStudentDetailModalOpen.value = true;
}

function handleImportStudents() {
    schoolStore.importStudentsMock(5);
    alert('تم استيراد 5 طلاب جدد بنجاح وتحديث قاعدة بيانات المدرسة!');
}

function handleCreateTeacher() {
    schoolStore.addTeacher({
        name: newTeacher.value.name,
        email: newTeacher.value.email,
        subject: newTeacher.value.subject,
        classes: ["الصف الرابع - أ"]
    });
    isAddTeacherModalOpen.value = false;
    newTeacher.value.name = '';
    newTeacher.value.email = '';
    newTeacher.value.subject = '';
}
</script>