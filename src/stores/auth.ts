import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { initialUsers, type User } from '../data/dummyData'
import { getLocalData, setLocalData } from '../services/api'
import { calculateAge } from '../utils/age'

const FALLBACK_ADMIN: User = initialUsers.find((u) => u.role === 'admin') || {
  id: 1,
  name: 'أحمد الأدمن',
  email: 'admin@numo.com',
  role: 'admin',
  password: 'admin123',
  avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=admin',
}

export const useAuthStore = defineStore('auth', () => {
  const storedUsers = getLocalData<User[] | null>('users', null)
  const mergedUsers =
    Array.isArray(storedUsers) && storedUsers.length > 0
      ? [
          ...storedUsers,
          ...initialUsers.filter(
            (initUser) =>
              !storedUsers.some((u) => u.role === initUser.role && u.email === initUser.email),
          ),
        ]
      : initialUsers

  const users = ref<User[]>(mergedUsers)
  setLocalData('users', users.value)

  const currentUser = ref<User | null>(getLocalData<User | null>('current_user', null))

  const isAuthenticated = computed(
    () => currentUser.value !== null && currentUser.value.role !== 'guest',
  )
  const userRole = computed(() => currentUser.value?.role || 'guest')

  const childAgeBracket = computed<'early' | 'middle' | 'teen' | null>(() => {
    if (!currentUser.value || currentUser.value.role !== 'child' || !currentUser.value.birth_date) {
      return null
    }
    const age = calculateAge(currentUser.value.birth_date)
    if (age <= 7) return 'early'
    if (age <= 12) return 'middle'
    return 'teen'
  })

  const loginAsRole = (role: User['role'], specificId?: number) => {
    let user = specificId
      ? users.value.find((u) => u.id === specificId)
      : users.value.find((u) => u.role === role)

    if (!user && role === 'admin') {
      user = FALLBACK_ADMIN
    }

    if (user) {
      // الدخول التجريبي بدون سيرفر: نمسح أي توكن قديم لحساب ثاني
      localStorage.removeItem('auth_token')
      localStorage.removeItem('token')
      currentUser.value = user
      setLocalData('current_user', user)
    }
  }

  const loginWithCredentials = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase()
    const apiBase =
      (import.meta as unknown as { env?: { VITE_API_URL?: string; VITE_API_BASE_URL?: string } })
        .env?.VITE_API_BASE_URL ||
      (import.meta as unknown as { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL ||
      'http://127.0.0.1:8000/api'

    localStorage.removeItem('auth_token')
    localStorage.removeItem('token')

    const isAdmin = users.value.some(
      (u) => u.role === 'admin' && u.email?.toLowerCase() === normalizedEmail,
    )
    let serverError = 'تعذر الاتصال بالسيرفر، تأكد من تشغيل Laravel'

    try {
      const res = await fetch(`${apiBase}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email: normalizedEmail, password }),
      })

      if (res.ok) {
        const data = await res.json()
        const token = data.token || data.access_token || data.data?.token
        const user: User | undefined = data.user || data.data?.user || data.data

        if (token) {
          localStorage.setItem('auth_token', token)
          localStorage.setItem('token', token)
        }

        if (user?.role) {
          currentUser.value = user
          setLocalData('current_user', user)
          return { ok: true, user }
        }
        serverError = 'رد السيرفر ناقص: ما رجع بيانات المستخدم أو دوره'
      } else {
        const data = await res.json().catch(() => null)
        serverError = data?.message || `فشل تسجيل الدخول (${res.status})`
      }
    } catch {
      // fallback to local check
    }

    // حساب الأدمن ما بيدخل محلياً: بدون توكن لوحة الإدارة بترجع 401
    if (isAdmin) {
      return { ok: false, message: serverError }
    }

    const localUser = users.value.find(
      (u) => u.email?.toLowerCase() === normalizedEmail && u.password === password,
    )

    if (!localUser) {
      return { ok: false, message: 'بيانات الدخول غير صحيحة' }
    }

    currentUser.value = localUser
    setLocalData('current_user', localUser)
    return { ok: true, user: localUser }
  }

  const setGuestSession = () => {
    currentUser.value = {
      id: 0,
      name: 'زائر',
      email: '',
      role: 'guest',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=guest',
    }
    setLocalData('current_user', currentUser.value)
  }

  const logout = () => {
    currentUser.value = null
    localStorage.removeItem('auth_token')
    localStorage.removeItem('token')
    setLocalData('current_user', null)
  }

  const registerUser = (user: User) => {
    users.value.push({ status: 'active', password: '1234', ...user })
    setLocalData('users', users.value)
  }

  const setUserStatus = (email: string, status: 'active' | 'disabled') => {
    const user = users.value.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (user) {
      user.status = status
      setLocalData('users', users.value)
    }
  }

  return {
    currentUser,
    userRole,
    isAuthenticated,
    childAgeBracket,
    users,
    loginAsRole,
    loginWithCredentials,
    setGuestSession,
    logout,
    registerUser,
    setUserStatus,
  }
})
