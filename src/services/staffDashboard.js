// بيانات تجريبية لصفحة /dashboard. لما يجهز الباك، استبدل جسم fetchStaffDashboard بطلب:
//   GET /api/staff/dashboard  -> نفس الشكل { staff, schools }
// والسيرفر هو اللي لازم يقصّ البيانات حسب دور المستخدم.

export const ROLES = {
  admin: { label: 'مدير النظام', color: '#44607A' },
  school_manager: { label: 'مدير مدرسة', color: '#5B9AA0' },
  teacher: { label: 'معلم', color: '#C9825E' },
}

// principal اسم ثاني لنفس دور مدير المدرسة في الباك
export const normalizeRole = (role) => (role === 'principal' ? 'school_manager' : role)

export const PERMISSIONS = [
  { label: 'إدارة المدارس ومديريها', roles: ['admin'] },
  { label: 'إضافة المعلمين والفصول', roles: ['admin', 'school_manager'] },
  { label: 'تعطيل الحسابات وتفعيلها', roles: ['admin', 'school_manager'] },
  { label: 'عرض إحصائيات المدرسة', roles: ['admin', 'school_manager', 'teacher'] },
  { label: 'نشر المهام التعليمية', roles: ['teacher'] },
]

const mock = {
  staff: [
    { id: 1, name: 'أحمد الأدمن', role: 'admin', parentId: null, schoolId: null, active: true },
    { id: 2, name: 'أ. عبد الله', role: 'school_manager', parentId: 1, schoolId: 1, active: true },
    { id: 3, name: 'أ. ماجد', role: 'school_manager', parentId: 1, schoolId: 2, active: true },
    { id: 4, name: 'أ. فاطمة', role: 'teacher', parentId: 2, schoolId: 1, active: true },
    { id: 5, name: 'أ. ليلى', role: 'teacher', parentId: 2, schoolId: 1, active: true },
    { id: 6, name: 'أ. كمال', role: 'teacher', parentId: 3, schoolId: 2, active: false },
    { id: 7, name: 'أ. هبة', role: 'teacher', parentId: 3, schoolId: 2, active: true },
  ],
  // week: المهام المنجزة من السبت إلى الخميس
  schools: [
    { id: 1, name: 'مدرسة الإشراق', students: 210, approved: 320, completed: 45, pending: 90, week: [40, 62, 55, 70, 58, 35] },
    { id: 2, name: 'مجمع الرواد', students: 165, approved: 190, completed: 30, pending: 110, week: [22, 35, 41, 30, 38, 24] },
  ],
}

export async function fetchStaffDashboard() {
  return structuredClone(mock)
}

// ما يراه كل دور: الأدمن الكل، المدير مدرسته، المعلم نفسه ومديره
export function scopeFor(data, user) {
  const role = normalizeRole(user.role)
  if (role === 'admin') return { ...data, rootId: 1 }

  const schoolId = user.school_id ?? 1
  const schools = data.schools.filter((s) => s.id === schoolId)
  const inSchool = data.staff.filter((p) => p.schoolId === schoolId)
  const manager = inSchool.find((p) => p.role === 'school_manager')
  let staff = inSchool

  if (role === 'teacher') {
    const me =
      inSchool.find((p) => p.id === user.id && p.role === 'teacher') ||
      inSchool.find((p) => p.role === 'teacher')
    staff = [manager, me].filter(Boolean)
  }
  return { staff, schools, rootId: manager?.id }
}
