export interface User {
  id: number;
  name: string;
  email: string;
  role: 'guest' | 'admin' | 'school_manager' | 'teacher' | 'parent' | 'child';
  school_id?: number;
  family_id?: number;
  birth_date?: string; // للأطفال لتحديد الفئة العمرية
  avatar: string;
  password?: string; // تجريبي فقط، يُستبدل بمصادقة الخادم (JWT)
  status?: 'active' | 'disabled';
  student_code?: string; // رمز ربط الطفل بالمدرسة (FR-21)
  points?: number;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  type: 'educational' | 'home'; // فصل المهام (FR-22)
  points: number;
  assigned_to: number; // child user_id
  created_by: number;  // teacher or parent user_id
  due_date: string;
  recurrence: 'once' | 'daily' | 'weekly';
  status: 'pending' | 'completed' | 'approved' | 'rejected';
  icon?: string;
}

export interface MoodCheckin {
  id: number;
  child_id: number;
  mood: 'great' | 'good' | 'neutral' | 'sad';
  note?: string;
  is_private: boolean; // خصوصية المراهق (FR-15)
  date: string;
}

export interface Reward {
  id: number;
  family_id: number;
  title: string;
  cost: number;
  icon: string;
}

// المستخدمون النموذجيون للتجربة المباشرة
export const initialUsers: User[] = [
  { id: 1, name: 'أحمد الأدمن', email: 'admin@numo.com', role: 'admin', password: 'admin123', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=admin' },
  { id: 2, name: 'أ. عبد الله (مدير مدرسة الإشراق)', email: 'manager@numo.com', role: 'school_manager', school_id: 1, password: '1234', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager' },
  { id: 3, name: 'أ. فاطمة (معلمة)', email: 'teacher@numo.com', role: 'teacher', school_id: 1, password: '1234', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher' },
  { id: 4, name: 'سارة (ولي أمر)', email: 'parent@numo.com', role: 'parent', family_id: 1, password: '1234', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=parent' },
  // 3 فئات عمرية للأطفال (المعرّفات 10 و11 و12 تطابق الأطفال في stores/tasks.js)
  { id: 10, name: 'ليان', email: 'child1@numo.com', role: 'child', family_id: 1, birth_date: '2021-04-12', password: '1234', avatar: 'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Layan', student_code: 'NOM-501-L', points: 120 },
  { id: 11, name: 'عمر', email: 'child2@numo.com', role: 'child', family_id: 1, birth_date: '2016-08-20', password: '1234', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=Omar', student_code: 'NOM-501-O', points: 340 },
  { id: 12, name: 'يوسف', email: 'teen@numo.com', role: 'child', family_id: 1, birth_date: '2011-02-15', password: '1234', avatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=Youssef', student_code: 'NOM-501-Y', points: 510 }
];

export const initialTasks: Task[] = [
  { id: 101, title: 'ترتيب السرير والألعاب', description: 'ترتيب غرفة النوم فور الاستيقاظ', type: 'home', points: 10, assigned_to: 5, created_by: 4, due_date: 'اليوم', recurrence: 'daily', status: 'pending', icon: '🛏️' },
  { id: 102, title: 'حل واجب الرياضيات صفحة 40', description: 'القسمة المطولة', type: 'educational', points: 20, assigned_to: 6, created_by: 3, due_date: 'غداً', recurrence: 'once', status: 'completed', icon: '📐' },
  { id: 103, title: 'قراءة 15 صفحة من الكتاب', description: 'كتاب تاريخ العلوم', type: 'educational', points: 15, assigned_to: 7, created_by: 3, due_date: 'اليوم', recurrence: 'daily', status: 'approved', icon: '📖' },
  { id: 104, title: 'مساعدة الأهل في إعداد طاولة الغداء', description: 'مهمة أسرية تعاونية', type: 'home', points: 15, assigned_to: 6, created_by: 4, due_date: 'اليوم', recurrence: 'daily', status: 'pending', icon: '🍽️' }
];

export const initialRewards: Reward[] = [
  { id: 1, family_id: 1, title: 'ساعة لعب ألعاب فيديو إضافية', cost: 50, icon: '🎮' },
  { id: 2, family_id: 1, title: 'شراء قصة جديدة', cost: 100, icon: '📚' },
  { id: 3, family_id: 1, title: 'رحلة عائلية إلى الحديقة الترفيهية', cost: 250, icon: '🎡' }
];