
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { initialRewards, type Reward, type User, type MoodCheckin } from '../data/dummyData';
import { getLocalData, setLocalData } from '../services/api';
import { useAuthStore } from './auth';

export interface SchoolLinkRequest {
  id: number;
  child_id: number;
  school_name: string;
  teacher_name: string;
  status: 'pending' | 'accepted' | 'rejected';
  request_date: string;
}

export const useFamilyStore = defineStore('family', () => {
  const authStore = useAuthStore();
  const rewards = ref<Reward[]>(getLocalData<Reward[]>('rewards', initialRewards));

  // الهدف العائلي الجماعي (FR-09)
  const familyGoal = ref(getLocalData('family_goal', {
    title: 'رحلة عائلية إلى المخيم البري ومدينة الألعاب 🏕️',
    targetPoints: 500
  }));

  // طلبات ربط المدرسة بالأبناء (FR-21)
  const linkRequests = ref<SchoolLinkRequest[]>(getLocalData<SchoolLinkRequest[]>('school_links', [
    {
      id: 1,
      child_id: 6, // نور
      school_name: 'مدرسة الإشراق الابتدائية',
      teacher_name: 'أ. فاطمة',
      status: 'pending',
      request_date: 'منذ ساعتين'
    }
  ]));

  // سجل المزاج والمشاعر المسجلة للأبناء (FR-13, FR-14, FR-15)
  const moodHistory = ref<MoodCheckin[]>(getLocalData<MoodCheckin[]>('moods', [
    { id: 1, child_id: 5, mood: 'great', note: 'لعبت بقطع المكعبات مع أمي', is_private: false, date: 'اليوم' },
    { id: 2, child_id: 6, mood: 'neutral', note: 'كان امتحان العلوم طويلاً', is_private: false, date: 'اليوم' },
    { id: 3, child_id: 7, mood: 'good', note: '', is_private: true, date: 'اليوم' } // ملاحظة خاصة بالمراهق
  ]));

  // جلب أبناء العائلة الحالية فقط
  const children = computed(() => {
    return authStore.users.filter(u => u.role === 'child' && u.family_id === 1);
  });

  // حساب مجموع نقاط العائلة المجمعة للهدف المشترك (FR-09)
  const totalFamilyPoints = computed(() => {
    return children.value.reduce((sum, child) => sum + (child.points || 0), 0);
  });

  // إضافة طفل جديد (FR-03)
  const addChild = (name: string, birthDate: string) => {
    const randomCode = `NUMO-${Math.floor(1000 + Math.random() * 9000)}`;
    const newChild: User = {
      id: Date.now(),
      name,
      email: `child_${Date.now()}@numo.com`,
      role: 'child',
      family_id: 1,
      birth_date: birthDate,
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${name}`,
      student_code: randomCode,
      points: 0
    };
    authStore.users.push(newChild);
    setLocalData('users', authStore.users);
  };

  // الموافقة على ربط الطفل بمدرسة (FR-21)
  const respondToSchoolLink = (requestId: number, accept: boolean) => {
    const req = linkRequests.value.find(r => r.id === requestId);
    if (req) {
      req.status = accept ? 'accepted' : 'rejected';
      setLocalData('school_links', linkRequests.value);
    }
  };

  // إضافة مكافأة جديدة (FR-10)
  const addReward = (title: string, cost: number, icon: string) => {
    rewards.value.push({
      id: Date.now(),
      family_id: 1,
      title,
      cost,
      icon
    });
    setLocalData('rewards', rewards.value);
  };

  return {
    children,
    rewards,
    familyGoal,
    linkRequests,
    moodHistory,
    totalFamilyPoints,
    addChild,
    respondToSchoolLink,
    addReward
  };
});