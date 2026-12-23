import axios from 'axios';
import { initialUsers, initialTasks, initialRewards } from '../data/dummyData';

const api = axios.create({
  baseURL: 'https://api.numo.local/v1',
  timeout: 3000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

// محاكي للرد على العمليات ببيانات وهمية عند عدم توفر سيرفر حقيقي
api.interceptors.request.use(async (config) => {
  // محاكاة تأخير شبكة حقيقي (300ms) لاختبار حالات التحميل (Loaders)
  await new Promise(resolve => setTimeout(resolve, 300));
  return config;
});

// إرجاع البيانات المحفوظة في LocalStorage إن وجدت لمحاكاة استمرارية البيانات (Persistence)
export const getLocalData = <T>(key: string, defaultData: T): T => {
  const saved = localStorage.getItem(`numo_v2_${key}`);
  if (saved) {
    try { return JSON.parse(saved); } catch (e) { return defaultData; }
  }
  localStorage.setItem(`numo_v2_${key}`, JSON.stringify(defaultData));
  return defaultData;
};

export const setLocalData = <T>(key: string, data: T): void => {
  localStorage.setItem(`numo_v2_${key}`, JSON.stringify(data));
};

export default api;