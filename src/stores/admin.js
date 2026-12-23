import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useAuthStore } from './auth';

export const useAdminStore = defineStore('admin', () => {
    // 1. أعداد وإحصائيات عامة فقط (FR-17, FR-18)
    const systemMetrics = ref({
        totalSchools: 12,
        totalPrincipals: 12,
        totalTeachers: 84,
        totalFamilies: 350,
        totalChildrenCount: 820, // أعداد فقط دون تفاصيل الأطفال
        activeUsersCount: 1266
    });

    // 2. قائمة المدارس
    const schools = ref([
        { id: 101, name: "مدرسة النور النموذجية", city: "الرياض", principalName: "أ. خديجة", teachersCount: 8, status: "active" },
        { id: 102, name: "مجمع الرواد التعليمي", city: "جدة", principalName: "أ. ماجد السعيد", teachersCount: 14, status: "active" },
        { id: 103, name: "مدارس الفصحى الأهلية", city: "المدينة المنورة", principalName: "أ. سهام العمر", teachersCount: 6, status: "disabled" }
    ]);

    // 3. إدارة الحسابات للمنصة كلها (أدمن، مديرين، معلمين، أولياء أمور)
    const users = ref([
        { id: 1, name: "م. عبدالله المشرف", email: "admin@nomow.org", role: "admin", status: "active", org: "إدارة المنصة" },
        { id: 2, name: "أ. خديجة", email: "principal@alnoor.edu", role: "principal", status: "active", org: "مدرسة النور النموذجية" },
        { id: 3, name: "أ. طارق منصور", email: "tariq@alnoor.edu", role: "teacher", status: "active", org: "مدرسة النور النموذجية" },
        { id: 4, name: "عائلة العلي (سارة وخالد)", email: "family.ali@example.com", role: "parent", status: "active", org: "حساب أسري" },
        { id: 5, name: "أ. ماجد السعيد", email: "majed@alrowaad.edu", role: "principal", status: "active", org: "مجمع الرواد التعليمي" },
        { id: 6, name: "أ. كمال بدر", email: "kamal@example.com", role: "teacher", status: "disabled", org: "مدارس الفصحى الأهلية" }
    ]);

    // 4. مصفوفة الصلاحيات (Role-Permission Matrix) لكل دور (FR-19)
    const permissionsMatrix = ref([
        {
            module: "إدارة المدارس والمديرين",
            admin: true,
            principal: false,
            teacher: false,
            parent: false,
            child: false
        },
        {
            module: "إضافة معلمين وفصول دراسية",
            admin: true,
            principal: true,
            teacher: false,
            parent: false,
            child: false
        },
        {
            module: "نشر الدروس والمهام التعليمية",
            admin: false,
            principal: false,
            teacher: true,
            parent: false,
            child: false
        },
        {
            module: "إضافة أبناء ومهام منزلية",
            admin: false,
            principal: false,
            teacher: false,
            parent: true,
            child: false
        },
        {
            module: "الموافقة على ربط المدرسة بالطفل",
            admin: false,
            principal: false,
            teacher: false,
            parent: true,
            child: false
        },
        {
            module: "تسجيل إنجاز المهام والمزاج",
            admin: false,
            principal: false,
            teacher: false,
            parent: false,
            child: true
        }
    ]);

    // Actions
    function toggleUserStatus(userId) {
        const user = users.value.find(u => u.id === userId);
        if (user) {
            user.status = user.status === 'active' ? 'disabled' : 'active';
            useAuthStore().setUserStatus(user.email, user.status);
        }
    }

    function addSchoolWithPrincipal({ schoolName, city, principalName, email }) {
        const newSchoolId = Date.now();
        // إنشاء المدرسة
        schools.value.push({
            id: newSchoolId,
            name: schoolName,
            city,
            principalName,
            teachersCount: 0,
            status: 'active'
        });
        // إنشاء حساب المدير تلقائياً وربطه بها (FR-19)
        users.value.push({
            id: Date.now() + 1,
            name: principalName,
            email,
            role: 'principal',
            status: 'active',
            org: schoolName
        });
        systemMetrics.value.totalSchools += 1;
        systemMetrics.value.totalPrincipals += 1;
        useAuthStore().registerUser({
            id: Date.now() + 1,
            name: principalName,
            email,
            role: 'school_manager',
            school_id: newSchoolId,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${principalName}`
        });
    }

    function addTeacherToSchool({ name, email, schoolName }) {
        users.value.push({
            id: Date.now(),
            name,
            email,
            role: 'teacher',
            status: 'active',
            org: schoolName
        });
        systemMetrics.value.totalTeachers += 1;
        const school = schools.value.find(s => s.name === schoolName);
        if (school) school.teachersCount += 1;
        useAuthStore().registerUser({
            id: Date.now(),
            name,
            email,
            role: 'teacher',
            school_id: school?.id,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
        });
    }

    function addParentUser({ name, email }) {
        users.value.push({
            id: Date.now(),
            name,
            email,
            role: 'parent',
            status: 'active',
            org: "حساب أسري جديد"
        });
        systemMetrics.value.totalFamilies += 1;
        useAuthStore().registerUser({
            id: Date.now(),
            name,
            email,
            role: 'parent',
            family_id: Date.now(),
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
        });
    }

    return {
        systemMetrics,
        schools,
        users,
        permissionsMatrix,
        toggleUserStatus,
        addSchoolWithPrincipal,
        addTeacherToSchool,
        addParentUser
    };
});