import axios from 'axios';

const adminClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api',
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

adminClient.interceptors.request.use((config) => {
  const token =
    localStorage.getItem('token') ||
    localStorage.getItem('auth_token') ||
    localStorage.getItem('numo_token') ||
    '';

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const adminApi = {
  async getDashboard() {
    const { data } = await adminClient.get('/admin/dashboard');
    return data;
  },
  async getUsers() {
    const { data } = await adminClient.get('/admin/users');
    return data;
  },
  async getTasks() {
    const { data } = await adminClient.get('/admin/tasks');
    return data;
  },
  async getSchoolLinkRequests({ status = 'all', search = '' } = {}) {
    const params = {};
    if (status && status !== 'all') params.status = status;
    if (search.trim()) params.search = search.trim();
    const { data } = await adminClient.get('/admin/school-link-requests', { params });
    return data;
  },
  async updateSchoolLinkRequestStatus(id, status) {
    const { data } = await adminClient.patch(`/admin/school-link-requests/${id}/status`, {
      status,
    });
    return data;
  },
  async getSchools() {
    const { data } = await adminClient.get('/admin/schools');
    return data;
  },
  async createSchool(payload) {
    const { data } = await adminClient.post('/admin/schools', payload);
    return data;
  },
};
