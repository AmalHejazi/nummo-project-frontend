import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useTasksStore } from './tasks';

export const useSchoolStore = defineStore('school', () => {
    // بيانات المدرسة الحالية
    const currentSchool = ref({
        id: 101,
        name: "مدرسة النور النموذجية",
        code: "SCH-NOOR-101",
        totalStudents: 120,
        totalTeachers: 8
    });

    // قائمة الصفوف المدرسية
    const classes = ref([
        { id: 1, name: "الصف الرابع - أ", grade: 4, studentsCount: 25 },
        { id: 2, name: "الصف الخامس - ب", grade: 5, studentsCount: 22 },
        { id: 3, name: "الصف السادس - أ", grade: 6, studentsCount: 28 }
    ]);

    // قائمة المعلمين التابعين للمدرسة (FR-20)
    const teachers = ref([
        { id: 3, name: "أ. طارق منصور", subject: "رياضيات وعلوم", email: "tariq@alnoor.edu", classes: ["الصف الرابع - أ", "الصف الخامس - ب"], status: "active" },
        { id: 104, name: "أ. منى العبدالله", subject: "لغة عربية", email: "muna@alnoor.edu", classes: ["الصف الرابع - أ"], status: "active" },
        { id: 105, name: "أ. حسام الدين", subject: "لغة إنجليزية", email: "hossam@alnoor.edu", classes: ["الصف السادس - أ"], status: "active" }
    ]);

    // قائمة الطلاب المرتبطين بالمدرسة (بيانات تجريبية تحاكي FR-23)
    const students = ref([
        { id: 11, name: "عمر العلي", classId: 1, className: "الصف الرابع - أ", points: 340, tasksCompleted: 18, totalTasks: 20, completionRate: 90 },
        { id: 10, name: "ليان العلي", classId: 1, className: "الصف الرابع - أ", points: 120, tasksCompleted: 8, totalTasks: 10, completionRate: 80 },
        { id: 201, name: "أحمد السالم", classId: 1, className: "الصف الرابع - أ", points: 410, tasksCompleted: 19, totalTasks: 20, completionRate: 95 },
        { id: 202, name: "سارة الزهراني", classId: 1, className: "الصف الرابع - أ", points: 390, tasksCompleted: 19, totalTasks: 20, completionRate: 95 },
        { id: 203, name: "فيصل الدوسري", classId: 2, className: "الصف الخامس - ب", points: 280, tasksCompleted: 14, totalTasks: 18, completionRate: 77 },
        { id: 204, name: "نورة القحطاني", classId: 2, className: "الصف الخامس - ب", points: 360, tasksCompleted: 17, totalTasks: 18, completionRate: 94 },
        { id: 205, name: "ريان الغامدي", classId: 2, className: "الصف الخامس - ب", points: 310, tasksCompleted: 15, totalTasks: 18, completionRate: 83 },
        { id: 206, name: "شهد المطيري", classId: 3, className: "الصف السادس - أ", points: 450, tasksCompleted: 22, totalTasks: 22, completionRate: 100 },
        { id: 207, name: "خالد العتيبي", classId: 3, className: "الصف السادس - أ", points: 240, tasksCompleted: 12, totalTasks: 22, completionRate: 54 },
        { id: 208, name: "ريم الشمري", classId: 3, className: "الصف السادس - أ", points: 370, tasksCompleted: 18, totalTasks: 22, completionRate: 81 },
        { id: 209, name: "ياسر الحربي", classId: 3, className: "الصف السادس - أ", points: 290, tasksCompleted: 14, totalTasks: 22, completionRate: 63 },
        { id: 210, name: "جود العنزي", classId: 3, className: "الصف السادس - أ", points: 430, tasksCompleted: 21, totalTasks: 22, completionRate: 95 }
    ]);

    // الدروس التعليمية المنشورة من قبل المعلمين (FR-11)
    const lessons = ref([
        {
            id: 501,
            title: "درس الكسور المتكافئة وطرق تبسيطها",
            className: "الصف الرابع - أ",
            subject: "رياضيات",
            teacherName: "أ. طارق منصور",
            date: "2026-11-24",
            content: "شرح مبسط لتحويل الكسور إلى مقامات مشتركة مع تدريبات تطبيقية منزلية.",
            tasksCount: 2
        },
        {
            id: 502,
            title: "دورة حياة النباتات الزهرية",
            className: "الصف الخامس - ب",
            subject: "علوم",
            teacherName: "أ. طارق منصور",
            date: "2026-11-25",
            content: "مراحل الإنبات والنمو وصولاً لتكوين الثمار مع نشاط ملاحظة عملي.",
            tasksCount: 1
        }
    ]);

    // المهام التعليمية المدرسية فقط (FR-22: المعلم يرى المهام المدرسية فقط)
    const schoolTasks = ref([
        {
            id: 102,
            title: "حل تدريبات كتاب النشاط - صفحة 45 (الكسور)",
            lessonId: 501,
            className: "الصف الرابع - أ",
            studentId: 11,
            studentName: "عمر العلي",
            points: 25,
            status: "pending", // قيد انتظار حل الطالب
            dueDate: "2026-11-28"
        },
        {
            id: 105,
            title: "رسم مخطط دورة حياة نبتة الفاصولياء",
            lessonId: 502,
            className: "الصف الخامس - ب",
            studentId: 203,
            studentName: "فيصل الدوسري",
            points: 20,
            status: "completed", // حلها الطالب وبانتظار اعتماد المعلم
            dueDate: "2026-11-27"
        }
    ]);

    // المهام التعليمية المكتملة التي تنتظر موافقة المعلم (FR-07, FR-11)
    // ===== نظام مكافآت المدرسة (يختلف عن مكافآت الأهل) =====
    // تُشترى بنقاط المدرسة فقط (من المهام التعليمية)، وكمياتها محدودة، ويعتمدها المعلم
    const schoolRewards = ref([
        { id: 1, title: "شهادة تقدير مدرسية", icon: "🏅", cost: 150, stock: 50, category: "certificate" },
        { id: 2, title: "اختيار مقعد مميز لأسبوع", icon: "💺", cost: 100, stock: 10, category: "privilege" },
        { id: 3, title: "طقم أقلام وأدوات قرطاسية", icon: "✏️", cost: 200, stock: 15, category: "item" },
        { id: 4, title: "مساعد المعلم ليوم", icon: "🧑‍🏫", cost: 120, stock: 5, category: "privilege" }
    ]);

    // طلبات المكافآت وسجل التسليم (الأحدث أولاً)
    const rewardRequests = ref([
        { id: 9001, studentId: 11, studentName: "عمر العلي", rewardId: 1, rewardTitle: "شهادة تقدير مدرسية", cost: 150, status: "pending", date: "2026-11-26" }
    ]);

    const pendingRewardRequests = computed(() => rewardRequests.value.filter(r => r.status === 'pending'));
    const rewardHistory = computed(() => rewardRequests.value.filter(r => r.status !== 'pending').slice(0, 8));

    // الرصيد المتاح للطالب = نقاط المدرسة - المحجوز لطلبات معلّقة
    function availablePoints(studentId) {
        const student = students.value.find(s => s.id === studentId);
        if (!student) return 0;
        const reserved = rewardRequests.value
            .filter(r => r.studentId === studentId && r.status === 'pending')
            .reduce((sum, r) => sum + r.cost, 0);
        return student.points - reserved;
    }

    function addSchoolReward({ title, icon, cost, stock, category }) {
        schoolRewards.value.unshift({
            id: Date.now(),
            title,
            icon: icon || '🎁',
            cost: Number(cost),
            stock: Number(stock),
            category: category || 'privilege'
        });
    }

    function removeSchoolReward(rewardId) {
        if (rewardRequests.value.some(r => r.rewardId === rewardId && r.status === 'pending')) {
            return { success: false, message: 'لا يمكن حذف مكافأة لها طلبات معلّقة، عالج الطلبات أولاً.' };
        }
        schoolRewards.value = schoolRewards.value.filter(r => r.id !== rewardId);
        return { success: true, message: 'تم حذف المكافأة.' };
    }

    // طلب مكافأة لطالب (يصل للمعلم للموافقة)
    function requestSchoolReward(studentId, rewardId) {
        const student = students.value.find(s => s.id === studentId);
        const reward = schoolRewards.value.find(r => r.id === rewardId);
        if (!student || !reward) return { success: false, message: 'الطالب أو المكافأة غير موجودة.' };
        if (reward.stock <= 0) return { success: false, message: 'نفدت كمية هذه المكافأة.' };
        if (availablePoints(studentId) < reward.cost) {
            return { success: false, message: `رصيد نقاط المدرسة لدى ${student.name} لا يكفي (المتاح ${availablePoints(studentId)} من ${reward.cost}).` };
        }
        const request = {
            id: Date.now(),
            studentId,
            studentName: student.name,
            rewardId,
            rewardTitle: reward.title,
            cost: reward.cost,
            status: 'pending',
            date: new Date().toISOString().split('T')[0]
        };
        rewardRequests.value.unshift(request);
        return { success: true, requestId: request.id, message: 'تم إرسال طلب المكافأة للمعلم.' };
    }

    // موافقة المعلم: يُخصم الرصيد وتنقص الكمية
    function approveRewardRequest(requestId) {
        const req = rewardRequests.value.find(r => r.id === requestId);
        if (!req || req.status !== 'pending') return { success: false, message: 'الطلب غير موجود أو تمت معالجته.' };
        const student = students.value.find(s => s.id === req.studentId);
        const reward = schoolRewards.value.find(r => r.id === req.rewardId);
        if (!student || !reward) return { success: false, message: 'الطالب أو المكافأة لم تعد موجودة.' };
        if (reward.stock <= 0) return { success: false, message: 'نفدت كمية هذه المكافأة.' };
        if (student.points < req.cost) return { success: false, message: 'رصيد الطالب لم يعد كافياً.' };

        student.points -= req.cost;
        reward.stock -= 1;
        req.status = 'given';
        req.date = new Date().toISOString().split('T')[0];
        return { success: true, message: `تم تسليم «${req.rewardTitle}» للطالب ${req.studentName}.` };
    }

    function rejectRewardRequest(requestId) {
        const req = rewardRequests.value.find(r => r.id === requestId);
        if (req && req.status === 'pending') req.status = 'rejected';
    }

    // منح مباشر من المعلم لطالب (طلب + موافقة في خطوة واحدة)
    function giveReward(studentId, rewardId) {
        const requested = requestSchoolReward(studentId, rewardId);
        if (!requested.success) return requested;
        return approveRewardRequest(requested.requestId);
    }

    const pendingTeacherApprovals = computed(() => {
        return schoolTasks.value.filter(t => t.status === 'completed');
    });

    // حساب أفضل 10 طلاب في المدرسة حسب النقاط ونسبة الإنجاز (FR-23)
    const top10Students = computed(() => {
        return [...students.value]
            .sort((a, b) => b.points - a.points || b.completionRate - a.completionRate)
            .slice(0, 10);
    });

    // العمليات (Actions)
    function approveSchoolTask(taskId) {
        const task = schoolTasks.value.find(t => t.id === taskId);
        if (task) {
            task.status = 'approved';
            const student = students.value.find(s => s.id === task.studentId);
            if (student) {
                student.points += task.points;
                student.tasksCompleted += 1;
                student.completionRate = Math.round((student.tasksCompleted / student.totalTasks) * 100);
            }
        }
    }

    function addLesson({ title, className, subject, content }) {
        lessons.value.unshift({
            id: Date.now(),
            title,
            className,
            subject,
            teacherName: "أ. طارق منصور",
            date: new Date().toISOString().split('T')[0],
            content,
            tasksCount: 0
        });
    }

    function addSchoolTask({ title, className, points, dueDate, lessonId }) {
        // إسناد المهمة التعليمية لطلاب الصف المحدد
        const targetStudents = students.value.filter(s => s.className === className);
        targetStudents.forEach(st => {
            st.totalTasks += 1;
            st.completionRate = Math.round((st.tasksCompleted / st.totalTasks) * 100);
            schoolTasks.value.unshift({
                id: Date.now() + Math.random(),
                title,
                lessonId: lessonId || null,
                className,
                studentId: st.id,
                studentName: st.name,
                points: Number(points),
                status: 'pending',
                dueDate
            });
        });
    }

    // إرسال طلب ربط طالب برمزه، ولا يُربط إلا بعد موافقة الأهل (FR-21)
    function sendStudentLinkRequest(studentCode) {
        const tasksStore = useTasksStore();
        const code = (studentCode || '').trim().toUpperCase();
        const child = tasksStore.childrenList.find(c => c.code.toUpperCase() === code);

        if (!child) {
            return { success: false, message: 'رمز الطالب غير صحيح، تأكد من الرمز الذي يعطيه ولي الأمر.' };
        }
        if (child.schoolLinked && child.schoolName === currentSchool.value.name) {
            return { success: false, message: 'هذا الطالب مرتبط بمدرستكم بالفعل.' };
        }
        if (child.schoolLinked) {
            return { success: false, message: 'هذا الطالب مرتبط بمدرسة أخرى.' };
        }
        if (tasksStore.pendingSchoolLinks.some(l => l.childId === child.id && l.schoolName === currentSchool.value.name)) {
            return { success: false, message: 'يوجد طلب ربط معلّق لهذا الطالب بالفعل.' };
        }

        tasksStore.pendingSchoolLinks.push({
            id: Date.now(),
            childId: child.id,
            childName: child.name,
            schoolName: currentSchool.value.name,
            teacherName: 'أ. طارق منصور',
            date: new Date().toISOString().split('T')[0]
        });
        return {
            success: true,
            message: `تم إرسال طلب ربط الطالب برمز (${code}) إلى ولي أمره، وسيتم الربط فور موافقته.`
        };
    }

    function addTeacher(teacherData) {
        teachers.value.push({
            id: Date.now(),
            status: 'active',
            ...teacherData
        });
        currentSchool.value.totalTeachers += 1;
    }

    function importStudentsMock(count = 5) {
        for (let i = 1; i <= count; i++) {
            students.value.push({
                id: Date.now() + i,
                name: `طالب مستورد ${students.value.length + 1}`,
                classId: 1,
                className: "الصف الرابع - أ",
                points: 50,
                tasksCompleted: 1,
                totalTasks: 2,
                completionRate: 50
            });
        }
        currentSchool.value.totalStudents += count;
    }

    return {
        currentSchool,
        classes,
        teachers,
        students,
        lessons,
        schoolTasks,
        pendingTeacherApprovals,
        schoolRewards,
        rewardRequests,
        pendingRewardRequests,
        rewardHistory,
        availablePoints,
        addSchoolReward,
        removeSchoolReward,
        requestSchoolReward,
        approveRewardRequest,
        rejectRewardRequest,
        giveReward,
        top10Students,
        approveSchoolTask,
        addLesson,
        addSchoolTask,
        sendStudentLinkRequest,
        addTeacher,
        importStudentsMock
    };
});
