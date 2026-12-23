import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { calculateAge } from '../utils/age';
import { useAuthStore } from './auth';

export const useTasksStore = defineStore('tasks', () => {
  // 1. قائمة المهام المشتركة
  const tasks = ref([
    {
      id: 101,
      title: "ترتيب السرير وغرفة النوم",
      type: "home", // منزلية (FR-05)
      childId: 10,  // ليان (5 سنوات)
      childName: "ليان",
      points: 15,
      frequency: "daily",
      status: "completed", // معلقة تنتظر الموافقة (FR-06, FR-07)
      dueDate: "2026-11-26",
      createdAt: "2026-11-26 08:00"
    },
    {
      id: 102,
      title: "حل واجب الرياضيات (الكسور)",
      type: "school", // مدرسية
      childId: 11,   // عمر (10 سنوات)
      childName: "عمر",
      points: 25,
      frequency: "once",
      status: "pending", // قيد التنفيذ
      dueDate: "2026-11-27",
      createdAt: "2026-11-25 14:00"
    },
    {
      id: 103,
      title: "قراءة 10 صفحات من كتاب علمي",
      type: "home",
      childId: 11,
      childName: "عمر",
      points: 20,
      frequency: "daily",
      status: "completed",
      dueDate: "2026-11-26",
      createdAt: "2026-11-26 10:00"
    },
    {
      id: 104,
      title: "مساعدة في إعداد وجبة العشاء",
      type: "home",
      childId: 12, // يوسف (15 سنة)
      childName: "يوسف",
      points: 30,
      frequency: "weekly",
      status: "approved",
      dueDate: "2026-11-25",
      createdAt: "2026-11-24 18:00"
    }
  ]);

  // 2. قائمة الأطفال ومجموع نقاطهم
  const childrenList = ref([
    { id: 10, name: "ليان", birthDate: "2021-04-12", points: 120, code: "NOM-501-L", avatar: "https://api.dicebear.com/7.x/fun-emoji/svg?seed=Layan", schoolLinked: true, schoolName: "روضة الأمل" },
    { id: 11, name: "عمر", birthDate: "2016-08-20", points: 340, code: "NOM-501-O", avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=Omar", schoolLinked: true, schoolName: "مدرسة النور النموذجية" },
    { id: 12, name: "يوسف", birthDate: "2011-02-15", points: 510, code: "NOM-501-Y", avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=Youssef", schoolLinked: false, schoolName: null }
  ]);

  // 3. الهدف العائلي المشترك (FR-09)
  const familyGoal = ref({
    title: "رحلة تخييم عائلية نهاية الأسبوع",
    targetPoints: 1200,
    currentPoints: 970
  });

  // 4. المكافآت المتاحة في متجر العائلة (FR-10)
  const rewards = ref([
    { id: 1, title: "اختيار فيلم سهرة الجمعة", pointsCost: 100, icon: "🎬" },
    { id: 2, title: "ساعة ألعاب فيديو إضافية", pointsCost: 150, icon: "🎮" },
    { id: 3, title: "شراء لعبة أو قصة مصورة جديدة", pointsCost: 400, icon: "🎁" }
  ]);

  // 5. طلبات ربط المدرسة المعلقة (FR-21)
  const pendingSchoolLinks = ref([
    {
      id: 301,
      childId: 12,
      childName: "يوسف",
      schoolName: "ثانوية الرواد النموذجية",
      teacherName: "أ. ماجد السعيد",
      date: "2026-11-25"
    }
  ]);

  // وظيفة احتساب الفئة العمرية تلقائياً من تاريخ الميلاد (FR-04)
  function calculateAgeGroup(birthDateStr) {
    const age = calculateAge(birthDateStr);
    if (age <= 7) return { key: '3-7', label: 'صغار (3–7)' };
    if (age <= 12) return { key: '8-12', label: 'أطفال (8–12)' };
    return { key: '13-17', label: 'يافعين (13–17)' };
  }

  // المهام المعلقة التي تنتظر موافقة الأهل (FR-07)
  const pendingApprovals = computed(() => {
    return tasks.value.filter(t => t.status === 'completed' && t.type === 'home');
  });

  // العمليات (Actions)
  function approveTask(taskId) {
    const task = tasks.value.find(t => t.id === taskId);
    if (task) {
      task.status = 'approved';
      // إضافة النقاط للطفل
      const child = childrenList.value.find(c => c.id === task.childId);
      if (child) child.points += task.points;
      // زيادة نقاط الهدف المشترك
      familyGoal.value.currentPoints += task.points;
    }
  }

  function rejectTask(taskId) {
    const task = tasks.value.find(t => t.id === taskId);
    if (task) task.status = 'rejected';
  }

  function addTask(newTask) {
    tasks.value.unshift({
      id: Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      ...newTask
    });
  }

  function addChild({ name, birthDate, avatar }) {
    const code = `NOM-${Math.floor(100 + Math.random() * 900)}-${name.substring(0, 1).toUpperCase()}`;
    const id = Date.now();
    childrenList.value.push({
      id,
      name,
      birthDate,
      points: 0,
      code,
      avatar: avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${name}`,
      schoolLinked: false,
      schoolName: null
    });
    // حساب دخول للطفل الجديد (FR-03)
    useAuthStore().registerUser({
      id,
      name,
      email: `child_${id}@numo.com`,
      role: 'child',
      family_id: 1,
      birth_date: birthDate,
      avatar: avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${name}`,
      student_code: code,
      points: 0
    });
  }

  function approveSchoolLink(linkId) {
    const index = pendingSchoolLinks.value.findIndex(l => l.id === linkId);
    if (index !== -1) {
      const link = pendingSchoolLinks.value[index];
      const child = childrenList.value.find(c => c.id === link.childId);
      if (child) {
        child.schoolLinked = true;
        child.schoolName = link.schoolName;
      }
      pendingSchoolLinks.value.splice(index, 1);
    }
  }

  function rejectSchoolLink(linkId) {
    pendingSchoolLinks.value = pendingSchoolLinks.value.filter(l => l.id !== linkId);
  }

  function unlinkSchool(childId) {
    const child = childrenList.value.find(c => c.id === childId);
    if (child) {
      child.schoolLinked = false;
      child.schoolName = null;
    }
  }

  function addReward(newReward) {
    rewards.value.push({
      id: Date.now(),
      ...newReward
    });
  }

  return {
    tasks,
    childrenList,
    familyGoal,
    rewards,
    pendingSchoolLinks,
    pendingApprovals,
    calculateAgeGroup,
    approveTask,
    rejectTask,
    addTask,
    addChild,
    approveSchoolLink,
    rejectSchoolLink,
    unlinkSchool,
    addReward
  };
});