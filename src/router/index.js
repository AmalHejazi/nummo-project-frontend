import { createRouter, createWebHashHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

// شاشات تمهيدية سيتم ربط مكوناتها في الأجزاء القادمة
const routes = [
  {
    path: '/',
    name: 'landing',
    component: () => import('../views/LandingView.vue'),
    meta: { public: true }
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue'),
    meta: { public: true }
  },
  // الهيكل الإداري والإحصائيات للطاقم
  {
    path: '/dashboard',
    name: 'staff-dashboard',
    component: () => import('../views/StaffDashboard.vue'),
    meta: { roles: ['admin', 'school_manager', 'principal', 'teacher'] }
  },
  // لوحة الأهل
  {
    path: '/parent',
    name: 'parent-dashboard',
    component: () => import('../views/ParentDashboard.vue'),
    meta: { roles: ['parent'] }
  },
  // لوحة المعلم
  {
    path: '/teacher',
    name: 'teacher-dashboard',
    component: () => import('../views/TeacherDashboard.vue'),
    meta: { roles: ['teacher'] }
  },
  // لوحة مدير المدرسة
  {
    path: '/school-manager',
    name: 'manager-dashboard',
    component: () => import('../views/SchoolPrincipalDashboard.vue'),
    meta: { roles: ['school_manager'] }
  },
  // لوحة الأدمن
  {
    path: '/admin',
    name: 'admin-dashboard',
    component: () => import('../views/AdminDashboard.vue'),
    meta: { roles: ['admin'] }
  },
  // لوحة الطفل الموحدة التي تكيف شكلها بحسب العمر
  {
    path: '/child',
    name: 'child-dashboard',
    component: () => import('../views/ChildDashboard.vue'),
    meta: { roles: ['child'] }
  },
  // مسار إعادة التوجيه في حال عدم وجود الصفحة
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
];

const router = createRouter({
  history: createWebHashHistory(), // تطبيق متطلب الـ Hash Mode (#/) بدقة
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

// حارس التوجيه للتحقق من الأدوار وحماية الشاشات (FR-02)
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const allowedRoles = to.meta.roles;

  if (to.meta.public) {
    return next();
  }

  // إذا لم يكن مسجلاً، يوجه لصفحة الدخول
  if (!authStore.currentUser || authStore.currentUser.role === 'guest') {
    return next({ name: 'login' });
  }

  // التحقق من صلاحية الدور للوصول إلى المسار
  if (allowedRoles && !allowedRoles.includes(authStore.currentUser.role)) {
    // إعادة توجيه المستخدم لصفحته المخصصة تلقائياً
    switch (authStore.currentUser.role) {
      case 'parent': return next({ name: 'parent-dashboard' });
      case 'teacher': return next({ name: 'teacher-dashboard' });
      case 'school_manager': return next({ name: 'manager-dashboard' });
      case 'admin': return next({ name: 'admin-dashboard' });
      case 'child': return next({ name: 'child-dashboard' });
      default: return next({ name: 'login' });
    }
  }

  next();
});

export default router;
