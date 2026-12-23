import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { initialUsers, type User } from '../data/dummyData';
import { getLocalData, setLocalData } from '../services/api';
import { calculateAge } from '../utils/age';

export const useAuthStore = defineStore('auth', () => {
  const users = ref<User[]>(getLocalData<User[]>('users', initialUsers));
  // لا يوجد مستخدم مسجّل افتراضياً، حتى يعمل تسجيل الخروج بشكل صحيح بعد تحديث الصفحة
  const currentUser = ref<User | null>(getLocalData<User | null>('current_user', null));

  const isAuthenticated = computed(() => currentUser.value !== null && currentUser.value.role !== 'guest');
  const userRole = computed(() => currentUser.value?.role || 'guest');

  // حساب الفئة العمرية للطفل تلقائياً من تاريخ ميلاده (FR-04)
  const childAgeBracket = computed<'early' | 'middle' | 'teen' | null>(() => {
    if (!currentUser.value || currentUser.value.role !== 'child' || !currentUser.value.birth_date) {
      return null;
    }
    const age = calculateAge(currentUser.value.birth_date);
    if (age <= 7) return 'early';   // 3 - 7 سنوات
    if (age <= 12) return 'middle'; // 8 - 12 سنة
    return 'teen';                  // 13 - 17 سنة
  });

  const loginAsRole = (role: User['role'], specificId?: number) => {
    const user = specificId
      ? users.value.find(u => u.id === specificId)
      : users.value.find(u => u.role === role);
    if (user) {
      currentUser.value = user;
      setLocalData('current_user', user);
    }
  };

  const setGuestSession = () => {
    currentUser.value = {
      id: 0,
      name: 'زائر',
      email: '',
      role: 'guest',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=guest'
    };
    setLocalData('current_user', currentUser.value);
  };

  const logout = () => {
    currentUser.value = null;
    setLocalData('current_user', null);
  };

  // تسجيل حساب جديد (من الأدمن أو الأهل) ليتمكن صاحبه من الدخول لاحقاً
  const registerUser = (user: User) => {
    users.value.push({ status: 'active', password: '1234', ...user });
    setLocalData('users', users.value);
  };

  // تفعيل أو تعطيل حساب (من الأدمن)
  const setUserStatus = (email: string, status: 'active' | 'disabled') => {
    const user = users.value.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      user.status = status;
      setLocalData('users', users.value);
    }
  };

  return {
    currentUser,
    userRole,
    isAuthenticated,
    childAgeBracket,
    users,
    loginAsRole,
    setGuestSession,
    logout,
    registerUser,
    setUserStatus
  };
});
